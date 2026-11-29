/* mobile.js — ajustes de comportamiento para la app móvil (Capacitor) */
(function () {
  'use strict';
  // Sin zoom con pellizco ni doble toque
  document.addEventListener('gesturestart', e => e.preventDefault());
  let lastTouch = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTouch < 300 && !(e.target.closest && e.target.closest('input,textarea'))) e.preventDefault();
    lastTouch = now;
  }, { passive: false });

  // Botón «atrás» de Android: cierra ventanas, vuelve al menú y, desde el menú, sale de la app.
  function onBack() {
    const visible = el => el && el.offsetParent !== null && getComputedStyle(el).display !== 'none';
    // Ventana de «Código de canje» del perfil (perfil.js): se cierra con «atrás» en vez de salir de la app
    const codeModal = document.getElementById('pf-code-modal');
    if (codeModal) { codeModal.remove(); return; }
    const modals = ['modal', 'settings-modal', 'mp-result'];
    for (const id of modals) { const m = document.getElementById(id); if (visible(m)) { m.style.display = 'none'; return; } }
    const back = ['mp-back', 'co-back', 'home-back'].map(id => document.getElementById(id)).find(visible);
    if (back) { back.click(); return; }
    const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (A && A.exitApp) A.exitApp();
  }
  function hook() {
    const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (A && A.addListener) A.addListener('backButton', onBack);
  }
  hook();
  document.addEventListener('deviceready', hook);

  // Marca en <body> si hay un combate en curso (el CSS horizontal lo usa para compactar la pantalla)
  setInterval(() => {
    try { const ph = window._state && window._state.phase; document.body.classList.toggle('in-battle', ph === 'battle' || ph === 'ended'); }
    catch (e) { /* ignorar */ }
  }, 300);

  // Mantiene la pantalla encendida durante la partida
  try {
    if ('wakeLock' in navigator) {
      const lock = () => navigator.wakeLock.request('screen').catch(() => {});
      lock(); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') lock(); });
    }
  } catch (e) { /* ignorar */ }
})();
