/**
 * GameState — Trung tâm lưu trữ toàn bộ trạng thái game
 * Singleton pattern, truy cập qua GameState.getInstance()
 */
export class GameState {
  static _instance = null;

  static getInstance() {
    if (!GameState._instance) GameState._instance = new GameState();
    return GameState._instance;
  }

  reset() {
    // === STATS HIỂN THỊ (người chơi thấy) ===
    this.year       = 2005;
    this.chapter    = 1;          // 1–5
    this.turn       = 1;          // 1–20 (mỗi turn = 1 năm)
    this.budget     = 5000;       // đơn vị: triệu VNĐ
    this.reputation = 30;         // 0–100: uy tín học thuật
    this.happiness  = 50;         // 0–100: hạnh phúc sinh viên
    this.students   = 500;        // số sinh viên
    this.faculty    = 12;         // số giảng viên

    // === KARMA ẨN (người chơi KHÔNG thấy trực tiếp) ===
    this.karma = {
      academic:   0,   // +/-: chú trọng học thuật/nghiên cứu
      community:  0,   // +/-: xây dựng cộng đồng SV, alumni
      partner:    0,   // +/-: hợp tác doanh nghiệp
      integrity:  0,   // +/-: sự minh bạch, liêm chính
      global:     0,   // +/-: kết nối quốc tế
    };

    // === LỊCH SỬ LỰA CHỌN ===
    this.decisions = [];   // [{ eventId, choiceIndex, year }]

    // === FLAGS MỞ KHÓA ===
    this.flags = {
      hasPartnerLab:         false,
      hasForeignScholarship: false,
      hasAlumniNetwork:      false,
      facultySentAbroad:     false,
      mergerOffered:         false,
      scandalHandled:        null,   // 'public' | 'private' | null
      covidPrepped:          false,
    };

    // === STARTING CHOICE ===
    this.startingPath = null;  // 'academic' | 'practical' | 'community'
  }

  constructor() { this.reset(); }

  // Áp dụng hiệu ứng của một lựa chọn
  applyEffect(effect) {
    if (!effect) return;
    const clamp = (v, min=0, max=100) => Math.max(min, Math.min(max, v));

    if (effect.budget)     this.budget     += effect.budget;
    if (effect.reputation) this.reputation  = clamp(this.reputation + effect.reputation);
    if (effect.happiness)  this.happiness   = clamp(this.happiness  + effect.happiness);
    if (effect.students)   this.students   += effect.students;
    if (effect.faculty)    this.faculty    += effect.faculty;

    if (effect.karma) {
      for (const [k, v] of Object.entries(effect.karma)) {
        this.karma[k] = (this.karma[k] || 0) + v;
      }
    }
    if (effect.flags) {
      for (const [k, v] of Object.entries(effect.flags)) {
        this.flags[k] = v;
      }
    }
  }

  // Advance time
  nextTurn() {
    this.turn++;
    this.year++;
    this.updateChapter();
  }

  updateChapter() {
    if (this.year <= 2008) this.chapter = 1;
    else if (this.year <= 2012) this.chapter = 2;
    else if (this.year <= 2017) this.chapter = 3;
    else if (this.year <= 2021) this.chapter = 4;
    else this.chapter = 5;
  }

  // Tính ending dựa vào karma ẩn và flags
  calculateEnding() {
    const k = this.karma;
    const f = this.flags;

    // Đồng ý sáp nhập ở ending
    if (f.mergerAccepted) {
      if (k.global >= 10 && this.reputation >= 70) return 'globalization_good';
      return 'globalization_bad';
    }

    const total = k.academic + k.community + k.partner + k.integrity + k.global;

    if (k.academic >= 15 && k.integrity >= 5) return 'lighthouse';        // Ngọn hải đăng
    if (k.partner >= 15 && k.academic >= 5)   return 'silicon_valley';    // Thung lũng Silicon
    if (k.partner >= 15 && k.academic < 0)    return 'golden_trap';       // Cái bẫy vàng
    if (k.community >= 12 && k.global >= 5)   return 'bridge';            // Cầu nối
    if (total >= 20)                           return 'legacy';            // Di sản
    return 'struggling';                                                   // Chật vật
  }

  // Serialize để save game
  serialize() { return JSON.stringify(this); }
  load(json) { Object.assign(this, JSON.parse(json)); }
}
