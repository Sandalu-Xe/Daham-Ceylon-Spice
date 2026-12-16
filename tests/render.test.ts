import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Gallery from '../src/pages/Gallery';
import Navbar from '../src/components/layout/Navbar';
import ContactSection from '../src/components/contact/ContactSection';

const render = (element: ReturnType<typeof createElement>) =>
  renderToStaticMarkup(createElement(MemoryRouter, null, element));

test('gallery renders every card, responsive pictures and image preview controls', () => {
  const html = render(createElement(Gallery));
  assert.equal((html.match(/<h3/g) ?? []).length, 15);
  assert.equal((html.match(/>View larger<\/button>/g) ?? []).length, 15);
  assert.ok(html.includes('srcSet='));
  assert.equal((html.match(/<img/g) ?? []).length, 15, 'Only front photos load before interaction');
  assert.ok(!html.includes('>Front</button>'));
  assert.ok(!html.includes('>Back</button>'));
});

test('navigation links Certifications to its own route', () => {
  const html = render(createElement(Navbar, { isDark: true, toggleTheme: () => {} }));
  assert.ok(html.includes('href="/certification"'));
  assert.ok(html.includes('Certifications'));
});

test('shared contact section renders named, labelled fields on home and contact pages', () => {
  for (const page of [false, true]) {
    const html = render(createElement(ContactSection, { page }));
    assert.ok(html.startsWith(page ? '<main' : '<section'));
    assert.ok(html.includes('name="email"'));
    assert.ok(html.includes('name="message"'));
    assert.equal((html.match(/<label/g) ?? []).length, 2);
  }
});
