import { ENDINGS } from '../data/events.js';
import { GameState } from '../systems/GameState.js';

export class EndingScene extends Phaser.Scene {
  constructor() { super('EndingScene'); }

  init(data) {
    this.endingKey = data.ending || 'struggling';
  }

  create() {
    this.W = this.scale.width;
    this.H = this.scale.height;

    const ending = ENDINGS[this.endingKey] || ENDINGS['struggling'];
    const state = GameState.getInstance();

    this._buildBackground(ending.color);
    this._buildEndingContent(ending, state);
    this._buildStats(state);
    this._buildButtons();
  }

  _buildBackground(color) {
    const bg = this.add.graphics();
    bg.fillStyle(0x050509, 1);
    bg.fillRect(0, 0, this.W, this.H);

    // Radial glow
    for (let i = 5; i >= 1; i--) {
      bg.fillStyle(color, 0.02 * i);
      bg.fillCircle(this.W / 2, this.H / 3, 300 * i);
    }

    // Particle trail
    for (let i = 0; i < 60; i++) {
      const x = Phaser.Math.Between(0, this.W);
      const y = Phaser.Math.Between(0, this.H);
      const r = Phaser.Math.FloatBetween(0.5, 2);
      const dot = this.add.circle(x, y, r, color, Phaser.Math.FloatBetween(0.1, 0.5));
      this.tweens.add({
        targets: dot, y: y - Phaser.Math.Between(20, 60), alpha: 0,
        duration: Phaser.Math.Between(2000, 5000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 4000),
        onRepeat: () => { dot.x = Phaser.Math.Between(0, this.W); dot.y = Phaser.Math.Between(this.H * 0.5, this.H); dot.alpha = 0.4; },
      });
    }
  }

  _buildEndingContent(ending, state) {
    // "20 NĂM" badge
    const badgeBg = this.add.graphics();
    badgeBg.fillStyle(ending.color, 0.15);
    badgeBg.fillRoundedRect(this.W / 2 - 70, 48, 140, 36, 8);
    badgeBg.lineStyle(1, ending.color, 0.5);
    badgeBg.strokeRoundedRect(this.W / 2 - 70, 48, 140, 36, 8);

    this.add.text(this.W / 2, 66, '2005 → 2025 · 20 NĂM', {
      fontSize: '12px', fontFamily: 'monospace',
      color: `#${ending.color.toString(16).padStart(6, '0')}`,
      letterSpacing: 2,
    }).setOrigin(0.5);

    // Ending title
    const titleText = this.add.text(this.W / 2, 130, ending.title, {
      fontSize: '48px', fontFamily: 'Georgia, serif',
      color: '#ffffff', fontStyle: 'bold',
      alpha: 0,
    }).setOrigin(0.5);

    // Subtitle
    const subText = this.add.text(this.W / 2, 186, ending.subtitle, {
      fontSize: '16px', fontFamily: 'Arial, sans-serif',
      color: '#94a3b8', alpha: 0,
    }).setOrigin(0.5);

    // Divider
    const div = this.add.graphics();
    div.lineStyle(1, ending.color, 0.3);
    div.lineBetween(this.W / 2 - 200, 215, this.W / 2 + 200, 215);

    // Ending story text
    const storyText = this.add.text(this.W / 2, 240, ending.text, {
      fontSize: '14px', fontFamily: 'Arial, sans-serif',
      color: '#cbd5e1', lineSpacing: 8,
      wordWrap: { width: 680 },
      align: 'center',
      alpha: 0,
    }).setOrigin(0.5, 0);

    // Animate in
    this.tweens.add({ targets: titleText, alpha: 1, y: 120, duration: 800, delay: 300, ease: 'Power2' });
    this.tweens.add({ targets: subText, alpha: 1, duration: 600, delay: 700 });
    this.tweens.add({ targets: storyText, alpha: 1, duration: 1000, delay: 1200 });
  }

  _buildStats(state) {
    const sy = this.H - 180;
    const items = [
      { label: 'Uy tín cuối',   value: `${state.reputation}/100`, color: '#60a5fa' },
      { label: 'Hạnh phúc SV', value: `${state.happiness}/100`,  color: '#34d399' },
      { label: 'Sinh viên',     value: `${state.students.toLocaleString('vi-VN')}`, color: '#a78bfa' },
      { label: 'Giảng viên',    value: `${state.faculty}`,         color: '#f87171' },
    ];

    const totalW = items.length * 160;
    const startX = (this.W - totalW) / 2;

    items.forEach((item, i) => {
      const x = startX + i * 160 + 80;
      const bg = this.add.graphics();
      bg.fillStyle(0x111827, 0.7);
      bg.fillRoundedRect(x - 70, sy, 140, 80, 8);
      bg.lineStyle(1, 0x1f2937, 1);
      bg.strokeRoundedRect(x - 70, sy, 140, 80, 8);

      this.add.text(x, sy + 20, item.label, {
        fontSize: '11px', fontFamily: 'Arial, sans-serif', color: '#6b7280',
      }).setOrigin(0.5);
      this.add.text(x, sy + 50, item.value, {
        fontSize: '22px', fontFamily: 'Georgia, serif',
        color: item.color, fontStyle: 'bold',
      }).setOrigin(0.5);
    });
  }

  _buildButtons() {
    const by = this.H - 70;

    const buttons = [
      { label: 'CHƠI LẠI', x: this.W / 2 - 100, action: () => {
        GameState.getInstance().reset();
        this.cameras.main.fadeOut(400, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('MenuScene'));
      }},
      { label: 'MENU CHÍNH', x: this.W / 2 + 100, action: () => {
        this.cameras.main.fadeOut(400, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('MenuScene'));
      }},
    ];

    buttons.forEach(({ label, x, action }) => {
      const bg = this.add.graphics();
      bg.fillStyle(0x1e293b, 1);
      bg.fillRoundedRect(x - 90, by - 18, 180, 36, 8);
      bg.lineStyle(1, 0x334155, 1);
      bg.strokeRoundedRect(x - 90, by - 18, 180, 36, 8);

      const txt = this.add.text(x, by, label, {
        fontSize: '13px', fontFamily: 'Arial, sans-serif',
        color: '#94a3b8', fontStyle: 'bold', letterSpacing: 2,
      }).setOrigin(0.5);

      const zone = this.add.zone(x - 90, by - 18, 180, 36)
        .setOrigin(0).setInteractive({ cursor: 'pointer' });
      zone.on('pointerover', () => { bg.clear(); bg.fillStyle(0x1e40af, 1); bg.fillRoundedRect(x - 90, by - 18, 180, 36, 8); txt.setColor('#ffffff'); });
      zone.on('pointerout', () => { bg.clear(); bg.fillStyle(0x1e293b, 1); bg.fillRoundedRect(x - 90, by - 18, 180, 36, 8); txt.setColor('#94a3b8'); });
      zone.on('pointerdown', action);
    });
  }
}
