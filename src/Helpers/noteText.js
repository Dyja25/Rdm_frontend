// Parse in an inert template; render the result as React text, never as HTML.
export function noteText(notes) {
  const template = document.createElement('template');
  template.innerHTML = notes ?? '';
  template.content.querySelectorAll('script, style').forEach(node => node.remove());
  template.content.querySelectorAll('br, p, div, li, blockquote, h1, h2, h3, h4, h5, h6')
    .forEach(node => node.after('\n'));
  return template.content.textContent.trimEnd();
}
