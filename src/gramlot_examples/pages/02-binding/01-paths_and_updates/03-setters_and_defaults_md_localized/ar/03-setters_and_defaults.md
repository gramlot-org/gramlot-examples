# القيم الافتراضية والمُعيِّنات

**جرّب هذا:** قارن القيم المهيأة أدناه. تملأ القيم الافتراضية القيم المفقودة؛ يكتب dataSetter بشكل صريح ثم يتم إزالته من Source. يوضح هذا الدرس هذا التمييز عن قصد.

تبدأ الحقول بقيم يوفرها المُعيِّنات والقيم الافتراضية. تتعلم متى يتم تطبيق تلك القيم ولماذا يختلف الصفر الموجود عن القيمة المفقودة.

**الاستخدامات:** Source و Data والمؤشرات والربط الأصلي. لا توجد استدعاءات نقطة نهاية.

<details>
<summary>المزيد من التفاصيل</summary>

**الهدف:** توقع ترتيب التهيئة والتمييز بين القيمة الغائبة والصفر.

**قبل هذا الدرس:** [b01 · المؤشرات](01-pointers.md).

## اقرأ الصفحة

تعمل المُعيِّنات قبل الرسم الأول، الآباء قبل الأبناء بترتيب Source. المُعيِّن اللاحق `.customer` يفوز، لذا العرض الأول هو Grace Hopper. توفر قاموس الشحن المتداخل London.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` يفوز على `default`; تملأ القيم الافتراضية المسارات الفارغة/المفقودة، وليس `0`, `False` أو `""`. `attr_currency="EUR"` تعيّن البيانات الوصفية على عقدة Data للسعر؛ `^.price?currency` تقرأها.

يبني Python Source على الخادم؛ نظيره JavaScript يبنيه على Node/Bun أو في Worker منفصل. ينفذ Bindings و Actions وأي Logic في المتصفح؛ لا تنفذ Python السلاسل النصية التي تحتوي على JavaScript.

## جرّبها وتوقع النتيجة

1. قبل التحرير، توقع Customer = Grace Hopper و Quantity = 1 و Note = No note و Price = 12.5 و Currency = EUR و City = London.
2. ابحث عن المُعيِّن اللاحق أسفل النموذج: الموضع البصري لا يؤخر التهيئة.

## غيّره وتحقق من نفسك

أزل المُعيِّن اللاحق فقط `.customer` وأضف `pane.dataSetter(".quantity", 0)`.

**الإجابة:** بعد إعادة التحميل، Customer هو Ada Lovelace و Quantity هو 0. يفوز المُعيِّن السابق للعميل الآن؛ لا يمكن للقيمة الافتراضية للكمية أن تستبدل صفراً حقيقياً.

## القيود والخطوة التالية

هذه قيم افتراضية في وقت البناء، وليست قيم Record/new-record أو إعادة ملء تلقائية كلما قام المستخدم بمسح عنصر تحكم. مسارات الوجهة عبارة عن مسارات Data مجردة، وليست `^` مؤشرات أو `?attr` وجهات.

تابع مع [b04 · التحرير الأصلي](../02-editing/01-native_editing.md). انظر أيضًا [دليل ربط البيانات](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) يشرح العقد الكامل.

</details>
