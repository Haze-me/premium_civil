/** Scroll to a section and move keyboard focus there, as a native anchor would. */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView();
  el.setAttribute('tabindex', '-1');
  el.setAttribute('data-focus-target', '');
  el.focus({ preventScroll: true });
  window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`);
}
