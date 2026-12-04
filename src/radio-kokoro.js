(() => {
  "use strict";

  const modelId = "onnx-community/Kokoro-82M-v1.0-ONNX";
  const revision = "1939ad2a8e416c0acfeecc08a694d14ef25f2231";
  const version = `kokoro-1.2.1-q8-${revision}`;
  const modelBase = `https://huggingface.co/${modelId}/resolve/${revision}/`;
  const ortBase = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/";
  const voices = ["bf_emma", "bm_george", "af_heart", "am_michael"];
  const files = [
    ["runtime.js", "https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js", 2135146, "text/javascript"],
    ["ort.mjs", `${ortBase}ort-wasm-simd-threaded.jsep.mjs`, 44484, "text/javascript"],
    ["ort.wasm", `${ortBase}ort-wasm-simd-threaded.jsep.wasm`, 21596019, "application/wasm"],
    ["config.json", `${modelBase}config.json`, 44, "application/json"],
    ["tokenizer.json", `${modelBase}tokenizer.json`, 3497, "application/json"],
    ["tokenizer_config.json", `${modelBase}tokenizer_config.json`, 113, "application/json"],
    ["onnx/model_quantized.onnx", `${modelBase}onnx/model_quantized.onnx`, 92361116, "application/octet-stream"],
    ...voices.map((voice) => [`voices/${voice}.bin`, `${modelBase}voices/${voice}.bin`, 522240, "application/octet-stream"]),
  ];
  const totalBytes = files.reduce((sum, [, , size]) => sum + size, 0);
  const idleWorkerTimeout = 60_000;
  const pendingSynthesisLimit = 2;

  function validFiles(assets) {
    return assets && files.every(([key, , size]) => assets[key]?.size === size);
  }

  function openCache() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("airstry-radio", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("voice-packs");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("Another tab is blocking radio voice storage."));
    });
  }

  async function cachedFiles(operation, assets) {
    const database = await openCache();
    try {
      return await new Promise((resolve, reject) => {
        const transaction = database.transaction("voice-packs", operation === "get" ? "readonly" : "readwrite");
        const store = transaction.objectStore("voice-packs");
        const request = operation === "put" ? store.put(assets, version) : store[operation](version);
        transaction.oncomplete = () => resolve(request.result);
        transaction.onabort = () => reject(transaction.error || new Error("Radio voice storage was interrupted."));
        transaction.onerror = () => reject(transaction.error || request.error);
      });
    } finally {
      database.close();
    }
  }

  // This worker uses only the downloaded files. Turning them into local responses also
  // lets ONNX read its model and WASM on both hosted and file:// copies of the game.
  function runVoiceWorker() {
    let engine;
    let queue = Promise.resolve();

    async function load(assets, model) {
      const localFetch = self.fetch.bind(self);
      const modelPrefix = `https://huggingface.co/${model}/resolve/main/`;
      self.fetch = async (input, init) => {
        const url = input.url || String(input);
        if (url.startsWith("blob:")) return localFetch(input, init);
        const asset = url.startsWith(modelPrefix) && assets[url.slice(modelPrefix.length)];
        return asset
          ? new Response(asset, { headers: { "Content-Type": asset.type, "Content-Length": String(asset.size) } })
          : new Response(null, { status: 404 });
      };

      // The pack already lives in IndexedDB. Avoid a second copy in the library's cache.
      Object.defineProperty(self, "caches", {
        value: { open: async () => ({ match: async () => undefined, put: async () => {} }) },
      });

      const urls = ["runtime.js", "ort.mjs", "ort.wasm"].map((key) => URL.createObjectURL(assets[key]));
      try {
        const { KokoroTTS, env } = await import(urls[0]);
        env.wasmPaths = { mjs: urls[1], wasm: urls[2] };
        engine = await KokoroTTS.from_pretrained(model, { dtype: "q8", device: "wasm" });
      } finally {
        urls.forEach((url) => URL.revokeObjectURL(url));
      }
    }

    self.onmessage = ({ data }) => {
      queue = queue.then(async () => {
        try {
          let audio;
          if (data.assets) {
            await load(data.assets, data.model);
          } else {
            audio = (await engine.generate(data.text, { voice: data.voice, speed: 1.3 })).toBlob();
          }
          self.postMessage({ id: data.id, audio });
        } catch (error) {
          self.postMessage({ id: data.id, error: error.message || String(error) });
        }
      });
    };
  }

  class AirstryKokoro {
    constructor({ onChange = () => {} } = {}) {
      this.onChange = onChange;
      this.status = "checking";
      this.progress = null;
      this.error = null;
      this.pending = new Map();
      this.nextId = 0;
      this.supported = typeof Worker !== "undefined" && typeof indexedDB !== "undefined"
        && typeof WebAssembly !== "undefined" && typeof ReadableStream !== "undefined";
      this.cacheCheck = this.checkCache();
    }

    update(status, progress = null, error = null) {
      this.status = status;
      this.progress = progress;
      this.error = error;
      queueMicrotask(() => this.onChange());
    }

    async checkCache() {
      if (!this.supported) {
        this.update("unsupported");
        return;
      }
      try {
        const assets = await cachedFiles("get");
        if (validFiles(assets)) {
          this.assets = assets;
          this.update("ready", 1);
        } else {
          this.update("missing");
        }
      } catch (error) {
        this.update("error", null, error.message);
      }
    }

    download() {
      if (this.removing) return this.removing;
      if (!this.downloading) {
        this.downloading = this.install().finally(() => {
          this.downloading = null;
        });
      }
      return this.downloading;
    }

    async install() {
      await this.cacheCheck;
      if (this.status === "ready" || this.status === "unsupported") return;

      this.update("downloading", 0);
      try {
        const assets = {};
        let received = 0;
        for (const [name, url, size, type] of files) {
          const response = await fetch(url, { cache: "no-store" });
          if (!response.ok) throw new Error(`Could not download ${name} (HTTP ${response.status}).`);
          const reader = response.body.getReader();
          const chunks = [];
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.byteLength;
            const progress = Math.min(0.99, Math.floor(100 * received / totalBytes) / 100);
            if (progress !== this.progress) this.update("downloading", progress);
          }
          const file = new Blob(chunks, { type });
          if (file.size !== size) throw new Error(`The download for ${name} was incomplete.`);
          assets[name] = file;
        }

        await this.startWorker(assets);
        await this.request({ text: "Radio check.", voice: voices[0] });
        await cachedFiles("put", assets);
        this.assets = assets;
        this.update("ready", 1);
        this.scheduleWorkerIdle();
      } catch (error) {
        this.stopWorker(error);
        this.update("error", null, error.message || String(error));
        throw error;
      }
    }

    async remove() {
      if (!this.removing) {
        this.removing = this.deletePack().finally(() => {
          this.removing = null;
        });
      }
      return this.removing;
    }

    async deletePack() {
      await this.cacheCheck;
      if (this.status !== "ready" || this.downloading) return;

      this.update("removing");
      try {
        await cachedFiles("delete");
      } catch (error) {
        this.update("ready", 1, error.message || String(error));
        throw error;
      }

      this.stopWorker(new Error("The downloaded radio voices were removed."));
      this.assets = null;
      this.update("missing");
    }

    startWorker(assets) {
      if (this.workerReady) return this.workerReady;

      const script = new Blob([`(${runVoiceWorker.toString()})()`], { type: "text/javascript" });
      const workerUrl = URL.createObjectURL(script);
      let worker;
      try {
        worker = new Worker(workerUrl, { name: "Airstry radio" });
      } catch (error) {
        URL.revokeObjectURL(workerUrl);
        throw error;
      }
      this.worker = worker;
      worker.onmessage = ({ data }) => {
        if (this.worker !== worker) return;
        const request = this.pending.get(data.id);
        if (!request) return;
        this.pending.delete(data.id);
        clearTimeout(request.timeout);
        this.scheduleWorkerIdle();
        if (data.error) request.reject(new Error(data.error));
        else request.resolve(data.audio);
      };
      worker.onerror = (event) => {
        event.preventDefault();
        if (this.worker === worker) this.stopWorker(new Error(event.message || "The radio voice worker could not start."));
      };
      this.workerReady = this.request({ assets, model: modelId }).catch((error) => {
        if (this.worker === worker) this.stopWorker(error);
        throw error;
      }).finally(() => URL.revokeObjectURL(workerUrl));
      return this.workerReady;
    }

    scheduleWorkerIdle() {
      clearTimeout(this.idleTimer);
      if (this.status !== "ready" || this.pending.size) return;
      // Release the resident inference model without removing the saved voice pack.
      this.idleTimer = setTimeout(() => this.release(), idleWorkerTimeout);
    }

    release() {
      if (this.status === "ready" && !this.downloading) this.stopWorker(new Error("Spoken radio stopped."));
    }

    stopWorker(error) {
      clearTimeout(this.idleTimer);
      this.worker?.terminate();
      this.worker = null;
      this.workerReady = null;
      this.pending.forEach(({ reject, timeout }) => {
        clearTimeout(timeout);
        reject(error);
      });
      this.pending.clear();
    }

    request(data) {
      clearTimeout(this.idleTimer);
      return new Promise((resolve, reject) => {
        const id = ++this.nextId;
        const timeout = setTimeout(() => this.stopWorker(new Error("The radio voice worker timed out.")), 90000);
        this.pending.set(id, { resolve, reject, timeout });
        try {
          this.worker.postMessage({ id, ...data });
        } catch (error) {
          clearTimeout(timeout);
          this.pending.delete(id);
          if (this.worker) this.scheduleWorkerIdle();
          reject(error);
        }
      });
    }

    async prepare() {
      if (this.status !== "ready") throw new Error("Download the radio voices first.");
      await this.startWorker(this.assets);
    }

    async generate(text, voice) {
      if (!voices.includes(voice)) throw new Error(`Radio voice ${voice} is unavailable.`);
      await this.prepare();
      if (!this.worker || this.pending.size >= pendingSynthesisLimit) throw new Error("Spoken radio is busy.");
      return this.request({ text, voice });
    }
  }

  window.AirstryKokoro = AirstryKokoro;
})();
