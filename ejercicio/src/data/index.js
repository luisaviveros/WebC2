import '../componentes/card/card.js';
import '../componentes/button/button.js'; 

class ItemList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    const container = document.createElement('div');
    container.innerHTML = `<h2>Datos curiosos de gatos 🐱</h2>`;

    for (let i = 0; i < 5; i++) {
      const res = await fetch('https://catfact.ninja/fact');
      const data = await res.json();

      const card = document.createElement('item-card');
      card.setAttribute('title', `Dato #${i + 1}`);
      card.setAttribute('body', data.fact);
      container.appendChild(card);
    }

    this.shadowRoot.appendChild(container);
  }
}

customElements.define('item-list', ItemList);
