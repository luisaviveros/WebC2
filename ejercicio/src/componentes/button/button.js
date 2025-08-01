export class FavoriteButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.favorited = false;
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector('button').addEventListener('click', () => {
      this.favorited = !this.favorited;
      this.render();
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <button>${this.favorited ? '❤️ Favorito' : '🤍 Marcar favorito'}</button>
    `;
  }
}

customElements.define('fav-button', FavoriteButton);
