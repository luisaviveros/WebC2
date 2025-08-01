export class ItemCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.favorited = false;
  }

  connectedCallback() {
    const title = this.getAttribute('title') || 'Sin título';
    const body = this.getAttribute('body') || '';
    this.render(title, body);
  }

  render(title, body) {
    this.shadowRoot.innerHTML = `
      <style>
        .card {
          border: 1px solid #ccc;
          padding: 1em;
          margin: 0.5em;
          border-radius: 8px;
          background: #fff;
        }
        button {
          margin-top: 0.5em;
          cursor: pointer;
        }
      </style>
      <div class="card">
        <h3>${title}</h3>
        <p>${body}</p>
        <button id="favBtn">${this.favorited ? '❤️ Favorito' : '🤍 Marcar favorito'}</button>
      </div>
    `;

    this.shadowRoot.querySelector('#favBtn').addEventListener('click', () => {
      this.favorited = !this.favorited;
      this.render(title, body);
    });
  }
}

customElements.define('item-card', ItemCard);
