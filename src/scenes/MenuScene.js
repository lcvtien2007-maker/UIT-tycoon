import { GameState } from '../systems/GameState.js';

/**
 * MenuScene — Màn hình chính
 * - Nút "Chơi mới" → reset state → GameScene
 * - Nút "Tiếp tục" → load save từ localStorage → GameScene
 * - Nút "Hướng dẫn" → toggle panel hướng dẫn
 */
export class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
    this.W = this.scale.width;
    this.H = this.scale.height;

    this._buildBackground();
    this._buildHeader();
    this._buildButtons();
    this._buildFooter();
    this._buildGuidePanel();

    this.cameras.main.fadeIn(600, 0, 0, 0);
  }

  _buildBackground() {
    const W = this.W, H = this.H;
    const bg = this.add.graphics();

    // Deep space background
    bg.fillStyle(0x050509, 1);
    bg.fillRect(0, 0, W, H);

    // Grid lines
    bg.lineStyle(0.5, 0x0a0a12, 1);
    for (let x = 0; x < W; x += 60) bg.lineBetween(x, 0, x, H);
    for (let y = 0; y < H; y += 60) bg.lineBetween(0, y, W, y);

    // Radial glow centre-left (where campus art would be)
    for (let i = 6; i >= 1; i--) {
      bg.fillStyle(0x00d4aa, 0.012 * i);
      bg.fillCircle(W * 0.28, H * 0.55, 260 * i);
    }

    // Floating particles
    for (let i = 0; i < 50; i++) {
      const x = Phaser.Math.Between(0, W);
      const y = Phaser.Math.Between(0, H);
      const r = Phaser.Math.FloatBetween(0.5, 1.8);
      const alpha = Phaser.Math.FloatBetween(0.08, 0.35);
      const dot = this.add.circle(x, y, r, 0x00d4aa, alpha);
      this.tweens.add({
        targets: dot,
        alpha: { from: alpha, to: alpha * 0.2 },
        duration: Phaser.Math.Between(1500, 4000),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 3000),
      });
    }

    // --- Campus silhouette (procedural) ---
    this._drawCampusSilhouette();
  }

  _drawCampusSilhouette() {
    const ox = 80, oy = 260;
    const g = this.add.graphics();
    g.setAlpha(0.12);

    const buildings = [
      { x:0,   y:80,  w:120, h:100 },
      { x:140, y:30,  w:160, h:150 },
      { x:320, y:60,  w:100, h:120 },
      { x:0,   y:200, w:90,  h:80  },
      { x:110, y:200, w:130, h:80  },
      { x:260, y:200, w:80,  h:80  },
      { x:360, y:190, w:60,  h:90  },
    ];

    buildings.forEach(b => {
      g.fillStyle(0x00d4aa, 1);
      g.fillRect(ox + b.x, oy + b.y, b.w, b.h);
    });

    // Ground
    g.fillStyle(0x00d4aa, 0.3);
    g.fillRect(ox - 20, oy + 280, 460, 6);

    // Animate subtle float
    this.tweens.add({
      targets: g,
      y: -6, duration: 3000,
      yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
    });
  }

  _buildHeader() {
    const cx = this.W * 0.65;

    // Badge "2005 → 2025"
    const badge = this.add.graphics();
    badge.fillStyle(0x00d4aa, 0.08);
    badge.fillRoundedRect(cx - 80, 80, 160, 30, 6);
    badge.lineStyle(1, 0x00d4aa, 0.3);
    badge.strokeRoundedRect(cx - 80, 80, 160, 30, 6);

    this.add.text(cx, 95, '2005  →  2025', {
      fontSize: '12px', fontFamily: 'monospace',
      color: '#00d4aa', letterSpacing: 3,
    }).setOrigin(0.5);

    // Main title
    const title = this.add.text(cx, 165, 'UIT TYCOON', {
      fontSize: '64px', fontFamily: 'Georgia, serif',
      color: '#ffffff', fontStyle: 'bold',
      alpha: 0,
    }).setOrigin(0.5);

    // Subtitle
    const sub = this.add.text(cx, 232, '20th Anniversary Edition', {
      fontSize: '18px', fontFamily: 'Georgia, serif',
      color: '#00d4aa', fontStyle: 'italic',
      alpha: 0,
    }).setOrigin(0.5);

    // Divider
    const divLine = this.add.graphics();
    divLine.lineStyle(1, 0x1f2937, 1);
    divLine.lineBetween(cx - 180, 258, cx + 180, 258);

    // Description
    const desc = this.add.text(cx, 278, 'Đóng vai Hiệu trưởng UIT từ ngày đầu thành lập.\nMỗi quyết định định hình 20 năm lịch sử.', {
      fontSize: '13px', fontFamily: 'Arial, sans-serif',
      color: '#6b7280', align: 'center', lineSpacing: 6,
      alpha: 0,
    }).setOrigin(0.5, 0);

    // Animate in
    this.tweens.add({ targets: title, alpha: 1, y: { from: 180, to: 165 }, duration: 700, ease: 'Power2' });
    this.tweens.add({ targets: sub,   alpha: 1, duration: 600, delay: 300 });
    this.tweens.add({ targets: desc,  alpha: 1, duration: 600, delay: 500 });
  }

  _buildButtons() {
    const cx = this.W * 0.65;
    const hasSave = !!localStorage.getItem('uit_tycoon_save');

    const buttons = [
      {
        label: '▶  CHƠI MỚI',
        color: '#00d4aa',
        colorHex: 0x00d4aa,
        y: 370,
        action: () => {
          GameState.getInstance().reset();
          this._fadeToScene('GameScene');
        },
      },
      {
        label: hasSave ? '↺  TIẾP TỤC' : '↺  TIẾP TỤC  (chưa có lưu)',
        color: hasSave ? '#60a5fa' : '#374151',
        colorHex: hasSave ? 0x60a5fa : 0x374151,
        y: 428,
        disabled: !hasSave,
        action: () => {
          if (!hasSave) return;
          const state = GameState.getInstance();
          const save = localStorage.getItem('uit_tycoon_save');
          state.load(save);
          this._fadeToScene('GameScene');
        },
      },
      {
        label: '?  HƯỚNG DẪN',
        color: '#9ca3af',
        colorHex: 0x9ca3af,
        y: 486,
        action: () => this._toggleGuide(),
      },
    ];

    this._btnGraphics = [];

    buttons.forEach(({ label, color, colorHex, y, disabled, action }) => {
      const bW = 280, bH = 48;
      const bX = cx - bW / 2;

      const bg = this.add.graphics();
      this._drawBtn(bg, bX, y, bW, bH, disabled ? 0x0d1117 : 0x111827, disabled ? 0x1f2937 : 0x1f2937);

      const txt = this.add.text(cx, y + bH / 2, label, {
        fontSize: '14px', fontFamily: 'Arial, sans-serif',
        color: disabled ? '#374151' : color,
        fontStyle: 'bold', letterSpacing: 1,
      }).setOrigin(0.5);

      if (!disabled) {
        const zone = this.add.zone(bX, y, bW, bH).setOrigin(0).setInteractive({ cursor: 'pointer' });
        zone.on('pointerover', () => {
          this._drawBtn(bg, bX, y, bW, bH, 0x1e293b, colorHex, true);
          txt.setColor('#ffffff');
          this.tweens.add({ targets: txt, x: cx + 4, duration: 100 });
        });
        zone.on('pointerout', () => {
          this._drawBtn(bg, bX, y, bW, bH, 0x111827, 0x1f2937);
          txt.setColor(color);
          this.tweens.add({ targets: txt, x: cx, duration: 100 });
        });
        zone.on('pointerdown', () => {
          this.cameras.main.flash(120, 0, 80, 120, false);
          this.time.delayedCall(80, action);
        });
      }
    });
  }

  _drawBtn(g, x, y, w, h, fill, stroke, glow = false) {
    g.clear();
    if (glow) {
      g.fillStyle(stroke, 0.08);
      g.fillRoundedRect(x - 4, y - 4, w + 8, h + 8, 12);
    }
    g.fillStyle(fill, 1);
    g.fillRoundedRect(x, y, w, h, 8);
    g.lineStyle(1, stroke, 1);
    g.strokeRoundedRect(x, y, w, h, 8);
  }

  _buildFooter() {
    const W = this.W, H = this.H;

    // Ending count badge
    const endingsPanel = this.add.graphics();
    endingsPanel.fillStyle(0x111827, 0.7);
    endingsPanel.fillRoundedRect(W * 0.65 - 140, H - 80, 280, 48, 8);
    endingsPanel.lineStyle(1, 0x1f2937, 1);
    endingsPanel.strokeRoundedRect(W * 0.65 - 140, H - 80, 280, 48, 8);

    this.add.text(W * 0.65, H - 56, '6 kết thúc khác nhau  ·  15 sự kiện  ·  ~45 phút', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#4b5563', letterSpacing: 1,
    }).setOrigin(0.5);

    // TIGANE credit
    this.add.text(W - 16, H - 16, 'Made with ♥ by TIGANE Studio', {
      fontSize: '10px', fontFamily: 'Arial, sans-serif',
      color: '#1f2937',
    }).setOrigin(1, 1);
  }

  _buildGuidePanel() {
    const W = this.W, H = this.H;
    const pW = 520, pH = 420;
    const pX = (W - pW) / 2;
    const pY = (H - pH) / 2;

    this._guideContainer = this.add.container(0, 0).setVisible(false);

    // Backdrop
    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x000000, 0.65);
    backdrop.fillRect(0, 0, W, H);
    backdrop.setInteractive(new Phaser.Geom.Rectangle(0, 0, W, H), Phaser.Geom.Rectangle.Contains);
    backdrop.on('pointerdown', () => this._toggleGuide());

    // Panel
    const panel = this.add.graphics();
    panel.fillStyle(0x0f172a, 0.98);
    panel.fillRoundedRect(pX, pY, pW, pH, 16);
    panel.lineStyle(1.5, 0x1d4ed8, 0.7);
    panel.strokeRoundedRect(pX, pY, pW, pH, 16);
    panel.fillStyle(0x1d4ed8, 0.2);
    panel.fillRoundedRect(pX, pY, pW, 44, { tl: 16, tr: 16, bl: 0, br: 0 });

    const panelTitle = this.add.text(pX + pW / 2, pY + 22, 'HƯỚNG DẪN CHƠI', {
      fontSize: '13px', fontFamily: 'Arial, sans-serif',
      color: '#93c5fd', fontStyle: 'bold', letterSpacing: 2,
    }).setOrigin(0.5);

    const closeBtn = this.add.text(pX + pW - 20, pY + 22, '✕', {
      fontSize: '16px', fontFamily: 'Arial, sans-serif',
      color: '#374151',
    }).setOrigin(1, 0.5).setInteractive({ cursor: 'pointer' });
    closeBtn.on('pointerover', () => closeBtn.setColor('#ef4444'));
    closeBtn.on('pointerout', () => closeBtn.setColor('#374151'));
    closeBtn.on('pointerdown', () => this._toggleGuide());

    const guide = [
      '🎓  Bạn là Hiệu trưởng UIT từ năm 2005 đến 2025.',
      '',
      '📊  Theo dõi 5 chỉ số:',
      '     💰 Ngân sách · ⭐ Uy tín · 😊 Hạnh phúc SV',
      '     👥 Sinh viên · 👨‍🏫 Giảng viên',
      '',
      '🧭  Mỗi năm xuất hiện 1 sự kiện. Đọc đối thoại,',
      '     chọn phương án phù hợp với tầm nhìn của bạn.',
      '',
      '🔮  Ẩn sau mỗi lựa chọn là hệ thống Karma:',
      '     academic · community · partner · integrity · global',
      '     Karma tích lũy sẽ quyết định kết thúc nào bạn đạt được.',
      '',
      '💾  Nhớ nhấn [ LƯU ] trong game để lưu tiến trình.',
      '',
      '🏁  6 kết thúc — mỗi lần chơi là một câu chuyện khác.',
    ].join('\n');

    const guideTxt = this.add.text(pX + 28, pY + 60, guide, {
      fontSize: '13px', fontFamily: 'Arial, sans-serif',
      color: '#94a3b8', lineSpacing: 5,
      wordWrap: { width: pW - 56 },
    });

    this._guideContainer.add([backdrop, panel, panelTitle, closeBtn, guideTxt]);
  }

  _toggleGuide() {
    const visible = this._guideContainer.visible;
    this._guideContainer.setVisible(!visible);
    if (!visible) {
      this._guideContainer.setAlpha(0);
      this.tweens.add({ targets: this._guideContainer, alpha: 1, duration: 200 });
    }
  }

  _fadeToScene(key) {
    this.cameras.main.fadeOut(400, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(key));
  }
}
