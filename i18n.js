/* i18n.js — English / Tagalog / Hiligaynon.
   To fix or add a translation, edit the list below. Each row is: ['English', 'Tagalog', 'Hiligaynon'].
   {x} / {name} match any text, {#n} matches a number. Rows that are the same in every language are left out. */
(function () {
  const LANGS = { English: 0, Tagalog: 1, Hiligaynon: 2 };
  const WORDS = [
    // ----- navigation, login, sync -----
    ['Home', 'Tahanan', 'Balay'], ['Schedule', 'Iskedyul', 'Iskedyul'], ['Study', 'Pag-aaral', 'Pagtuon'], ['Budget', 'Badyet', 'Badyet'],
    ['Your plan, your way.', 'Ang plano mo, sa paraan mo.', 'Ang plano mo, sa imo nga paagi.'],
    ['Switch light / dark', 'Palitan: maliwanag / madilim', 'Ilisan: masanag / madulom'],
    ['Sign out', 'Mag-sign out', 'Mag-sign out'], ['Sign in', 'Mag-sign in', 'Mag-sign in'],
    ['Show password', 'Ipakita ang password', 'Ipakita ang password'],
    ['Checking your session…', 'Sinusuri ang session mo…', 'Ginasuri ang session mo…'],
    ['Signing in…', 'Nagsa-sign in…', 'Nagasulod…'],
    ['Wrong email or password.', 'Mali ang email o password.', 'Sala ang email ukon password.'],
    ['Too many tries. Please wait a few minutes.', 'Napakaraming subok. Maghintay ng ilang minuto.', 'Madamo na ang pagsulay. Maghulat anay sang pila ka minuto.'],
    ['No internet connection.', 'Walang koneksyon sa internet.', 'Wala sing koneksyon sa internet.'],
    ['No internet. Connect once to load your plan on this device.', 'Walang internet. Kumonekta nang isang beses para ma-load ang plano mo sa device na ito.', 'Wala internet. Magkonek sing isa para ma-load ang plano mo sa sini nga device.'],
    ['Something went wrong loading your plan. Reload and try again.', 'May nagkamali sa pag-load ng plano mo. I-reload at subukan ulit.', 'May nasala sa pag-load sang plano mo. I-reload kag pagsulay liwat.'],
    ['Saving…', 'Sine-save…', 'Ginasave…'], ['Synced', 'Naka-sync', 'Naka-sync'],
    ['Offline: will sync later', 'Offline: magsi-sync mamaya', 'Offline: mag-sync sa ulihi'], ['Syncing…', 'Nagsi-sync…', 'Nagasync…'],
    ['Sync problem', 'May problema sa sync', 'May problema sa sync'],
    ['Undo', 'I-undo', 'Ibalik'],
    // ----- days -----
    ['Mon', 'Lun', 'Lun'], ['Tue', 'Mar', 'Mar'], ['Wed', 'Miy', 'Mye'], ['Thu', 'Huw', 'Huw'], ['Fri', 'Biy', 'Biy'], ['Sat', 'Sab', 'Sab'], ['Sun', 'Lin', 'Dom'],
    ['today', 'ngayon', 'subong'], ['this week', 'ngayong linggo', 'sini nga semana'],
    // ----- home -----
    ['Good Morning, {name}', 'Magandang umaga, {name}', 'Maayong aga, {name}'],
    ['Good Afternoon, {name}', 'Magandang hapon, {name}', 'Maayong hapon, {name}'],
    ['Good Evening, {name}', 'Magandang gabi, {name}', 'Maayong gab-i, {name}'],
    ['Today’s Schedule', 'Iskedyul Ngayon', 'Iskedyul Subong'],
    ['Study Plan', 'Plano sa Pag-aaral', 'Plano sa Pagtuon'], ['Streak', 'Tuloy-tuloy', 'Sunod-sunod'],
    ['Budget Remaining', 'Natitirang Badyet', 'Nabilin nga Badyet'], ['Personal Plan', 'Personal na Plano', 'Personal nga Plano'],
    ['Next:', 'Susunod:', 'Sunod:'], ['No classes today', 'Walang klase ngayon', 'Wala klase subong'], ['No more classes today', 'Wala nang klase ngayon', 'Wala na klase subong'],
    ['Set your budget', 'I-set ang badyet mo', 'I-set ang badyet mo'],
    ['Tap to add your weekly allowance', 'Pindutin para idagdag ang lingguhang allowance', 'Pagpit para madugangan ang semanal nga allowance'],
    ['Over budget this week', 'Lampas sa badyet ngayong linggo', 'Sobra sa badyet sini nga semana'],
    ['of {x}', 'mula sa {x}', 'sa {x}'],
    ['{#a}/{#b} habits done today', '{a}/{b} gawi ang tapos ngayon', '{a}/{b} ka batasan ang human subong'],
    ['{#n} class', '{n} klase', '{n} ka klase'], ['{#n} classes', '{n} klase', '{n} ka klase'],
    ['{#n} task', '{n} gawain', '{n} ka buluhaton'], ['{#n} tasks', '{n} gawain', '{n} ka buluhaton'],
    ['{#n} day', '{n} araw', '{n} ka adlaw'], ['{#n} days', '{n} araw', '{n} ka adlaw'],
    ['Streak {#n} day', 'Tuloy-tuloy {n} araw', 'Sunod-sunod {n} ka adlaw'], ['Streak {#n} days', 'Tuloy-tuloy {n} araw', 'Sunod-sunod {n} ka adlaw'],
    // ----- schedule -----
    ['Schedule Maker', 'Gumawa ng Iskedyul', 'Paghimo sang Iskedyul'], ['Weekly Timetable', 'Lingguhang Timetable', 'Semanal nga Timetable'],
    ['All classes', 'Lahat ng klase', 'Tanan nga klase'],
    ['No classes yet. Add your first one below.', 'Wala pang klase. Idagdag ang una sa ibaba.', 'Wala pa sing klase. Dugangi ang una sa idalom.'],
    ['No classes on this day. Enjoy the free time.', 'Walang klase sa araw na ito. Mag-enjoy sa libreng oras.', 'Wala klase sa sini nga adlaw. Mag-enjoy sa libre nga oras.'],
    ['+ Add Class', '+ Magdagdag ng Klase', '+ Magdugang sang Klase'], ['Add Class', 'Idagdag ang Klase', 'Dugangi ang Klase'],
    ['Class name', 'Pangalan ng klase', 'Ngalan sang klase'], ['Days', 'Mga araw', 'Mga adlaw'],
    ['Start', 'Simula', 'Sugod'], ['End', 'Wakas', 'Katapusan'], ['Room', 'Silid', 'Kuwarto'], ['Now', 'Ngayon', 'Subong'],
    ['Conflict Warning', 'Babala: Nagbabanggaan', 'Pahanumdom: Nagasalungat'],
    ['{a} overlaps with {b} on {d} {t}', 'Nagbabanggaan ang {a} at {b} tuwing {d} {t}', 'Nagasalungat ang {a} kag {b} sa {d} {t}'],
    ['Edit {x}', 'I-edit ang {x}', 'Usbon ang {x}'], ['Delete {x}', 'Burahin ang {x}', 'Papason ang {x}'],
    // ----- study -----
    ['Exams, tasks, focus and flashcards', 'Mga pagsusulit, gawain, focus at flashcards', 'Mga eksamen, buluhaton, focus kag flashcards'],
    ['Overall Progress', 'Kabuuang Progreso', 'Kabuuan nga Pag-uswag'],
    ['{#a} of {#b} tasks done', '{a} sa {b} gawain ang tapos', '{a} sa {b} ka buluhaton ang human'],
    ['{#a} of {#b} tasks done · {#c} due now', '{a} sa {b} gawain ang tapos · {c} ang due na', '{a} sa {b} ka buluhaton ang human · {c} ang due na'],
    ['Next exam', 'Susunod na pagsusulit', 'Sunod nga eksamen'], ['No exam set', 'Walang nakatakdang pagsusulit', 'Wala sing eksamen nga natalana'],
    ['Add one below to start a countdown', 'Magdagdag sa ibaba para magsimula ang countdown', 'Magdugang sa idalom para magsugod ang countdown'],
    ['{#n} day left', '{n} araw na lang', '{n} ka adlaw na lang'], ['{#n} days left', '{n} araw na lang', '{n} ka adlaw na lang'],
    ['Passed', 'Lipas na', 'Lapas na'], ['Today!', 'Ngayon na!', 'Subong na!'], ['Today', 'Ngayon', 'Subong'],
    ['{x} · {#a}/{#b} tasks done', '{x} · {a}/{b} gawain ang tapos', '{x} · {a}/{b} ka buluhaton ang human'],
    ['{x} · no linked tasks', '{x} · walang naka-link na gawain', '{x} · wala sing naka-link nga buluhaton'],
    ['Break', 'Pahinga', 'Pahuway'], ['Pause', 'I-pause', 'Hunong anay'], ['Resume', 'Ituloy', 'Padayon'], ['Reset', 'I-reset', 'I-reset'],
    ['Focus time', 'Oras ng pag-focus', 'Oras sang pag-focus'],
    ['Exams', 'Mga Pagsusulit', 'Mga Eksamen'],
    ['No exams yet. Add one below.', 'Wala pang pagsusulit. Magdagdag sa ibaba.', 'Wala pa sing eksamen. Magdugang sa idalom.'],
    ['Exam name', 'Pangalan ng pagsusulit', 'Ngalan sang eksamen'], ['Date', 'Petsa', 'Petsa'],
    ['+ Add exam', '+ Magdagdag ng pagsusulit', '+ Magdugang sang eksamen'],
    ['Tasks', 'Mga Gawain', 'Mga Buluhaton'],
    ['All done. Nice work!', 'Tapos na lahat. Magaling!', 'Human na tanan. Maayo gid!'],
    ['No tasks yet. Add your first one below.', 'Wala pang gawain. Idagdag ang una sa ibaba.', 'Wala pa sing buluhaton. Dugangi ang una sa idalom.'],
    ['Completed', 'Natapos', 'Nahuman'], ['Clear completed', 'Burahin ang natapos', 'Papason ang nahuman'],
    ['New task', 'Bagong gawain', 'Bag-o nga buluhaton'],
    ['Due (optional)', 'Takdang petsa (opsyonal)', 'Takdang adlaw (opsyonal)'],
    ['For exam (optional)', 'Para sa pagsusulit (opsyonal)', 'Para sa eksamen (opsyonal)'], ['None', 'Wala', 'Wala'],
    ['Add', 'Idagdag', 'Dugangi'],
    ['Overdue', 'Lampas na', 'Lapas na'], ['Overdue · {x}', 'Lampas na · {x}', 'Lapas na · {x}'], ['Upcoming', 'Paparating', 'Umabot'], ['Anytime', 'Anumang oras', 'Bisan ano nga oras'],
    // ----- flashcards + games -----
    ['Flashcards & games', 'Flashcards at mga laro', 'Flashcards kag mga laro'],
    ['New subject (e.g. Algorithms)', 'Bagong asignatura (hal. Algorithms)', 'Bag-o nga subject (pananglitan Algorithms)'],
    ['+ Add subject', '+ Magdagdag ng asignatura', '+ Magdugang sang subject'],
    ['{x} · {#n} card', '{x} · {n} kard', '{x} · {n} ka kard'], ['{x} · {#n} cards', '{x} · {n} kard', '{x} · {n} ka kard'],
    ['Rename', 'Palitan ang pangalan', 'Ilisi ang ngalan'], ['Delete subject', 'Burahin ang asignatura', 'Papason ang subject'],
    ['Subject name', 'Pangalan ng asignatura', 'Ngalan sang subject'], ['Save', 'I-save', 'I-save'], ['Cancel', 'Kanselahin', 'Kanselahon'],
    ['Match', 'Itugma', 'Itugma'], ['Manage cards', 'Pamahalaan ang mga card', 'Pagdumala sang mga card'],
    ['Question', 'Tanong', 'Pamangkot'], ['Answer', 'Sagot', 'Sabat'], ['Edit', 'I-edit', 'Usbon'],
    ['+ Add card', '+ Magdagdag ng card', '+ Magdugang sang card'],
    ['Nothing here yet.', 'Wala pa rito.', 'Wala pa diri.'],
    ['Add a subject above to start building cards.', 'Magdagdag ng asignatura sa itaas para makagawa ng mga card.', 'Magdugang sang subject sa ibabaw para makahimo sang mga card.'],
    ['No cards in this subject yet. Add your first one below.', 'Wala pang card sa asignaturang ito. Idagdag ang una sa ibaba.', 'Wala pa sing card sa sini nga subject. Dugangi ang una sa idalom.'],
    ['Add at least 2 cards to this subject to play.', 'Magdagdag ng kahit 2 card sa asignaturang ito para makapaglaro.', 'Magdugang sang labing menos 2 ka card sa sini nga subject para makalaro.'],
    ['Start quiz', 'Simulan ang quiz', 'Sugdi ang quiz'], ['Start matching', 'Simulan ang pagtutugma', 'Sugdi ang pag-itugma'],
    ['Play again', 'Laro ulit', 'Laro liwat'], ['Next', 'Susunod', 'Sunod'], ['See results', 'Tingnan ang resulta', 'Tan-awa ang resulta'], ['Cleared!', 'Tapos na!', 'Human na!'],
    ['Pick the right answer. {#n} questions.', 'Piliin ang tamang sagot. {n} tanong.', 'Pilia ang husto nga sabat. {n} ka pamangkot.'],
    ['Best: {#b}%', 'Pinakamahusay: {b}%', 'Pinakamaayo: {b}%'],
    ['Connect each question to its answer ({#n} pairs).', 'Ikonekta ang bawat tanong sa sagot nito ({n} pares).', 'Ikonektar ang kada pamangkot sa sabat sini ({n} ka pares).'],
    ['Best: {#b} mistake', 'Pinakamahusay: {b} mali', 'Pinakamaayo: {b} ka sala'], ['Best: {#b} mistakes', 'Pinakamahusay: {b} mali', 'Pinakamaayo: {b} ka sala'],
    ['{#n}% · New best!', '{n}% · Bagong pinakamahusay!', '{n}% · Bag-o nga pinakamaayo!'],
    ['{#n} mistake', '{n} mali', '{n} ka sala'], ['{#n} mistakes', '{n} mali', '{n} ka sala'],
    ['{#n} mistake · New best!', '{n} mali · Bagong pinakamahusay!', '{n} ka sala · Bag-o nga pinakamaayo!'], ['{#n} mistakes · New best!', '{n} mali · Bagong pinakamahusay!', '{n} ka sala · Bag-o nga pinakamaayo!'],
    ['Question {#i} of {#n} · Score {#s}', 'Tanong {i} sa {n} · Puntos {s}', 'Pamangkot {i} sa {n} · Puntos {s}'],
    ['Matched {#a} of {#b} · Mistakes {#c}', 'Natugma {a} sa {b} · Mali {c}', 'Natugma {a} sa {b} · Sala {c}'],
    ['Card {i} of {n} · Got it: {k}', 'Card {i} sa {n} · Alam ko na: {k}', 'Card {i} sa {n} · Natun-an ko na: {k}'],
    ['Again', 'Ulitin', 'Liwat'], ['Got it', 'Alam ko na', 'Natun-an ko na'],
    ['No cards yet. Add your first one below.', 'Wala pang card. Idagdag ang una sa ibaba.', 'Wala pa sing card. Dugangi ang una sa idalom.'],
    ['Edit card {x}', 'I-edit ang card {x}', 'Usbon ang card {x}'], ['Delete card {x}', 'Burahin ang card {x}', 'Papason ang card {x}'],
    ['Delete task {x}', 'Burahin ang gawain {x}', 'Papason ang buluhaton {x}'], ['Delete exam {x}', 'Burahin ang pagsusulit {x}', 'Papason ang eksamen {x}'],
    ['Delete habit {x}', 'Burahin ang gawi {x}', 'Papason ang batasan {x}'], ['Delete subject {x}', 'Burahin ang asignatura {x}', 'Papason ang subject {x}'],
    // ----- budget -----
    ['Budget Plan', 'Plano sa Badyet', 'Plano sa Badyet'], ['Weekly Allowance {x}', 'Lingguhang Allowance {x}', 'Semanal nga Allowance {x}'],
    ['Set your weekly allowance', 'I-set ang lingguhang allowance', 'I-set ang semanal nga allowance'],
    ['Remaining this week', 'Natitira ngayong linggo', 'Nabilin sini nga semana'], ['Over budget', 'Lampas sa badyet', 'Sobra sa badyet'],
    ['Food', 'Pagkain', 'Pagkaon'], ['Transport', 'Pamasahe', 'Pamasahe'], ['Other', 'Iba pa', 'Iba pa'],
    ['Weekly allowance (₱)', 'Lingguhang allowance (₱)', 'Semanal nga allowance (₱)'],
    ['Expenses this week', 'Gastos ngayong linggo', 'Gasto sini nga semana'],
    ['No expenses yet this week. Log your first one below.', 'Wala pang gastos ngayong linggo. I-log ang una sa ibaba.', 'Wala pa sing gasto sini nga semana. I-log ang una sa idalom.'],
    ['What for?', 'Para saan?', 'Para sa ano?'], ['Amount (₱)', 'Halaga (₱)', 'Kantidad (₱)'], ['Category', 'Kategorya', 'Kategorya'],
    ['+ Add Expense', '+ Magdagdag ng Gastos', '+ Magdugang sang Gasto'], ['Budget Splitter', 'Hatian ng Badyet', 'Hatian sang Badyet'],
    ['Total rent (₱)', 'Kabuuang upa (₱)', 'Kabuuan nga renta (₱)'], ['People', 'Mga tao', 'Mga tawo'],
    ['each ({#n} people)', 'bawat isa ({n} tao)', 'kada isa ({n} ka tawo)'], ['each ({#n} person)', 'bawat isa ({n} tao)', 'kada isa ({n} ka tawo)'],
    // ----- personal -----
    ['Habits and routines', 'Mga gawi at gawain', 'Mga batasan kag rutina'], ['Habit Tracker', 'Tagasubaybay ng Gawi', 'Tigsubaybay sang Batasan'],
    ['No habits yet. Add one below.', 'Wala pang gawi. Magdagdag sa ibaba.', 'Wala pa sing batasan. Magdugang sa idalom.'],
    ['New habit', 'Bagong gawi', 'Bag-o nga batasan'], ['+ Add Habit', '+ Magdagdag ng Gawi', '+ Magdugang sang Batasan'],
    ['Personal Schedule', 'Personal na Iskedyul', 'Personal nga Iskedyul'],
    ['Nothing planned yet. Add laundry, groceries, anything.', 'Wala pang plano. Magdagdag ng labada, grocery, kahit ano.', 'Wala pa sing plano. Magdugang sang laba, grocery, bisan ano.'],
    ['When?', 'Kailan?', 'Kaisa?'], ['e.g. Friday 5 PM', 'hal. Biyernes 5 PM', 'pananglitan Biyernes 5 PM'],
    // ----- profile -----
    ['Weekly Summary', 'Buod ng Linggo', 'Sumario sang Semana'], ['Classes this week', 'Mga klase ngayong linggo', 'Mga klase sini nga semana'],
    ['Under budget', 'Sa loob ng badyet', 'Sulod sang badyet'], ['Tasks done', 'Natapos na gawain', 'Nahuman nga buluhaton'],
    ['You’re doing great! Keep it up for finals week.', 'Napakahusay mo! Ituloy mo hanggang finals week.', 'Maayo gid ang imo ginahimo! Padayon tubtob sa finals week.'],
    ['Mood Check', 'Tsek ng Mood', 'Tsek sang Mood'], ['Tired', 'Pagod', 'Kapoy'], ['Fine', 'Ayos lang', 'Okay'],
    ['Language', 'Wika', 'Pinulongan'], ['(coming soon)', '(malapit na)', '(malapit na)'], ['Dark Mode', 'Madilim na Mode', 'Madulom nga Mode'],
    ['Your profile', 'Iyong profile', 'Imo nga profile'], ['Nickname', 'Palayaw', 'Palayaw'], ['Full name', 'Buong pangalan', 'Bug-os nga ngalan'],
    ['Role (e.g. BSIT Student)', 'Tungkulin (hal. BSIT Student)', 'Katungdanan (pananglitan BSIT Student)'],
    ['Signed in as {x}. Your plan syncs to your other devices.', 'Naka-sign in bilang {x}. Naka-sync ang plano mo sa iba mong device.', 'Naka-sign in subong {x}. Ginasync ang plano mo sa iban mo pa nga device.'],
    ['Your data', 'Iyong data', 'Imo nga data'],
    ['Your plan is saved on this device and synced to your account when you’re online.', 'Naka-save ang plano mo sa device na ito at naka-sync sa account mo kapag online.', 'Naka-save ang plano mo sa sini nga device kag naka-sync sa account mo kon online.'],
    ['Download backup', 'I-download ang backup', 'I-download ang backup'], ['Reset all data', 'I-reset ang lahat ng data', 'I-reset ang tanan nga data'],
    ['Level', 'Antas', 'Lebel'], ['Consistent', 'Matiyaga', 'Matiyaga'], ['Getting started', 'Nagsisimula pa lang', 'Nagasugod pa lang'],
    // ----- messages (toasts) -----
    ['Class added', 'Nadagdag ang klase', 'Nadugang ang klase'], ['Class deleted', 'Nabura ang klase', 'Napapas ang klase'], ['Class updated', 'Na-update ang klase', 'Na-update ang klase'],
    ['Exam added', 'Nadagdag ang pagsusulit', 'Nadugang ang eksamen'], ['Exam deleted', 'Nabura ang pagsusulit', 'Napapas ang eksamen'],
    ['Task added', 'Nadagdag ang gawain', 'Nadugang ang buluhaton'], ['Task deleted', 'Nabura ang gawain', 'Napapas ang buluhaton'],
    ['Completed tasks cleared', 'Nabura ang mga natapos', 'Napapas ang mga nahuman'],
    ['Subject added', 'Nadagdag ang asignatura', 'Nadugang ang subject'], ['Subject renamed', 'Napalitan ang pangalan', 'Nailisan ang ngalan'], ['Subject deleted', 'Nabura ang asignatura', 'Napapas ang subject'],
    ['Card added', 'Nadagdag ang card', 'Nadugang ang card'], ['Card updated', 'Na-update ang card', 'Na-update ang card'], ['Card deleted', 'Nabura ang card', 'Napapas ang card'],
    ['Expense added', 'Nadagdag ang gastos', 'Nadugang ang gasto'], ['Expense deleted', 'Nabura ang gastos', 'Napapas ang gasto'],
    ['Habit added', 'Nadagdag ang gawi', 'Nadugang ang batasan'], ['Habit deleted', 'Nabura ang gawi', 'Napapas ang batasan'],
    ['Plan added', 'Nadagdag ang plano', 'Nadugang ang plano'], ['Plan deleted', 'Nabura ang plano', 'Napapas ang plano'],
    ['Profile saved', 'Na-save ang profile', 'Na-save ang profile'], ['Data reset', 'Na-reset ang data', 'Na-reset ang data'],
    ['Give the class a name', 'Lagyan ng pangalan ang klase', 'Hatagi sang ngalan ang klase'],
    ['Pick at least one day', 'Pumili ng kahit isang araw', 'Pili sang labing menos isa ka adlaw'],
    ['End time must be after the start time', 'Dapat mas huli ang oras ng wakas kaysa simula', 'Ang oras sang katapusan dapat mas ulihi sang sugod'],
    ['Name the exam', 'Pangalanan ang pagsusulit', 'Hatagi sang ngalan ang eksamen'], ['Pick the exam date', 'Piliin ang petsa ng pagsusulit', 'Pilia ang petsa sang eksamen'],
    ['That date has already passed', 'Lampas na ang petsang iyon', 'Lapas na ina nga petsa'],
    ['Type a task first', 'Mag-type muna ng gawain', 'Mag-type anay sang buluhaton'],
    ['Fill in both sides of the card', 'Punan ang dalawang panig ng card', 'Pun-a ang duha ka bahin sang card'],
    ['Add a subject first', 'Magdagdag muna ng asignatura', 'Magdugang anay sang subject'],
    ['Add at least 2 cards first', 'Magdagdag muna ng kahit 2 card', 'Magdugang anay sang labing menos 2 ka card'],
    ['What was it for?', 'Para saan ito?', 'Para sa ano ini?'],
    ['Enter an amount above ₱0', 'Maglagay ng halagang higit sa ₱0', 'Butangi sang kantidad nga labaw sa ₱0'],
    ['Name your habit', 'Pangalanan ang gawi', 'Hatagi sang ngalan ang batasan'], ['Fill in what and when', 'Punan kung ano at kailan', 'Pun-a kon ano kag kaisa'],
    ['Enter both names', 'Ilagay ang dalawang pangalan', 'Butangi ang duha ka ngalan'], ['Name the subject', 'Pangalanan ang asignatura', 'Hatagi sang ngalan ang subject'],
    ['You already have that subject', 'Mayroon ka nang ganyang asignatura', 'May subject ka na sina'],
    ['Pause the timer to change its length', 'I-pause muna ang timer para baguhin ang haba', 'Hunong anay ang timer para ilisan ang kalawigon'],
    ['Focus session done! +{#n} min. Take a {#b}-minute break.', 'Tapos na ang focus session! +{n} min. Magpahinga ng {b} minuto.', 'Human na ang focus session! +{n} min. Mag-pahuway sang {b} ka minuto.'],
    ['Break over. Ready for another round?', 'Tapos na ang pahinga. Handa na ba sa isa pang round?', 'Human na ang pahuway. Handa na para sa isa pa nga round?']
  ];

  /* ---------- engine ---------- */
  const IDX = ['en', 'tl', 'hil'];
  const exact = [{}, {}, {}], byKey = [{}, {}, {}], temps = [[], [], []];
  const esc = (s) => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
  WORDS.forEach((row) => {
    for (let i = 1; i < 3; i++) {
      const en = row[0], out = row[i]; byKey[i][en] = out;
      if (!en.includes('{')) { exact[i][en] = out; continue; }
      const names = [];
      const src = esc(en).replace(/\{(#?)(\w+)\}/g, (m, num, n) => { names.push(n); return num ? '(\\d+)' : '([\\s\\S]+?)'; });
      temps[i].push({ re: new RegExp('^' + src + '$'), names, out, len: en.replace(/\{[#\w]+\}/g, '').length });
    }
  });
  temps.forEach((a) => a.sort((x, y) => y.len - x.len));          // most specific template first

  let lang = 'English';
  try { const l = localStorage.getItem('schedio-lang'); if (l in LANGS) lang = l; } catch (e) { /* ignore */ }
  document.documentElement.lang = IDX[LANGS[lang]];

  const fill = (out, vars) => out.replace(/\{#?(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  function trText(s) {                                            // translate a whole piece of text
    const i = LANGS[lang]; if (!i) return s;
    if (exact[i][s] !== undefined) return exact[i][s];
    for (const t of temps[i]) { const m = t.re.exec(s); if (m) { const v = {}; t.names.forEach((n, k) => (v[n] = m[k + 1])); return fill(t.out, v); } }
    return s;
  }
  function tr(key, vars) {                                        // tr('Room')  or  tr('{a} overlaps with {b}', { a, b })
    if (!vars) return trText(key);
    const i = LANGS[lang];
    return fill((i && byKey[i][key]) || key, vars);
  }

  function translateDom(root) {                                   // translates what's on screen; remembers the English so you can switch back
    root = root || document.body;
    const i = LANGS[lang];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && !n.parentElement.closest('script,style,textarea,[data-notr]') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (n.__en === undefined || n.data !== n.__last) n.__en = n.data;   // new text, or the app changed it
      const core = n.__en.trim(); if (!core) return;
      const out = i ? trText(core) : core;
      const next = out === core ? n.__en : n.__en.replace(core, () => out);
      if (n.data !== next) n.data = next;
      n.__last = next;
    });
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach((el) => {
      const st = (el.__tr = el.__tr || {});
      ['placeholder', 'aria-label', 'title'].forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const cur = el.getAttribute(a);
        if (!st[a] || st[a].out !== cur) st[a] = { en: cur, out: cur };
        const out = i ? trText(st[a].en) : st[a].en;
        if (out !== cur) el.setAttribute(a, out);
        st[a].out = out;
      });
    });
  }

  function setLang(name) {
    if (!(name in LANGS) || name === lang) return;
    lang = name;
    try { localStorage.setItem('schedio-lang', name); } catch (e) { /* ignore */ }
    document.documentElement.lang = IDX[LANGS[name]];
    translateDom(document.body);
  }

  Object.assign(window, { tr, trText, translateDom, setLang, getLang: () => lang, loc: () => (lang === 'English' ? 'en-US' : 'fil-PH') });
  translateDom(document.body);                                    // the sign-in screen and sidebar
})();
