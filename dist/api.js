"use strict";
// The static hosted preview retains the browser engine. Docker serves the Python API.
const engine = (() => {
  function request(method, route, payload) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, '/api/' + route, false);
    xhr.setRequestHeader('Content-Type', 'application/json');
    try {
      xhr.send(payload === undefined ? null : JSON.stringify(payload));
      if (xhr.status === 200) return JSON.parse(xhr.responseText);
    } catch (error) {
      if (route !== 'catalog') throw error;
    }
    if (route === 'catalog') return null;
    throw new Error('Rackform engine is unavailable. Try reloading the application.');
  }
  const catalog = request('GET', 'catalog');
  return {catalog, request: (route, payload) => request('POST', route, payload)};
})();
