import { describe, it } from 'node:test';
import { assertThat, htmlMatches } from '@nan0web/test';
import UIAlert from '../alert.js';

describe('ui-alert', () => {
	it('renders text content', async () => {
		const el = new UIAlert();
		el.textContent = 'Hello, world!';
		document.body.appendChild(el);

		await el.updateComplete;

		assertThat(el.shadowRoot.innerHTML).htmlMatches(`
      <slot></slot>
    `);
	});

	it('applies success variant', async () => {
		const el = new UIAlert();
		el.variant = 'success';
		document.body.appendChild(el);

		await el.updateComplete;

		assertThat(el.hasAttribute('variant')).toBe(true);
		assertThat(getComputedStyle(el).backgroundColor).toBe('var(--co-success)');
	});
});
