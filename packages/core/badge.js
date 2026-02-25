import { LitElement, html, css } from 'lit'

/**
 * Badge — small status pill label.
 *
 * OLMUI pair: @nan0web/ui-cli Badge (ANSI) → ui-lit Badge (Web Component)
 *
 * All colors via CSS Custom Properties — override in your theme:
 *   --ui-badge-bg, --ui-badge-fg, --ui-badge-border
 *   --ui-badge-radius, --ui-badge-font
 *
 * @element ui-badge
 * @attr {string} label - Text to display (fallback if no children)
 * @attr {'neutral'|'unread'|'complete'|'dangerous'|'not-found'} variant - Style variant
 */
class UIBadge extends LitElement {
	static properties = {
		label: { type: String },
		variant: { type: String, reflect: true },
	}

	constructor() {
		super()
		this.label = ''
		this.variant = 'neutral'
	}

	static styles = css`
		:host {
			display: inline-block;
			--_radius: var(--ui-badge-radius, 999px);
			--_font: var(--ui-badge-font, var(--mono, 'JetBrains Mono', monospace));
		}

		span {
			display: inline-block;
			padding: 0.3em 0.85em;
			border-radius: var(--_radius);
			font-family: var(--_font);
			font-size: 0.82rem;
			font-weight: 600;
			letter-spacing: 0.04em;
			line-height: 1.4;
			background: var(--ui-badge-bg, var(--ba-surface, rgba(255, 255, 255, 0.1)));
			color: var(--ui-badge-fg, var(--fg, currentColor));
			border: 1px solid var(--ui-badge-border, rgba(255, 255, 255, 0.15));
		}

		:host([variant='unread']) span {
			--ui-badge-bg: var(--co, #3b82f6);
			--ui-badge-fg: var(--co-on, #fff);
		}

		:host([variant='complete']) span {
			--ui-badge-bg: var(--co-success, #22c55e);
			--ui-badge-fg: var(--co-on-success, #000);
		}

		:host([variant='dangerous']) span {
			--ui-badge-bg: var(--co-warn, #f59e0b);
			--ui-badge-fg: var(--co-on-warn, #000);
		}

		:host([variant='not-found']) span {
			--ui-badge-bg: var(--co-danger, #ef4444);
			--ui-badge-fg: var(--co-on-danger, #fff);
		}
	`

	render() {
		return html`<span><slot>${this.label}</slot></span>`
	}
}

if (!customElements.get('ui-badge')) {
	customElements.define('ui-badge', UIBadge)
}

export default UIBadge
