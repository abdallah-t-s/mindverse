/* MINDVERSE — World 1 content, puzzles 1-5 (hand-designed, single verified solution each) */

export const P1_5 = [
  {
    id: 'mv1-01',
    type: 'visual',
    difficulty: 1,
    title: { ar: 'الظل في النافذة', en: 'The Shadow in the Window' },
    story: {
      ar: 'الأرشيف مقفول بالليل، لكن نافذة واحدة فيها ظل واقف. الظل ده مش زي باقي الظلال.',
      en: 'The archive is closed for the night, yet one window holds a standing shadow. It does not look like the others.'
    },
    prompt: { ar: 'اضغط على النافذة اللي ظلها مختلف.', en: 'Tap the window whose shadow does not match.' },
    data: { cols: 3, rows: 3, odd: 6 },
    hints: [
      { ar: 'متبصّش على الشباك. بصّ على الظل اللي جواه.', en: 'Do not look at the frame. Look at the shadow inside it.' },
      { ar: 'كل الظلال مايلة ناحية واحدة. واحد بس مايل عكس الاتجاه.', en: 'Every shadow leans the same way. Only one leans the other way.' },
      { ar: 'التناقض في النافذة السابعة: آخر صف، أول نافذة على اليمين.', en: 'The mismatch is the seventh window: bottom row, first one from the right.' }
    ],
    explain: {
      ar: 'ضوء الشارع جاي من ناحية واحدة، فكل الظلال لازم تميل في نفس الاتجاه. النافذة السابعة بس ظلها مايل للعكس، يعني اللي واقف جواها واقف عكس باقي الناس.',
      en: 'The street light comes from one side, so every shadow must lean the same way. Only the seventh leans the opposite way, which means the figure inside is facing the other direction.'
    },
    evidence: { ar: 'ظل غريب في النافذة السابعة، الطابق الأرضي.', en: 'A figure in the seventh window, ground floor.' }
  },

  {
    id: 'mv1-02',
    type: 'assign',
    difficulty: 1,
    title: { ar: 'الأبواب الثلاثة', en: 'Three Doors' },
    story: {
      ar: 'تلاتة دخلوا الأرشيف قبل ما تقفله، وكل واحد دخل من باب مختلف. على السجادة تراب بألوان الأبواب.',
      en: 'Three people came into the archive before it closed, each through a different door. Dust in the door colours is still on the carpet.'
    },
    prompt: { ar: 'حدد كل واحد دخل من أنهي باب.', en: 'Work out which door each person used.' },
    data: {
      people: [
        { id: 'rami', name: { ar: 'رامي', en: 'Rami' }, avatar: 'ر' },
        { id: 'salma', name: { ar: 'سلمى', en: 'Salma' }, avatar: 'س' },
        { id: 'karim', name: { ar: 'كريم', en: 'Karim' }, avatar: 'ك' }
      ],
      slots: [
        { id: 'red', name: { ar: 'الأحمر', en: 'Red' }, label: { ar: 'أحمر', en: 'Red' }, color: 'red' },
        { id: 'blue', name: { ar: 'الأزرق', en: 'Blue' }, label: { ar: 'أزرق', en: 'Blue' }, color: 'blue' },
        { id: 'green', name: { ar: 'الأخضر', en: 'Green' }, label: { ar: 'أخضر', en: 'Green' }, color: 'green' }
      ],
      clues: [
        { ar: 'رامي دخل من الباب الأحمر.', en: 'Rami used the red door.' },
        { ar: 'سلمى مش دخلت من الأزرق.', en: 'Salma did not use the blue door.' },
        { ar: 'كريم مش دخل من الأحمر.', en: 'Karim did not use the red door.' }
      ],
      solution: { rami: 'red', salma: 'green', karim: 'blue' }
    },
    hints: [
      { ar: 'ابدأ من الدليل المؤكد: رامي والأحمر.', en: 'Start with the sure clue: Rami and red.' },
      { ar: 'بعد الأحمر، فاضل بابين اتنين بس.', en: 'Once red is taken, only two doors are left.' },
      { ar: 'سلمى مش أزرق، فالأزرق لازم يكون لكريم.', en: 'Salma is not blue, so blue has to be Karim.' }
    ],
    explain: {
      ar: 'رامي = الأحمر. فاضل الأزرق والأخضر لسلمى وكريم. سلمى مش أزرق، يبقى سلمى = الأخضر وكريم = الأزرق.',
      en: 'Rami = red. Blue and green remain for Salma and Karim. Salma is not blue, so Salma = green and Karim = blue.'
    },
    evidence: { ar: 'رامي دخل من الباب الأحمر، وسلمى من الأخضر.', en: 'Rami came in through the red door, Salma through the green.' }
  },

  {
    id: 'mv1-03',
    type: 'lock',
    difficulty: 2,
    title: { ar: 'قفل الخزانة', en: 'The Locker Lock' },
    story: {
      ar: 'في آخر الغرفة خزانة معدنية بقفل تلات أرقام. على الباب ورقة فيها خمس محاولات فاشلة، وجنب كل محاولة: كام رقم صح في مكانه، وكام رقم صح في مكان غلط.',
      en: 'A metal locker at the back of the room, locked with three digits. Five failed attempts are written on the door, each with how many digits were right in place and how many were right but misplaced.'
    },
    prompt: { ar: 'اعرف الكود الصح من المحاولات.', en: 'Work out the correct code from the attempts.' },
    data: {
      length: 3,
      clues: [
        { digits: '639', exact: 0, wrongPlace: 0 },
        { digits: '720', exact: 0, wrongPlace: 1 },
        { digits: '274', exact: 0, wrongPlace: 2 },
        { digits: '428', exact: 1, wrongPlace: 0 },
        { digits: '795', exact: 0, wrongPlace: 1 }
      ],
      answer: '417'
    },
    hints: [
      { ar: 'المحاولة 639 مفيهاش ولا رقم صح. يعني 6 و3 و9 مش في الكود خالص.', en: '639 has nothing right, so 6, 3 and 9 are not in the code at all.' },
      { ar: '428 فيها رقم واحد في مكانه. ومن 274 انت عارف إن 7 و4 موجودين بس مش في الأماكن دي.', en: '428 has one digit in the right place. From 274 you know 7 and 4 are in the code, just not where they were guessed.' },
      { ar: 'الرقم الأول هو 4. والرقم اللي في النص مش موجود في أي محاولة، فدور عليه بالاستبعاد.', en: 'The first digit is 4. The middle digit never appears in any attempt, so find it by elimination.' }
    ],
    explain: {
      ar: 'من 639 و795: الأرقام 6 و3 و9 و5 مش في الكود. من 428 يبقى الرقم 4 هو اللي في مكانه الأول. من 274: 7 و4 موجودين، و4 أخد المكان الأول، يبقى 7 في المكان الأخير. من 720: الرقم 7 موجود بس مكانه غلط (مش التاني)، ويبقى النص فاضي لرقم واحد لسه مجاش في أي محاولة: 1. الكود 417.',
      en: 'From 639 and 795: 6, 3, 9 and 5 are not in the code. In 428 the only right-place digit is 4, so 4 is first. In 274, 7 and 4 are both in the code; 4 took the first slot, so 7 goes last. In 720 the 7 is present but misplaced, leaving the middle slot for a digit that never appeared in any attempt: 1. The code is 417.'
    },
    evidence: { ar: 'كود خزانة الأرشيف: 417.', en: 'Archive locker code: 417.' }
  },

  {
    id: 'mv1-04',
    type: 'cipher',
    difficulty: 2,
    title: { ar: 'شفرة الحروف', en: 'The Letter Code' },
    story: {
      ar: 'جوه الخزانة ورقة فيها شبكة حروف، وتحتها صف أرقام. اللي كتبها كان بيعرف إن حد هيقراها.',
      en: 'Inside the locker is a sheet with a grid of letters and a line of numbers under it. Whoever wrote it expected to be read.'
    },
    prompt: { ar: 'فك الشفرة واكتب الكلمة.', en: 'Decode the numbers into the hidden word.' },
    data: {
      legend: {
        ar: 'كل حرف له زوج أرقام: الأول رقم الصف والتاني رقم العمود. الرقم مكتوب على كل مربع.',
        en: 'Each letter has a two-digit pair: the first is the row, the second is the column. The pair is printed on every cell.'
      },
      grid: ['ب', 'س', 'ت', 'ن', 'ا', 'ر', 'م', 'ل', 'ك'],
      code: ['11', '12', '13', '22', '21'],
      answer: 'بستان'
    },
    hints: [
      { ar: '11 يعني الصف الأول والعمود الأول.', en: '11 means row one, column one.' },
      { ar: 'اقرا الأرقام بالترتيب اللي مكتوبة بيه، واحد ورا التاني.', en: 'Read the pairs in the order they are written, one after another.' },
      { ar: 'الكلمة بتوصف المكان اللي ورا الأرشيف، اللي فيه شجر.', en: 'The word names the place behind the archive, where trees grow.' }
    ],
    explain: {
      ar: '11 = ب، 12 = س، 13 = ت، 22 = ا، 21 = ن. الكلمة: بستان. الملف مش جوه الأرشيف، هو مدفون في البستان اللي وراه.',
      en: '11 = ب, 12 = س, 13 = ت, 22 = ا, 21 = ن. The word is بستان (orchard). The file is not in the archive at all; it is buried in the orchard behind it.'
    },
    evidence: { ar: 'ورقة مشفرة: الكلمة هي «بستان».', en: 'Coded sheet: the word is "orchard".' }
  },

  {
    id: 'mv1-05',
    type: 'pipes',
    difficulty: 3,
    title: { ar: 'أسلاك الأرشيف', en: 'The Archive Wires' },
    story: {
      ar: 'كهرباء الأرشيف مقطوعة، والباب الكهربي مقفول. لوحة الأسلاك قدامك، وكل ضغطة على القطعة بتلفها 90 درجة.',
      en: 'The archive has no power and the electric door is shut. The wiring panel is in front of you; each tap turns a tile ninety degrees.'
    },
    prompt: { ar: 'وصّل التيار من المصدر الذهبي للباب البنفسجي.', en: 'Connect the power from the gold source to the violet door.' },
    data: {
      size: 4,
      start: { x: 0, y: 0 },
      end: { x: 3, y: 2 },
      exit: 'E',
      tiles: [
        { t: 'sw', r: 1 }, { t: 'ne', r: 2 }, { t: 'h', r: 1 }, { t: 'es', r: 3 },
        { t: 'v', r: 2 }, { t: 'wn', r: 1 }, { t: 'es', r: 2 }, { t: 'sw', r: 3 },
        { t: 'ne', r: 3 }, { t: 'h', r: 2 }, { t: 'wn', r: 2 }, { t: 'ne', r: 1 },
        { t: 'h', r: 1 }, { t: 'es', r: 1 }, { t: 'ne', r: 1 }, { t: 'sw', r: 2 }
      ]
    },
    hints: [
      { ar: 'ابدأ من المصدر الذهبي في الشمال، وشوف القطعة اللي جنبه لازم تفتح على أنهي ناحية.', en: 'Start at the gold source in the north and see which side the next tile must open to.' },
      { ar: 'التيار بينزل لتحت في العمود الأول تلات قطع، وبعدين يمشي يمين على الصف التالت.', en: 'The current drops three tiles down the first column, then runs right along the third row.' },
      { ar: 'بعد ما يمشي يمين، بيطلع قطعة لفوق، ويكمّل يمين لآخر عمود، وبعدين ينزل قطعة واحدة ويخرج من الباب.', en: 'After running right it climbs one tile, continues right to the last column, then drops one tile and leaves through the door.' }
    ],
    explain: {
      ar: 'الطريق الوحيد: نزول في العمود الأول، يمين على الصف التالت، طلوع قطعة واحدة، يمين لآخر عمود، وبعدين نزول للباب البنفسجي.',
      en: 'The only route runs down the first column, right along the third row, up one tile, right to the last column, then down into the violet door.'
    },
    evidence: { ar: 'الكهرباء رجعت للأرشيف، والباب الكهربي اتفتح.', en: 'Power is back in the archive and the electric door opened.' }
  }
];
