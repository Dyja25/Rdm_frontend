import 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InputComponent } from './InputComponent';
import { TextareaComponent } from './TextareaComponent';

const form = { touched: {}, errors: {} };
describe('existing form field accessibility', () => {
  it('links labels to distinct inputs even when two forms use the same field name', () => {
    const html = renderToStaticMarkup(<><InputComponent field={{name:'name',value:''}} form={form} label="Naam" /><InputComponent field={{name:'name',value:''}} form={form} label="Naam" /></>);
    const labels = [...html.matchAll(/for="([^"]+)"/g)].map(match => match[1]);
    const inputs = [...html.matchAll(/<input[^>]*\sid="([^"]+)"/g)].map(match => match[1]);
    expect(labels).toEqual(inputs);
    expect(new Set(inputs).size).toBe(2);
  });
  it('makes a disabled field actually disabled and connects its nested validation error', () => {
    const html = renderToStaticMarkup(<InputComponent field={{name:'person.email',value:''}} form={{touched:{person:{email:true}},errors:{person:{email:'Ongeldig'}}}} label="E-mail" id="email-test" isDisabled />);
    expect(html).toContain('disabled=""');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby="email-test-error"');
    expect(html).toContain('id="email-test-error"');
  });
  it('associates a textarea label and error with its control', () => {
    const html = renderToStaticMarkup(<TextareaComponent field={{name:'notes',value:''}} form={{touched:{notes:true},errors:{notes:'Vul tekst in'}}} id="notes-test" label="Notities" />);
    expect(html).toContain('for="notes-test"');
    expect(html).toContain('aria-describedby="notes-test-error"');
    expect(html).toContain('id="notes-test-error"');
  });
});
