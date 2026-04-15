import { GameState } from '../systems/GameState.js';

/**
 * EventScene — Visual Novel UI cho từng sự kiện
 * Launch mode: this.scene.launch('EventScene', { event, onComplete })
 */
export class EventScene extends Phaser.Scene {
  constructor() { super('EventScene'); }

  init(data) {
    this.event      = data.event;
    this.onComplete = data.onComplete;
    this.state      = GameState.getInstance();
    this._dialogIdx = 0;
    this._showingChoices = false;
  }

  create() {
    this.W = this.scale.width;
    this.H = this.scale.height;

    this._buildOverlay();
    this._buildCard();
    this._buildPortrait();
    this._buildDialogBox();

    // Start typewriter for first line
    this._showNextDialog();
  }

  _buildOverlay() {
    // Dimmed background overlay
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.6);
    overlay.fillRect(0, 0, this.W, this.H);
    overlay.setAlpha(0);
    this.tweens.add({ targets: overlay, alpha: 1, duration: 300 });
  }

  _buildCard() {
    const cW = 800, cH = 500;
    const cX = (this.W - cW) / 2;
    const cY = (this.H - cH) / 2;

    this._cardX = cX;
    this._cardY = cY;
    this._cardW = cW;
    this._cardH = cH;

    // Card background
    const card = this.add.graphics();
    card.fillStyle(0x0f172a, 0.98);
    card.fillRoundedRect(cX, cY, cW, cH, 16);
    card.lineStyle(1.5, 0x1d4ed8, 0.8);
    card.strokeRoundedRect(cX, cY, cW, cH, 16);

    // Top accent bar
    card.fillStyle(0x1d4ed8, 0.4);
    card.fillRoundedRect(cX, cY, cW, 48, { tl: 16, tr: 16, bl: 0, br: 0 });

    // Chapter badge
    const chBadge = this.add.graphics();
    chBadge.fillStyle(0x1e40af, 1);
    chBadge.fillRoundedRect(cX + 16, cY + 10, 120, 28, 6);

    this.add.text(cX + 76, cY + 24, `CHƯƠNG ${this.state.chapter}`, {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#93c5fd', fontStyle: 'bold', letterSpacing: 1,
    }).setOrigin(0.5);

    // Year
    this.add.text(cX + cW - 20, cY + 24, `${this.state.year}`, {
      fontSize: '18px', fontFamily: 'Georgia, serif',
      color: '#60a5fa', fontStyle: 'bold',
    }).setOrigin(1, 0.5);

    // Title
    this.add.text(cX + cW / 2, cY + 24, this.event.title, {
      fontSize: '16px', fontFamily: 'Georgia, serif',
      color: '#ffffff', fontStyle: 'bold',
    }).setOrigin(0.5);

    // Slide in animation
    card.setY(card.y + 40);
    this.tweens.add({ targets: card, y: card.y - 40, duration: 400, ease: 'Power2' });
  }

  _buildPortrait() {
    const px = this._cardX + 20;
    const py = this._cardY + 60;

    // Portrait box
    const portraitBg = this.add.graphics();
    portraitBg.fillStyle(0x1e293b, 1);
    portraitBg.fillRoundedRect(px, py, 130, 130, 10);
    portraitBg.lineStyle(1, 0x334155, 1);
    portraitBg.strokeRoundedRect(px, py, 130, 130, 10);

    // Speaker icon (placeholder)
    const colors = {
      rector:        0x2563eb, student:  0x16a34a,
      ministry:      0xdc2626, faculty:  0x9333ea,
      executive:     0xd97706, alumni:   0x0891b2,
      reporter:      0xbe123c, whistleblower: 0x65a30d,
    };
    const col = colors[this.event.portrait] || 0x374151;
    const inner = this.add.graphics();
    inner.fillStyle(col, 0.3);
    inner.fillRoundedRect(px + 4, py + 4, 122, 122, 8);
    inner.fillStyle(col, 0.8);
    inner.fillCircle(px + 65, py + 55, 30);
    inner.fillStyle(col, 0.4);
    inner.fillEllipse(px + 65, py + 105, 80, 40);

    // Name label below portrait
    const speakerNames = {
      rector:'Hiệu trưởng', student:'Sinh viên', ministry:'Bộ GD&ĐT',
      faculty:'Giảng viên', executive:'Doanh nghiệp', alumni:'Cựu sinh viên',
      reporter:'Báo chí', whistleblower:'Người tố cáo',
    };
    this.add.text(px + 65, py + 138, speakerNames[this.event.portrait] || '', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#6b7280',
    }).setOrigin(0.5, 0);
  }

  _buildDialogBox() {
    const dx = this._cardX + 170;
    const dy = this._cardY + 60;
    const dW = this._cardW - 190;
    const dH = 160;

    // Dialog background
    const dBg = this.add.graphics();
    dBg.fillStyle(0x1e293b, 0.5);
    dBg.fillRoundedRect(dx, dy, dW, dH, 8);

    // Dialog text
    this._dialogText = this.add.text(dx + 16, dy + 16, '', {
      fontSize: '14px', fontFamily: 'Arial, sans-serif',
      color: '#e2e8f0', wordWrap: { width: dW - 32 },
      lineSpacing: 6,
    });

    // Progress dots
    this._progressDots = [];
    const totalLines = this.event.dialogue.length;
    for (let i = 0; i < totalLines; i++) {
      const dot = this.add.circle(
        dx + dW - 20 - (totalLines - 1 - i) * 12,
        dy + dH - 14, 3, 0x334155
      );
      this._progressDots.push(dot);
    }

    // Continue indicator
    this._continueHint = this.add.text(dx + dW - 12, dy + dH - 8, '▼', {
      fontSize: '12px', color: '#3b82f6',
    }).setOrigin(1, 1).setAlpha(0);
    this.tweens.add({ targets: this._continueHint, alpha: 1, duration: 500, yoyo: true, repeat: -1 });

    // Click anywhere in dialog to advance
    this.add.zone(dx, dy, dW, dH)
      .setOrigin(0)
      .setInteractive()
      .on('pointerdown', () => {
        if (!this._typing) this._showNextDialog();
        else this._skipTypewriter();
      });

    this._dialogBox = { x: dx, y: dy, w: dW, h: dH };
  }

  _showNextDialog() {
    const lines = this.event.dialogue;

    // Update progress dots
    this._progressDots.forEach((dot, i) => {
      dot.setFillStyle(i === this._dialogIdx ? 0x3b82f6 : 0x334155);
    });

    if (this._dialogIdx >= lines.length) {
      // All dialog shown → show question or finish
      if (!this._showingChoices) {
        this._showingChoices = true;
        this._showQuestion();
      }
      return;
    }

    const line = lines[this._dialogIdx];
    this._dialogIdx++;
    this._typewriterText(line);
  }

  _typewriterText(text) {
    this._typing = true;
    this._dialogText.setText('');
    let i = 0;
    this._typeTimer = this.time.addEvent({
      delay: 28,
      repeat: text.length - 1,
      callback: () => {
        this._dialogText.setText(this._dialogText.text + text[i]);
        i++;
        if (i >= text.length) {
          this._typing = false;
        }
      },
    });
  }

  _skipTypewriter() {
    if (this._typeTimer) {
      this._typeTimer.remove();
      this._dialogText.setText(this.event.dialogue[this._dialogIdx - 1] || '');
      this._typing = false;
    }
  }

  _showQuestion() {
    const { x: cX, y: cY, w: cW } = this._dialogBox;
    const qY = this._cardY + 240;

    if (this.event.isNarrative) {
      // No choices — just show "Tiếp tục" button
      this._addChoiceButton(cX, qY + 20, cW, 0, {
        text: '[ Tiếp tục ]',
        subtext: '',
        effect: {},
      });
      return;
    }

    if (!this.event.question) {
      this._resolveChoice(0, {});
      return;
    }

    // Question text
    this.add.text(cX, qY, this.event.question, {
      fontSize: '14px', fontFamily: 'Georgia, serif',
      color: '#93c5fd', fontStyle: 'italic',
    });

    const choices = this.event.choices;
    choices.forEach((choice, i) => {
      this._addChoiceButton(cX, qY + 28 + i * 72, cW, i, choice);
    });
  }

  _addChoiceButton(x, y, w, index, choice) {
    const btnH = 62;
    const state = this.state;

    // Check condition
    let locked = false;
    if (choice.condition) {
      if (choice.condition.reputation && state.reputation < choice.condition.reputation) {
        locked = true;
      }
    }

    const bg = this.add.graphics();
    bg.fillStyle(locked ? 0x111827 : 0x1e293b, 1);
    bg.fillRoundedRect(x, y, w, btnH, 8);
    bg.lineStyle(1, locked ? 0x1f2937 : 0x334155, 1);
    bg.strokeRoundedRect(x, y, w, btnH, 8);

    // Choice number badge
    const numBg = this.add.graphics();
    numBg.fillStyle(locked ? 0x374151 : 0x1d4ed8, 1);
    numBg.fillCircle(x + 22, y + btnH / 2, 14);
    this.add.text(x + 22, y + btnH / 2, `${index + 1}`, {
      fontSize: '13px', fontFamily: 'Arial, sans-serif',
      color: locked ? '#6b7280' : '#ffffff', fontStyle: 'bold',
    }).setOrigin(0.5);

    // Choice text
    this.add.text(x + 46, y + 14, choice.text, {
      fontSize: '13px', fontFamily: 'Arial, sans-serif',
      color: locked ? '#4b5563' : '#e2e8f0', fontStyle: 'bold',
    });

    if (choice.subtext) {
      this.add.text(x + 46, y + 34, locked ? '🔒 Yêu cầu uy tín ≥ ' + (choice.condition?.reputation || '?') : choice.subtext, {
        fontSize: '11px', fontFamily: 'Arial, sans-serif',
        color: locked ? '#374151' : '#6b7280',
      });
    }

    if (!locked) {
      // Effect preview tags
      const effect = choice.effect;
      let previewX = x + w - 12;
      const tags = [];
      if (effect.budget > 0)     tags.push({ t: `+${effect.budget}tỷ`, c: '#34d399' });
      if (effect.budget < 0)     tags.push({ t: `${effect.budget}tỷ`, c: '#f87171' });
      if (effect.reputation > 0) tags.push({ t: `+${effect.reputation}⭐`, c: '#60a5fa' });
      if (effect.reputation < 0) tags.push({ t: `${effect.reputation}⭐`, c: '#f87171' });
      tags.reverse().forEach(tag => {
        const tw = this.add.text(previewX, y + btnH / 2, tag.t, {
          fontSize: '10px', fontFamily: 'monospace', color: tag.c,
        }).setOrigin(1, 0.5);
        previewX -= tw.width + 8;
      });

      // Interactive zone
      const zone = this.add.zone(x, y, w, btnH).setOrigin(0).setInteractive({ cursor: 'pointer' });
      zone.on('pointerover', () => {
        bg.clear();
        bg.fillStyle(0x1e40af, 0.7);
        bg.fillRoundedRect(x, y, w, btnH, 8);
        bg.lineStyle(1.5, 0x3b82f6, 1);
        bg.strokeRoundedRect(x, y, w, btnH, 8);
      });
      zone.on('pointerout', () => {
        bg.clear();
        bg.fillStyle(0x1e293b, 1);
        bg.fillRoundedRect(x, y, w, btnH, 8);
        bg.lineStyle(1, 0x334155, 1);
        bg.strokeRoundedRect(x, y, w, btnH, 8);
      });
      zone.on('pointerdown', () => {
        // Flash effect
        this.cameras.main.flash(150, 0, 64, 180, false);
        this._resolveChoice(index, choice.effect || {}, choice.flagSet);
      });
    }
  }

  _resolveChoice(index, effect, flagSet) {
    // Handle flagSet shorthand e.g. 'startingPath:academic'
    if (flagSet) {
      const [k, v] = flagSet.split(':');
      this.state[k] = v;
    }

    // Fade out and call completion
    this.tweens.add({
      targets: this.children.getAll(),
      alpha: 0,
      duration: 300,
      onComplete: () => {
        this.scene.stop();
        if (this.onComplete) this.onComplete(index, effect);
      },
    });
  }
}
