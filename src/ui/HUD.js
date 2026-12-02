export function createHUD() {
  const root = document.createElement('div');

  root.className = 'hud';

  root.innerHTML = `
    <div class="top">
      <div class="label">VIDA</div>
      <div class="bar">
        <div class="hp"></div>
      </div>

      <div class="label">ENERGÍA</div>
      <div class="bar">
        <div class="energy"></div>
      </div>
    </div>

    <div class="story"></div>

    <div class="buttons">
      <button class="btn attack">ATAQUE</button>
      <button class="btn dodge">ESQUIVA</button>
      <button class="btn special">ESPECIAL</button>
      <button class="btn transform">TRANSFORMAR</button>
    </div>

    <div class="joystick">
      <div class="stick"></div>
    </div>
  `;

  document.body.appendChild(root);

  const story = root.querySelector('.story');

  return {
    root,

    show(message) {
      story.textContent = message;
      story.classList.add('show');

      clearTimeout(this.timer);

      this.timer = setTimeout(() => {
        story.classList.remove('show');
      }, 4000);
    },

    setHealth(value) {
      const hp = root.querySelector('.hp');
      hp.style.width = `${Math.max(0, Math.min(100, value))}%`;
    },

    setEnergy(value) {
      const energy = root.querySelector('.energy');
      energy.style.width = `${Math.max(0, Math.min(100, value))}%`;
    }
  };
}
