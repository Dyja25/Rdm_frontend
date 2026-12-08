import PropTypes from 'prop-types';
import { useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
const labels = { bold: 'Vet', italic: 'Cursief', underline: 'Onderstrepen', link: 'Link toevoegen', clean: 'Opmaak verwijderen', list: 'Lijst' };
export default function TemplateEditor({ value, onChange, disabled }) {
  const editor = useRef(null);
  const wrapper = useRef(null);
  useEffect(() => {
    const root = editor.current?.getEditor().root;
    if (root) { root.setAttribute('role', 'textbox'); root.setAttribute('aria-label', 'Bericht'); root.setAttribute('aria-multiline', 'true'); }
    wrapper.current?.querySelectorAll('.ql-toolbar button').forEach((button) => {
      const format = Array.from(button.classList).find((name) => name.startsWith('ql-'))?.slice(3);
      button.setAttribute('aria-label', labels[format] || 'Opmaak');
    });
  }, []);
  return <div ref={wrapper}><ReactQuill ref={editor} readOnly={disabled} value={value || ''} onChange={onChange} theme="snow" modules={{ toolbar: [['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }], ['link', 'clean']] }} /></div>;
}

TemplateEditor.propTypes = { value: PropTypes.string, onChange: PropTypes.func, disabled: PropTypes.bool };
