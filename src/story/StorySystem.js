export class StorySystem {
  constructor(hud) {
    this.hud = hud;
    this.started = false;
  }

  start() {
    if (this.started) return;

    this.started = true;

    this.show(
      'París necesita una nueva heroína. ¿Estás lista, Marinette?'
    );
  }

  show(message) {
    if (this.hud && this.hud.show) {
      this.hud.show(message);
    }
  }

  choice(options) {
    return options[0];
  }
}
