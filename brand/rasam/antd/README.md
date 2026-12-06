# برند رسام — لایه AntD (React + Ant Design) — راهنمای جای‌گذاری برای ایجنت

⛔ **`texa init` این پوشه را نمی‌نویسد.** فقط ایجنت، فقط وقتی هر سه هست: پروژه برند رسام دارد (لایه ۱ در `brand/rasam/` نصب شد) · رابط React + Ant Design ۶ دارد · کاربر برای این لایه «بله» گفت. قاعده‌ها: `brand/rasam/BRAND.md` پروژه. لایه React + Tailwind (`kit/brand-react/`) برای پروژه AntD نیست. ⛔ کلاس Tailwind این‌جا نیست. (`decisions/037` texa، تسک `۵.۳۲`)

## دو فایل

| فایل | چه |
|---|---|
| `tokens.json` | ⛔ **تنها منبع** رنگ (روشن و تیره)، فونت، گوشه، سایه، ارتفاع کنترل، فوکوس، حرکت. مقدارها عیناً از پیاده‌سازی پذیرفته‌شده پنل اصلی آمده‌اند (`index.css` و `05-frontend-brand.md` آن). مقدار تازه برند همین‌جا اضافه می‌شود، روشن و تیره با هم |
| `theme.ts` | `rasamTheme("light" \| "dark")` ← `ThemeConfig` آنت. ⛔ هیچ رنگ یا اندازه‌ای در خودش ندارد (تست کیت رد می‌کند)؛ همه از `tokens.json` |

## پیش از هر نوشتن — بسنج

| چه | چطور |
|---|---|
| استک | `package.json` بسته‌ای که تم را می‌گیرد: `antd` ۶ (با `antd@6.6.5` آزموده شد) و `resolveJsonModule` در `tsconfig` |
| جای فایل | ⛔ در پروژه‌ای که قاعده «اپ‌ها antd را مستقیم import نمی‌کنند» دارد (مثل ERP راش): `packages/ui/src/theme/` — نه داخل اپ |
| فایل هم‌نام | هست و پروژه خودش نوشته؟ ⛔ جایگزین نکن؛ نشان بده و بپرس: جایگزین، ادغام، یا بماند |

## جای هر فایل

| از زیپ (`kit/brand-antd/`) یا لایه ۱ | به پروژه (نمونه: `packages/ui/`) |
|---|---|
| `tokens.json` · `theme.ts` | `src/theme/` |
| `brand/rasam/fonts/*.woff2` | `src/assets/fonts/` و یک `@font-face` برای هر وزن (۴۰۰ تا ۷۰۰، `font-display: swap`) در CSS سراسری بسته |
| `brand/rasam/logos/*.svg` | `src/assets/brand/` · آیکون برنامه = `public/favicon.svg` هر اپ |

بعد دور کل برنامه، فقط از `packages/ui`:

```tsx
<ConfigProvider direction="rtl" locale={faIR} theme={rasamTheme(mode)}>
```

`mode` از تنظیم سیستم (`prefers-color-scheme`) یا انتخاب کاربر؛ ⛔ پیش از اولین نقاشی صفحه روی `<html>` گذاشته می‌شود تا صفحه تیره یک لحظه سفید نشود.

## آنچه AntD خودش ندارد و در CSS سراسری بسته می‌آید

- غیرفعال: شفافیت `tokens.disabled.opacity` (۴۵٪) و `cursor: not-allowed`، بی تغییر رنگ
- ⛔ هرگز `letter-spacing` روی فارسی · فقط ویژگی‌های منطقی (`margin-inline-start`، `inset-inline-end`، …)
- `prefers-reduced-motion: reduce` ← حرکت خاموش، فقط محو شدن
- گرادیان، شیشه‌ای (blur)، هاله و ایموجی ممنوع

## ⚠️ چیزی که اندازه گرفته شد

الگوریتم تیره AntD قرمز برند را تیره می‌کند (`#e71d36` ← `#c71c31`، با AntD 6.6.5). برند می‌گوید دکمه در تیره هم همان قرمز است، پس `theme.ts` آخرین قدم الگوریتم را `keepBrandRed` گذاشته است. متن قرمز (لینک، برچسب) در تیره `brand-text` روشن‌تر (`#f26b7c`) است، چون قرمز اصلی روی زمینه تیره کنتراست ۳٫۷۵ دارد و حداقل ۴٫۵ است.

## امتحان — پیش از «تمام»

`tsc` بسته سبز، بعد در مرورگر واقعی (Playwright، `.claude/skills/lexa/tools.md`): دکمه اصلی `#E71D36` در روشن **و** تیره، hover `#B8152A`، فونت Estedad بار شده (`document.fonts.check('16px Estedad')`)، `dir="rtl"`، کم‌رنگ‌ترین متن کنتراست ۴٫۵ به بالا. عرض ۱۳۶۶ و ۳۹۰، کنسول بی خطا.
