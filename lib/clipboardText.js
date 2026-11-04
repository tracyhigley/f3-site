// Read clipboard HTML as inert text. Never render pasted markup or its styles.
export function clipboardText(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const blocks = new Set(['P', 'DIV', 'SECTION', 'ARTICLE', 'H1', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'PRE']);
  let output = '';
  function newline() {
    if (output && !output.endsWith('\n')) output += '\n';
  }
  function walk(node, depth = 0) {
    if (node.nodeType === 3) {
      // Ignore HTML source indentation between block elements.
      if (!node.textContent.trim() && /[\r\n]/.test(node.textContent)) return;
      output += node.textContent.replace(/\u00a0/g, ' ');
      return;
    }
    if (node.nodeType !== 1 || ['SCRIPT', 'STYLE', 'META', 'LINK'].includes(node.tagName)) return;
    if (node.tagName === 'BR') { output += '\n'; return; }
    if (node.tagName === 'UL' || node.tagName === 'OL') {
      newline();
      let number = Number(node.getAttribute('start')) || 1;
      for (const child of node.children) {
        if (child.tagName !== 'LI') continue;
        newline();
        if (child.hasAttribute('value')) number = Number(child.getAttribute('value')) || number;
        output += '  '.repeat(depth) + (node.tagName === 'OL' ? `${number++}. ` : '• ');
        for (const part of child.childNodes) walk(part, depth + 1);
        newline();
      }
      return;
    }
    const block = blocks.has(node.tagName);
    if (block && !/(?:^|\n)[ \t]*(?:•|\d+\.) $/.test(output)) newline();
    const before = output.length;
    for (const child of node.childNodes) walk(child, depth);
    if (block) {
      if (output.length === before) output += '\n';
      else newline();
    }
  }
  for (const node of doc.body.childNodes) walk(node);
  // Remove the final block boundary, while preserving intentional blank lines.
  return output.replace(/\n$/, '');
}
