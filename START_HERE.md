# 🚀 Bắt Đầu Ngay - AI Video Script Generator

## 🎯 Chọn Phiên Bản

### 🖥️ Desktop App (Khuyến nghị)
**Ưu điểm:**
- ✅ Chạy độc lập, không cần browser
- ✅ Hiệu suất tốt hơn
- ✅ Truy cập file dễ dàng
- ✅ Giao diện native

**Cài đặt:**
```bash
npm install
npm run electron:dev
```

📖 **Chi tiết:** [DESKTOP_APP.md](DESKTOP_APP.md)

---

### 🌐 Web App
**Ưu điểm:**
- ✅ Không cần cài đặt
- ✅ Chạy mọi nơi có browser
- ✅ Dễ share qua URL

**Chạy:**
```bash
npm install
npm run dev
```
→ Mở http://localhost:3000

---

## ⚡ Quick Commands

```bash
# Development
npm run dev              # Web app
npm run electron:dev     # Desktop app

# Build
npm run build            # Web build
npm run electron:build   # Desktop build (all platforms)

# Platform specific
npm run electron:build:win    # Windows
npm run electron:build:mac    # macOS
npm run electron:build:linux  # Linux
```

---

## 📖 Tài Liệu

- **[README.md](README.md)** - Tổng quan
- **[DESKTOP_APP.md](DESKTOP_APP.md)** - Desktop guide
- **[CHANGELOG.md](CHANGELOG.md)** - Updates
- **[INDEX.md](INDEX.md)** - Tất cả docs

---

## 🔑 API Key

Tạo file `.env.local`:
```env
API_KEY=your_gemini_api_key_here
```

Lấy key tại: https://ai.google.dev/

---

## ✅ Checklist

- [ ] Node.js 18+ đã cài
- [ ] npm install thành công
- [ ] API key đã có
- [ ] App chạy được

---

## 🎉 Sẵn Sàng!

**Desktop App:**
```bash
npm run electron:dev
```

**Web App:**
```bash
npm run dev
```

**Build:**
```bash
npm run electron:build:win
```

---

**Version:** 2.0.0
**Platform:** Electron + React
**License:** MIT
