import { LitElement, html, css } from 'lit'

/**
 * Button — universal action button with variants and sizing.
 *
 * OLMUI pair: @nan0web/ui-react-bootstrap Button → ui-lit Button
 *
 * CSS Custom Properties:
 *   --ui-btn-bg, --ui-btn-fg, --ui-btn-border, --ui-btn-hover-bg,
 *   --ui-btn-radius, --ui-btn-font, --ui-btn-shadow
 *
 * @element ui-button
 * @attr {string} label - Button text (alternative to slot)
 * @attr {'primary'|'secondary'|'danger'|'ghost'|'outline'} variant - Style variant
 * @attr {'sm'|'md'|'lg'} size - Button size
 * @attr {boolean} disabled - Disabled state
 * @attr {boolean} loading - Loading state (shows spinner)
 * @fires btn-click - Dispatched on click
 */
class UIButton extends LitElement {
	static properties = {
		label: { type: String },
		variant: { type: String, reflect: true },
		size: { type: String, reflect: true },
		disabled: { type: Boolean, reflect: true },
		loading: { type: Boolean, reflect: true },
	}

	constructor() {
		super()
		this.label = ''
		this.variant = 'primary'
		this.size = 'md'
		this.disabled = false
		this.loading = false
	}

	static styles = css`
		:host {
			display: inline-block;
			--_radius: var(--ui-btn-radius, var(--ra-md, 8px));
			--_font: var(--ui-btn-font, inherit);
			--_shadow: var(--ui-btn-shadow, none);
		}

		:host([disabled]),
		:host([loading]) {
			pointer-events: none;
		}

		:host([disabled]) button {
			opacity: 0.45;
			cursor: not-allowed;
		}

		button {
			all: unset;
			box-sizing: border-box;
			display: inline-flex;
			align-items: center;
			justify-content: center;
			gap: 0.5em;
			cursor: pointer;
			font-family: var(--_font);
			font-weight: 600;
			border-radius: var(--_radius);
			box-shadow: var(--_shadow);
			transition:
				background 0.2s,
				color 0.2s,
				border-color 0.2s,
				transform 0.1s,
				box-shadow 0.2s;
			white-space: nowrap;
			user-select: none;
		}

		button:active {
			transform: scale(0.97);
		}

		button:focus-visible {
			outline: 2px solid var(--co, #818cf8);
			outline-offset: 2px;
		}

		/* Sizes */
		:host([size='sm']) button {
			padding: 0.35em 0.8em;
			font-size: 0.8rem;
		}

		:host,
		:host([size='md']) button {
			padding: 0.55em 1.2em;
			font-size: 0.9rem;
		}

		:host([size='lg']) button {
			padding: 0.75em 1.8em;
			font-size: 1rem;
		}

		/* Primary variant */
		:host,
		:host([variant='primary']) {
			--_bg: var(--ui-btn-bg, var(--co, #818cf8));
			--_fg: var(--ui-btn-fg, var(--co-on, #fff));
			--_hover-bg: var(--ui-btn-hover-bg, color-mix(in srgb, var(--co, #818cf8) 85%, black));
		}

		:host([variant='primary']) button,
		:host(:not([variant])) button {
			background: var(--_bg);
			color: var(--_fg);
		}

		:host([variant='primary']) button:hover,
		:host(:not([variant])) button:hover {
			background: var(--_hover-bg);
		}

		/* Secondary */
		:host([variant='secondary']) button {
			background: var(--ba-surface, rgba(255, 255, 255, 0.08));
			color: var(--fg, currentColor);
		}

		:host([variant='secondary']) button:hover {
			background: var(--ba-surface-hover, rgba(255, 255, 255, 0.12));
		}

		/* Danger */
		:host([variant='danger']) button {
			background: var(--co-danger, #ef4444);
			color: var(--co-on-danger, #fff);
		}

		:host([variant='danger']) button:hover {
			background: color-mix(in srgb, var(--co-danger, #ef4444) 85%, black);
		}

		/* Ghost */
		:host([variant='ghost']) button {
			background: transparent;
			color: var(--fg, currentColor);
		}

		:host([variant='ghost']) button:hover {
			background: var(--ba-surface, rgba(255, 255, 255, 0.06));
		}

		/* Outline */
		:host([variant='outline']) button {
			background: transparent;
			color: var(--co, #818cf8);
			border: 1.5px solid var(--co, #818cf8);
		}

		:host([variant='outline']) button:hover {
			background: color-mix(in srgb, var(--co, #818cf8) 10%, transparent);
		}

		/* Spinner animation */
		.spinner {
			width: 1em;
			height: 1em;
			border: 2px solid transparent;
			border-top-color: currentColor;
			border-radius: 50%;
			animation: btn-spin 0.6s linear infinite;
		}

		@keyframes btn-spin {
			to {
				transform: rotate(360deg);
			}
		}
	`

	_onClick() {
		if (!this.disabled && !this.loading) {
			this.dispatchEvent(
				new CustomEvent('btn-click', {
					bubbles: true,
					composed: true,
				}),
			)
		}
	}

	render() {
		return html`
			<button
				@click=${this._onClick}
				?disabled=${this.disabled}
				aria-busy=${this.loading}
				aria-label=${this.label || 'Button'}
			>
				${this.loading ? html`<span class="spinner"></span>` : ''}
				${this.label ? this.label : html`<slot></slot>`}
			</button>
		`
	}
}

if (!customElements.get('ui-button')) {
	customElements.define('ui-button', UIButton)
}

export default UIButton
