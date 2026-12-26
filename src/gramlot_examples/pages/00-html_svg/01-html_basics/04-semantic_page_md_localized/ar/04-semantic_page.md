# صفحة دلالية

**جرّب هذا:** استخدم Story و Notes للتنقل بين الأقسام. قارن الرأس والملاحة والمحتوى الرئيسي والتذييل مع البنية في المصدر.

صفحة تحتوي على رأس وملاحة ومحتوى رئيسي وتذييل. ستتعلم كيف يعطي HTML لكل جزء دوراً وكيف تؤدي الروابط إلى أقسام داخل الصفحة.

**الاستخدامات:** Source و HTML/SVG أصلي. بدون data binding.

<details>
<summary>مزيد من التفاصيل</summary>

**الهدف:** بناء المناطق الدلالية وربط الملاحة بمعرفاتها.

**قبل هذا الدرس:** [e02 · النصوص والروابط](02-text_and_links.md), [e03 · القوائم](03-lists.md). 

## اقرأ الصفحة

يُعلن Source عن `header`, `nav`، معلم رئيسي، و `article`، و `aside` و `footer`. `aria_label` يُسمّي الملاحة. تستهدف روابط Story و Notes `id="story"` و `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

هنا `main_content` هو متغير عنصر، مختلف عن الطريقة Page `main(root)`.

يبني Python Source على الخادم؛ نظيره JavaScript يبنيها على Node/Bun أو في Worker منفصل. ينفذ Bindings و الإجراءات و أي Logic في المتصفح؛ لا تُنفذ نصوص Python التي تحتوي على JavaScript بواسطة Python.

## جرّبها وتنبأ بالنتيجة

1. فعّل Notes، ثم Story. تستهدف كل رابطة قسمها داخل المعاينة.
2. افحص Source: البطاقات المرئية والمعالم الدلالية إعلانات، وليست قالب HTML منفصل.

## غيّرها وتحقق من نفسك

أضف `main_content.article(id="references").h2("References")` ورابط ملاحة مع `href="#references"`.

**الإجابة:** يظهر وجهة ثالثة؛ يتعامل المتصفح مع القفزة. إضافة رابط وحده لن ينشئ مقالة.

## الحدود والخطوة التالية

لا يثبت ترميز المعالم بحد ذاته إمكانية الوصول لتطبيق كامل. هذا الدرس لا يحتوي على موجّه عميل أو قاعدة بيانات.

تابع مع [e05 · الجداول](05-tables.md). انظر أيضاً [مرجع التأليف](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) يشرح العقد الكامل.

</details>
