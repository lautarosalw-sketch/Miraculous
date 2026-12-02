export class CombatSystem {
  constructor() {
    this.cooldown = 0;
  }

  attack() {
    if (this.cooldown > 0) return;

    this.cooldown = 0.35;
    console.log('Marinette ataca');
  }

  update(dt) {
    if (this.cooldown > 0) {
      this.cooldown -= dt;
    }
  }
}
