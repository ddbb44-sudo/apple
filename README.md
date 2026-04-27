# Pro Phone — صفحة منتج بأسلوب احترافي

قالب صفحة هبوط لمنتج هاتف، مستوحى من صفحات منتجات شركات التقنية الكبرى من حيث الأسلوب البصري والسلوك (سكرول مثبت، انتقالات، سلايدر ألوان، تصميم متجاوب) — مكتوب من الصفر بـ HTML / CSS / JavaScript فقط، بدون أي مكتبات خارجية.

> ملاحظة: كل النصوص والصور والكود أصلية وغير منسوخة من أي موقع. الصور عبارة عن تدرجات لونية (placeholders) — استبدلها بصورك أو فيديوهاتك متى ما حبيت.

---

## الملفات

```
.
├── index.html      ← هيكل الصفحة
├── styles.css      ← التنسيق + الأنميشن + الريسبونسف
├── script.js       ← التفاعل (Reveal، sticky panels، slider الألوان، القائمة)
└── README.md
```

---

## التشغيل المحلي

ما يحتاج build ولا npm install — افتح الملف مباشرة:

- macOS: `open index.html`
- Windows: دبل-كلك على `index.html`
- أو استخدم سيرفر بسيط:
  ```bash
  python3 -m http.server 8000
  # ثم افتح http://localhost:8000
  ```

---

## النشر على GitHub Pages

1. أنشئ مستودع جديد على GitHub (مثلاً `pro-phone`).
2. ارفع الملفات الثلاثة (`index.html`, `styles.css`, `script.js`) إلى `main`:
   ```bash
   git init
   git add .
   git commit -m "initial: pro phone landing"
   git branch -M main
   git remote add origin https://github.com/<USER>/<REPO>.git
   git push -u origin main
   ```
3. على صفحة المستودع، افتح **Settings → Pages**.
4. اختر **Source: Deploy from a branch**، الفرع **main** والمجلد **/ (root)**.
5. احفظ — بعد دقيقة الموقع يصير شغّال على:
   `https://<USER>.github.io/<REPO>/`

---

## التخصيص

### تغيير الألوان الأساسية
في `styles.css` بداية الملف:
```css
:root{
  --accent:#0a84ff;     /* اللون الرئيسي للأزرار والروابط */
  --accent-2:#bf5af2;   /* لون ثانوي */
  --bg:#000;            /* خلفية الصفحة */
  --text:#f5f5f7;       /* لون النص */
}
```

### استبدال الصور
أي عنصر ينتهي بـ `__art` أو `phone__wallpaper` يستخدم تدرج CSS. لاستخدام صورة حقيقية:
```css
.card__art--blue{
  background: url('./images/your-image.jpg') center/cover;
}
```

### تعديل النصوص والأقسام
كل النصوص في `index.html` — ابحث عن العنوان واستبدله مباشرة. لإضافة قسم جديد، انسخ أحد الأقسام الموجودة (مثل `<section class="camera">`) وعدّل محتواه.

### إضافة لون جديد للسلايدر
في `index.html` داخل `colors__swatches`:
```html
<button class="swatch" data-color="red" data-name="أحمر ناري"
        style="--c1:#ff6b6b;--c2:#8b1a1a"></button>
```
ثم في `script.js` أضف لون التظليل:
```js
const tints = { ..., red: '#1a0a0a' };
```

---

## الميزات

- ✅ تصميم متجاوب (موبايل / آيباد / ديسكتوب)
- ✅ Hero بخلفية متدرجة متحركة + هاتف معروض بـ CSS فقط
- ✅ Sticky scroll storytelling (أربع لوحات تتغير مع السكرول)
- ✅ سلايدر ألوان تفاعلي يغيّر شكل الجهاز ولون الخلفية
- ✅ Grid مرن للكاميرا والمواصفات
- ✅ قائمة موبايل (burger menu)
- ✅ تأثير parallax خفيف على الماوس
- ✅ يحترم `prefers-reduced-motion`
- ✅ RTL (عربي) جاهز

---

## الترخيص

MIT — استخدمه كما تشاء.
