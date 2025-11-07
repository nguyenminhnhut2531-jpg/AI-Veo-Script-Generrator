<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 🎬 AI Video Script Generator

**Ứng dụng Desktop** phân tích video và tạo script JSON cho VEO 3 AI sử dụng Gemini AI.

🖥️ **Cross-platform**: Windows • macOS • Linux

## ✨ Tính Năng Chính

### 🎥 Video Analysis
- Upload video và phân tích tự động bằng Gemini AI
- Nhận diện nhân vật, cảnh quay, và hội thoại
- Chia video thành các phân đoạn 8 giây

### 🎬 Video Preview với Timeline
- Xem trước video với điều khiển đầy đủ
- Timeline hiển thị các phân đoạn
- Nhảy nhanh đến từng phân đoạn

### ✏️ Dialogue Editor
- Chỉnh sửa hội thoại cho từng phân đoạn
- Hỗ trợ nhiều nhân vật
- Chọn ngôn ngữ (Tiếng Anh/Tiếng Việt)

### 📤 Export Manager
- Xuất tất cả segments vào 1 file JSON
- Xuất từng segment riêng biệt
- Xuất dạng JavaScript với comments
- Copy nhanh vào clipboard

### 💾 Auto-Save
- Tự động lưu project vào localStorage
- Không mất dữ liệu khi refresh
- Tiếp tục làm việc bất cứ lúc nào

### 🔄 Retry Logic
- Tự động retry khi API thất bại
- Exponential backoff thông minh
- Xử lý lỗi tốt hơn

## 🚀 Cài Đặt & Chạy

### 🖥️ Desktop App (Khuyến nghị)

**Download & Install:**
- Windows: [Download .exe](releases)
- macOS: [Download .dmg](releases)
- Linux: [Download .AppImage](releases)

**Hoặc build từ source:**
```bash
npm install
npm run electron:build:win    # Windows
npm run electron:build:mac    # macOS
npm run electron:build:linux  # Linux
```

📖 **Chi tiết:** [DESKTOP_APP.md](DESKTOP_APP.md)

---

### 🌐 Web App

**Yêu cầu:** Node.js 18+

```bash
# 1. Clone & Install
git clone <repository-url>
cd tạo-video-từ-video
npm install

# 2. Cấu hình API Key
echo "API_KEY=your_gemini_api_key" > .env.local

# 3. Chạy
npm run dev
# Mở: http://localhost:3000
```

Lấy API key tại: https://ai.google.dev/

## 📖 Hướng Dẫn Sử Dụng

### Bước 1: Upload Video
- Kéo thả hoặc click để chọn video
- Hỗ trợ: MP4, MOV, AVI, WebM (tối đa 100MB)

### Bước 2: Phân Tích Video
- Click "Phân Tích Video"
- Đợi AI phân tích (có thể mất vài phút)
- Xem kết quả: Hồ sơ nhân vật + Phân đoạn

### Bước 3: Chỉnh Sửa (Tùy chọn)
- Xem video preview với timeline
- Chỉnh sửa hội thoại nếu cần
- Nhảy đến từng phân đoạn để kiểm tra

### Bước 4: Tạo Script JSON
- Chọn ngôn ngữ hội thoại
- Click "Tạo Script JSON"
- Xem progress bar và đợi hoàn thành

### Bước 5: Xuất Kết Quả
- Chọn định dạng xuất phù hợp
- Download hoặc copy vào clipboard
- Sử dụng cho VEO 3 AI

## 🛠️ Công Nghệ Sử Dụng

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **AI**: Google Gemini 2.5 Flash
- **Styling**: Tailwind CSS (inline)
- **State Management**: React Hooks + LocalStorage

## 📁 Cấu Trúc Project

```
├── components/
│   ├── DialogueEditor.tsx    # Chỉnh sửa hội thoại
│   ├── ExportManager.tsx     # Xuất kết quả
│   ├── FileUpload.tsx        # Upload video
│   ├── JsonOutputCard.tsx    # Hiển thị JSON
│   ├── Loader.tsx            # Loading animation
│   ├── ProgressBar.tsx       # Progress indicator
│   └── VideoPreview.tsx      # Preview video
├── hooks/
│   ├── useLocalStorage.ts    # LocalStorage hook
│   └── useVideoAnalysis.ts   # Video analysis hook
├── services/
│   └── geminiService.ts      # Gemini API integration
├── types.ts                  # TypeScript types
├── App.tsx                   # Main component
└── index.tsx                 # Entry point
```

## 🎯 Tính Năng Nổi Bật

### 1. Video Preview Thông Minh
- Timeline với markers cho từng phân đoạn
- Click để nhảy đến phân đoạn bất kỳ
- Hiển thị phân đoạn đang phát

### 2. Export Linh Hoạt
- 4 cách xuất khác nhau
- Tên file tự động từ tên video
- Format JSON chuẩn và dễ đọc

### 3. Auto-Save Thông Minh
- Lưu tự động mọi thay đổi
- Khôi phục khi quay lại
- Hiển thị thời gian cập nhật

### 4. Error Handling Tốt
- Retry tự động khi lỗi API
- Thông báo lỗi rõ ràng
- Validation đầu vào

## 🔧 Cấu Hình Nâng Cao

### Thay Đổi Độ Dài Phân Đoạn
Mặc định là 8 giây. Để thay đổi, sửa trong `services/geminiService.ts`:
```typescript
const numSegments = Math.ceil(duration / 8); // Thay 8 thành số giây mong muốn
```

### Thay Đổi Model AI
Để sử dụng model khác, sửa trong `services/geminiService.ts`:
```typescript
model: 'gemini-2.5-flash' // Thay bằng model khác
```

## 🐛 Xử Lý Lỗi Thường Gặp

### Lỗi: "API_KEY environment variable is not set"
- Kiểm tra file `.env.local` có tồn tại
- Đảm bảo có dòng `API_KEY=your_key`
- Restart dev server sau khi thay đổi

### Lỗi: "File quá lớn"
- Giới hạn 100MB
- Nén video trước khi upload
- Hoặc tăng giới hạn trong `FileUpload.tsx`

### Lỗi: "Phân tích video thất bại"
- Kiểm tra kết nối internet
- Đảm bảo API key hợp lệ
- Thử lại sau vài phút (rate limiting)

## 📊 Performance Tips

- Video ngắn hơn sẽ phân tích nhanh hơn
- Sử dụng định dạng MP4 để tối ưu
- Đóng các tab không cần thiết khi phân tích

## 🤝 Đóng Góp

Mọi đóng góp đều được chào đón! Vui lòng:
1. Fork repository
2. Tạo branch mới
3. Commit changes
4. Push và tạo Pull Request

## 📝 License

MIT License - Xem file LICENSE để biết thêm chi tiết

## 📦 Build Desktop App

### Quick Build
```bash
# Windows
npm run electron:build:win

# macOS
npm run electron:build:mac

# Linux
npm run electron:build:linux
```

### Output
- Windows: `release/AI Video Script Generator Setup.exe`
- macOS: `release/AI Video Script Generator.dmg`
- Linux: `release/AI Video Script Generator.AppImage`

📖 **Chi tiết:** [DESKTOP_APP.md](DESKTOP_APP.md)

## 📝 Changelog

Xem tất cả thay đổi và nâng cấp: **[CHANGELOG.md](CHANGELOG.md)**

## 🔗 Links

- **Gemini API**: https://ai.google.dev/
- **VEO 3**: https://deepmind.google/technologies/veo/
- **Electron**: https://www.electronjs.org/

## 📞 Hỗ Trợ

Nếu gặp vấn đề, vui lòng:
- 📖 Đọc [START_HERE.md](START_HERE.md) cho hướng dẫn nhanh
- 🖥️ Xem [DESKTOP_APP.md](DESKTOP_APP.md) cho desktop issues
- 📋 Kiểm tra [CHANGELOG.md](CHANGELOG.md) cho updates mới nhất
- 🐛 Tạo issue trên GitHub
- 💬 Đọc phần Xử Lý Lỗi ở trên

## 📂 Tài Liệu

- **[START_HERE.md](START_HERE.md)** - Bắt đầu nhanh
- **[README.md](README.md)** - Tổng quan (file này)
- **[DESKTOP_APP.md](DESKTOP_APP.md)** - Hướng dẫn desktop app
- **[CHANGELOG.md](CHANGELOG.md)** - Lịch sử thay đổi
- **[INDEX.md](INDEX.md)** - Tổng hợp tài liệu

---

**Made with ❤️ by Lân Nguyễn**

**Version:** 2.0.0 | **License:** MIT | **Node:** >=18.0.0
