import { LitElement, html, css } from 'lit'

class UIAlert extends LitElement {
	static properties = {
		variant: { type: String, reflect: true },
		open: { type: Boolean }
	}

	constructor() {
		super()
		this.variant = 'info'
		this.open = true
	}

	static styles = css`
    :host {
      display: block;
      padding: var(--pa-md);
      border-radius: var(--ra-md);
      background: var(--ba);
      color: var(--co-on);
      border: 1px solid var(--co);
    }

    :host([variant="success"]) {
      --co: var(--co-success);
      --co-on: white;
    }

    :host([variant="warn"]) {
      --co: var(--co-warn);
      --co-on: black;
    }

    :host([variant="error"]) {
      --co: var(--co-danger);
      --co-on: white;
    }
  `

	render() {
		return this.open ? html`<slot></slot>` : ''
	}
}

if (!customElements.get('ui-alert')) {
	customElements.define('ui-alert', UIAlert)
}

export default UIAlert
