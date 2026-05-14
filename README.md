# Claude Space to Scroll

Tiny Chrome extension: on **claude.ai**, pressing **Space** scrolls the page like a normal website when the chat input isn't focused. Shift+Space scrolls up. Typing in the chat input still works exactly as before.

## Install (unpacked)

1. Unzip `claude-space-scroll.zip` somewhere permanent (the folder needs to stay on disk — Chrome loads from it).
2. Open `chrome://extensions` in Chrome.
3. Toggle **Developer mode** on (top right).
4. Click **Load unpacked** and select the unzipped `claude-space-scroll` folder.
5. Refresh any open claude.ai tabs.

That's it. Click anywhere outside the chat input and hit Space — the page scrolls.

## How it works

A content script registers a `keydown` listener in the capture phase at `document_start`, so it runs before claude.ai's own handlers. When Space is pressed and focus isn't in an editable element, it calls `stopImmediatePropagation()` (so claude.ai never sees the key) but does **not** call `preventDefault()` — that's what lets the browser's native space-scroll behavior happen.
