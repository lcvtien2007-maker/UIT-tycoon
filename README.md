# UIT Tycoon — 20th Anniversary Edition
**TIGANE Studio** | DEVO SE Dev Challenge 2026

---

## 🎮 Về Game

Web game tycoon / visual novel về hành trình 20 năm xây dựng Trường ĐH Công nghệ Thông tin (UIT). Người chơi đóng vai Hiệu trưởng từ 2005 → 2025, đưa ra quyết định ảnh hưởng đến uy tín, ngân sách, hạnh phúc sinh viên — và dẫn đến 1 trong 6 kết thúc phân nhánh.

**Engine:** Phaser 3.60 | **Build tool:** Vite 5 | **Platform:** Web (Desktop & Mobile)

---

## 🚀 Cài đặt & Chạy

```bash
# 1. Cài dependencies
npm install

# 2. Chạy development server
npm run dev
# → Mở http://localhost:3000

# 3. Build production
npm run build
# → Output: /dist (deploy lên Netlify/GitHub Pages)
```

---

## 📁 Cấu trúc thư mục

```
uit-tycoon/
├── index.html                  # Entry point
├── vite.config.js              # Build config
├── package.json
└── src/
    ├── main.js                 # Khởi tạo Phaser game
    ├── scenes/
    │   ├── BootScene.js        # Tạo assets bằng Graphics API
    │   ├── PreloadScene.js     # Load màn hình + MenuScene
    │   ├── GameScene.js        # ★ Dashboard chính (campus + stats)
    │   ├── EventScene.js       # ★ Visual novel UI cho sự kiện
    │   └── EndingScene.js      # ★ Màn hình kết thúc + 6 endings
    ├── systems/
    │   └── GameState.js        # ★ State management + karma system
    └── data/
        └── events.js           # ★ Toàn bộ nội dung: 15 events + 6 endings
```

---

## 🗺️ Roadmap phát triển (1 người · 8 tuần)

| Tuần | Giai đoạn | Công việc chính | Hours |
|------|-----------|-----------------|-------|
| 1–2  | Nền tảng  | Setup Phaser + Vite, GameState, BootScene, MenuScene | ~20h |
| 3–4  | Core Loop | GameScene (dashboard), EventScene (visual novel), karma system | ~30h |
| 5–6  | Content   | Hoàn thiện events.json, 6 endings, campus map animations | ~25h |
| 7    | Polish    | Animations, âm thanh, responsive mobile | ~15h |
| 8    | Nộp bài  | Build, deploy, README, demo video | ~5h |

**Tổng:** ~95 giờ | **Deadline:** 15/05/2026

---

## 🏗️ Kiến trúc kỹ thuật

### GameState (Singleton)
```javascript
// Truy cập từ bất kỳ scene nào
const state = GameState.getInstance();

// Stats hiển thị
state.budget       // ngân sách (tỷ VNĐ)
state.reputation   // uy tín 0-100
state.happiness    // hạnh phúc SV 0-100
state.students     // số sinh viên
state.faculty      // số giảng viên

// Karma ẩn (người chơi không thấy)
state.karma.academic    // +/-: học thuật
state.karma.community   // +/-: cộng đồng
state.karma.partner     // +/-: doanh nghiệp
state.karma.integrity   // +/-: liêm chính
state.karma.global      // +/-: quốc tế

// Tính ending
const ending = state.calculateEnding(); // → 'lighthouse' | 'bridge' | ...
```

### Event System
```javascript
// Mỗi event trong events.js có cấu trúc:
{
  id: 'ch1_corp_sponsor',
  chapter: 1, year: 2008,
  title: 'Đề nghị tài trợ từ doanh nghiệp nước ngoài',
  portrait: 'executive',
  dialogue: [...],              // mảng text lines
  question: '...',
  choices: [
    {
      text: 'Chấp nhận',
      subtext: 'Mô tả ngắn',
      condition: { reputation: 45 },   // optional: điều kiện unlock
      effect: {
        budget: 2000,
        karma: { partner: 8, academic: -3 },
        flags: { hasPartnerLab: true },
      },
    }
  ]
}
```

### Scene Flow
```
BootScene → PreloadScene → MenuScene → GameScene
                                           ↕ (launch/stop)
                                       EventScene
                                           ↓ (scene.start)
                                       EndingScene
```

---

## 🎯 6 Endings

| Ending | Điều kiện karma | Màu |
|--------|----------------|-----|
| 🌊 **Ngọn hải đăng** | academic≥15 + integrity≥5 | #00d4aa |
| 💻 **Thung lũng Silicon** | partner≥15 + academic≥5 | #7c3aed |
| 🌉 **Cầu nối** | community≥12 + global≥5 | #2563eb |
| 🤝 **Cái bẫy vàng** | partner≥15 + academic<0 | #f59e0b |
| 🌏 **Toàn cầu hoá** | mergerAccepted + global≥10 | #0ea5e9 |
| 📚 **Hành trình chưa kết thúc** | default | #6b7280 |

---

## ✅ Checklist trước khi nộp

- [ ] Game chạy ổn định trên Chrome/Firefox
- [ ] Kiểm tra mobile (Samsung/iPhone)
- [ ] Tất cả 5 chương có ít nhất 2 sự kiện
- [ ] Tất cả 6 endings hoạt động
- [ ] Save/Load game hoạt động
- [ ] Build production không có lỗi
- [ ] Deploy lên Netlify/GitHub Pages
- [ ] Quay video demo 2 phút
- [ ] Viết bản thuyết trình (ghi chú karma system, replayability)

---

## 🔊 Âm thanh (tuần 7)

Dùng Phaser.Sound.WebAudioSoundManager:
```javascript
// Trong GameScene
this.sound.add('bgm_chapter1').play({ loop: true, volume: 0.3 });
this.sound.add('sfx_decision').play({ volume: 0.6 });
```

Nguồn âm thanh free: OpenGameArt.org, freesound.org, itch.io/soundtracks

---

## 📊 Tiêu chí đánh giá DEVO

| Tiêu chí | Điểm | Cách đáp ứng |
|----------|------|--------------|
| Tính khoa học & ứng dụng | 50% | Karma system, branching logic, save/load |
| Liên quan chủ đề 20 năm | 40% | Timeline 2005-2025, logo UIT, sự kiện thật |
| Trình bày ý tưởng | 10% | README + video demo + slide pitch |

---

*Made with ❤️ by TIGANE Studio for DEVO 2026*
