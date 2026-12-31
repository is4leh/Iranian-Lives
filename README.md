<div dir="rtl">

# روایت زندگی · Iranian Lives

**یک زندگی در ایران، هزاران مسیر متفاوت**

یک شبیه‌ساز تعاملی و فارسی: در جایی از ایران به دنیا می‌آیی، سال به سال بزرگ می‌شوی و سر دوراهی‌ها تصمیم می‌گیری.

### [▶ اجرای زنده](https://is4leh.github.io/Iranian-Lives/)

![static](https://img.shields.io/badge/static-GitHub%20Pages-2f8f96) ![js](https://img.shields.io/badge/JavaScript-no%20build-f7df1e)

![صفحهٔ خانه](docs/screenshots/home.png)

## تصاویر

| روایت | تصمیم |
|---|---|
| ![روایت](docs/screenshots/life.png) | ![تصمیم](docs/screenshots/decision.png) |
| نقشهٔ عمر | آمار |
| ![نقشه](docs/screenshots/map.png) | ![آمار](docs/screenshots/stats.png) |

![تم تیره](docs/screenshots/dark.png)

## امکانات

- **شبیه‌سازی:** تولد با کد هفت‌رقمی، پخش سال‌به‌سال با سرعت ۰٫۵ تا ۱۶ برابر، و حالت داستان کامل.
- **روایت فارسی:** قالب‌های رویداد شرطی و ۴۰ ساختار آغاز تولد.
- **تصمیم‌ها:** بانک ۱۰۰ پرسش با پیامدهای دیرهنگام.
- **آدم‌های ماندگار:** خانواده، دوستان، استاد، مربی، همسر و فرزند با نام ثابت.
- **نقشهٔ عمر:** آیکون هر رویداد و برجسته‌سازی سال‌های مهم؛ داستان در گروه‌های ده‌ساله.
- **پوسته:** روشن و تیره با چند رنگ‌بندی.
- **ذخیره:** در `localStorage` همان مرورگر.

## ساختار پروژه

| فایل | کار |
|---|---|
| `index.html` / `style.css` | رابط کاربری |
| `game.js` | موتور شبیه‌سازی |
| `story.js` | کد زندگی |
| `choices.js` | بانک پرسش‌ها |
| `narrative.js` | رویدادها، نام‌ها و روابط |
| `scripts/` · `reports/` | گزارش تنوع |

## اجرا و تست

```bash
python3 -m http.server          # http://localhost:8000
node --test tests/test.js
node scripts/narrative-report.js --count 10000 --seed 12345
```

## انتشار

در تنظیمات مخزن، GitHub Pages را روی شاخهٔ `main` و پوشهٔ ریشه بگذارید (یا روش فعلی مخزن).

## سازنده و مجوزها

ساخته‌شده توسط [Is4leh ↗](https://github.com/is4leh)

مجوز فونت در [`assets/FONT-LICENSE.txt`](assets/FONT-LICENSE.txt). داستان‌ها و آمارها خیالی‌اند.

</div>
