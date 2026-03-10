import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

window.onerror = function (msg, url, lineNo, columnNo, error) {
  document.body.innerHTML = `<div style="color: red; padding: 20px; background: white; position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;">
    <h1>Initialization Error Detected</h1>
    <p>${msg}</p>
    <pre>${error ? error.stack : ''}</pre>
  </div>`;
  return false;
};

try {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (e) {
  document.body.innerHTML = `<div style="color: red; padding: 20px; background: white; position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;">
    <h1>Render Error Captured</h1>
    <pre>${e.stack}</pre>
  </div>`;
}
