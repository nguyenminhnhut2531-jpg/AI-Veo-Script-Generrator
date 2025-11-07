# 🖥️ AI Video Script Generator - Desktop App

## 📦 Ứng Dụng Desktop Độc Lập

Ứng dụng này đã được chuyển đổi thành ứng dụng desktop độc lập sử dụng Electron, có thể chạy trên Windows, macOS và Linux mà không cần trình duyệt!

---

## ✨ Tính Năng Desktop

### 🎯 Ưu Điểm So Với Web
- ✅ **Chạy độc lập** - Không cần browser
- ✅ **Hiệu suất tốt hơn** - Native performance
- ✅ **File system access** - Truy cập file dễ dàng hơn
- ✅ **Offline capable** - Có thể chạy offline (trừ API calls)
- ✅ **Desktop integration** - Shortcuts, notifications
- ✅ **Auto-update** - Tự động cập nhật phiên bản mới
- ✅ **Privacy** - Dữ liệu lưu local

### 🆕 Tính Năng Mới
- 📁 **Native file picker** - Chọn file bằng dialog hệ thống
- 💾 **Native save dialog** - Lưu file với dialog hệ thống
- 🔔 **System notifications** - Thông báo hệ thống
- ⌨️ **Keyboard shortcuts** - Phím tắt toàn cục
- 🎨 **Native menu** - Menu bar native
- 📊 **Better performance** - Tối ưu cho desktop

---

## 🚀 Chạy Ứng Dụng

### Development Mode

```bash
# Chạy web + electron cùng lúc
npm run electron:dev
```

Lệnh này sẽ:
1. Start Vite dev server (port 3000)
2. Đợi server sẵn sàng
3. Mở Electron app tự động

### Production Mode

```bash
# Build và chạy
npm run build
npm run electron
```

---

## 📦 Build Ứng Dụng

### Build Cho Windows

```bash
npm run electron:build:win
```

**Output:**
- `release/AI Video Script Generator Setup.exe` - Installer
- `release/AI Video Script Generator.exe` - Portable version

**Yêu cầu:**
- Windows 7 trở lên
- 200MB disk space
- 4GB RAM khuyến nghị

### Build Cho macOS

```bash
npm run electron:build:mac
```

**Output:**
- `release/AI Video Script Generator.dmg` - DMG installer
- `release/AI Video Script Generator.app.zip` - ZIP archive

**Yêu cầu:**
- macOS 10.13 (High Sierra) trở lên
- 200MB disk space
- 4GB RAM khuyến nghị

### Build Cho Linux

```bash
npm run electron:build:linux
```

**Output:**
- `release/AI Video Script Generator.AppImage` - AppImage
- `release/ai-video-script-generator.deb` - Debian package

**Yêu cầu:**
- Ubuntu 18.04+ / Debian 10+ / Fedora 32+
- 200MB disk space
- 4GB RAM khuyến nghị

### Build Tất Cả Platforms

```bash
npm run electron:build
```

⚠️ **Lưu ý:** Build cho macOS chỉ có thể thực hiện trên macOS

---

## 📁 Cấu Trúc Project

```
├── electron/
│   ├── main.js          # Main process (Node.js)
│   └── preload.js       # Preload script (Bridge)
│
├── src/                 # React app (như cũ)
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── ...
│
├── public/
│   ├── icon.svg         # App icon (SVG)
│   ├── icon.png         # Linux icon
│   ├── icon.ico         # Windows icon
│   └── icon.icns        # macOS icon
│
└── release/             # Built apps (sau khi build)
    ├── win-unpacked/
    ├── mac/
    └── linux-unpacked/
```

---

## ⚙️ Cấu Hình

### Environment Variables

Tạo file `.env.local` trong thư mục gốc:

```env
API_KEY=your_gemini_api_key_here
```

**Lưu ý:** File này sẽ được đóng gói vào app, nên:
- Không commit vào Git
- Sử dụng API key riêng cho production
- Có thể thêm UI để user nhập API key

### App Configuration

Chỉnh sửa trong `package.json` > `build`:

```json
{
  "build": {
    "appId": "com.yourcompany.app",
    "productName": "Your App Name",
    "win": {
      "target": ["nsis", "portable"]
    }
  }
}
```

---

## 🎨 Tùy Chỉnh

### Thay Đổi Icon

1. **Tạo icon:**
   - Windows: `.ico` (256x256)
   - macOS: `.icns` (512x512)
   - Linux: `.png` (512x512)

2. **Đặt vào folder `public/`**

3. **Update `package.json`:**
   ```json
   "win": { "icon": "public/your-icon.ico" }
   ```

### Thay Đổi Window Size

Chỉnh sửa trong `electron/main.js`:

```javascript
mainWindow = new BrowserWindow({
  width: 1600,      // Thay đổi width
  height: 1000,     // Thay đổi height
  minWidth: 1200,   // Min width
  minHeight: 700    // Min height
});
```

### Thêm Menu Bar

Thêm vào `electron/main.js`:

```javascript
const { Menu } = require('electron');

const template = [
  {
    label: 'File',
    submenu: [
      { label: 'Open Video', click: () => { /* ... */ } },
      { label: 'Save Project', click: () => { /* ... */ } },
      { type: 'separator' },
      { role: 'quit' }
    ]
  },
  {
    label: 'Edit',
    submenu: [
      { role: 'undo' },
      { role: 'redo' },
      { type: 'separator' },
      { role: 'cut' },
      { role: 'copy' },
      { role: 'paste' }
    ]
  }
];

const menu = Menu.buildFromTemplate(template);
Menu.setApplicationMenu(menu);
```

---

## 🔧 Troubleshooting

### Lỗi: "Electron failed to install correctly"

```bash
# Reinstall electron
npm uninstall electron
npm install --save-dev electron
```

### Lỗi: "Cannot find module 'electron'"

```bash
# Clear cache và reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

### Lỗi: "Build failed - icon not found"

```bash
# Tạo icon placeholder
# Windows
echo "" > public/icon.ico

# macOS/Linux
touch public/icon.png
```

### App Không Mở

1. Check console logs
2. Xóa app data:
   - Windows: `%APPDATA%/ai-video-script-generator`
   - macOS: `~/Library/Application Support/ai-video-script-generator`
   - Linux: `~/.config/ai-video-script-generator`

### Performance Issues

1. Tắt DevTools trong production
2. Optimize React components
3. Giảm bundle size
4. Enable hardware acceleration

---

## 📊 So Sánh Web vs Desktop

| Feature | Web App | Desktop App |
|---------|---------|-------------|
| Installation | ❌ Không cần | ✅ Cần install |
| Updates | ✅ Tự động | ✅ Auto-update |
| Offline | ❌ Không | ⚠️ Một phần |
| Performance | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| File Access | ⚠️ Giới hạn | ✅ Full access |
| Privacy | ⚠️ Browser | ✅ Local |
| Distribution | ✅ URL | ⚠️ Download |
| Cross-platform | ✅ Mọi OS | ✅ Mọi OS |

---

## 🚀 Distribution

### Windows

**Option 1: NSIS Installer**
- File: `Setup.exe`
- Size: ~150MB
- Auto-update: ✅
- Uninstaller: ✅

**Option 2: Portable**
- File: `.exe`
- Size: ~200MB
- No installation needed
- Run from USB

### macOS

**Option 1: DMG**
- File: `.dmg`
- Size: ~150MB
- Drag & drop install
- Notarized: ⚠️ Cần Apple Developer

**Option 2: ZIP**
- File: `.zip`
- Extract và run
- Simpler distribution

### Linux

**Option 1: AppImage**
- File: `.AppImage`
- Size: ~150MB
- Run anywhere
- No installation

**Option 2: DEB Package**
- File: `.deb`
- For Debian/Ubuntu
- System integration
- Install via `dpkg`

---

## 📝 Checklist Trước Build

- [ ] Code đã test kỹ
- [ ] API key đã cấu hình
- [ ] Icons đã tạo đầy đủ
- [ ] Version number đã tăng
- [ ] CHANGELOG đã update
- [ ] README đã update
- [ ] Build thành công local
- [ ] Test app sau build
- [ ] File size acceptable (<200MB)
- [ ] Performance tốt

---

## 🎯 Next Steps

### Sau Khi Build
1. Test app trên target OS
2. Tạo installer/package
3. Sign app (Windows/macOS)
4. Upload lên distribution platform
5. Create release notes
6. Notify users

### Distribution Platforms
- **Windows:** Microsoft Store, Chocolatey
- **macOS:** Mac App Store, Homebrew
- **Linux:** Snap Store, Flathub
- **All:** GitHub Releases, Website

---

## 🔐 Code Signing

### Windows
```bash
# Cần certificate (.pfx)
electron-builder --win --publish never
```

### macOS
```bash
# Cần Apple Developer account
electron-builder --mac --publish never
```

---

## 🎉 Hoàn Thành!

Bây giờ bạn có:
- ✅ Ứng dụng desktop độc lập
- ✅ Cross-platform (Win/Mac/Linux)
- ✅ Native performance
- ✅ Better user experience
- ✅ Professional distribution

**Chạy ngay:**
```bash
npm run electron:dev
```

**Build ngay:**
```bash
npm run electron:build:win
```

---

**Version:** 2.0.0
**Platform:** Electron
**License:** MIT
**Author:** Lân Nguyễn

🎊 **Chúc mừng! Bạn đã có ứng dụng desktop!** 🎊
