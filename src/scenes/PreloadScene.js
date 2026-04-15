/**
 * PreloadScene — Màn hình loading + transition sang MenuScene
 * Vì toàn bộ assets được tạo trong BootScene bằng Graphics API,
 * scene này chỉ cần hiển thị loading bar đẹp rồi chuyển scene.
 */
export class PreloadScene extends Phaser.Scene {
  constructor() { super('PreloadScene'); }

  preload() {
    // Không có file nào cần load — assets 100% procedural
    // Nếu sau này thêm audio / spritesheet thì load ở đây
  }

  create() {
    const W = this.scale.width;
    const H = this.scale.height;

    // --- Background ---
    const bg = this.add.graphics();
    bg.fillStyle(0x050509, 1);
    bg.fillRect(0, 0, W, H);

    // Subtle scanlines
    bg.lineStyle(0.4, 0x0a0a12, 1);
    for (let y = 0; y < H; y += 4) bg.lineBetween(0, y, W, y);

    // --- Animated logo ---
    const logoGroup = this.add.container(W / 2, H / 2 - 60);

    const titleTxt = this.add.text(0, 0, 'UIT TYCOON', {
      fontSize: '52px', fontFamily: 'Georgia, serif',
      color: '#00d4aa', fontStyle: 'bold',
      alpha: 0,
    }).setOrigin(0.5);

    const subTxt = this.add.text(0, 62, '20TH ANNIVERSARY EDITION', {
      fontSize: '14px', fontFamily: 'Arial, sans-serif',
      color: '#374151', letterSpacing: 4,
      alpha: 0,
    }).setOrigin(0.5);

    const byTxt = this.add.text(0, 88, 'TIGANE Studio · DEVO 2026', {
      fontSize: '11px', fontFamily: 'Arial, sans-serif',
      color: '#1f2937', letterSpacing: 2,
      alpha: 0,
    }).setOrigin(0.5);

    logoGroup.add([titleTxt, subTxt, byTxt]);

    // Fade in title
    this.tweens.add({ targets: titleTxt, alpha: 1, y: { from: 20, to: 0 }, duration: 700, ease: 'Power2' });
    this.tweens.add({ targets: subTxt,   alpha: 1, duration: 500, delay: 400 });
    this.tweens.add({ targets: byTxt,    alpha: 1, duration: 500, delay: 600 });

    // --- Loading bar ---
    const barY = H / 2 + 80;
    const barW = 340;
    const barH = 3;
    const barX = W / 2 - barW / 2;

    const barBg = this.add.graphics();
    barBg.fillStyle(0x111827, 1);
    barBg.fillRect(barX, barY, barW, barH);

    const barFill = this.add.graphics();

    // Hint text below bar
    const hintTxt = this.add.text(W / 2, barY + 18, 'Đang tải...', {
      fontSize: '11px', fontFamily: 'monospace',
      color: '#1f2937',
    }).setOrigin(0.5);

    // Animate bar fill
    let progress = 0;
    const barTween = this.tweens.add({
      targets: { p: 0 },
      p: 1,
      duration: 900,
      ease: 'Sine.easeInOut',
      onUpdate: (tween) => {
        progress = tween.getValue();
        barFill.clear();
        barFill.fillStyle(0x00d4aa, 0.8);
        barFill.fillRect(barX, barY, barW * progress, barH);
      },
      onComplete: () => {
        hintTxt.setText('Nhấn bất kỳ phím nào để bắt đầu');
        hintTxt.setColor('#374151');

        // Blink hint
        this.tweens.add({ targets: hintTxt, alpha: 0.3, duration: 600, yoyo: true, repeat: -1 });

        // Auto-transition after 2s or on any input
        const proceed = () => {
          this.cameras.main.fadeOut(500, 0, 0, 0);
          this.cameras.main.once('camerafadeoutcomplete', () => {
            this.scene.start('MenuScene');
          });
        };

        this.input.once('pointerdown', proceed);
        this.input.keyboard.once('keydown', proceed);
        this.time.delayedCall(2200, proceed);
      },
    });

    // Fade in whole scene
    this.cameras.main.fadeIn(300, 0, 0, 0);
  }
}
