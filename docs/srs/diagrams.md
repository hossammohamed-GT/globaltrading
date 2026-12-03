# الرسومات التوضيحية للمتطلبات

**مسودة مراجعة 0.2.** الرسومات SVG قابلة للعرض دون إنترنت أو Node، ومع كل رسم مصدر Mermaid قابل للتعديل. التسميات داخل الرسومات بالإنجليزية، والشرح بالعربية. مصادر Mermaid تمثل العلاقات؛ مواقع العناصر في SVG تنسيق توثيقي وليست مولدة آليًا من محرك Mermaid.

الأرقام أمثلة توضيحية. عند اختلاف الرسم وقاعدة عمل أو قرار معتمد، نسجل التعارض ونحدّث الاثنين؛ لا يمنح الرسم صلاحيات أو شروطًا غير معتمدة.

## D-01 — سياق المنصة والأطراف

![سياق المنصة والأطراف](diagrams/01-platform-context.svg)

العملاء والموظفون يصلون إلى منصة واحدة؛ LUFLY مصدر خارجي للقراءة، ولا يصل المتصفح إلى MySQL. الحدود ليست تقسيم Microservices.

[فتح الرسم](diagrams/01-platform-context.svg) · [مصدر Mermaid](diagrams/01-platform-context.mmd)

## D-02 — رحلة العميل من الاكتشاف إلى التسليم

![رحلة العميل من الاكتشاف إلى التسليم](diagrams/02-customer-to-delivery.svg)

مسار تلخيصي؛ مخزون جاهز لا يحتاج تصنيعًا، ومراجعات العميل تعيد البنود للمرحلة المناسبة. الطلب الأولي لا يساوي دفعًا فوريًا.

[فتح الرسم](diagrams/02-customer-to-delivery.svg) · [مصدر Mermaid](diagrams/02-customer-to-delivery.mmd)

## D-03 — مصادر المنتجات والعائلات والإصدارات

![مصادر المنتجات والعائلات والإصدارات](diagrams/03-product-ownership.svg)

لا يعني الكتالوج الموحد نسخ قاعدة LUFLY. تفاصيل الكاش والهوية والوراثة تحتاج عقد API. لا يُؤخذ مخزون Global من stock_status الخارجي.

[فتح الرسم](diagrams/03-product-ownership.svg) · [مصدر Mermaid](diagrams/03-product-ownership.mmd)

## D-04 — بوابات اعتماد الطلب التجاري

![بوابات اعتماد الطلب التجاري](diagrams/04-commercial-state-gates.svg)

اسم الحالة النهائي وشروط الدفع والائتمان تحتاج اعتمادًا. طلب التعديل يولد نسخة عرض جديدة، ولا يحرر النسخة الصادرة. تأكيد الطلب لا يعني تسليمه.

[فتح الرسم](diagrams/04-commercial-state-gates.svg) · [مصدر Mermaid](diagrams/04-commercial-state-gates.mmd)

## D-05 — المشروعات والمراجعات والاعتماد

![المشروعات والمراجعات والاعتماد](diagrams/05-project-revision-workflow.svg)

الرسم يرتب العلاقة وليس ترتيبًا إلزاميًا لكل مشروع؛ بعض الخطوات اختيارية أو متوازية. موافقة إصدار لا تنتقل للجديد، وPO العميل غير PO المورد.

[فتح الرسم](diagrams/05-project-revision-workflow.svg) · [مصدر Mermaid](diagrams/05-project-revision-workflow.mmd)

## D-06 — توزيع الكمية بين مصادر التوريد

![توزيع الكمية بين مصادر التوريد](diagrams/06-mixed-supply-allocation.svg)

الأرقام مثال فقط. الإضافي لا يرفع احتياج العميل، ولا يظهر كمتاح قبل الاستلام والفحص. قد تُجمع مشتريات عدة طلبات؛ لا علاقة واحد لواحد مفترضة.

[فتح الرسم](diagrams/06-mixed-supply-allocation.svg) · [مصدر Mermaid](diagrams/06-mixed-supply-allocation.mmd)

## D-07 — الاستلام والفحص والحجز والصرف

![الاستلام والفحص والحجز والصرف](diagrams/07-inventory-eligibility.svg)

الوارد ليس متاحًا؛ الفحص يقسم الكميات. الحجز لا يخصم الفعلي، والصرف يستهلك الحجز ويخفض الفعلي مرة واحدة. ledger يميز أنواع الأثر ولا يجمع الحجز كخروج فعلي.

[فتح الرسم](diagrams/07-inventory-eligibility.svg) · [مصدر Mermaid](diagrams/07-inventory-eligibility.mmd)

## D-08 — التحقق من الدفع ومنع التكرار

![التحقق من الدفع ومنع التكرار](diagrams/08-payment-verification-flow.svg)

هذا مخطط تدفق أمني وليس عقد مزود محدد. الإشعارات المكررة والمزورة والمتأخرة وفشل handover يجب اختبارها، وصفحة نجاح المتصفح لا تؤكد الدفع.

[فتح الرسم](diagrams/08-payment-verification-flow.svg) · [مصدر Mermaid](diagrams/08-payment-verification-flow.mmd)

## D-09 — الوصول للعميل والمستندات الخاصة

![الوصول للعميل والمستندات الخاصة](diagrams/09-customer-access-boundaries.svg)

كل قراءة وتنزيل وتصدير واعتماد له نطاق وصلاحية، وليس مجرد إخفاء رابط. الرابط لا يسمح بتغيير الحالة عند زيارة GET أو عند فحصه آليًا من البريد.

[فتح الرسم](diagrams/09-customer-access-boundaries.svg) · [مصدر Mermaid](diagrams/09-customer-access-boundaries.mmd)

## D-10 — العلاقات المفاهيمية — ليست مخطط قاعدة تنفيذية

![العلاقات المفاهيمية — ليست مخطط قاعدة تنفيذية](diagrams/10-conceptual-relationships.svg)

يعرض أهم العلاقات فقط، ولا يثبت أسماء أو عدد الجداول. بنود الطلب لها تخصيصات متعددة، والشحنات تربط عدة بنود. ملف Mermaid المجاور يحتوي ER مفاهيميًا أكثر صراحةً.

[فتح الرسم](diagrams/10-conceptual-relationships.svg) · [مصدر Mermaid](diagrams/10-conceptual-relationships.mmd)

## D-11 — التشغيل دون Node في الإنتاج

![التشغيل دون Node في الإنتاج](diagrams/11-production-without-node.svg)

لا SSR runtime ولا npm على الإنتاج. CSR/prerender وتواتر بناء الصفحات يحتاج اعتماد SEO. MySQL والملفات الخاصة غير مكشوفة، وCLI/cron/workers لم يتم التحقق منها.

[فتح الرسم](diagrams/11-production-without-node.svg) · [مصدر Mermaid](diagrams/11-production-without-node.mmd)

## D-12 — الإصدارات وترقية البيانات الآمنة

![الإصدارات وترقية البيانات الآمنة](diagrams/12-safe-release-lifecycle.svg)

extract وحده لا يحدّث MySQL. لا fresh ولا استبدال DB. رجوع الكود لا يعكس schema تلقائيًا، واستعادة backup قد تفقد معاملات أحدث؛ لذلك يلزم قرار استرجاع واعٍ.

[فتح الرسم](diagrams/12-safe-release-lifecycle.svg) · [مصدر Mermaid](diagrams/12-safe-release-lifecycle.mmd)

## D-13 — التجربة التفاعلية وقائمة المواد التقديرية

![التجربة التفاعلية وقائمة المواد التقديرية](diagrams/13-central-vacuum-review.svg)

المخرج تقديري لا اعتماد هندسي. التوافق لا يُستنتج من شعار العلامة في الرسم، والبيانات المفقودة تؤدي لتنبيه أو توقف توصية لا اختلاق مكونات.

[فتح الرسم](diagrams/13-central-vacuum-review.svg) · [مصدر Mermaid](diagrams/13-central-vacuum-review.mmd)
