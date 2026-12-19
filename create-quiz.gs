/**
 * ينشئ نموذج Google (اختبار) لمحور «مكونات الحاسب وفكها وتركيبها» بالأسئلة والصور والدرجات تلقائيًا.
 * طريقة الاستخدام: افتح script.google.com ← مشروع جديد ← الصق هذا الكود ← اضغط تشغيل (Run) على الدالة createQuiz
 * ووافق على الصلاحيات. بعد التشغيل اضغط «سجل التنفيذ» (Execution log) لترى رابط النموذج ورابط التعديل.
 */
const IMG_BASE = 'https://aassiry13-crypto.github.io/ac-/journey/img/';
const QUESTIONS = [
 [
  "board",
  "أي قطعة تظهر في الصورة؟",
  [
   "اللوحة الأم",
   "المعالج",
   "وحدة التخزين",
   "مزوّد الطاقة"
  ],
  0,
  "اللوحة الأم تجمع المكونات وتربطها."
 ],
 [
  "cpu",
  "ما وظيفة هذه القطعة؟",
  [
   "تخزين الملفات دائمًا",
   "تنفيذ التعليمات",
   "تغذية الجهاز بالكهرباء",
   "تبريد الجهاز"
  ],
  1,
  "المعالج ينفّذ التعليمات والعمليات الحسابية والمنطقية."
 ],
 [
  "ram",
  "ماذا يحدث للبيانات الموجودة فيها عند إطفاء الجهاز؟",
  [
   "تبقى دائمًا",
   "تنتقل إلى الشاشة",
   "تفقد محتواها",
   "تتحول إلى صور"
  ],
  2,
  "ذاكرة RAM مؤقتة وتفقد محتواها عند انقطاع الكهرباء."
 ],
 [
  "hdd",
  "أي وحدة أسرع عادة ولا تحتوي على أجزاء ميكانيكية متحركة؟",
  [
   "HDD",
   "PSU",
   "RAM",
   "SSD"
  ],
  3,
  "وحدة SSD تعتمد على ذاكرة إلكترونية دون أقراص دوارة."
 ],
 [
  "psu",
  "ما وظيفة هذه القطعة؟",
  [
   "تحويل الكهرباء وتغذية المكونات",
   "عرض الصور",
   "تخزين البيانات",
   "كتابة النص"
  ],
  0,
  "مزوّد الطاقة يوفر الجهود اللازمة للمكونات."
 ],
 [
  "gpu",
  "هذه القطعة تستخدم لمعالجة ماذا؟",
  [
   "الصوت فقط",
   "الرسوم والصور",
   "الملفات الاحتياطية",
   "الكهرباء الساكنة"
  ],
  1,
  "بطاقة الرسوميات تتولى أعمال معالجة الرسوم."
 ],
 [
  "fan",
  "لماذا نحتاج نظام التبريد؟",
  [
   "لزيادة مساحة الملفات",
   "لتحسين الصوت",
   "لتقليل حرارة المكونات",
   "لتوصيل الإنترنت"
  ],
  2,
  "المشتت والمروحة يساعدان على نقل الحرارة."
 ],
 [
  "input",
  "أي مما يلي جهاز إدخال؟",
  [
   "الشاشة",
   "الطابعة",
   "السماعة",
   "الفأرة"
  ],
  3,
  "الفأرة ترسل حركة المستخدم وأوامره إلى الحاسب."
 ],
 [
  "output",
  "ما وظيفة الشاشة؟",
  [
   "عرض المعلومات",
   "تخزين البيانات",
   "تنفيذ التعليمات",
   "إدخال النص"
  ],
  0,
  "الشاشة جهاز إخراج يعرض النتائج."
 ],
 [
  null,
  "ما الخطوة الأولى قبل فتح صندوق الحاسب؟",
  [
   "تشغيل الجهاز",
   "إيقاف الجهاز وفصل الكهرباء",
   "فك المشتت",
   "تنظيف المراوح أثناء دورانها"
  ],
  1,
  "السلامة أولًا: إيقاف الحاسب وفصل الكهرباء والحماية من الكهرباء الساكنة."
 ],
 [
  null,
  "عند تركيب RAM، ماذا تفعل إذا لم يدخل الشق بشكل صحيح؟",
  [
   "تضغط بقوة",
   "تقص الشق",
   "تراجع اتجاهها وتوافقها",
   "تثبتها بالغراء"
  ],
  2,
  "لا تستخدم القوة؛ تحقق من توافق الذاكرة واتجاه الشق."
 ],
 [
  null,
  "أي قطعة تحتفظ بالملفات عند إطفاء الجهاز؟",
  [
   "المعالج",
   "RAM",
   "المروحة",
   "SSD"
  ],
  3,
  "وحدات التخزين تحتفظ بالملفات بعد فصل الكهرباء."
 ]
];

function shuffle_(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function createQuiz() {
  const form = FormApp.create('اختبار المحور الأول: مكونات الحاسب وفكها وتركيبها');
  form.setIsQuiz(true)
      .setDescription('مقرر صيانة الحاسب الآلي · المعهد الصناعي الثانوي بالحريضة\nإعداد المدرب علي أحمد عسيري\nاقرأ كل سؤال وتأمل الصورة ثم اختر إجابة واحدة.')
      .setProgressBar(true)
      .setShowLinkToRespondAgain(false)
      .setPublishingSummary(false)
      .setConfirmationMessage('تم استلام إجاباتك، شكرًا لك. ستظهر الدرجة بعد اعتمادها من المدرب.');

  form.addTextItem().setTitle('الاسم الثلاثي').setRequired(true);
  form.addTextItem().setTitle('الرقم التدريبي').setRequired(true);

  shuffle_(QUESTIONS).forEach(function (q, n) {
    const key = q[0], title = q[1], options = q[2], correct = q[3], why = q[4];
    if (key) {
      try {
        const blob = UrlFetchApp.fetch(IMG_BASE + key + '.jpg').getBlob();
        form.addImageItem().setImage(blob).setTitle('صورة السؤال ' + (n + 1)).setWidth(500);
      } catch (e) {
        Logger.log('تعذر جلب صورة ' + key + ': ' + e);
      }
    }
    const item = form.addMultipleChoiceItem();
    const choices = shuffle_(options.map(function (o, i) { return item.createChoice(o, i === correct); }));
    item.setTitle((n + 1) + '. ' + title)
        .setChoices(choices)
        .setRequired(true)
        .setPoints(1)
        .setFeedbackForCorrect(FormApp.createFeedback().setText('✓ إجابة صحيحة. ' + why).build())
        .setFeedbackForIncorrect(FormApp.createFeedback().setText('الإجابة الصحيحة: ' + options[correct] + '. ' + why).build());
  });

  const ss = SpreadsheetApp.create('درجات اختبار المحور الأول - مكونات الحاسب');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('رابط الاختبار للمتدربين: ' + form.getPublishedUrl());
  Logger.log('رابط تعديل النموذج: ' + form.getEditUrl());
  Logger.log('جدول الدرجات: ' + ss.getUrl());
}
