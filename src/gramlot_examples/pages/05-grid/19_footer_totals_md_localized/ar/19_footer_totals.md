# إجماليات التذييل

صف التذييل يجمع الأعمدة. `footer='Totals'` يعرض الصف مع تسمية، و
`totalize=True` على عمود يجمع حقله.

## جربه

- اقرأ التذييل: إجمالي الكمية وإجمالي الطلب، منسقة مع
  `footer_format='0.00'`.
- أسفل الشبكة، **إجمالي الطلب** هو عنصر صفحة يقرأ نفس المجموع من
  `^.totalize.total` في Data.
- ابحث عن `lamp`. تعرض الشبكة صفين، لكن التذييل والإجمالي للصفحة
  لا تتغير: تغطي الإجماليات كل صف من المخزن، وليس فقط الصفوف المعروضة.
- افتح Inspector وابحث عن `sample.totalize`. تكتب الشبكة مسار واحد لكل
  عمود مُجموع.

## اقرأ الكود

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` يعرض الصف بدون تسمية. `totalize=True` ينشر المجموع إلى
`.totalize.<field>` نسبة إلى مصدر الشبكة. قيمة نصية، `totalize='.summary.done'`، يعطي مسار Data آخر. يتم نشر الإجماليات أيضاً عندما لا يتم عرض صف التذييل. تُحسب القيم المنطقية كـ 0 و 1.

`footer_value` يعيّن نصاً ثابتاً للتذييل لعمود. إجمالي لا يمكن حسابه ينشر كـ null ويظهر كشرطة مع الخطأ كتلميح.
