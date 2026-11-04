'use client';

import { clipboardText } from '../lib/clipboardText';

export default function BackblastTextarea({ value, onChange, ...props }) {
  function handlePaste(event) {
    const html = event.clipboardData.getData('text/html');
    if (!html) return; // Let the browser handle ordinary plain text pastes.
    const text = clipboardText(html);
    if (!text) return;
    event.preventDefault();
    const field = event.currentTarget;
    const start = field.selectionStart;
    const end = field.selectionEnd;
    const nextValue = value.slice(0, start) + text + value.slice(end);
    onChange({ target: { value: nextValue } });
    requestAnimationFrame(() => field.setSelectionRange(start + text.length, start + text.length));
  }

  return <textarea {...props} value={value} onChange={onChange} onPaste={handlePaste} />;
}
