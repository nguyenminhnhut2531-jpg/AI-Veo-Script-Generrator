# 🎬 AI Video Script Generator

## 📖 Giới Thiệu

Ứng dụng desktop độc lập giúp bạn:
- 📹 Upload video tham khảo
- 🤖 Phân tích bằng Gemini AI
- ✏️ Chỉnh sửa hội thoại
- 📄 Tạo script JSON cho VEO 3
- 💾 Xuất nhiều định dạng

---

## ⚡ Bắt Đầu Nhanh

### 1. Cài Đặt
```bash
npm install
```

### 2. Chạy Desktop App
```bash
npm run electron:dev
```

### 3. Sử Dụng
1. Upload video
2. Click "Phân tích Video"
3. Chỉnh sửa nếu cần
4. Click "Tạo Script JSON"
5. Xuất kết quả

---

## 🔑 Cấu Hình

Tạo file `.env.local`:
```
API_KEY=your_gemini_api_key_here
```

Lấy API key: https://ai.google.dev/

---

## 📦 Build App

```bash
# Windows
npm run electron:build:win

# macOS
npm run electron:build:mac

# Linux
npm run electron:build:linux
```

Kết quả trong folder `release/`

---

## ✨ Tính Năng

- ✅ Video preview với timeline
- ✅ Phân tích AI tự động
- ✅ Chỉnh sửa hội thoại
- ✅ Progress tracking
- ✅ Export 4 định dạng
- ✅ Auto-save
- ✅ Cross-platform

---

## 📚 Tài Liệu

- **[START_HERE.md](START_HERE.md)** - Bắt đầu
- **[DESKTOP_APP.md](DESKTOP_APP.md)** - Chi tiết
- **[BUILD_ICONS.md](BUILD_ICONS.md)** - Tạo icons
- **[CHANGELOG.md](CHANGELOG.md)** - Updates

---

## 🐛 Gặp Vấn Đề?

1. Đọc [DESKTOP_APP.md](DESKTOP_APP.md)
2. Check logs trong app
3. Tạo issue trên GitHub

---

## 📞 Liên Hệ

- **GitHub**: [Repository]
- **Email**: [Your Email]
- **Website**: [Your Website]

---

**Version**: 2.0.0 • **License**: MIT • **Platform**: Electron

Made with ❤️ by Lân Nguyễn
