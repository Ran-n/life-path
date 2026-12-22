/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:37.135231
+ Revised: 	2026/12/22 10:07:53.190505
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.ur = {
  eyebrowIndex: "علمِ اعداد کا آلہ",
  titleIndex: "زندگی کا راستہ",
  subtitleIndex: "اپنی تاریخِ پیدائش درج کریں اور دیکھیں یہ ڈائل پر کہاں پڑتی ہے۔",
  dialCaption: "پوری ڈائل دیکھیں ←",
  dialAriaLabel: "پوری ڈائل گائیڈ دیکھیں",
  dobLabel: "تاریخِ پیدائش",
  dobClear: "صاف کریں",
  themeToLight: "لائٹ موڈ پر جائیں",
  themeToDark: "ڈارک موڈ پر جائیں",
  yearFieldLabel: "سال",
  monthFieldLabel: "مہینہ",
  dayFieldLabel: "دن",
  openCalendar: "کیلنڈر کھولیں",
  calculateBtn: "ڈائل پڑھیں",
  showWorking: "حساب دکھائیں",
  hideWorking: "حساب چھپائیں",
  figuresLabel: "اس راستے پر نامور شخصیات",
  footerIndex: "علمِ اعداد ایک علامتی روایت ہے، کوئی سائنسی طریقہ نہیں۔",

  eyebrowGuide: "پوری ڈائل",
  titleGuide: "اعداد کی رہنمائی",
  subtitleGuide: "ڈائل پر ہر مقام، اس کی خوبیاں اور سائے، اور وہاں کون کھڑا رہا۔",
  backToSetDate: "→ اپنی تاریخ مقرر کریں",
  filterAll: "سب",
  strengthsLabel: "خوبیاں",
  challengesLabel: "چیلنجز",
  pairsWellWith: "اچھی جوڑی بنتا ہے",
  footerGuide: "نامور شخصیات علمِ اعداد کی بنیاد پر تاریخِ پیدائش کے حوالے سے منسوب ہیں، یہ سائنسی دعوے نہیں۔ تصاویر اور تعارف براہِ راست ویکیپیڈیا سے لیے جاتے ہیں۔",

  seeWhoLabel: "دیکھیں اس راستے پر کون ہے",
  hideFiguresLabel: "اس راستے کی شخصیات چھپائیں",
  readFullProfile: "پورا پروفائل پڑھیں",
  hideFullProfile: "پورا پروفائل چھپائیں",
  sameDayBadge: "وہی دن",
  sharedBirthdayTooltip: "یہ سالگرہ ({date}) {names} کے ساتھ مشترک ہے",

  lookupLabel: "یا ڈائل پر پہلے سے موجود کوئی نام تلاش کریں",
  lookupPlaceholder: "نام لکھیں…",
  lookupBtn: "ان کا راستہ تلاش کریں",
  personNotFound: "اس نام سے کوئی ابھی ڈائل پر نہیں ہے۔ ہجے جانچیں اور دوبارہ کوشش کریں۔",
  resultForPerson: "{name} کا زندگی کا راستہ",

  tabByDate: "تاریخ سے",
  tabByName: "نام سے",

  docTitleIndex: "زندگی کے راستے کے عدد کا کیلکولیٹر",
  docTitleGuide: "زندگی کے راستے کے اعداد کی رہنمائی",
  calendarDialogLabel: "اپنی تاریخ پیدائش منتخب کریں",
  pagePrev: "پچھلا صفحہ",
  pageNext: "اگلا صفحہ",
  breakdownSum: "مجموعہ",
  filterLabel: "عدد کے لحاظ سے چھانٹیں",

  monthNames: ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"],
  weekdayShort: ["ا", "پ", "م", "ب", "ج", "ج", "ہ"]
};

window.I18N.data.ur = {
  1: {
    title: "رہنما",
    symbol: "چنگاری",
    meaning: "آزادی اور قیادت۔ تم اپنا راستہ خود بنانے، پہل کرنے اور نئے خیالوں کی سربراہی کرنے پر مائل ہو۔",
    strengths: ["خود آغاز", "اصیل سوچ", "دباؤ میں فیصلہ کن", "فطری اقتدار"],
    challenges: ["دوسروں کی رفتار سے بے صبری", "ضد کی طرف مائل ہو جانا", "ذمے داری سونپنے میں دشواری"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "چنگاری کسی سے اجازت نہیں مانگتی۔ تم وہی ہوتے ہو جو سب سے پہلے ہاتھ اٹھاتا ہے، خام مسودہ پہلے بھیجتا ہے، انجان کمرے میں پہلے داخل ہوتا ہے — اس لیے نہیں کہ تم نڈر ہو، بلکہ اس لیے کہ چلنا یہ ٹھہر کر سوچنے سے بہتر ہے کہ ڈر لگ رہا ہے یا نہیں۔",
      "ٹیمیں اور رشتے چاہتے ہیں کہ تم اپنی رفتار دوسروں کے ساتھ ہم آہنگ کرو، اور یہی اس راستے پر سب سے زیادہ چبھتا ہے۔ تم کسی فیصلے کو مکمل طور پر اپنے ہاتھ میں رکھنا پسند کرتے ہو بجائے اس کے کہ اس پر بات چیت کی جائے — جو تمہیں تیزی سے بہت کچھ دلاتا ہے مگر اردگرد کے لوگوں کو ہم سفر کے بجائے مسافر جیسا محسوس کرا سکتا ہے۔",
      "یہاں کوئی حقیقی منزل نہیں — کامیابی کے بعد ملنے والا سکون چند دنوں میں غائب ہو جاتا ہے، اگلا ہدف آ لیتا ہے۔ یہ بے اطمینانی نہیں، بس انجن کی ساخت ہے: ہمیشہ آگے کی طرف منہ، شاذ ہی رکتا ہے۔"
    ]
  },
  2: {
    title: "سفیر",
    symbol: "پُل",
    meaning: "شراکت اور سفارت۔ تم تعاون، دوسروں کے جذبات کو سمجھنے اور ہم آہنگی بنانے میں پھلتے پھولتے ہو۔",
    strengths: ["فوری ماحول شناس", "صبوری والا ثالث", "گہرا وفادار", "تفصیل کا شعور"],
    challenges: ["تنازعے سے گریزاں", "اپنی قیمت پر دوسروں کو زیادہ دیتا ہے", "اکیلے فیصلے میں متذبذب"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "پُل دو کناروں کو جوڑنے کے لیے ہوتا ہے، اور تم کچھ اسی طرح جیتے ہو — تقریباً ہر انتخاب، نوکری سے لے کر دوستی تک، اس پیمانے پر پرکھتے ہو کہ یہ لوگوں کو قریب لاتا ہے یا دور کرتا ہے۔ ایک رشتہ جو آسانی سے چلتا ہو تمہارے لیے اس سے زیادہ اہم ہے جو جیتتا ہو۔",
      "گھاٹا خاموشی سے لگتا ہے۔ تنازعے کے خطرے سے بچنے کے لیے شکایت نگل جاتے ہو، یا کوئی جائز مطالبہ ان کہا چھوڑ دیتے ہو کیونکہ اس پر اصرار کسی سے الجھنے جیسا لگتا ہے۔ برسوں میں اس عادت کا مطلب یہ ہو سکتا ہے کہ تم آخری ہو جن کی ضروریات پوری ہوتی ہیں — یہاں تک کہ اپنی خود کی فہرست میں بھی۔",
      "جو چیز اسے برابر کرتی ہے وہ ایک ایسا ریڈار ہے جو اکثر لوگوں کے پاس نہیں: کسی کمرے یا کسی شخص کے مزاج کو بھانپنے کی صلاحیت، قبل اس کے کہ کوئی کچھ کہے۔ یہی ابتدائی خبردار نظام ہے جو تمہیں جھگڑے سے پہلے معاملہ سلجھانے دیتا ہے، اور اسی لیے جو تمہارے قریب ہیں وہ اکثر کہتے ہیں کہ انہیں واقعی دیکھا گیا محسوس ہوتا ہے۔"
    ]
  },
  3: {
    title: "تخلیق کار",
    symbol: "الہام",
    meaning: "تخلیقیت اور خوداظہاری۔ تم ابلاغ، فن اور اپنے اردگرد خوشی بکھیرنے کی طرف کھنچتے ہو۔",
    strengths: ["مقناطیسی ابلاغ کار", "تیز طرار ذہنیت", "پُرامید نظریہ", "فنی جبلت"],
    challenges: ["کئی منصوبوں میں توجہ بکھرتی ہے", "مزاح سے بھاری جذبوں سے بچتا ہے", "مزاج کی تبدیلیوں کا رجحان"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "الہام کسی بھی چیز کو مواد بنا دیتا ہے — برا دن ایک اچھی کہانی بن جاتا ہے، ذہن میں آنے والا خیال ایک قابلِ لکھنے سطر۔ الفاظ تم پر آسانی سے آتے ہیں، اسی لیے اس راستے پر بہت سے لوگ بغیر کسی منصوبے کے اسٹیج پر، کیمرے کے سامنے یا قلم کے پیچھے پہنچ جاتے ہیں۔",
      "لوگوں کو اپنی طرف کھینچنا آسان حصہ ہے؛ انہیں قریب رکھنا مشکل۔ تم گفتگو کو ہلکی اور رواں رکھنا پسند کرتے ہو بجائے کسی بھاری چیز کے اندر بیٹھنے کے، اور طویل وابستگی کبھی کبھی ایسی لگنے لگتی ہے جیسے باقی تمام امکانات بند ہو رہے ہوں جو ابھی آزمانے کے قابل ہیں۔",
      "تمہارے لیے ناکشادہ علاقہ خاموشی ہے — تجربے کی ایک خاموش اور گہری تہہ ہے جسے اظہار سے بھری پُری زندگی شاذ ہی جگہ دیتی ہے۔ مگر جو مشکل لمحات میں تمہیں تھامے رکھتا ہے وہ ایک حقیقی اور قدرے ضدی صلاحیت ہے — کسی بھی واقعے میں وہ پہلو ڈھونڈنا جس پر ہنسا جا سکے۔"
    ]
  },
  4: {
    title: "تعمیر کار",
    symbol: "بنیاد",
    meaning: "استحکام اور ضبط۔ تم محنت، نظم اور پائیدار چیزیں بنانے کو اہمیت دیتے ہو۔",
    strengths: ["انتھک محنتی", "دباؤ میں قابلِ اعتماد", "منظم منصوبہ ساز", "عہد کا پابند"],
    challenges: ["طریقہ کار میں اکڑ", "اچانک تبدیلی کے خلاف مزاحم", "تھکن تک زیادہ کام کرنے کا رجحان"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "بنیاد بوجھ اٹھاتی ہے اعلان کیے بغیر۔ تم شاید کمرے میں سب سے اونچی آواز نہ ہو، مگر اکثر وہی ہوتے ہو جس پر باقی سب خاموشی سے انحصار کرتے ہیں، کیونکہ تم کسی ناکامی کو ڈرامے کے بجائے منظم انداز سے سنبھالتے ہو اور پھر آگے بڑھتے رہتے ہو۔",
      "طریقے پر یہ بھروسہ، جو برسوں میں جمع ہوا ہے، وہیں چھت بھی ہے۔ جب ایک بار تم یہ طے کر لو کہ کوئی کام کس طرح ہونا چاہیے، تو ایک بہتر طریقے کا داخل ہونا مشکل ہو جاتا ہے — وہی ضبط جو تمہیں قابلِ اعتماد بناتا ہے وہی تمہیں بدلنا مشکل بھی کر دیتا ہے۔",
      "تم لوگوں کے لیے ویسے ہی حاضر ہوتے ہو جیسے ہر چیز کے لیے: ایمانداری سے، وقت پر، اور طویل مدت کے لیے۔ یہ شاید محبت کی سب سے ڈرامائی شکل نہیں، مگر یہ وہ قسم ہے جو ایک دہائی بعد بھی قائم رہتی ہے — اور تمہارے لیے یہی اصل مقصد ہے۔"
    ]
  },
  5: {
    title: "آزاد روح",
    symbol: "ہوا",
    meaning: "آزادی اور تبدیلی۔ تم زندگی میں تنوع، مہم جوئی اور ڈھل جانے کی صلاحیت تلاش کرتے ہو۔",
    strengths: ["لمحے میں ڈھل جاتا ہے", "مقناطیسی تجسس", "تبدیلی سے بے خوف", "ہنر مندیوں کی وسیع رینج"],
    challenges: ["وابستگی قید جیسی لگتی ہے", "بے چین، آسانی سے اکتا جاتا ہے", "جذباتی فیصلے"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "ہوا زیادہ دیر ایک سمت میں نہیں رہتی۔ تم پہلے منصوبہ بنانے کے بجائے کرتے ہوئے سیکھتے ہو، اور جونہی کوئی چیز تمہیں کچھ نیا سکھانا بند کرے، تمہارا کوئی حصہ پہلے سے اگلی قابلِ تعاقب چیز تلاش کر رہا ہوتا ہے۔",
      "یہی بے چینی نئے لوگوں سے ملنا آسان اور انہیں قریب رکھنا مشکل بناتی ہے۔ کسی دوستی یا رومانس کے ابتدائی دور میں تم فیاض اور دلچسپ ہوتے ہو، مگر آگے بڑھنے کی کشش ٹھیک اس وقت آتی ہے جب چیزیں گہری ہونے والی ہوتی ہیں — اور اس نقطے سے آگے ٹھہرنا تمہارے لیے حقیقی اور شعوری کوشش مانگتا ہے۔",
      "ایک چیز جو یہ راستہ نہیں دے گا وہ ہے بوریت۔ شاید تمہیں اکثر معلوم نہ ہو کہ آگے کہاں جانا ہے، مگر یہ انجانا پن رکاوٹ سے زیادہ کشش کے قریب ہے۔"
    ]
  },
  6: {
    title: "پرورش کار",
    symbol: "چولہا",
    meaning: "پرورش اور ذمے داری۔ تم دیکھ بھال، برادری اور رشتوں میں ہم آہنگی کی طرف مائل ہو۔",
    strengths: ["فطری دیکھ بھال کرنے والا", "انصاف کا مضبوط احساس", "برادری بناتا ہے", "قابلِ اعتماد لنگر"],
    challenges: ["ضرورت سے زیادہ ذمے داری اٹھا لیتا ہے", "'ان کی بھلائی کے لیے' قابو کرنے کا رجحان", "اپنی ضروریات نظرانداز کرتا ہے"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "چولہا کمرے میں موجود ہو کر ہی گرماہٹ دیتا ہے۔ تمہارے سامنے جو بھی ہو — اجنبی، گہرا دوست، یا وہ جس سے تمہارا ظاہراً کچھ مشترک نہ ہو — اسے ایک جیسا برتاؤ ملتا ہے: صبر، احترام اور مدد کی حقیقی پیشکش۔ اسی لیے مشاورت، تعلیم اور رہنمائی اکثر اس راستے کے لوگوں کو خود ڈھونڈ لیتے ہیں۔",
      "یہ جبلت تمہارے اپنے حلقے سے آگے جاتی ہے۔ کسی کام کے لیے کھڑے ہونا، کسی نظرانداز کیے جانے والے کی مدد کرنا، یا بس وہ بننا جو محسوس کرے کہ کسی کو مدد چاہیے — یہ تمہیں سخاوت سے کم اور بدیہی کام سے زیادہ لگتا ہے۔",
      "جو قیمت چکانی پڑتی ہے وہ یہ بھول جانا ہے کہ تمہارا نام بھی فہرست میں ہے۔ شریکِ حیات تمہاری لگن کو حیران کن پائے گا اگر وہ کم کا عادی ہو، مگر تم سب کے لیے ڈھیر سے بھی پہلے خود کو خالی کر دو گے — اور خود اپنے لیے ڈھالنے کا خیال سب کے بعد آتا ہے۔"
    ]
  },
  7: {
    title: "تلاش گار",
    symbol: "لالٹین",
    meaning: "خودغوری اور تجزیہ۔ تم باطنی حکمت، تحقیق اور گہری سچائیوں کو سمجھنے کی طرف کھنچتے ہو۔",
    strengths: ["تیز تجزیاتی ذہن", "تنہائی میں آرام دہ", "گہرا، مرکوز مطالعہ", "وجدان پر بھروسہ"],
    challenges: ["دوسروں سے کنارہ کش", "فیصلوں پر حد سے زیادہ سوچ", "جذبات سختی سے چھپاتا ہے"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "لالٹین دیکھنے کے لیے ہے، بھیڑ کے لیے نہیں — تم کوئی سوال اکیلے ذہن میں الٹاتے پلٹاتے ہو بجائے اسے اونچی آواز میں زیرِ بحث لانے کے۔ جو چیز اس عادت کو صرف انزوا پسندی سے زیادہ مفید بناتی ہے وہ یہ ہے کہ تم گہرے تجزیے کو ایک ایسے وجدان سے جوڑتے ہو جو اکثر درست نکلتا ہے، اس لیے پہلی ملنے والی تشریح پر شاذ ہی مطمئن ہوتے ہو۔",
      "کسی موضوع میں اپنی شرائط پر خوشی سے ڈوب جاتے ہو، مگر وہ اصول جو نئی شہادت سامنے آنے پر بھی نہ موڑے تمہیں جلد کھو دیتا ہے — چاہے وہ منظم مذہب ہو یا دفتری پالیسی۔ تنہا وقت تمہارے لیے کوئی کمی نہیں؛ یہ وہ واحد حالت ہے جس میں تمہاری سوچ واقعی صاف ہوتی ہے۔",
      "یہی خودکفالت قریب آنے کی کوشش کرنے والوں کو فاصلے جیسی لگتی ہے۔ کسی کو جاننے کے ابتدائی تجسس میں تم واقعی اچھے ہو — سوالات، مشاہدہ — مگر اس کے بعد جذباتی پیروی اتنی فطری نہیں آتی۔ کوئی حقیقی مسئلہ اور ایک خاموش کمرہ دے دو، تو ابھی موجود تقریباً ہر کسی سے زیادہ دیر ٹکے رہو گے۔"
    ]
  },
  8: {
    title: "حصول گر",
    symbol: "ترازو",
    meaning: "جاہ طلبی اور مادی کامیابی۔ تم میں کامیابی، اقتدار اور فراوانی کی طرف فطری تحریک ہے۔",
    strengths: ["حکمتِ عملی پر مبنی جاہ طلبی", "وسائل پر سلیم فیصلہ", "فطری ایگزیکٹو موجودگی", "ناکامیوں میں لچک دار"],
    challenges: ["اپنی قدر کو نتائج سے جوڑتا ہے", "لوگوں پر کام کو ترجیح دے سکتا ہے", "اقتدار کی کشمکش"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "ترازو محنت کو نتیجے سے تولتا ہے، اور تم اپنی زندگی کو اسی طرح جانچتے ہو — ہدف جتنا بڑا، اسے چھونا اتنا زیادہ معنی خیز۔ پیسہ اور مرتبہ اصل مقصد نہیں بلکہ وہ رسید ہیں جو ثابت کرتی ہیں کہ کام ہوا۔",
      "کسی ایسے شخص سے احکامات ماننا جسے تم قابلِ احترام نہ سمجھو تقریباً ناقابلِ برداشت ہے۔ تم اتنی فطری روانی سے قیادت کرتے ہو جتنی سانس لیتے ہو، تو اقتدار کو چیلنج کرنا تقریباً خودبخود ہوتا ہے — یہاں تک کہ جب ماننا واضح طور پر کم قیمت ہو۔ سست درس یہ ہے کہ ہر رشتہ، باس کا بھی، دینے لینے پر چلتا ہے نہ صرف تمہارے موقف کے درست ہونے پر۔",
      "بے قابو چھوڑ دیا جائے تو یہ تحریک بالآخر اسی چڑھائی کو سست کر دیتی ہے جسے وہ ایندھن دے رہی ہے۔ اور محبت میں، تم وہیں حاضر ہوتے ہو جہاں ہر جگہ: قابلِ اعتماد، مستحکم، دینے والا — ایک اچھی طرح چلتی شراکت کے قریب تر، کسی کو بہا لے جانے والے رومانس سے نہیں، مگر اس کی وجہ سے کم وفادار نہیں۔"
    ]
  },
  9: {
    title: "انسان دوست",
    symbol: "افق",
    meaning: "انسانیت اور تکمیل۔ تم ہمدردی، آدرشوادیت اور واپس دینے کی خواہش سے رہنمائی پاتے ہو۔",
    strengths: ["گہری ہمدردی", "وسیع النظر آدرشوادیت", "وقت اور وسائل کا سخاوت مند", "حکیمانہ نظریہ"],
    challenges: ["چھوڑنا مشکل ہوتا ہے", "شہادت کا رجحان", "دوسروں کی خودغرضی سے مایوسی"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "افق اس کی طرف چل کر پایا جاتا ہے، اور تمہاری حکمت کا یہی حال ہے — ادھار لی ہوئی فلسفے سے نہیں، بلکہ واقعی کسی تجربے سے گزر کر دوسری طرف نکل آنے کی تلچھٹ۔ لوگ اسی لیے تم پر ٹیک لگاتے ہیں، اور تم انہیں لگانے دیتے ہو، کیونکہ جو تم جانتے ہو وہ واقعی مدد کرتا ہے۔",
      "کسی بڑی چیز کی طرف کشش — روحانی، مذہبی، یا بس گہرے اندر سے آنے والا ایک مضبوط احساس — اکثر سطح کے نیچے بہتی ہے، عادت سے کم، توازن دہندہ سے زیادہ۔ جب کسی بحران کے وسط میں منطق ختم ہو جائے، تو عموماً یہی چیز تمہیں ثابت قدم رکھتی ہے۔",
      "جسے بھی چھوٹا محسوس کرایا گیا ہو اس کے لیے تم بغیر دوسری بار مانگے حاضر ہو جاتے ہو۔ مشکل یہ ہے کہ جب خود تمہارا وہ حال ہو — سالوں کا خاموشی سے اپنا بوجھ اٹھانا مطلب ہے کہ تم شاذ ہی جدوجہد دکھاتے ہو، اور مدد قبول کرنا اس چکر کا مشکل نصف ہے جس کے دوسرے نصف میں تم فیاض ہو۔"
    ]
  },
  11: {
    title: "اعلیٰ وجدانی",
    symbol: "آئینہ",
    meaning: "اعلیٰ عدد — وجدان اور روشن خیالی۔ ایک گہرا ہوا دو: روحانی بصیرت اور دوسروں کو متاثر کرنے کی صلاحیت۔",
    strengths: ["بڑھا ہوا وجدان", "موجودگی سے الہام دیتا ہے", "وہ نمونے دیکھتا ہے جو دوسرے نہیں دیکھتے", "دوراندیش ہمدردی"],
    challenges: ["اعصابی توانائی، اضطراب کا شکار", "ناممکن حد تک اونچے معیار مقرر کرتا ہے", "دوسروں کے جذبات کو بہت شدت سے محسوس کرتا ہے"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "آئینہ عام طور پر اوجھل چیز کو عکس کرتا ہے، اور تمہارے وجدان کا یہی کام ہے — لوگوں اور حالات پر ایک قرأت جو عام اندازوں سے بہت آگے جاتی ہے، قریب اس چیز کے جسے دوسرے چھٹی حس کہتے ہیں۔ اس ہبے کا مقصد کبھی صرف اسے رکھنا نہیں تھا؛ یہ اپنے علاوہ کسی اور کے لیے استعمال کرنے کے لیے ہے۔",
      "اعلیٰ عدد اٹھانا اس سے بھاری ہے جتنا دکھتا ہے، اور گیارہ اس سے مستثنیٰ نہیں — خودشکی اور ایک تار تار بے چین توانائی اس راستے پر سایہ بنی رہتی ہے، جو محسوس ہو اس پر بھروسہ کرنے کی بجائے اس پر شک کرنا آسان بنا دیتی ہے۔ یہاں کا زیادہ تر کام وہ بھروسہ ہے، نہ وہ حساسیت جو کبھی مشکوک نہیں تھی۔",
      "تم شاید روزمرہ سے کسی بڑی چیز پر یقین رکھتے ہو، چاہے منظم مذہب نے کبھی اس کی شکل نہ اختیار کی ہو — یہ کسی اسکرپٹ کی پیروی سے زیادہ حقیقی سمجھ تک پہنچنے کے بارے میں ہے۔ قریبی رشتوں میں اکثر کسی کی ضرورت اسے بولنے سے پہلے بھانپ لیتے ہو، اور یہی بالکل وجہ ہے کہ لوگ بغیر جانے بھی تمہاری طرف کھنچے چلے آتے ہیں۔"
    ]
  },
  22: {
    title: "اعلیٰ تعمیر کار",
    symbol: "نقشہ",
    meaning: "اعلیٰ عدد — اعلیٰ تعمیر کار۔ ایک گہرا ہوا چار: بڑے خوابوں کو دائمی حقیقت میں ڈھالنے کا ضبط۔",
    strengths: ["خواب کو ڈھانچے میں بدلتا ہے", "بہت بڑے پیمانے پر کام کرتا ہے", "ضبط سے عملدرآمد", "عملی آدرشوادیت"],
    challenges: ["خود لگایا ہوا کچلنے والا دباؤ", "صلاحیت پر پورا نہ اترنے کا خوف", "دائرہ کار میں بہت زیادہ پھیل جانا"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "نقشے کی قدر صرف تعمیر کے بعد ہوتی ہے، اور یہی وہ معیار ہے جس پر تم خود کو پرکھتے ہو — ان اعداد میں سب سے زیادہ قادر جو ایک دھندلے خواب کو ایسی چیز بنا سکے جس کے اندر واقعی کھڑا ہوا جا سکے۔ اس میں حقیقی وزن بھی ہے: ایسا لگ سکتا ہے جیسے تمہیں ایک ہبہ دیا گیا اور اب تم دنیا کے مقروض ہو اس سے کچھ بنانے کے — چاہے یہ معلوم کرنے میں سال لگیں کہ وہ کیا ہے۔",
      "جو چیز تمہیں دوسرے محنتی لوگوں سے الگ کرتی ہے وہ کوشش نہیں، پیمانہ ہے — تم شاذ ہی صرف چڑھنے کے لیے سیڑھی چڑھتے ہو، تم کسی ایسی چیز کی طرف تعمیر کرتے ہو جو تم سے آگے رہے۔ یہی فرض کا احساس کبھی کبھی ناکامی کے تیز خوف میں بدل سکتا ہے، اور اس خوف کو اس کے نیچے جم جانے کی بجائے ایندھن کی طرح جلانا سیکھنا ہی اکثر اصل کام ہوتا ہے۔",
      "تم خود کو اور دوسروں کو اچھی طرح لیڈ کرتے ہو، چاہے منطق پر اتنا بھروسہ کرو کہ باہر سے سارے کام اور سنجیدگی لگو۔ جو چیز تمہارے لیے اصل میں کام کرتی ہے وہ ٹھوس ہے: چیز موجود ہے، مکمل ہے، دنیا میں ہے۔ تم پر کوئی اتنا اونچا پیمانہ نہیں لگاتا جتنا تم خود لگاتے ہو۔"
    ]
  },
  33: {
    title: "اعلیٰ استاد",
    symbol: "شعلہ",
    meaning: "اعلیٰ عدد — اعلیٰ استاد۔ ایک گہرا ہوا چھ: پرورش جو ایثار آمیز، شفا بخش پکار تک پہنچ جاتی ہے۔",
    strengths: ["دوسروں کے لیے ایثار", "شفا بخش اور اٹھانے والی موجودگی", "نادر جذباتی حکمت", "مثال سے قیادت"],
    challenges: ["انتہائی خود قربانی", "شاذ ہی مدد مانگتا ہے", "دوسروں کا بوجھ اٹھاتے جلن"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "شعلہ پوری ڈائل پر سب سے نادر نشان ہے — یہاں پہنچنے کے لیے تاریخِ پیدائش کے اعداد کی غیر معمولی ہم آہنگی درکار ہے، اور جو پہنچتے ہیں انہیں اعلیٰ استاد کہا جاتا ہے: شفا دینے والے جو دوسروں کو ان کے اپنے دل کی طرف واپسی کا راستہ دکھاتے ہیں، زیادہ تر مثال کے ذریعے۔",
      "ایثار تقریباً ہر کام میں بہتا ہے جو تم کرتے ہو۔ تم اپنی باری کے انتظار کے بغیر سنتے ہو، اور جذباتی مدد کی ایسی قسم پیش کرتے ہو جو کہیں اور ملنا مشکل ہے — یہی وجہ ہے کہ تمہارے قریب لوگ خود کو خوش نصیب سمجھتے ہیں۔ الٹا پہلو یہ ہے کہ وہی جبلت جو پہلے دیتی ہے تمہاری اپنی ضروریات کو برسوں تک بے توجہ چھوڑ سکتی ہے۔",
      "اس راستے کا بوجھ اتنا ہی ہے جتنا ہبہ: حقیقی روحانی گہرائی اور ہمدردی، راستے میں مشکل آزمائشوں کی ایک قطار کے ساتھ۔ سب سے بڑی آزمائش یہ سیکھنا ہے کہ کسی اور کی شفا کے لیے کچھ بھی حقیقی کرنے سے پہلے خود کو شفا دو — یہ سبق عمر کا بیشتر حصہ لے سکتا ہے، مگر جو خودشناسی چھوڑ جاتا ہے وہ سفر کے ہر میل کے قابل ہے۔"
    ]
  }
};
