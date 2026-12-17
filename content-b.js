/* MINDVERSE — World 1 content, puzzles 6-10 (hand-designed, single verified solution each) */

export const P6_10 = [
  {
    id: 'mv1-06',
    type: 'memory',
    difficulty: 3,
    title: { ar: 'تسلسل الكاميرا', en: 'The Camera Sequence' },
    story: {
      ar: 'كاميرا الأرشيف القديمة بتبثّ تسلسل رموز قبل ما تقفل الشاشة. الحراس حفظوه بالعين، وانت هتحفظه كمان.',
      en: 'The old archive camera flashes a sequence of symbols before the screen dies. The guards learned it by eye. So will you.'
    },
    prompt: { ar: 'شاهد الرموز، وبعدين كرّرها بنفس الترتيب.', en: 'Watch the symbols, then repeat them in the same order.' },
    data: {
      symbols: ['✦', '◈', '◐', '✧', '△', '▽', '◍', '✕', '◆'],
      sequence: [2, 5, 0, 7, 4],
      showMs: 420
    },
    hints: [
      { ar: 'التسلسل خمس رموز. قسّمه في دماغك: اتنين، وبعدين تلاتة.', en: 'The sequence is five symbols long. Break it into two, then three.' },
      { ar: 'أول رمز نصف دايرة، وآخر رمز مثلث لفوق.', en: 'It starts with a half circle and ends with an upward triangle.' },
      { ar: 'الترتيب: ◐ ▽ ✦ ✕ △', en: 'The order is: ◐ ▽ ✦ ✕ △' }
    ],
    explain: {
      ar: 'التسلسل اللي ظهر على الشاشة: ◐ ▽ ✦ ✕ △. أي ترتيب تاني بيفتح تنبيه الحراسة.',
      en: 'The sequence on screen was ◐ ▽ ✦ ✕ △. Any other order trips the guard alarm.'
    },
    evidence: { ar: 'تسلسل الكاميرا: ◐ ▽ ✦ ✕ △.', en: 'Camera sequence: ◐ ▽ ✦ ✕ △.' }
  },

  {
    id: 'mv1-07',
    type: 'contradiction',
    difficulty: 3,
    title: { ar: 'مين أخد الملف', en: 'Who Took the File' },
    story: {
      ar: 'أربعة كانوا في غرفة الأرشيف، والملف اختفى. السارق هو الوحيد اللي بيكذب، والتلاتة التانيين بيقولوا الحقيقة.',
      en: 'Four people were in the archive room and the file is gone. The thief is the only one lying; the other three are telling the truth.'
    },
    prompt: { ar: 'مين اللي كلامه كذب — يعني مين أخد الملف؟', en: 'Whose statement is the lie — that is, who took the file?' },
    data: {
      facts: [
        { ar: 'السارق واحد بس، وهو الوحيد اللي بيكذب.', en: 'There is one thief, and only the thief lies.' },
        { ar: 'كل واحد فيهم قال جملة واحدة.', en: 'Each of them made exactly one statement.' }
      ],
      statements: [
        { id: 'rami', name: { ar: 'رامي', en: 'Rami' }, avatar: 'ر', text: { ar: '«سلمى هي اللي أخدت الملف.»', en: '"Salma took the file."' } },
        { id: 'salma', name: { ar: 'سلمى', en: 'Salma' }, avatar: 'س', text: { ar: '«كريم بريء.»', en: '"Karim is innocent."' } },
        { id: 'karim', name: { ar: 'كريم', en: 'Karim' }, avatar: 'ك', text: { ar: '«رامي كاذب.»', en: '"Rami is lying."' } },
        { id: 'nour', name: { ar: 'نور', en: 'Nour' }, avatar: 'ن', text: { ar: '«أنا كنت بره الغرفة وقتها.»', en: '"I was outside the room at the time."' } }
      ],
      liar: 'rami'
    },
    hints: [
      { ar: 'جرّب كل واحد يكون هو السارق، وشوف مين هيكذّب مين.', en: 'Try each person as the thief and see whose statements fall apart.' },
      { ar: 'لو سلمى هي السارقة، يبقى رامي قال الحقيقة، وساعتها كريم بيقول الحقيقة كمان — لكن كريم بيقول إن رامي كاذب.', en: 'If Salma were the thief, Rami told the truth, so Karim told the truth too — but Karim says Rami is lying.' },
      { ar: 'لو كريم أو نور أخدوا الملف، كلام رامي يبقى كذب مع إنه بريء. الحل الوحيد إن السارق هو صاحب الكلام الأول.', en: 'If Karim or Nour took it, Rami lied while innocent. The only consistent answer is the first speaker.' }
    ],
    explain: {
      ar: 'لو سلمى أخدت الملف: كلام رامي صح، وكلام كريم بيقول إن رامي كاذب — يعني كريم كاذب كمان، ومستحيل يكون فيه كاذبين اتنين. لو كريم أخده: كلام رامي كذب وهو بريء. نفس المشكلة مع نور. الحل الوحيد اللي يمشي: رامي هو السارق، وكلامه هو الكذب الوحيد، والباقي كله صح.',
      en: 'If Salma took it, Rami told the truth, so Karim must be telling the truth too — but Karim says Rami lied. If Karim took it, Rami lied while innocent. Same with Nour. The only consistent case is Rami: he is the thief, his statement is the single lie, and everyone else is truthful.'
    },
    evidence: { ar: 'رامي هو اللي أخد الملف.', en: 'Rami took the file.' }
  },

  {
    id: 'mv1-08',
    type: 'order',
    difficulty: 4,
    title: { ar: 'طابور البوابة', en: 'The Gate Queue' },
    story: {
      ar: 'قبل ما يتقفل الأرشيف، خمسة وقفوا في طابور عند البوابة. الحراسة كتبت خمس ملاحظات بس، ومفيش غير ترتيب واحد يمشي معاهم كلهم.',
      en: 'Before the archive closed, five people queued at the gate. The guard wrote only five notes, and just one order fits all of them.'
    },
    prompt: { ar: 'رتّب الطابور من الأول للآخر.', en: 'Put the queue in order, first to last.' },
    data: {
      people: [
        { id: 'hoda', name: { ar: 'هدى', en: 'Hoda' } },
        { id: 'salma', name: { ar: 'سلمى', en: 'Salma' } },
        { id: 'karim', name: { ar: 'كريم', en: 'Karim' } },
        { id: 'nour', name: { ar: 'نور', en: 'Nour' } },
        { id: 'rami', name: { ar: 'رامي', en: 'Rami' } }
      ],
      clues: [
        { ar: 'هدى كانت قبل سلمى.', en: 'Hoda was before Salma.' },
        { ar: 'سلمى كانت قبل كريم.', en: 'Salma was before Karim.' },
        { ar: 'نور كانت قبل رامي بشخص واحد بالظبط.', en: 'Nour was exactly one place before Rami.' },
        { ar: 'نور مش أول واحدة في الطابور.', en: 'Nour was not first in the queue.' },
        { ar: 'كريم مش آخر واحد.', en: 'Karim was not last.' }
      ],
      start: ['rami', 'salma', 'karim', 'nour', 'hoda'],
      solution: ['hoda', 'salma', 'karim', 'nour', 'rami']
    },
    hints: [
      { ar: 'هدى قبل سلمى، وسلمى قبل كريم. يعني التلاتة دول ورا بعض بالترتيب ده.', en: 'Hoda before Salma, Salma before Karim: those three keep that relative order.' },
      { ar: 'نور ورامي لازقين في بعض، ونور مش الأولى.', en: 'Nour and Rami are stuck together, and Nour is not first.' },
      { ar: 'هدى هي الأولى، ورامي هو الأخير.', en: 'Hoda is first and Rami is last.' }
    ],
    explain: {
      ar: 'الترتيب الوحيد اللي يمشي مع الخمس ملاحظات: هدى، سلمى، كريم، نور، رامي. جرّب تحط نور ورامي في أي مكان تاني وهتخالف ملاحظة من الملاحظات.',
      en: 'The only order that satisfies all five notes is Hoda, Salma, Karim, Nour, Rami. Move Nour and Rami anywhere else and at least one note breaks.'
    },
    evidence: { ar: 'ترتيب الطابور: هدى، سلمى، كريم، نور، رامي.', en: 'Queue order: Hoda, Salma, Karim, Nour, Rami.' }
  },

  {
    id: 'mv1-09',
    type: 'wordhunt',
    difficulty: 4,
    title: { ar: 'الكلمة المخفية', en: 'The Hidden Word' },
    story: {
      ar: 'على حيطة الغرفة الأخيرة شبكة حروف. في وسطها كلمة مخفية بتقول الملف متخبي فين.',
      en: 'A grid of letters covers the last room wall. Hidden in it is one word that says where the file is kept.'
    },
    prompt: { ar: 'اضغط الحروف المتجاورة اللي بتكوّن الكلمة.', en: 'Tap the touching letters that spell the word.' },
    data: {
      rows: 5,
      cols: 5,
      variants: {
        ar: {
          grid: ['ر', 'د', 'ل', 'ب', 'خ', 'د', 'ف', 'ق', 'ج', 'ز', 'ن', 'ي', 'ر', 'و', 'ا', 'ب', 'ك', 'ظ', 'ن', 'ب', 'م', 'ل', 'ش', 'ح', 'ة'],
          word: 'خزانة'
        },
        en: {
          grid: ['B', 'G', 'Z', 'B', 'S', 'L', 'V', 'F', 'T', 'E', 'X', 'L', 'S', 'B', 'N', 'S', 'J', 'V', 'A', 'I', 'C', 'P', 'F', 'C', 'P'],
          word: 'CABINET'
        }
      }
    },
    hints: [
      { ar: 'ابدأ من حرف الخاء اللي فوق على اليمين.', en: 'Start from the letter at the top right.' },
      { ar: 'الكلمة بتنزل لتحت على طول الحرف الأخير من اليمين.', en: 'The word runs down the far right column.' },
      { ar: 'الكلمة خمس حروف: خ ز ا ن ة.', en: 'The word has five letters: خ ز ا ن ة.' }
    ],
    explain: {
      ar: 'الكلمة كانت «خزانة»: نازلة من فوق يمين لتحت، وبتلف على الحرف الأخير. الملف جوه خزانة الغرفة الأخيرة.',
      en: 'The word was خزانة — "cabinet". It runs down the right edge and turns at the last letter. The file is inside the cabinet in the last room.'
    },
    evidence: { ar: 'الكلمة المخفية: خزانة.', en: 'Hidden word: cabinet.' }
  },

  {
    id: 'mv1-10',
    type: 'final',
    difficulty: 5,
    title: { ar: 'الباب الأخير', en: 'The Last Door' },
    story: {
      ar: 'في آخر النفق باب معدني بأربع أرقام. على الباب ورقة فيها خمس محاولات من شخص سبقك، وفشل.',
      en: 'At the end of the tunnel is a steel door with four digits. Five failed attempts are pinned to it, left by whoever came before you.'
    },
    prompt: { ar: 'افتح الباب بالكود الصح.', en: 'Open the door with the correct code.' },
    data: {
      length: 4,
      clues: [
        { digits: '8610', exact: 0, wrongPlace: 0 },
        { digits: '3821', exact: 0, wrongPlace: 2 },
        { digits: '2584', exact: 0, wrongPlace: 2 },
        { digits: '3874', exact: 1, wrongPlace: 1 },
        { digits: '9563', exact: 1, wrongPlace: 1 }
      ],
      answer: '5273'
    },
    hints: [
      { ar: 'المحاولة 8610 مالهاش أي رقم صح. شيل 8 و6 و1 و0 من حساباتك.', en: '8610 has nothing right. Remove 8, 6, 1 and 0 from your thinking.' },
      { ar: 'من 2584 يبقى الرقمين الصح هما 2 و5، وكل واحد فيهم في مكان غلط.', en: 'In 2584 the two right digits are 2 and 5, each in the wrong place.' },
      { ar: 'الرقم 3 موجود ومكانه صح في المحاولة 9563 (الخانة الرابعة)، و5 مكانه غلط.', en: 'The 3 is in the right place in 9563 — the fourth slot — while 5 is misplaced.' }
    ],
    explain: {
      ar: '8 و6 و1 و0 مش موجودين. من 3821: الرقمين 3 و2 موجودين في أماكن غلط، يعني 3 مش الأول و2 مش التالت. من 2584: 2 و5 موجودين في أماكن غلط، يعني 2 مش الأول و5 مش التاني. من 9563: الرقم 3 في مكانه الصح (الرابع) والرقم 5 موجود بس في مكان غلط. يبقى 3 آخر رقم، و2 مش الأول ولا التالت ولا الرابع فمكانه التاني، و5 الأول، ويتبقى 7 في التالت. الكود 5273.',
      en: '8, 6, 1 and 0 are out. From 3821 the digits 3 and 2 are in the code but misplaced: 3 is not first, 2 is not third. From 2584 the digits 2 and 5 are misplaced: 2 is not first and 5 is not second. From 9563 the 3 sits correctly in the fourth slot, while 5 is present but misplaced. So 3 is last, 2 can only be second, 5 takes the first slot, and 7 falls into third. The code is 5273.'
    },
    evidence: { ar: 'الباب الأخير اتفتح بكود 5273.', en: 'The last door opened with 5273.' }
  }
];
