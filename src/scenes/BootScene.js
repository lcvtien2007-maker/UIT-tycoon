/**
 * BootScene — Tạo toàn bộ assets bằng Phaser Graphics API
 * Không load file nào từ đĩa → game chạy offline hoàn toàn
 * Sau khi tạo xong → chuyển sang PreloadScene
 */
export class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  create() {
    this._generateTextures();
    this.scene.start('PreloadScene');
  }

  _generateTextures() {
    // --- Portrait textures (130×130) ---
    const portraits = {
      rector:       { bg: 0x1e3a5f, accent: 0x2563eb },  // Hiệu trưởng
      student:      { bg: 0x14532d, accent: 0x16a34a },  // Sinh viên
      ministry:     { bg: 0x450a0a, accent: 0xdc2626 },  // Bộ GD&ĐT
      faculty:      { bg: 0x3b0764, accent: 0x9333ea },  // Giảng viên
      executive:    { bg: 0x451a03, accent: 0xd97706 },  // Doanh nghiệp
      alumni:       { bg: 0x0c4a6e, accent: 0x0891b2 },  // Cựu sinh viên
      reporter:     { bg: 0x4c0519, accent: 0xbe123c },  // Báo chí
      whistleblower:{ bg: 0x1a2e05, accent: 0x65a30d },  // Người tố cáo
    };

    Object.entries(portraits).forEach(([key, { bg, accent }]) => {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      // Background
      g.fillStyle(bg, 1);
      g.fillRoundedRect(0, 0, 130, 130, 10);
      // Inner glow
      g.fillStyle(accent, 0.15);
      g.fillRoundedRect(4, 4, 122, 122, 8);
      // Head circle
      g.fillStyle(accent, 0.9);
      g.fillCircle(65, 52, 28);
      // Body silhouette
      g.fillStyle(accent, 0.5);
      g.fillEllipse(65, 108, 74, 44);
      // Highlight dot
      g.fillStyle(0xffffff, 0.15);
      g.fillCircle(50, 38, 8);

      g.generateTexture(key, 130, 130);
      g.destroy();
    });

    // --- UI button texture (generic rounded rect 200×44) ---
    const btnG = this.make.graphics({ x: 0, y: 0, add: false });
    btnG.fillStyle(0x1e293b, 1);
    btnG.fillRoundedRect(0, 0, 200, 44, 8);
    btnG.lineStyle(1, 0x334155, 1);
    btnG.strokeRoundedRect(0, 0, 200, 44, 8);
    btnG.generateTexture('btn_default', 200, 44);
    btnG.destroy();

    const btnHoverG = this.make.graphics({ x: 0, y: 0, add: false });
    btnHoverG.fillStyle(0x1e40af, 1);
    btnHoverG.fillRoundedRect(0, 0, 200, 44, 8);
    btnHoverG.lineStyle(1.5, 0x3b82f6, 1);
    btnHoverG.strokeRoundedRect(0, 0, 200, 44, 8);
    btnHoverG.generateTexture('btn_hover', 200, 44);
    btnHoverG.destroy();

    // --- Logo texture (320×80) ---
    const logoG = this.make.graphics({ x: 0, y: 0, add: false });
    // Background capsule
    logoG.fillStyle(0x00d4aa, 0.1);
    logoG.fillRoundedRect(0, 0, 320, 80, 12);
    logoG.lineStyle(1.5, 0x00d4aa, 0.4);
    logoG.strokeRoundedRect(0, 0, 320, 80, 12);
    // Accent bar top
    logoG.fillStyle(0x00d4aa, 0.6);
    logoG.fillRect(16, 0, 4, 80);
    logoG.generateTexture('logo_bg', 320, 80);
    logoG.destroy();

    // --- Particle dot ---
    const dotG = this.make.graphics({ x: 0, y: 0, add: false });
    dotG.fillStyle(0xffffff, 1);
    dotG.fillCircle(4, 4, 4);
    dotG.generateTexture('particle_dot', 8, 8);
    dotG.destroy();

    // --- Campus tile (38×38) ---
    const tileG = this.make.graphics({ x: 0, y: 0, add: false });
    tileG.fillStyle(0x0f172a, 1);
    tileG.fillRect(0, 0, 38, 38);
    tileG.lineStyle(0.5, 0x1e293b, 0.5);
    tileG.strokeRect(0, 0, 38, 38);
    tileG.generateTexture('campus_tile', 38, 38);
    tileG.destroy();
  }
}
