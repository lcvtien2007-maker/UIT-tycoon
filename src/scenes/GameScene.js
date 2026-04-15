import { GameState }  from '../systems/GameState.js';
import { EVENTS }     from '../data/events.js';

const CHAPTER_NAMES = {
  1: 'Những viên gạch đầu tiên',
  2: 'Thời kỳ bùng nổ',
  3: 'Thập kỷ trưởng thành',
  4: 'Cơn bão & Thử thách',
  5: 'Về đích',
};

export class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }

  create() {
    this.state = GameState.getInstance();
    this.W = this.scale.width;
    this.H = this.scale.height;

    this._buildBackground();
    this._buildTopBar();
    this._buildStatPanel();
    this._buildCampusPanel();
    this._buildEventQueuePanel();

    // Trigger prologue or first event
    this.time.delayedCall(500, () => this._triggerNextEvent());
  }

  _buildBackground() {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a0f, 1);
    bg.fillRect(0, 0, this.W, this.H);

    // Subtle grid
    bg.lineStyle(0.5, 0x0f172a, 1);
    for (let x = 0; x < this.W; x += 40) bg.lineBetween(x, 0, x, this.H);
    for (let y = 0; y < this.H; y += 40) bg.lineBetween(0, y, this.W, y);
  }

  _buildTopBar() {
    const bg = this.add.graphics();
    bg.fillStyle(0x111827, 0.95);
    bg.fillRect(0, 0, this.W, 56);
    bg.lineStyle(1, 0x1f2937, 1);
    bg.lineBetween(0, 56, this.W, 56);

    // Logo
    this.add.text(20, 28, 'UIT TYCOON', {
      fontSize: '18px', fontFamily: 'Georgia, serif',
      color: '#00d4aa', fontStyle: 'bold',
    }).setOrigin(0, 0.5);

    // Year display
    this.yearText = this.add.text(this.W / 2, 28, `Năm ${this.state.year}`, {
      fontSize: '20px', fontFamily: 'Georgia, serif',
      color: '#ffffff', fontStyle: 'bold',
    }).setOrigin(0.5);

    // Chapter
    this.chapterText = this.add.text(this.W / 2, 12, '', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#6b7280', letterSpacing: 1,
    }).setOrigin(0.5);

    // Save button
    const saveBtn = this.add.text(this.W - 20, 28, '[ LƯU ]', {
      fontSize: '12px', fontFamily: 'monospace',
      color: '#374151',
    }).setOrigin(1, 0.5).setInteractive({ cursor: 'pointer' });
    saveBtn.on('pointerover', () => saveBtn.setColor('#00d4aa'));
    saveBtn.on('pointerout', () => saveBtn.setColor('#374151'));
    saveBtn.on('pointerdown', () => {
      localStorage.setItem('uit_tycoon_save', this.state.serialize());
      saveBtn.setText('[ ĐÃ LƯU ✓ ]').setColor('#16a34a');
      this.time.delayedCall(1500, () => saveBtn.setText('[ LƯU ]').setColor('#374151'));
    });
  }

  _buildStatPanel() {
    // Left panel: stats
    const px = 20, py = 72;
    const panelW = 280, panelH = 580;

    const bg = this.add.graphics();
    bg.fillStyle(0x111827, 0.8);
    bg.fillRoundedRect(px, py, panelW, panelH, 10);
    bg.lineStyle(1, 0x1f2937, 1);
    bg.strokeRoundedRect(px, py, panelW, panelH, 10);

    this.add.text(px + 16, py + 16, 'THỐNG KÊ TRƯỜNG', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#4b5563', letterSpacing: 2,
    });

    this._statTexts = {};
    const stats = [
      { key: 'budget',     label: '💰 Ngân sách',  unit: ' tỷ',   color: '#fbbf24', bar: false },
      { key: 'reputation', label: '⭐ Uy tín',       unit: '/100',  color: '#60a5fa', bar: true  },
      { key: 'happiness',  label: '😊 Hạnh phúc SV', unit: '/100',  color: '#34d399', bar: true  },
      { key: 'students',   label: '👥 Sinh viên',    unit: ' SV',   color: '#a78bfa', bar: false },
      { key: 'faculty',    label: '👨‍🏫 Giảng viên',   unit: ' GV',   color: '#f87171', bar: false },
    ];

    let yy = py + 48;
    stats.forEach(({ key, label, unit, color, bar }) => {
      this.add.text(px + 16, yy, label, {
        fontSize: '12px', fontFamily: 'Arial, sans-serif', color: '#9ca3af',
      });

      const valText = this.add.text(px + panelW - 16, yy, '', {
        fontSize: '13px', fontFamily: 'monospace', color,
      }).setOrigin(1, 0);
      this._statTexts[key] = valText;

      if (bar) {
        const barBg = this.add.graphics();
        barBg.fillStyle(0x1f2937, 1);
        barBg.fillRoundedRect(px + 16, yy + 20, panelW - 32, 6, 3);

        const barFill = this.add.graphics();
        this._statTexts[`${key}_bar`] = barFill;
        this._statTexts[`${key}_barColor`] = parseInt(color.replace('#',''), 16);
        this._statTexts[`${key}_barBg`] = { x: px + 16, y: yy + 20, w: panelW - 32 };
        yy += 46;
      } else {
        yy += 36;
      }
    });

    // Chapter info
    yy += 10;
    const chDivider = this.add.graphics();
    chDivider.lineStyle(1, 0x1f2937, 1);
    chDivider.lineBetween(px + 16, yy, px + panelW - 16, yy);

    this.chapterInfoText = this.add.text(px + 16, yy + 12, '', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#6b7280', wordWrap: { width: panelW - 32 },
    });

    // Turn progress bar
    this.add.text(px + 16, py + panelH - 50, 'TIẾN TRÌNH 20 NĂM', {
      fontSize: '10px', fontFamily: 'Arial, sans-serif', color: '#374151', letterSpacing: 1,
    });
    const turnBg = this.add.graphics();
    turnBg.fillStyle(0x1f2937, 1);
    turnBg.fillRoundedRect(px + 16, py + panelH - 30, panelW - 32, 10, 5);
    this._turnBarFill = this.add.graphics();
    this._turnBarProps = { x: px + 16, y: py + panelH - 30, w: panelW - 32 };

    this._updateStats();
  }

  _buildCampusPanel() {
    const px = 320, py = 72;
    const panelW = 620, panelH = 580;

    const bg = this.add.graphics();
    bg.fillStyle(0x0f172a, 0.9);
    bg.fillRoundedRect(px, py, panelW, panelH, 10);
    bg.lineStyle(1, 0x1e293b, 1);
    bg.strokeRoundedRect(px, py, panelW, panelH, 10);

    this.add.text(px + 16, py + 16, 'CAMPUS MAP', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#4b5563', letterSpacing: 2,
    });

    // Draw campus buildings
    this._campusGraphics = this.add.graphics();
    this._drawCampus();

    // Event log (right side of campus)
    this._buildEventLog(px, py, panelW, panelH);
  }

  _drawCampus() {
    const g = this._campusGraphics;
    const state = this.state;
    const ox = 336, oy = 100;

    g.clear();

    // Ground
    g.fillStyle(0x0f172a, 1);
    g.fillRect(ox, oy, 380, 380);

    // Grid
    g.lineStyle(0.5, 0x1e293b, 0.6);
    for (let x = 0; x <= 380; x += 38) g.lineBetween(ox+x, oy, ox+x, oy+380);
    for (let y = 0; y <= 380; y += 38) g.lineBetween(ox, oy+y, ox+380, oy+y);

    // Buildings — unlock based on turn
    const buildings = [
      { x:10, y:10, w:100, h:70, color: 0x1e3a5f, name:'Tòa A1', turn:1 },
      { x:160, y:10, w:130, h:80, color: 0x1e3a5f, name:'Tòa A2', turn:1 },
      { x:10, y:120, w:120, h:80, color: 0x14532d, name:'Phòng Lab', turn: state.flags.hasPartnerLab ? 1 : 5 },
      { x:180, y:120, w:100, h:70, color: 0x1e3a5f, name:'Thư viện', turn:3 },
      { x:10, y:240, w:100, h:70, color: 0x78350f, name:'Sân thể thao', turn:6 },
      { x:150, y:230, w:120, h:80, color: 0x3b1a6e, name:'Ký túc xá', turn:8 },
      { x:300, y:10, w:70, h:60, color: 0x1c1917, name:'Admin', turn:1 },
      { x:300, y:120, w:75, h:75, color: 0x0c4a6e, name:'R&D Lab', turn:12 },
      { x:290, y:240, w:85, h:80, color: 0x1e1b4b, name:'Innovation Hub', turn:15 },
    ];

    buildings.forEach(b => {
      const unlocked = state.turn >= b.turn;
      g.fillStyle(unlocked ? b.color : 0x111827, unlocked ? 0.85 : 0.3);
      g.fillRoundedRect(ox + b.x, oy + b.y, b.w, b.h, 4);

      if (unlocked) {
        g.lineStyle(1, b.color + 0x1a1a1a, 0.8);
        g.strokeRoundedRect(ox + b.x, oy + b.y, b.w, b.h, 4);
        // Roof accent
        g.lineStyle(2, b.color + 0x303030, 1);
        g.lineBetween(ox+b.x+6, oy+b.y+4, ox+b.x+b.w-6, oy+b.y+4);
      }
    });

    // Year marker
    g.lineStyle(2, 0x00d4aa, 0.3);
    g.strokeCircle(ox + 190, oy + 190, 20);
    g.fillStyle(0x00d4aa, 0.1);
    g.fillCircle(ox + 190, oy + 190, 20);
  }

  _buildEventLog(px, py, panelW, panelH) {
    const logX = px + 16;
    const logY = py + panelH - 180;
    const logW = panelW - 32;

    this.add.text(logX, logY, 'NHẬT KÝ SỰ KIỆN', {
      fontSize: '10px', fontFamily: 'Arial, sans-serif',
      color: '#374151', letterSpacing: 2,
    });

    const divider = this.add.graphics();
    divider.lineStyle(1, 0x1f2937, 1);
    divider.lineBetween(logX, logY + 18, logX + logW, logY + 18);

    this._logTexts = [];
    for (let i = 0; i < 4; i++) {
      this._logTexts.push(this.add.text(logX, logY + 28 + i * 28, '', {
        fontSize: '12px', fontFamily: 'Arial, sans-serif',
        color: '#4b5563', wordWrap: { width: logW },
      }));
    }
    this._logEntries = [];
  }

  _buildEventQueuePanel() {
    // Bottom bar showing upcoming events
    const bx = 20, by = this.H - 64;
    const bg = this.add.graphics();
    bg.fillStyle(0x111827, 0.6);
    bg.fillRect(bx, by, this.W - 40, 44);
    bg.lineStyle(1, 0x1f2937, 1);
    bg.strokeRect(bx, by, this.W - 40, 44);

    this.add.text(bx + 12, by + 22, 'TIẾN ĐỘ:', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#4b5563', letterSpacing: 1,
    }).setOrigin(0, 0.5);

    // Year dots
    this._yearDots = [];
    for (let i = 0; i < 20; i++) {
      const dotX = bx + 100 + i * 56;
      const dotY = by + 22;
      const circle = this.add.circle(dotX, dotY, 5, 0x1f2937);
      circle.setStrokeStyle(1, 0x374151);
      this._yearDots.push(circle);

      this.add.text(dotX, dotY + 14, `${2005 + i}`, {
        fontSize: '8px', fontFamily: 'monospace', color: '#374151',
      }).setOrigin(0.5);
    }
    this._updateYearDots();
  }

  _updateStats() {
    const s = this.state;
    const fmt = (n) => n.toLocaleString('vi-VN');

    this._statTexts['budget'].setText(`${fmt(s.budget)} tỷ`);
    this._statTexts['students'].setText(`${fmt(s.students)} SV`);
    this._statTexts['faculty'].setText(`${s.faculty} GV`);
    this._statTexts['reputation'].setText(`${s.reputation}/100`);
    this._statTexts['happiness'].setText(`${s.happiness}/100`);

    // Update bars
    ['reputation', 'happiness'].forEach(key => {
      const fill = this._statTexts[`${key}_bar`];
      const props = this._statTexts[`${key}_barBg`];
      const color = this._statTexts[`${key}_barColor`];
      const pct = Math.max(0, Math.min(1, s[key] / 100));
      fill.clear();
      fill.fillStyle(color, 0.8);
      fill.fillRoundedRect(props.x, props.y, props.w * pct, 6, 3);
    });

    // Turn progress bar
    const tp = this._turnBarFill;
    const tProps = this._turnBarProps;
    const tPct = Math.max(0, Math.min(1, (s.turn - 1) / 20));
    tp.clear();
    tp.fillStyle(0x00d4aa, 0.7);
    tp.fillRoundedRect(tProps.x, tProps.y, tProps.w * tPct, 10, 5);

    // Chapter info
    if (this.chapterInfoText) {
      this.chapterInfoText.setText(`Chương ${s.chapter}: ${CHAPTER_NAMES[s.chapter] || ''}`);
    }

    // Year / chapter header
    if (this.yearText) this.yearText.setText(`Năm ${s.year}`);
    if (this.chapterText) {
      this.chapterText.setText(`CHƯƠNG ${s.chapter} — ${(CHAPTER_NAMES[s.chapter] || '').toUpperCase()}`);
    }

    // Redraw campus
    if (this._campusGraphics) this._drawCampus();

    // Update year dots
    this._updateYearDots();
  }

  _updateYearDots() {
    if (!this._yearDots) return;
    this._yearDots.forEach((dot, i) => {
      const turn = i + 1;
      if (turn < this.state.turn) {
        dot.setFillStyle(0x00d4aa).setStrokeStyle(1, 0x00d4aa);
      } else if (turn === this.state.turn) {
        dot.setFillStyle(0xfbbf24).setStrokeStyle(2, 0xfbbf24);
        this.tweens.add({ targets: dot, scaleX: 1.4, scaleY: 1.4, duration: 500, yoyo: true, repeat: -1 });
      } else {
        dot.setFillStyle(0x1f2937).setStrokeStyle(1, 0x374151);
      }
    });
  }

  _addLog(text) {
    this._logEntries.unshift(text);
    if (this._logEntries.length > 4) this._logEntries.pop();
    this._logTexts.forEach((t, i) => {
      t.setText(this._logEntries[i] || '');
      t.setAlpha(1 - i * 0.2);
    });
  }

  _triggerNextEvent() {
    const s = this.state;

    // Check if game over
    if (s.turn > 20) {
      this.time.delayedCall(1000, () => {
        const ending = s.calculateEnding();
        this.scene.start('EndingScene', { ending });
      });
      return;
    }

    // Find relevant events for current chapter/year
    const pending = EVENTS.filter(e => {
      if (s.decisions.find(d => d.eventId === e.id)) return false; // already done
      if (e.chapter === 0) return s.turn === 1; // prologue only first turn
      return e.chapter === s.chapter && e.year === s.year;
    });

    if (pending.length > 0) {
      const event = pending[0];
      this.cameras.main.fadeOut(200, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.launch('EventScene', {
          event,
          onComplete: (choiceIndex, effect) => {
            s.applyEffect(effect);
            s.decisions.push({ eventId: event.id, choiceIndex, year: s.year });
            this._addLog(`${s.year}: ${event.title} → Lựa chọn ${choiceIndex + 1}`);
            this._updateStats();
            this.cameras.main.fadeIn(300, 0, 0, 0);
            // Continue to next turn after a moment
            this.time.delayedCall(800, () => this._nextTurn());
          },
        });
        this.cameras.main.fadeIn(300, 0, 0, 0);
      });
    } else {
      // No event this year — just advance
      this.time.delayedCall(500, () => this._nextTurn());
    }
  }

  _nextTurn() {
    const s = this.state;

    // Apply passive yearly changes
    s.budget      += Math.floor(s.students * 0.8);    // tuition income
    s.budget      -= s.faculty * 150;                  // faculty salaries
    s.reputation  = Phaser.Math.Clamp(s.reputation + (s.karma.academic > 0 ? 1 : -1), 0, 100);
    s.happiness   = Phaser.Math.Clamp(s.happiness + (s.karma.community > 0 ? 1 : -1), 0, 100);

    // Narrative transition text
    const notif = this.add.text(this.W / 2, this.H / 2, `${s.year} → ${s.year + 1}`, {
      fontSize: '32px', fontFamily: 'Georgia, serif',
      color: '#ffffff', alpha: 0,
    }).setOrigin(0.5);

    this.tweens.add({
      targets: notif,
      alpha: { from: 0, to: 0.6 },
      y: { from: this.H / 2 + 10, to: this.H / 2 - 10 },
      duration: 400,
      yoyo: true,
      hold: 400,
      onComplete: () => {
        notif.destroy();
        s.nextTurn();
        this._updateStats();
        this._triggerNextEvent();
      },
    });
  }
}
