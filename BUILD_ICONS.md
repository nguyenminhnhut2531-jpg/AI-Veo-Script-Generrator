# 🎨 Tạo Icons Cho Desktop App

## 📋 Yêu Cầu

Để build desktop app với icon đẹp, bạn cần tạo icons cho từng platform:

- **Windows**: `.ico` (256x256)
- **macOS**: `.icns` (512x512)
- **Linux**: `.png` (512x512)

---

## 🚀 Cách Nhanh (Tự Động)

### Sử dụng electron-icon-builder

```bash
# Install
npm install --save-dev electron-icon-builder

# Tạo icon từ PNG
npx electron-icon-builder --input=./public/icon.png --output=./public
```

Lệnh này sẽ tự động tạo:
- `icon.ico` (Windows)
- `icon.icns` (macOS)
- `icon.png` (Linux)

---

## 🎨 Cách Thủ Công

### 1. Chuẩn Bị Icon Gốc

Tạo file PNG 1024x1024 với:
- Background trong suốt hoặc solid color
- Logo/icon ở giữa
- Padding 10-15% xung quanh

### 2. Windows (.ico)

**Online Tool:**
- https://icoconvert.com/
- Upload PNG 512x512
- Chọn sizes: 16, 32, 48, 256
- Download `.ico`

**Photoshop/GIMP:**
- Resize to 256x256
- Export as ICO
- Include multiple sizes

### 3. macOS (.icns)

**Trên macOS:**
```bash
# Tạo iconset folder
mkdir icon.iconset

# Copy và resize
sips -z 16 16     icon.png --out icon.iconset/icon_16x16.png
sips -z 32 32     icon.png --out icon.iconset/icon_16x16@2x.png
sips -z 32 32     icon.png --out icon.iconset/icon_32x32.png
sips -z 64 64     icon.png --out icon.iconset/icon_32x32@2x.png
sips -z 128 128   icon.png --out icon.iconset/icon_128x128.png
sips -z 256 256   icon.png --out icon.iconset/icon_128x128@2x.png
sips -z 256 256   icon.png --out icon.iconset/icon_256x256.png
sips -z 512 512   icon.png --out icon.iconset/icon_256x256@2x.png
sips -z 512 512   icon.png --out icon.iconset/icon_512x512.png
sips -z 1024 1024 icon.png --out icon.iconset/icon_512x512@2x.png

# Convert to icns
iconutil -c icns icon.iconset
```

**Online Tool:**
- https://cloudconvert.com/png-to-icns
- Upload PNG 1024x1024
- Download `.icns`

### 4. Linux (.png)

Đơn giản nhất:
```bash
# Resize to 512x512
convert icon.png -resize 512x512 public/icon.png
```

---

## 📁 Đặt Icons

Sau khi tạo xong, đặt vào folder `public/`:

```
public/
├── icon.svg      # SVG gốc
├── icon.png      # Linux (512x512)
├── icon.ico      # Windows (256x256)
└── icon.icns     # macOS (512x512)
```

---

## ✅ Kiểm Tra

### Test Icons

```bash
# Build app
npm run electron:build:win

# Check icon trong app
# Windows: Xem trong Start Menu, Desktop shortcut
# macOS: Xem trong Applications folder
# Linux: Xem trong app launcher
```

---

## 🎨 Design Tips

### Icon Tốt Nên:
- ✅ Đơn giản, dễ nhận diện
- ✅ Rõ ràng ở size nhỏ (16x16)
- ✅ Có contrast tốt
- ✅ Không quá nhiều chi tiết
- ✅ Phù hợp với brand

### Tránh:
- ❌ Quá phức tạp
- ❌ Text quá nhỏ
- ❌ Nhiều màu rối mắt
- ❌ Gradient phức tạp
- ❌ Stroke quá mỏng

---

## 🛠️ Tools Khuyến Nghị

### Design
- **Figma** - https://figma.com (Free)
- **Inkscape** - https://inkscape.org (Free)
- **Adobe Illustrator** - (Paid)

### Convert
- **ImageMagick** - https://imagemagick.org
- **GIMP** - https://gimp.org (Free)
- **Online Tools** - icoconvert.com, cloudconvert.com

### Electron Specific
- **electron-icon-builder** - npm package
- **electron-icon-maker** - npm package

---

## 📦 Icon Trong Build

### package.json Config

```json
{
  "build": {
    "win": {
      "icon": "public/icon.ico"
    },
    "mac": {
      "icon": "public/icon.icns"
    },
    "linux": {
      "icon": "public/icon.png"
    }
  }
}
```

---

## 🎯 Quick Start

Nếu chưa có icon, dùng icon mặc định:

```bash
# Download placeholder
curl -o public/icon.png https://via.placeholder.com/512

# Build sẽ dùng icon này
npm run electron:build
```

---

## 🐛 Troubleshooting

### Icon không hiển thị

1. **Check file path**
   ```bash
   ls -la public/icon.*
   ```

2. **Check file size**
   - Windows: < 256KB
   - macOS: < 1MB
   - Linux: < 512KB

3. **Rebuild app**
   ```bash
   rm -rf release
   npm run electron:build
   ```

### Icon bị vỡ/mờ

- Tăng resolution gốc (1024x1024)
- Dùng vector (SVG) rồi export
- Check alpha channel
- Dùng PNG-24 thay vì PNG-8

---

## 📚 Resources

- **Icon Guidelines**:
  - Windows: https://docs.microsoft.com/en-us/windows/apps/design/style/iconography
  - macOS: https://developer.apple.com/design/human-interface-guidelines/app-icons
  - Linux: https://specifications.freedesktop.org/icon-theme-spec/

- **Free Icons**:
  - https://icons8.com
  - https://flaticon.com
  - https://iconmonstr.com

---

**Tip:** Nếu không muốn tạo icon ngay, app vẫn build được với icon mặc định của Electron!

---

**Version:** 2.0.0
**Last Updated:** November 2025
