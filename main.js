
class TotoGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = `
      .toto-generator {
        background-color: var(--card-background-color, #ffffff);
        border-radius: 12px;
        box-shadow: 0 4px 12px var(--shadow-color, rgba(0, 0, 0, 0.1));
        padding: 24px;
        text-align: center;
        max-width: 400px;
        width: 100%;
      }

      h1 {
        color: var(--primary-color, #4CAF50);
        font-size: 2em;
        margin-bottom: 20px;
      }

      button {
        background-color: var(--primary-color, #4CAF50);
        color: white;
        border: none;
        padding: 12px 24px;
        font-size: 1em;
        border-radius: 8px;
        cursor: pointer;
        transition: background-color 0.3s;
      }

      button:hover {
        background-color: var(--primary-hover-color, #45a049);
      }

      .results {
        margin-top: 20px;
        text-align: left;
      }

      .result-item {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid #eee;
      }

      .result-item:last-child {
        border-bottom: none;
      }

      .match {
        font-weight: bold;
      }

      .outcome {
        color: var(--primary-color, #4CAF50);
        font-weight: bold;
      }
    `;

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'toto-generator');

    const title = document.createElement('h1');
    title.textContent = 'Random Toto Generator';

    const generateButton = document.createElement('button');
    generateButton.textContent = 'Generate';

    const resultsContainer = document.createElement('div');
    resultsContainer.setAttribute('class', 'results');

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(title);
    wrapper.appendChild(generateButton);
    wrapper.appendChild(resultsContainer);

    generateButton.addEventListener('click', () => {
      this.generateToto(resultsContainer);
    });
  }

  generateToto(resultsContainer) {
    resultsContainer.innerHTML = '';
    const outcomes = ['1', 'X', '2'];

    for (let i = 1; i <= 13; i++) {
      const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)];

      const resultItem = document.createElement('div');
      resultItem.setAttribute('class', 'result-item');

      const match = document.createElement('span');
      match.setAttribute('class', 'match');
      match.textContent = `Match ${i}`;

      const outcome = document.createElement('span');
      outcome.setAttribute('class', 'outcome');
      outcome.textContent = randomOutcome;

      resultItem.appendChild(match);
      resultItem.appendChild(outcome);
      resultsContainer.appendChild(resultItem);
    }
  }
}

customElements.define('toto-generator', TotoGenerator);
