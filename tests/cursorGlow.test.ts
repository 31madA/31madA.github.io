import { describe, expect, it } from 'vitest';
import { render } from '../src/entry-server';

describe('cursor glow', () => {
  it('prerenders a hidden, decorative glow on every page shell', () => {
    const { html } = render('/');
    const match = html.match(/<div[^>]*class="[^"]*cursor-glow[^"]*"[^>]*>/);

    expect(match).not.toBeNull();
    expect(match?.[0]).toContain('opacity-0');
    expect(match?.[0]).toContain('aria-hidden="true"');
    expect(match?.[0]).toContain('pointer-events-none');
  });
});
