// Preload intentionally minimal — the dashboard is a normal web page
// served by the local Express server. No Node APIs are exposed to the page.
window.addEventListener('DOMContentLoaded', () => {
  // Optional: you can inject a small indicator that we are running inside Electron
  console.log('YT Agent desktop shell ready');
});
