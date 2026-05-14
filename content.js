// Runs at document_start so we register before claude.ai's own handlers.
// We use the capture phase, so this fires before any bubble-phase listeners
// claude.ai has attached. If the user isn't focused in an editable element,
// we stop the event from reaching the app, and let the browser's native
// space-scroll behavior happen (by NOT calling preventDefault).

(function () {
  function isEditable(el) {
    if (!el) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    return false;
  }

  function handler(e) {
    // Only intervene on bare Space (allow Ctrl/Cmd/Alt combos through).
    if (e.code !== 'Space' && e.key !== ' ') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // If focus is in any editable field (chat input, search box, etc.),
    // do nothing — let typing work normally.
    if (isEditable(e.target) || isEditable(document.activeElement)) return;

    // Otherwise, prevent claude.ai's global listeners from grabbing this
    // keystroke and redirecting it into the chat input. Don't preventDefault
    // — that's what lets the browser scroll the page (Shift+Space scrolls up).
    e.stopImmediatePropagation();
    e.stopPropagation();
  }

  // Capture phase on both window and document for maximum coverage.
  window.addEventListener('keydown', handler, true);
  document.addEventListener('keydown', handler, true);
})();
