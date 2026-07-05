# 28 Ngày Biết Ơn

PWA mobile-first giúp bạn thực hành lòng biết ơn theo chương trình 28 ngày: mỗi ngày một chủ đề, nghi thức sáng (viết 10 điều biết ơn) và nghi thức tối (điều tuyệt vời nhất trong ngày), kèm chuỗi streak với ngày ân hạn.

**Bản chạy thật:** https://gratitude-28.vercel.app

## Tính năng

- 🌅 **Nghi thức sáng** — 10 điều biết ơn với gợi mở theo chủ đề từng ngày, tự lưu từng mục
- 🌙 **Nghi thức tối** — "Viên đá phép màu": ghi lại điều tuyệt vời nhất hôm nay
- 📖 **Nhật ký** — lịch 28 ô theo dõi tiến độ, đọc lại mọi ghi chép (chỉ đọc)
- 🔥 **Streak** — tăng khi hoàn thành cả 2 nghi thức; 1 ngày ân hạn mỗi tuần, bỏ lỡ 2 ngày liên tiếp mới reset
- 🎤 **Nhập bằng giọng nói** — Web Speech API (vi-VN), tự ẩn nếu trình duyệt không hỗ trợ
- 💾 **Sao lưu / khôi phục** — xuất nhật ký ra JSON và nhập lại khi đổi thiết bị
- 📱 **PWA** — cài lên màn hình chính, hoạt động offline

Toàn bộ dữ liệu chỉ lưu trong IndexedDB trên thiết bị của bạn — không tài khoản, không server.

## Công nghệ

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · vite-plugin-pwa · idb

## Phát triển

```bash
npm install
npm run dev      # chạy dev server
npm test         # unit test (logic streak)
npm run build    # build production
```

Deploy tự động lên Vercel khi push lên nhánh `master`.
