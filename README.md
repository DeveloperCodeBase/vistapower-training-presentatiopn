# سامانه نیازسنجی آموزشی هوشمند | ارائه تحت وب (RTL)

این فولدر یک پرزنتیشن وب (اسلایدی) مبتنی بر `reveal.js` است با:

- RTL و فونت `Vazirmatn` (لوکال)
- تایم‌لاین پایین صفحه (صفحه‌بندی + ناوبری)
- Speaker Notes (کلید `S`) برای متن «دقیق برای خواندن»
- امکان باز کردن دمو داخل ارائه (Modal/iframe) + گزینه تب جدید

## اجرا (لوکال)

```bash
cd /home/ubuntu/Desktop/vistapower-present/training
npm run dev
```

سپس:

```text
http://localhost:4173
```

## خروجی انتشار (Deploy)

```bash
npm run build
```

فایل‌های آماده انتشار در: `dist/`

## پیش‌نمایش PNG (اختیاری)

این اسکریپت از `google-chrome` به صورت Headless برای خروجی گرفتن از همه اسلایدها استفاده می‌کند:

```bash
bash scripts/render-preview.sh
```

خروجی در: `preview/slide-01.png` تا `preview/slide-20.png`

## کلیدهای مهم

- `←` / `→` یا `Space`: اسلاید بعد/قبل
- `Esc`: نمای کلی (Overview)
- `S`: یادداشت‌های ارائه (Speaker Notes)
- `F`: تمام‌صفحه

## جایگزینی لوگوها

- لوگوی شرکت: `assets/logos/vista.svg`
- لوگوی کارفرما: `assets/logos/client.svg`

فایل‌ها را با لوگوی واقعی جایگزین کنید (هم‌نام نگه دارید).
