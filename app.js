/* موجز — Muwjaz : page wiring, both languages, the report itself. */
(function () {
  'use strict';

  var C = window.MUJAZ_CORE;
  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  var T = {
    ar: {
      brand: 'موجز', brandSub: 'تقرير الشهر',
      h1: 'تقرير الشهر جاهز قبل ما حد يطلبه منك',
      lede: 'ارفع ملف أرقام الشهر — أي جدول فيه تاريخ ومبلغ — ويطلع لك تقرير شهري مرتب: الدخل، المصروفات، الصافي، أكبر البنود، والمقارنة بالشهر اللي قبله. جاهز للطباعة أو الإرسال.',
      fInst: 'اسم المؤسسة (يظهر على التقرير)', fInstPh: 'مثال: مدرسة النور',
      fCur: 'العملة (اختياري)', fCurPh: '$ / ر.س / AED',
      dropMain: 'ملف الشهر', dropMainSub: 'Excel أو CSV — التاريخ والمبلغ يكفيان. الملف يُقرأ داخل متصفحك.',
      dropPrev: 'الشهر السابق (اختياري)', dropPrevSub: 'ملف شهر تاني، لو ملفك الحالي فيه شهر واحد بس.',
      btnBuild: 'أنشئ التقرير', btnDemo: 'جرّب على ملف مثال', btnSample: 'نزّل ملف المثال',
      privacy: 'لا يُرفع أي ملف إلى أي سيرفر: القراءة والحساب داخل متصفحك، ويختفي كل شيء لما تقفل الصفحة.',
      whatTitle: 'اللي يطلع لك',
      what1: 'صفحة واحدة فيها الدخل والمصروفات والصافي وهامش الربح.',
      what2: 'أكبر بنود المصروف ونسبتها من الإجمالي، وترتيبها.',
      what3: 'مقارنة بالشهر السابق: كل بند زاد ولا قلّ، وبكم.',
      what4: 'رسم بياني للشهور اللي في ملفك، من غير أي رقم من برّه.',
      what5: 'نسخة PDF بالطباعة، وجدول الأرقام تنزّله CSV.',
      whoTitle: 'لمين',
      who1: 'مدارس ومعاهد: رسوم، رواتب، مرافق، نقل.',
      who2: 'عيادات ومراكز: كشوفات، إجراءات، مستلزمات، إيجار.',
      who3: 'شركات ومتاجر صغيرة: مبيعات، تكلفة، مصروفات تشغيل.',
      who4: 'جمعيات وفرق: تبرعات ومصروفات برامج.',
      howTitle: 'إزاي تشتغل',
      how1t: 'نزّل ملف المثال', how1: 'شوف شكل الأعمدة المطلوب على أرقام مثال واضحة إنها مثال.',
      how2t: 'ارفع ملف الشهر', how2: 'xlsx أو csv، عربي أو إنجليزي، وأرقام عربية مقبولة.',
      how3t: 'خُد التقرير', how3: 'راجعه، غيّر الشهر من القائمة، واطبعه PDF أو نزّل الأرقام.',
      limTitle: 'اللي ما يعملهوش',
      lim1: 'ما يحسبش ضرائب ولا يعمل قوائم مالية معتمدة، وما يبديش رأيًا في أداء المؤسسة.',
      lim2: 'ما يخترعش رقم: لو الأرقام ناقصة أو صفوف ما اتقرتش، بيقولها في التقرير نفسه.',
      lim3: 'ما يجمّعش صفوف الإجمالي مع التفاصيل، عشان ما يتحسبش مرتين.',
      faqTitle: 'أسئلة متكررة',
      faq1q: 'محتاج أعمل حساب؟', faq1a: 'لا. الصفحة تفتح وتشتغل من غير تسجيل، ومن غير ما تدخل أي بيانات عنك.',
      faq2q: 'بياناتي بتترفع على سيرفر؟', faq2a: 'لا. الملف يتقرأ ويتحسب داخل المتصفح، وما يطلعش من جهازك.',
      faq3q: 'إيه شكل الملف المطلوب؟', faq3a: 'أي جدول فيه صف عناوين، وعمود تاريخ، وعمود مبلغ. ويفضّل كمان عمود تصنيف (بند المصروف) وعمود نوع (إيراد/مصروف). التقرير بيوريك الأعمدة اللي قراها.',
      faq4q: 'وإذا ملفي فيه شهر واحد بس؟', faq4a: 'التقرير يطلع عادي، وقسم المقارنة يظهر «لا يوجد شهر سابق في الملف» بدل ما يخترع مقارنة. لو عندك ملف الشهر السابق ارفعه في الخانة التانية.',
      faq5q: 'ينفع أرقام عربية وتواريخ بأشكال مختلفة؟', faq5a: 'ينفع: ١٢٣٤٫٥٠ و1,234.50 و1.234,50، وتواريخ مثل 2026-12-02 و02/12/2026 و«ديسمبر 2026» و«Dec 2026».',
      btnBack: 'تقرير جديد', selMonth: 'الشهر', btnPrint: 'طباعة / PDF', btnCsv: 'تنزيل الأرقام CSV',
      afterNote: 'التقرير مبني على الملف اللي رفعته بس. لو راجعت الملف وغيّرت أرقام، ارفعه تاني ويطلع تقرير جديد.',
      footLeft: 'موجز — تقرير شهري من ملف أرقامك.', footRight: 'كل الأرقام محسوبة من الملف داخل المتصفح. لا رقم مقدَّر.',
      errNoCols: 'ما لقيناش عمود مبلغ وتاريخ في الملف. لازم صف عناوين فيه كلمة «مبلغ» أو «amount»، وعمود تاريخ. نزّل ملف المثال تشوف الشكل.',
      errNoRows: 'الملف اتقرا، لكن مفيش صف واحد فيه تاريخ ومبلغ مقروء. راجع عمود التاريخ والمبلغ.',
      errRead: 'الملف ما اتقراش. جرّب تحفظه CSV أو xlsx تاني.',
      reading: 'بيقرا الملف…',
      picked: 'تم اختيار: ',
      demoInst: 'مدرسة النور — مثال',
      // report
      rKind: 'تقرير شهري', rPrepared: 'أُعدّ في', rExample: 'بيانات مثال',
      rExampleFoot: 'هذا تقرير على بيانات مثال أنشأناها للعرض، وليست أرقام مؤسسة حقيقية.',
      rNoInst: 'المؤسسة',
      kIncome: 'الدخل', kExpense: 'المصروفات', kNet: 'الصافي', kTop: 'أكبر بند مصروف',
      kOps: 'عملية مسجّلة', kOps2: 'عملية', kMargin: 'هامش من الدخل', kOfExpense: 'من المصروفات',
      sTitle: 'الشهر في كام سطر',
      sLine1: 'في {month}، الدخل {income} والمصروفات {expense}، فالصافي {net}.',
      sNeg: 'يعني المصروفات زادت عن الدخل بـ {gap}.',
      sMargin: 'الهامش {m}% من الدخل.',
      sExpUp: 'المصروفات زادت {p}% عن {prev}.',
      sExpDown: 'المصروفات قلّت {p}% عن {prev}.',
      sExpFlat: 'المصروفات زي الشهر اللي قبله تقريبًا ({prev}).',
      sIncUp: 'الدخل زاد {p}% عن {prev}.',
      sIncDown: 'الدخل قلّ {p}% عن {prev}.',
      sIncFlat: 'الدخل زي الشهر اللي قبله تقريبًا ({prev}).',
      sTop: 'أكبر بند مصروف هو {name} بـ {amount}، وهو {share}% من المصروفات.',
      sTopMoveUp: 'زاد {p}% عن الشهر السابق.',
      sTopMoveDown: 'قلّ {p}% عن الشهر السابق.',
      sNoPrev: 'الملف فيه شهر واحد، فمفيش مقارنة بالشهر السابق.',
      sUnclass: '{n} صفوف بمبلغ {amount} ما اتحددش نوعها (إيراد ولا مصروف)، فهي مش داخلة في الأرقام فوق.',
      cTitle: 'الشهور اللي في ملفك',
      cIncome: 'الدخل', cExpense: 'المصروفات',
      tExpTitle: 'بنود المصروف',
      tIncTitle: 'مصادر الدخل',
      thCat: 'البند', thAmount: 'المبلغ', thShare: 'النسبة', thPrev: 'مقارنة بالشهر السابق', thTotal: 'الإجمالي',
      noPrevCell: 'لا يوجد شهر سابق', flat: 'ثابت', up: 'زاد', down: 'قلّ',
      cmpTitle: 'الشهر اللي قبله',
      cmpIncome: 'الدخل', cmpExpense: 'المصروفات', cmpNet: 'الصافي',
      cmpNone: 'لا يوجد شهر سابق في الملف، فما فيش مقارنة. لو عندك ملف الشهر السابق، ارفعه في الخانة التانية ويظهر هنا.',
      notesTitle: 'ما لم يدخل في الأرقام',
      notesClean: 'كل صفوف الملف اتقرت واستُخدمت. مفيش صفوف متروكة.',
      nSkippedTotal: '{n} صف إجمالي/مجموع اتساب برّه عشان ما يتحسبش مرتين.',
      nSkippedNoAmount: '{n} صف من غير مبلغ مقروء.',
      nUndated: '{n} صف من غير تاريخ، فما اتحددش شهره.',
      nUnclassified: '{n} صف بمبلغ {amount} ما اتحددش إيراد ولا مصروف، فمش داخل في الأرقام.',
      nAmbiguous: '{n} تاريخ ينفع يتقرا يوم/شهر أو شهر/يوم؛ قريناه يوم/شهر.',
      nNegative: '{n} مصروف مسجّل بالسالب، خدناه بقيمته المطلقة.',
      nBlank: '{n} صف فاضي.',
      nPrevSkippedTotal: 'في ملف الشهر السابق: {n} صف إجمالي اتساب برّه.',
      nPrevUndated: 'في ملف الشهر السابق: {n} صف من غير تاريخ.',
      nPrevUnclassified: 'في ملف الشهر السابق: {n} صف ما اتحددش نوعه.',
      samplesLabel: 'أمثلة: ',
      mapTitle: 'كيف قرأنا ملفك',
      mapDate: 'التاريخ', mapDesc: 'البيان', mapCat: 'التصنيف', mapType: 'النوع', mapAmount: 'المبلغ',
      mapDebit: 'مدين (مصروف)', mapCredit: 'دائن (إيراد)',
      mapRows: 'قرأنا {read} صف واستخدمنا {used} في الأرقام.',
      mapDc: 'قرأنا عمود «مدين» كمصروف وعمود «دائن» كإيراد.',
      pFootL: 'مبني على الملف الذي رفعته. كل رقم محسوب منه.',
      pFootR: 'صفحة {page}',
      csvHeader: 'البند,المبلغ,النسبة',
      unit: 'عملية'
    },
    en: {
      brand: 'Muwjaz', brandSub: 'monthly report',
      h1: 'The month\'s report, ready before anyone asks',
      lede: 'Upload the month\'s figures — any sheet with a date and an amount — and get a tidy monthly report: income, spending, net, the biggest categories, and how they moved since last month. Ready to print or send.',
      fInst: 'Institution name (shown on the report)', fInstPh: 'e.g. Al Noor School',
      fCur: 'Currency (optional)', fCurPh: '$ / SAR / AED',
      dropMain: 'This month\'s file', dropMainSub: 'Excel or CSV — a date and an amount are enough. The file is read in your browser.',
      dropPrev: 'Previous month (optional)', dropPrevSub: 'Another month\'s file, if this one covers a single month.',
      btnBuild: 'Build the report', btnDemo: 'Try an example file', btnSample: 'Download the example file',
      privacy: 'No file is uploaded to any server: reading and calculating happen in your browser, and nothing is kept when you close the page.',
      whatTitle: 'What you get',
      what1: 'One page with income, spending, net and margin.',
      what2: 'The largest spending categories, their share of the total, ranked.',
      what3: 'Comparison with the previous month: which category moved, and by how much.',
      what4: 'A chart of the months inside your own file, with no outside figure.',
      what5: 'A print-to-PDF copy, and the numbers as a CSV download.',
      whoTitle: 'Who it is for',
      who1: 'Schools and institutes: fees, salaries, utilities, transport.',
      who2: 'Clinics and centres: consultations, procedures, supplies, rent.',
      who3: 'Small companies and shops: sales, cost, operating expenses.',
      who4: 'Associations and teams: donations and programme spending.',
      howTitle: 'How it works',
      how1t: 'Download the example', how1: 'See the column layout on figures marked clearly as an example.',
      how2t: 'Upload the month', how2: 'xlsx or csv, Arabic or English, Arabic-Indic digits accepted.',
      how3t: 'Take the report', how3: 'Check it, switch the month, then print to PDF or download the numbers.',
      limTitle: 'What it does not do',
      lim1: 'It does not calculate tax or produce audited statements, and it does not judge how the institution is doing.',
      lim2: 'It does not invent a number: rows it could not read are named in the report itself.',
      lim3: 'It does not add total rows to the detail, so nothing is counted twice.',
      faqTitle: 'Questions',
      faq1q: 'Do I need an account?', faq1a: 'No. The page opens and works with no sign-up and no details about you.',
      faq2q: 'Is my data uploaded anywhere?', faq2a: 'No. The file is read and calculated inside the browser and never leaves your device.',
      faq3q: 'What file shape do I need?', faq3a: 'Any sheet with a header row, a date column and an amount column. A category column (the spending item) and a type column (income/expense) make it better. The report shows which columns it read.',
      faq4q: 'What if my file has only one month?', faq4a: 'The report still works, and the comparison section says there is no previous month instead of inventing one. If you have last month\'s file, put it in the second box.',
      faq5q: 'Arabic digits and mixed date formats?', faq5a: 'Yes: ١٢٣٤٫٥٠, 1,234.50 and 1.234,50, and dates like 2026-12-02, 02/12/2026, "December 2026" or "Dec 2026".',
      btnBack: 'New report', selMonth: 'Month', btnPrint: 'Print / PDF', btnCsv: 'Download numbers CSV',
      afterNote: 'The report is built from the file you uploaded only. If you change the file, upload it again for a new report.',
      footLeft: 'Muwjaz — a monthly report from your own figures.', footRight: 'Every figure is calculated from the file in your browser. None is estimated.',
      errNoCols: 'No amount and date columns were found. The sheet needs a header row with a word like "amount" or «مبلغ», and a date column. Download the example file to see the shape.',
      errNoRows: 'The file was read, but no row had both a readable date and an amount. Check the date and amount columns.',
      errRead: 'The file could not be read. Try saving it again as CSV or xlsx.',
      reading: 'Reading the file…',
      picked: 'Selected: ',
      demoInst: 'Al Noor School — example',
      rKind: 'Monthly report', rPrepared: 'Prepared', rExample: 'Example data',
      rExampleFoot: 'This report runs on example data we built for the demo; these are not a real institution\'s figures.',
      rNoInst: 'Institution',
      kIncome: 'Income', kExpense: 'Spending', kNet: 'Net', kTop: 'Largest spending category',
      kOps: 'entries recorded', kOps2: 'entries', kMargin: 'of income', kOfExpense: 'of spending',
      sTitle: 'The month in a few lines',
      sLine1: 'In {month}, income was {income} and spending {expense}, leaving {net}.',
      sNeg: 'Spending was {gap} more than income.',
      sMargin: 'That is a {m}% margin on income.',
      sExpUp: 'Spending rose {p}% on {prev}.',
      sExpDown: 'Spending fell {p}% on {prev}.',
      sExpFlat: 'Spending is about level with {prev}.',
      sIncUp: 'Income rose {p}% on {prev}.',
      sIncDown: 'Income fell {p}% on {prev}.',
      sIncFlat: 'Income is about level with {prev}.',
      sTop: 'The largest spending category is {name} at {amount}, {share}% of all spending.',
      sTopMoveUp: 'It rose {p}% on the previous month.',
      sTopMoveDown: 'It fell {p}% on the previous month.',
      sNoPrev: 'The file holds one month, so there is nothing to compare against.',
      sUnclass: '{n} rows totalling {amount} could not be classified as income or spending, so they are not in the figures above.',
      cTitle: 'The months in your file',
      cIncome: 'Income', cExpense: 'Spending',
      tExpTitle: 'Spending categories',
      tIncTitle: 'Income sources',
      thCat: 'Category', thAmount: 'Amount', thShare: 'Share', thPrev: 'Against last month', thTotal: 'Total',
      noPrevCell: 'no previous month', flat: 'flat', up: 'up', down: 'down',
      cmpTitle: 'The month before',
      cmpIncome: 'Income', cmpExpense: 'Spending', cmpNet: 'Net',
      cmpNone: 'There is no previous month in the file, so there is no comparison. If you have last month\'s file, put it in the second box and it appears here.',
      notesTitle: 'What is not in the figures',
      notesClean: 'Every row in the file was read and used. Nothing was left out.',
      nSkippedTotal: '{n} total/subtotal rows were ignored so nothing is counted twice.',
      nSkippedNoAmount: '{n} rows had no readable amount.',
      nUndated: '{n} rows had no date, so they could not be placed in a month.',
      nUnclassified: '{n} rows totalling {amount} could not be classified, so they are not in the figures.',
      nAmbiguous: '{n} dates could be read day/month or month/day; they were read as day/month.',
      nNegative: '{n} expenses were recorded as negative; their absolute value was used.',
      nBlank: '{n} blank rows.',
      nPrevSkippedTotal: 'In last month\'s file: {n} total rows ignored.',
      nPrevUndated: 'In last month\'s file: {n} rows had no date.',
      nPrevUnclassified: 'In last month\'s file: {n} rows could not be classified.',
      samplesLabel: 'Examples: ',
      mapTitle: 'How we read your file',
      mapDate: 'Date', mapDesc: 'Description', mapCat: 'Category', mapType: 'Type', mapAmount: 'Amount',
      mapDebit: 'Debit (spending)', mapCredit: 'Credit (income)',
      mapRows: 'Read {read} rows and used {used} in the figures.',
      mapDc: 'The debit column was read as spending and the credit column as income.',
      pFootL: 'Built from the file you uploaded. Every figure is calculated from it.',
      pFootR: 'page {page}',
      csvHeader: 'Category,Amount,Share',
      unit: 'entries'
    }
  };

  var state = {
    lang: 'ar', model: null, mainRows: null, prevRows: null, mainName: '',
    isExample: false, inst: '', cur: ''
  };

  var $ = function (id) { return document.getElementById(id); };

  function t(k) { return (T[state.lang] && T[state.lang][k]) || k; }

  function fill(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] == null ? m : vars[k];
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function money(n) {
    if (n == null || !isFinite(n)) return '—';
    var s = C.formatMoney(n);
    return state.cur ? s + ' ' + esc(state.cur) : s;
  }

  function pct(x) { return x == null || !isFinite(x) ? '—' : C.formatPct(x); }

  function monthLabel(key) {
    var p = String(key).split('-'), y = +p[0], m = +p[1];
    return (state.lang === 'ar' ? AR_MONTHS[m - 1] : EN_MONTHS[m - 1]) + ' ' + y;
  }

  function todayLabel() {
    var d = new Date();
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    if (state.lang === 'ar') return day + ' ' + AR_MONTHS[m - 1] + ' ' + y;
    return EN_MONTHS[m - 1] + ' ' + day + ', ' + y;
  }

  /* ------------------------------------------------------------ language */

  function applyLang(lang, keep) {
    state.lang = lang;
    try { localStorage.setItem('mujaz.lang', lang); } catch (e) {}
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar'
      ? 'موجز — تقرير الشهر جاهز من ملف أرقامك'
      : 'Muwjaz — a finished monthly report from your own figures';
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (n) {
      n.textContent = t(n.getAttribute('data-t'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ph]'), function (n) {
      n.setAttribute('placeholder', t(n.getAttribute('data-ph')));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.lbtn'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === lang);
    });
    if (state.isExample && !$('instName').value.trim()) $('instName').value = t('demoInst');
    if (state.model) renderReport();
  }

  /* --------------------------------------------------------------- files */

  function readAny(file, cb) {
    var name = (file.name || '').toLowerCase();
    var reader = new FileReader();
    if (/\.(xlsx|xls|xlsm)$/.test(name)) {
      reader.onerror = function () { cb(new Error('read')); };
      reader.onload = function (e) {
        try {
          var wb = XLSX.read(new Uint8Array(e.target.result), { type: 'array', cellDates: true });
          var best = null;
          wb.SheetNames.forEach(function (sn) {
            var aoa = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: null, blankrows: false });
            if (!aoa || !aoa.length) return;
            var ok = C.detectColumns(aoa) ? 1 : 0;
            var score = ok * 1000 + aoa.length;
            if (!best || score > best.score) best = { rows: aoa, score: score };
          });
          if (!best) return cb(new Error('read'));
          cb(null, best.rows);
        } catch (err) { cb(err); }
      };
      reader.readAsArrayBuffer(file);
    } else {
      reader.onerror = function () { cb(new Error('read')); };
      reader.onload = function (e) {
        try { cb(null, C.parseCSV(String(e.target.result))); }
        catch (err) { cb(err); }
      };
      reader.readAsText(file, 'utf-8');
    }
  }

  function showErr(msg) {
    var box = $('errBox');
    box.textContent = msg;
    box.hidden = !msg;
  }

  function setPicked(id, text, bad) {
    var p = $(id);
    p.textContent = text || '';
    p.classList.toggle('bad', !!bad);
  }

  function wireDrop(dropId, inputId, pickedId, slot) {
    var drop = $(dropId), input = $(inputId);
    drop.addEventListener('click', function () { input.click(); });
    drop.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) {
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) takeFile(f, pickedId, slot);
    });
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) takeFile(input.files[0], pickedId, slot);
    });
  }

  function takeFile(file, pickedId, slot) {
    showErr('');
    setPicked(pickedId, t('reading'));
    readAny(file, function (err, rows) {
      if (err) { setPicked(pickedId, t('errRead'), true); return; }
      if (slot === 'main') { state.mainRows = rows; state.mainName = file.name; state.isExample = false; }
      else { state.prevRows = rows; }
      setPicked(pickedId, t('picked') + file.name);
      if (state.isExample === false) {
        /* a real upload replaces the demo label */
      }
    });
  }

  /* -------------------------------------------------------------- report */

  function build(monthOverride) {
    showErr('');
    if (!state.mainRows) { showErr(t('errNoCols')); return; }
    var model = C.buildReport(state.mainRows, {
      prevRows: state.prevRows, currency: state.cur, month: monthOverride || null
    });
    if (!model.ok) {
      showErr(model.reason === 'no_columns' ? t('errNoCols') : t('errNoRows'));
      return;
    }
    state.model = model;
    $('view-start').hidden = true;
    $('view-report').hidden = false;
    renderReport();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function barChart(model) {
    var series = model.series || [];
    if (!series.length) return '';
    var W = 660, H = 210, padL = 8, padR = 8, padB = 34, padT = 14;
    var max = 0;
    series.forEach(function (s) { max = Math.max(max, s.income, s.expense); });
    if (max <= 0) max = 1;
    var nice = Math.pow(10, Math.floor(Math.log(max) / Math.LN10));
    var top = Math.ceil(max / nice) * nice;
    if (top < max) top = max;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var slot = plotW / series.length;
    var bw = Math.min(38, slot * 0.30);
    var out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t('cTitle')) + '">'];
    out.push('<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="#d9d2c6" stroke-width="1"/>');
    series.forEach(function (s, i) {
      var cx = padL + slot * i + slot / 2;
      var hi = top ? (s.income / top) * plotH : 0;
      var he = top ? (s.expense / top) * plotH : 0;
      var x1 = cx - bw - 2, x2 = cx + 2;
      out.push('<rect x="' + x1.toFixed(1) + '" y="' + (padT + plotH - hi).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(hi, 0).toFixed(1) + '" rx="3" fill="#123a5c"/>');
      out.push('<rect x="' + x2.toFixed(1) + '" y="' + (padT + plotH - he).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(he, 0).toFixed(1) + '" rx="3" fill="#b3441f"/>');
      out.push('<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH + 17) + '" text-anchor="middle" font-size="11.5" fill="#6b7688">' + esc(monthLabel(s.month)) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  function deltaCell(c) {
    if (c.prev == null) return '<span class="delta-flat">' + esc(t('noPrevCell')) + '</span>';
    if (c.deltaAbs != null && Math.abs(c.deltaAbs) < 0.005) return '<span class="delta-flat">' + esc(t('flat')) + '</span>';
    if (c.delta == null) return '<span class="delta-up">' + esc(t('up')) + ' ' + money(c.deltaAbs) + '</span>';
    var up = c.delta > 0;
    var cls = up ? 'delta-up' : 'delta-down';
    return '<span class="' + cls + '">' + esc(up ? t('up') : t('down')) + ' ' + pct(Math.abs(c.delta)) + '</span>';
  }

  function catTable(list, total, title) {
    if (!list.length) return '';
    var rows = list.map(function (c) {
      var share = Math.max(1, Math.round(c.share));
      return '<tr>' +
        '<td>' + esc(c.name) + '</td>' +
        '<td class="num">' + money(c.amount) + '</td>' +
        '<td class="num"><div class="sharebox"><span>' + pct(c.share) + '</span><i class="bar" style="width:' + share + '%"></i></div></td>' +
        '<td class="num">' + deltaCell(c) + '</td>' +
        '</tr>';
    }).join('');
    return '<div class="psec"><h3>' + esc(title) + '</h3>' +
      '<table class="pt fixed"><colgroup><col style="width:34%"><col style="width:20%"><col style="width:16%"><col style="width:30%"></colgroup>' +
      '<thead><tr>' +
      '<th>' + esc(t('thCat')) + '</th><th class="num">' + esc(t('thAmount')) + '</th>' +
      '<th class="num">' + esc(t('thShare')) + '</th>' +
      '<th class="num">' + esc(t('thPrev')) + '</th>' +
      '</tr></thead><tbody>' + rows +
      '<tr class="total"><td>' + esc(t('thTotal')) + '</td><td class="num">' + money(total) + '</td>' +
      '<td class="num">100%</td><td class="num"></td></tr>' +
      '</tbody></table></div>';
  }

  function summarySentences(m) {
    var s = [];
    var L = t('sLine1');
    s.push(fill(L, {
      month: monthLabel(m.month), income: money(m.totals.income),
      expense: money(m.totals.expense), net: money(m.totals.net)
    }));
    if (m.totals.net < 0) s.push(fill(t('sNeg'), { gap: money(Math.abs(m.totals.net)) }));
    else if (m.totals.margin != null) s.push(fill(t('sMargin'), { m: C.formatPct(m.totals.margin) }));

    if (m.prev) {
      var prevLbl = monthLabel(m.prev.month);
      if (m.prev.expense > 0) {
        var pe = ((m.totals.expense - m.prev.expense) / m.prev.expense) * 100;
        if (Math.abs(pe) < 0.5) s.push(fill(t('sExpFlat'), { prev: prevLbl }));
        else s.push(fill(pe > 0 ? t('sExpUp') : t('sExpDown'), { p: C.formatPct(Math.abs(pe)), prev: prevLbl }));
      }
      if (m.prev.income > 0) {
        var pi = ((m.totals.income - m.prev.income) / m.prev.income) * 100;
        if (Math.abs(pi) < 0.5) s.push(fill(t('sIncFlat'), { prev: prevLbl }));
        else s.push(fill(pi > 0 ? t('sIncUp') : t('sIncDown'), { p: C.formatPct(Math.abs(pi)), prev: prevLbl }));
      }
    }
    var top = m.categories.expense[0];
    if (top) {
      s.push(fill(t('sTop'), { name: top.name, amount: money(top.amount), share: C.formatPct(top.share) }));
      if (top.delta != null && Math.abs(top.delta) >= 0.5) {
        s.push(fill(top.delta > 0 ? t('sTopMoveUp') : t('sTopMoveDown'), { p: C.formatPct(Math.abs(top.delta)) }));
      }
    }
    if (!m.prev) s.push(t('sNoPrev'));
    if (m.unclassified && m.unclassified.count > 0) {
      s.push(fill(t('sUnclass'), { n: m.unclassified.count, amount: money(m.unclassified.amount) }));
    }
    return s;
  }

  function notesBox(m) {
    var items = [];
    (m.notes || []).forEach(function (n) {
      var key = 'n' + n.code.charAt(0).toUpperCase() + n.code.slice(1);
      var txt = t(key);
      if (!txt || txt === key) return;
      var line = fill(txt, { n: n.n, amount: money(n.amount) });
      if (n.code === 'unclassified' && m.unclassified.samples && m.unclassified.samples.length) {
        line += ' ' + esc(t('samplesLabel')) + m.unclassified.samples.slice(0, 3).map(function (x) {
          return esc(x.label || '—') + ' (' + money(x.amount) + ')';
        }).join('، ');
      }
      items.push('<li>' + line + '</li>');
    });
    var body = items.length
      ? '<ul>' + items.join('') + '</ul>'
      : '<p>' + esc(t('notesClean')) + '</p>';
    return '<div class="note"><h4>' + esc(t('notesTitle')) + '</h4>' + body + '</div>';
  }

  function mapBox(m) {
    var mp = m.mapping || {};
    var lb = mp.labels || {};
    var parts = [];
    function add(key, col, label) {
      if (mp[key] > -1) parts.push('<span>' + esc(label) + ': <code>' + esc(lb[key] || ('#' + (mp[key] + 1))) + '</code></span>');
    }
    add('date', mp.date, t('mapDate'));
    add('desc', mp.desc, t('mapDesc'));
    add('cat', mp.cat, t('mapCat'));
    add('type', mp.type, t('mapType'));
    add('amount', mp.amount, t('mapAmount'));
    add('debit', mp.debit, t('mapDebit'));
    add('credit', mp.credit, t('mapCredit'));
    var extra = (mp.debit > -1 || mp.credit > -1) ? '<p style="margin-top:6px">' + esc(t('mapDc')) + '</p>' : '';
    return '<div class="note"><h4>' + esc(t('mapTitle')) + '</h4>' +
      '<div class="map">' + parts.join(' · ') + '</div>' +
      '<p style="margin-top:6px">' + fill(esc(t('mapRows')), { read: m.quality.rowsRead, used: m.quality.rowsUsed }) + '</p>' +
      extra + '</div>';
  }

  function cmpBox(m) {
    if (!m.prev) {
      return '<div class="note"><h4>' + esc(t('cmpTitle')) + '</h4><p>' + esc(t('cmpNone')) + '</p></div>';
    }
    function row(label, cur, prev) {
      var d = cur - prev;
      var p = prev !== 0 ? (d / Math.abs(prev)) * 100 : null;
      var cls = Math.abs(d) < 0.005 ? 'delta-flat' : (d > 0 ? 'delta-up' : 'delta-down');
      var shown = p == null ? money(d) : (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + pct(Math.abs(p));
      return '<tr><td>' + esc(label) + '</td><td class="num">' + money(prev) + '</td>' +
        '<td class="num">' + money(cur) + '</td><td class="num ' + cls + '">' + shown + '</td></tr>';
    }
    return '<div class="psec"><h3>' + esc(t('cmpTitle')) + ' — ' + esc(monthLabel(m.prev.month)) + '</h3>' +
      '<table class="pt"><thead><tr><th></th>' +
      '<th class="num">' + esc(monthLabel(m.prev.month)) + '</th>' +
      '<th class="num">' + esc(monthLabel(m.month)) + '</th>' +
      '<th class="num">' + esc(t('thPrev')) + '</th></tr></thead><tbody>' +
      row(t('cmpIncome'), m.totals.income, m.prev.income) +
      row(t('cmpExpense'), m.totals.expense, m.prev.expense) +
      row(t('cmpNet'), m.totals.net, m.prev.net) +
      '</tbody></table></div>';
  }

  function renderReport() {
    var m = state.model;
    if (!m) return;
    var paper = $('paper');
    paper.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

    var inst = ($('instName').value || '').trim() || t('rNoInst');
    var top = m.categories.expense[0];

    var html = '';
    html += '<div class="ph"><div>' +
      '<div class="pinst">' + esc(inst) + '</div>' +
      '<div class="pkind">' + esc(t('rKind')) + '</div>' +
      (state.isExample ? '<span class="badge">' + esc(t('rExample')) + '</span>' : '') +
      '</div><div class="pright">' +
      '<div class="pmonth">' + esc(monthLabel(m.month)) + '</div>' +
      '<div>' + esc(t('rPrepared')) + ' ' + esc(todayLabel()) + '</div>' +
      '</div></div>';

    html += '<div class="kpis">' +
      '<div class="kpi"><div class="kl">' + esc(t('kIncome')) + '</div><div class="kv">' + money(m.totals.income) + '</div>' +
      '<div class="kn">' + m.totals.txCount + ' ' + esc(t('kOps2')) + '</div></div>' +
      '<div class="kpi"><div class="kl">' + esc(t('kExpense')) + '</div><div class="kv">' + money(m.totals.expense) + '</div>' +
      '<div class="kn">' + m.categories.expense.length + ' ' + esc(state.lang === 'ar' ? 'بند' : 'categories') + '</div></div>' +
      '<div class="kpi net ' + (m.totals.net >= 0 ? 'pos' : 'neg') + '"><div class="kl">' + esc(t('kNet')) + '</div>' +
      '<div class="kv">' + money(m.totals.net) + '</div>' +
      '<div class="kn">' + (m.totals.margin != null ? pct(m.totals.margin) + ' ' + esc(t('kMargin')) : '') + '</div></div>' +
      '<div class="kpi"><div class="kl">' + esc(t('kTop')) + '</div>' +
      '<div class="kv topname">' + (top ? esc(top.name) : '—') + '</div>' +
      '<div class="kn">' + (top ? pct(top.share) + ' ' + esc(t('kOfExpense')) : '') + '</div></div>' +
      '</div>';

    html += '<div class="psec"><h3>' + esc(t('sTitle')) + '</h3><div class="said">' +
      summarySentences(m).map(function (s) { return '<p>' + s + '</p>'; }).join('') +
      '</div></div>';

    if (m.series.length > 1) {
      html += '<div class="psec"><h3>' + esc(t('cTitle')) + '</h3><div class="chart">' + barChart(m) + '</div>' +
        '<div class="legend"><span><i style="background:#123a5c"></i>' + esc(t('cIncome')) + '</span>' +
        '<span><i style="background:#b3441f"></i>' + esc(t('cExpense')) + '</span></div></div>';
    }

    html += catTable(m.categories.expense, m.totals.expense, t('tExpTitle'));
    if (m.categories.income.length > 1) html += catTable(m.categories.income, m.totals.income, t('tIncTitle'));
    html += '<div class="psec"><div class="two">' + cmpBox(m) + notesBox(m) + '</div></div>';
    html += '<div class="psec">' + mapBox(m) + '</div>';

    html += '<div class="pfoot"><span>' + esc(t('pFootL')) + '</span><span>' +
      (state.isExample ? esc(t('rExampleFoot')) : esc(state.mainName || '')) + '</span></div>';

    paper.innerHTML = html;

    /* month selector */
    var sel = $('selMonth');
    sel.innerHTML = m.monthsAvailable.slice().reverse().map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === m.month ? ' selected' : '') + '>' + esc(monthLabel(k)) + '</option>';
    }).join('');
  }

  /* -------------------------------------------------------------- export */

  function downloadCsv() {
    var m = state.model;
    if (!m) return;
    var lines = [];
    var q = function (s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; };
    lines.push([q(state.lang === 'ar' ? 'التقرير' : 'Report'), q(instLabel()), q(monthLabel(m.month))].join(','));
    lines.push('');
    lines.push([q(t('thCat')), q(t('thAmount')), q(t('thShare'))].join(','));
    m.categories.expense.forEach(function (c) { lines.push([q(c.name), c.amount, (c.share).toFixed(2)].join(',')); });
    lines.push([q(t('thTotal')), m.totals.expense, '100'].join(','));
    lines.push('');
    lines.push([q(t('kIncome')), m.totals.income].join(','));
    lines.push([q(t('kExpense')), m.totals.expense].join(','));
    lines.push([q(t('kNet')), m.totals.net].join(','));
    if (m.prev) {
      lines.push('');
      lines.push([q(t('cmpTitle')), q(monthLabel(m.prev.month))].join(','));
      lines.push([q(t('cmpIncome')), m.prev.income, m.totals.income].join(','));
      lines.push([q(t('cmpExpense')), m.prev.expense, m.totals.expense].join(','));
      lines.push([q(t('cmpNet')), m.prev.net, m.totals.net].join(','));
    }
    if (state.isExample) lines.push('', q(t('rExampleFoot')));
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'mujaz-' + m.month + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function instLabel() {
    return ($('instName').value || '').trim() || t('rNoInst');
  }

  /* ---------------------------------------------------------------- demo */

  function runDemo() {
    showErr('');
    fetch('samples/example-school.csv', { cache: 'no-store' })
      .then(function (r) { return r.text(); })
      .then(function (text) {
        state.mainRows = C.parseCSV(text);
        state.prevRows = null;
        state.isExample = true;
        state.mainName = 'example-school.csv';
        state.cur = '$';
        if (!$('instName').value.trim()) $('instName').value = t('demoInst');
        $('curName').value = '$';
        build();
      })
      .catch(function () { showErr(t('errRead')); });
  }

  /* ---------------------------------------------------------------- init */

  function init() {
    var saved = 'ar';
    try { saved = localStorage.getItem('mujaz.lang') || 'ar'; } catch (e) {}
    if (saved !== 'ar' && saved !== 'en') saved = 'ar';
    applyLang(saved);

    Array.prototype.forEach.call(document.querySelectorAll('.lbtn'), function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    wireDrop('dropMain', 'fileMain', 'pickedMain', 'main');
    wireDrop('dropPrev', 'filePrev', 'pickedPrev', 'prev');

    $('btnBuild').addEventListener('click', function () {
      state.inst = $('instName').value;
      state.cur = $('curName').value.trim();
      if (!state.mainRows) { showErr(t('errNoCols')); return; }
      build();
    });
    $('btnDemo').addEventListener('click', runDemo);
    $('btnBack').addEventListener('click', function () {
      $('view-report').hidden = true;
      $('view-start').hidden = false;
      state.model = null;
      window.scrollTo({ top: 0 });
    });
    $('btnPrint').addEventListener('click', function () { window.print(); });
    $('btnCsv').addEventListener('click', downloadCsv);
    $('selMonth').addEventListener('change', function () {
      state.cur = $('curName').value.trim();
      build(this.value);
    });
    $('instName').addEventListener('input', function () {
      if (state.model) renderReport();
    });

    var q = location.search;
    if (/[?&]lang=en/.test(q)) applyLang('en');
    else if (/[?&]lang=ar/.test(q)) applyLang('ar');
    if (/[?&]demo=1/.test(q)) runDemo();
    if (/[?&]debug=1/.test(q)) {
      setTimeout(function () {
        var w = document.documentElement.clientWidth, out = [];
        Array.prototype.forEach.call(document.querySelectorAll('*'), function (n) {
          var r = n.getBoundingClientRect();
          if (r.width > w + 1 || r.right > w + 1 || r.left < -1) {
            out.push((n.tagName + '.' + (n.className || '')).slice(0, 60) + ' w=' + Math.round(r.width) + ' L=' + Math.round(r.left) + ' R=' + Math.round(r.right));
          }
        });
        var pre = document.createElement('pre'); pre.id = 'dbg';
        pre.textContent = 'viewport=' + w + ' scrollW=' + document.documentElement.scrollWidth + '\n' + out.slice(0, 25).join('\n');
        document.body.appendChild(pre);
      }, 1200);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
