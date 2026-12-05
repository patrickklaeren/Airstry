(() => {
  if (!window.isSecureContext || !/^https?:$/.test(location.protocol) || !('serviceWorker' in navigator)) return;

  // The Docker build versions this script and the other game assets together.
  const script = new URL(document.currentScript.src);
  const worker = new URL('service-worker.js', script);
  worker.search = script.search;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(worker, { updateViaCache: 'none' }).catch(error => {
      console.warn('Airstry could not prepare offline play.', error);
    });
  }, { once: true });
})();
