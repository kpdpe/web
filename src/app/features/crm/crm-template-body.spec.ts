import { FormControl, FormGroup } from '@angular/forms';
import { sanitizeTemplateBody, templateBodyRequired } from './crm-template-body';

describe('CRM template HTML', () => {
  it('preserves formatting, links, lists, Unicode and template tokens', () => {
    const html =
      '<p style="text-align: center"><strong>Hello [DONOR]</strong> café ' +
      '<span style="color: red; font-size: 18px">Thank you</span></p>' +
      '<ol><li><a href="https://example.org/give?a=1&amp;b=2">Give</a></li></ol>';
    const content = document.createElement('template');
    content.innerHTML = sanitizeTemplateBody(html);
    expect(content.content.querySelector('strong')?.textContent).toBe('Hello [DONOR]');
    expect(content.content.querySelector('span')?.style.color).toBe('red');
    expect(content.content.querySelector('p')?.style.textAlign).toBe('center');
    expect(content.content.querySelector('ol li a')?.getAttribute('href')).toBe(
      'https://example.org/give?a=1&b=2',
    );
    expect(content.content.textContent).toContain('café');
  });

  it('removes scripts, event handlers, unsafe links and embedded frames', () => {
    const clean = sanitizeTemplateBody(
      '<script>alert(1)</script><p onclick="alert(1)">Hello</p>' +
        '<a href="javascript:alert(1)">Give</a><iframe src="https://example.org"></iframe>',
    );
    expect(clean).toContain('<p>Hello</p>');
    expect(clean).not.toMatch(/script|onclick|javascript:|iframe/i);
  });

  it.each(['', '<p><br></p>', '<div>&nbsp; &#160; &#8203;</div>', '<script>text</script>'])(
    'rejects an empty or unsafe-only body: %s',
    (html) => {
      expect(templateBodyRequired(new FormControl(html))).toEqual({
        required: true,
      });
    },
  );

  it('accepts text and tokens without converting the stored HTML to plain text', () => {
    expect(templateBodyRequired(new FormControl('<p>[FIRST_NAME]</p>'))).toBeNull();
  });

  it('requires a body again when a resource is cleared or the purpose changes', () => {
    const form = new FormGroup({
      body: new FormControl('<p><br></p>'),
      email_type: new FormControl('marketing'),
      resource_id: new FormControl('newsletter'),
    });
    expect(templateBodyRequired(form.controls.body)).toBeNull();
    form.controls.resource_id.setValue('');
    expect(templateBodyRequired(form.controls.body)).toEqual({
      required: true,
    });
    form.patchValue({ resource_id: 'newsletter', email_type: 'schedule' });
    expect(templateBodyRequired(form.controls.body)).toEqual({
      required: true,
    });
  });
});
