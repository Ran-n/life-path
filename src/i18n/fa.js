/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.466817
+ Revised: 	2026/12/22 10:07:52.454822
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.fa = {
  eyebrowIndex: "یک ابزار اعداد‌شناسی",
  titleIndex: "مسیر زندگی",
  subtitleIndex: "تاریخ تولدت را وارد کن تا ببینی کجای صفحه قرار می‌گیری.",
  dialCaption: "کل صفحه را کاوش کن ←",
  dialAriaLabel: "راهنمای کامل صفحه را ببین",
  dobLabel: "تاریخ تولد",
  dobClear: "پاک کردن",
  themeToLight: "تغییر به حالت روشن",
  themeToDark: "تغییر به حالت تیره",
  yearFieldLabel: "سال",
  monthFieldLabel: "ماه",
  dayFieldLabel: "روز",
  openCalendar: "باز کردن تقویم",
  calculateBtn: "صفحه را بخوان",
  showWorking: "نمایش محاسبات",
  hideWorking: "پنهان کردن محاسبات",
  figuresLabel: "چهره‌های برجسته در این مسیر",
  footerIndex: "اعداد‌شناسی سنتی نمادین است، نه روشی علمی.",

  eyebrowGuide: "صفحه کامل",
  titleGuide: "راهنمای اعداد",
  subtitleGuide: "هر موقعیت در صفحه، نقاط قوت و سایه‌هایش، و کسانی که در آن‌جا ایستاده‌اند.",
  backToSetDate: "→ تاریخت را تنظیم کن",
  filterAll: "همه",
  strengthsLabel: "نقاط قوت",
  challengesLabel: "چالش‌ها",
  pairsWellWith: "هماهنگ با",
  footerGuide: "چهره‌های برجسته انتساب‌هایی اعداد‌شناختی بر اساس تاریخ تولدند، نه ادعاهای علمی. عکس‌ها و بیوگرافی‌ها به‌صورت زنده از ویکی‌پدیا دریافت می‌شوند.",

  seeWhoLabel: "ببین چه کسانی در این مسیرند",
  hideFiguresLabel: "پنهان کردن چهره‌های این مسیر",
  readFullProfile: "پروفایل کامل را بخوان",
  hideFullProfile: "پنهان کردن پروفایل کامل",
  sameDayBadge: "همان روز",
  sharedBirthdayTooltip: "این تولد ({date}) را با {names} به اشتراک می‌گذارد",

  lookupLabel: "یا نامی را که از قبل روی صفحه هست جستجو کنید",
  lookupPlaceholder: "نامی تایپ کنید…",
  lookupBtn: "مسیرش را پیدا کن",
  personNotFound: "هنوز کسی با این نام روی صفحه نیست. املا را بررسی کرده و دوباره امتحان کنید.",
  resultForPerson: "مسیر زندگی {name}",

  tabByDate: "بر اساس تاریخ",
  tabByName: "بر اساس نام",

  docTitleIndex: "محاسبه‌گر عدد مسیر زندگی",
  docTitleGuide: "راهنمای اعداد مسیر زندگی",
  calendarDialogLabel: "تاریخ تولدت را انتخاب کن",
  pagePrev: "صفحهٔ قبل",
  pageNext: "صفحهٔ بعد",
  breakdownSum: "مجموع",
  filterLabel: "فیلتر بر اساس عدد",

  monthNames: ["ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن", "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"],
  weekdayShort: ["ی", "د", "س", "چ", "پ", "ج", "ش"]
};

window.I18N.data.fa = {
  1: {
    title: "رهبر",
    symbol: "جرقه",
    meaning: "استقلال و رهبری. به شق کردن مسیر خودت، برداشتن ابتکار عمل، و پیشگامی در ایده‌های تازه رانده می‌شوی.",
    strengths: ["خودانگیخته", "تفکر اصیل", "تصمیم‌گیر زیر فشار", "اقتدار طبیعی"],
    challenges: ["بی‌تابی از سرعت دیگران", "تمایل به لجاجت", "دشواری در سپردن کار به دیگران"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "جرقه اجازه‌ی کسی را نمی‌گیرد. معمولاً تو هستی که اول دستت را بالا می‌بری، اول پیش‌نویس خام را می‌فرستی، یا اول وارد اتاق ناآشنا می‌شوی — نه از سر بی‌باکی، بلکه چون حرکت کردن بهتر از ایستادن است تا بفهمی می‌ترسی یا نه.",
      "تیم‌ها و رابطه‌ها از تو می‌خواهند سرعتت را با دیگران هماهنگ کنی، و همین است که در این مسیر اذیتت می‌کند. ترجیح می‌دهی یک تصمیم را یکسره از آنِ خودت کنی تا آن را چانه بزنی — این شیوه زمین زیادی سریع فتح می‌کند اما ممکن است آدم‌های اطرافت احساس کنند مسافرند نه هم‌نشست.",
      "خط پایانی واقعی اینجا وجود ندارد — رضایت از یک پیروزی معمولاً در چند روز دود می‌شود و هدف بعدی جایش را می‌گیرد. این نارضایتی نیست، موتور همین‌طور ساخته شده: همیشه رو به جلو، به‌ندرت درجا."
    ]
  },
  2: {
    title: "دیپلمات",
    symbol: "پل",
    meaning: "همکاری و دیپلماسی. در تعاون، توجه به دیگران، و ساختن هماهنگی شکوفا می‌شوی.",
    strengths: ["فضای اتاق را فوری می‌خواند", "میانجی صبور", "وفاداری عمیق", "توجه به جزئیات"],
    challenges: ["گریز از تعارض", "بیش از حد بذل می‌کند به ضرر خودش", "در تنهایی مردد"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "پل برای اتصال دو طرف وجود دارد و تو هم معمولاً همین‌طور زندگی می‌کنی — تقریباً هر انتخابی را، از شغل تا دوستی، با این معیار می‌سنجی که آدم‌ها را به هم نزدیک‌تر می‌کند یا دورتر. شراکتی که روان پیش می‌رود برایت از شراکتی که برنده می‌شود مهم‌تر است.",
      "فرسایش آرام و بی‌صداست. شکایتی را قورت می‌دهی تا تنش ایجاد نشود، یا خواسته‌ای بجا را ناگفته رها می‌کنی چون پیگیری‌اش شبیه دعوا کردن است. در طول سال‌ها این عادت می‌تواند به این معنا باشد که اسم تو آخرین اسمی است که کسی برای رفع نیازهایش به آن فکر می‌کند — حتی خودت.",
      "چیزی که این را متعادل می‌کند رادارى است که اکثر مردم ندارند: توانایی حس کردن حال و هوای اتاق یا یک نفر، پیش از اینکه کسی کلمه‌ای بگوید. این سیستم هشدار اولیه است که اجازه می‌دهد دعوا را قبل از آغاز خاموش کنی، و به همین دلیل است که آدم‌های نزدیکت می‌گویند واقعاً دیده می‌شوند."
    ]
  },
  3: {
    title: "خلاق",
    symbol: "الهام",
    meaning: "خلاقیت و بیان خود. به ارتباط، هنر، و رساندن شادی به اطرافیانت کشیده می‌شوی.",
    strengths: ["ارتباط‌گر مغناطیسی", "شوخ‌طبعی تند", "دیدگاه خوش‌بینانه", "غریزه هنری"],
    challenges: ["تمرکز را میان پروژه‌های متعدد پخش می‌کند", "با طنز از احساسات سنگین فرار می‌کند", "نوسانات خلقی"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "الهام از هر چیزی مواد خام می‌سازد — یک روز بد تبدیل به یک داستان خوب می‌شود، یک فکر گذرا تبدیل به جمله‌ای که ارزش نوشتن دارد. کلمات راحت سراغت می‌آیند، به همین دلیل خیلی‌ها در این مسیر بدون اینکه برنامه‌ریزی کرده باشند روی صحنه، مقابل دوربین، یا پشت یک قلم سر درمی‌آورند.",
      "جذب آدم‌ها راحت است؛ نگه داشتنشان سخت‌تر. ترجیح می‌دهی مکالمه را سبک و در حال حرکت نگه داری تا اینکه در چیز سنگینی بنشینی، و تعهد طولانی ممکن است شروع کند احساس دیواری را بدهد که بقیه‌ی احتمالات ارزش‌دار را می‌بندد.",
      "قلمرو ناشناخته‌ات آرامش است — لایه‌ای آرام‌تر و جست‌وجوگرتر از تجربه که یک زندگی پر و بیانگر به‌ندرت برایش جا می‌گذارد. اما چیزی که در لحظه‌های سخت نجاتت می‌دهد استعداد واقعی و تقریباً سرسختت برای پیدا کردن نسخه‌ای از رویدادها است که هنوز می‌توانی بخندی."
    ]
  },
  4: {
    title: "بنّا",
    symbol: "بنیاد",
    meaning: "ثبات و انضباط. کار سخت، نظم، و ساختن چیزهایی که ماندگار هستند را ارزش می‌گذاری.",
    strengths: ["اخلاق کاری بی‌خستگی", "قابل اتکا زیر فشار", "برنامه‌ریز منظم", "وفادار به تعهداتش"],
    challenges: ["سختگیری در فرآیند", "مقاومت در برابر تغییر ناگهانی", "بیش از حد کار می‌کند تا فرسودگی"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "بنیاد وزن را تحمل می‌کند بدون اینکه نیاز باشد اعلامش کند. به‌ندرت پر سروصداترین حضور در اتاقی، اما اغلب چیزی هستی که بقیه به آرامی رویش حساب می‌کنند، چون شکست‌ها را با روش و بی‌درام پردازش می‌کنی و ادامه می‌دهی.",
      "آن اعتماد به روش که در طول سال‌ها ساخته‌ای، همان‌جایی است که سقف هم قرار دارد. وقتی تصمیم گرفتی چطور باید کاری انجام شود، راه بهتر به سختی می‌تواند از در رد بشود — انضباطی که قابل اتکایت می‌کند همان‌قدر می‌تواند تو را سخت‌به‌روز کند.",
      "برای آدم‌ها حاضری مثل همه چیز: صادقانه، سر وقت، و برای مدت طولانی. این به‌ندرت درام‌ناک‌ترین نوع محبت است، اما نوعی است که یک دهه بعد هنوز سر پاست، که برای تو تمام ماجرا همین است."
    ]
  },
  5: {
    title: "روح آزاد",
    symbol: "باد",
    meaning: "آزادی و تغییر. تنوع، ماجراجویی، و انعطاف‌پذیری را در زندگی می‌جویی.",
    strengths: ["در لحظه سازگار می‌شود", "کنجکاوی مغناطیسی", "بی‌ترس از تغییر", "طیف گسترده‌ای از مهارت‌ها"],
    challenges: ["تعهد محدودکننده به نظر می‌رسد", "بی‌قرار، زود خسته می‌شود", "تصمیمات آنی"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "باد برای مدت طولانی در یک جهت آرام نمی‌گیرد. با انجام دادن یاد می‌گیری نه با برنامه‌ریزی از پیش، و وقتی چیزی دیگر چیز جدیدی یادت نمی‌دهد، بخشی از تو قبلاً دنبال چیز بعدی ارزشمند می‌گردد.",
      "همین بی‌قراری است که آشنا شدن با آدم‌های جدید را راحت اما نگه داشتنشان را سخت می‌کند. در ابتدای دوستی یا رابطه سخاوتمند و هیجان‌انگیزی، اما کشش حرکت کردن ممکن است درست وقتی اوضاع می‌خواهد عمیق شود بزند — و ماندن بعد از آن نقطه جهدی واقعی و آگاهانه از تو می‌خواهد.",
      "یک چیزی که این مسیر بهت نمی‌دهد کسالت است. شاید به‌ندرت بدانی دقیقاً بعدش کجا می‌روی، اما ندانستن به جاذبه نزدیک‌تر است تا به مانع."
    ]
  },
  6: {
    title: "مراقب",
    symbol: "اجاق",
    meaning: "مراقبت و مسئولیت. به مراقبت از دیگران، جامعه، و هماهنگی در روابط گرایش داری.",
    strengths: ["مراقب طبیعی", "حس قوی از عدالت", "جامعه می‌سازد", "لنگر قابل اتکا"],
    challenges: ["مسئولیت بیش از حد به عهده می‌گیرد", "می‌تواند کنترل‌گر باشد 'به خاطر خودشان'", "نیازهای خودش را نادیده می‌گیرد"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "اجاق صرفاً با حضورش اتاق را گرم می‌کند. هر کسی که روبه‌رویت باشد — غریبه، دوست صمیمی، کسی که معمولاً هیچ وجه اشتراکی باهاش نداری — از تو همان رفتار را می‌بیند: صبر، احترام، و پیشنهاد واقعی کمک. به همین دلیل است که مشاوره، تدریس، و راهنمایی اغلب آدم‌های این مسیر را پیدا می‌کنند نه برعکس.",
      "این غریزه از دایره تو فراتر می‌رود. حاضر شدن برای یک دلیل، حمایت از کسی که نادیده گرفته شده، یا ساده‌اش اینکه کسی باشی که می‌بیند یک نفر کمک لازم دارد — برای تو کمتر شبیه سخاوت است و بیشتر شبیه کار واضح.",
      "جایی که هزینه‌اش را پرداخت می‌کنی فراموش کردن اسم خودت در لیست است. یک شریک تفانی‌ات را تقریباً شگفت‌انگیز می‌یابد اگر به کمتر عادت کرده باشد، اما تو خوشحالانه خودت را تخلیه می‌کنی برای همه پیش از اینکه به ذهنت برسد کمی هم برای خودت بریزی."
    ]
  },
  7: {
    title: "جستجوگر",
    symbol: "فانوس",
    meaning: "درون‌نگری و تحلیل. به خرد درونی، پژوهش، و فهمیدن حقایق عمیق‌تر کشیده می‌شوی.",
    strengths: ["ذهن تحلیلی تیز", "راحت در تنهایی", "مطالعه عمیق و متمرکز", "به شهودش اعتماد دارد"],
    challenges: ["از دیگران کناره می‌گیرد", "بیش از حد به تصمیمات فکر می‌کند", "احساساتش را محکم نگه می‌دارد"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "فانوس برای دیدن است نه برای جمعیت — بیشتر وقت را صرف چرخاندن یک سوال در خلوت می‌کنی تا بلند بلند حلش کنی. آنچه این عادت را مفید می‌کند نه صرفاً درون‌گرایانه، ترکیب تحلیل سخت با حس شهودی است که معمولاً درست است، پس به‌ندرت به اولین توضیحی که سر راه می‌آید قانع می‌شوی.",
      "خوشحالانه می‌توانی با شرایط خودت به موضوعی عمیق بروی، اما قانونی که وقتی شواهد جدید پیدا می‌شود خم نمی‌شود سریعاً از دستت می‌رود — چه در دین سازمان‌یافته باشد چه در آیین‌نامه اداری. وقت تنها برای تو کسری نیست؛ تنها شرطی است که تفکرت واقعاً در آن صاف می‌شود.",
      "همین خودکفایی از نگاه کسانی که سعی می‌کنند نزدیک بشوند فاصله خوانده می‌شود. در کنجکاوی اولیه آشنا شدن با کسی واقعاً خوبی — سوال‌ها، دقت کردن — اما پیگیری عاطفی بعدش همان‌قدر طبیعی نمی‌آید. یک مشکل واقعی و یک اتاق آرام برای کار دستت بده، و تقریباً همه را به طول کشیدن شکست می‌دهی."
    ]
  },
  8: {
    title: "دستاوردگر",
    symbol: "ترازو",
    meaning: "جاه‌طلبی و موفقیت مادی. سائقه‌ای طبیعی برای دستاورد، اقتدار، و فراوانی داری.",
    strengths: ["جاه‌طلبی استراتژیک", "قضاوت سالم با منابع", "حضور اجرایی طبیعی", "انعطاف‌پذیر در برابر شکست"],
    challenges: ["ارزش خود را به نتایج گره می‌زند", "ممکن است کار را بر آدم‌ها مقدم کند", "کشمکش قدرت"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "ترازو تلاش را در برابر نتیجه می‌سنجد، و تو هم تمایل داری زندگی‌ات را همین‌طور ارزیابی کنی — هدف بزرگ‌تر باشد، رسیدن به آن معنادارتر است. پول و جایگاه واقعاً هدف نیستند، بیشتر رسیدی هستند که اثبات می‌کند کار انجام شد.",
      "دستور گرفتن از کسی که احترامش نداری تقریباً تحمل‌ناپذیر است. رهبری کردن برایت مثل نفس کشیدن طبیعی است، پس مقابله با اقتدار تقریباً خودکار است، حتی وقتی کنار آمدن وضوحاً هزینه کمتری داشته باشد. درس کندتر این است که هر رابطه‌ای، حتی با رئیس، هنوز بر داد و ستد می‌چرخد نه فقط درست بودن دیدگاه تو.",
      "اگر مدیریت نشود، آن سائقه به باری از فشار تبدیل می‌شود که در نهایت همان صعودی را که سوختش می‌دهد کند می‌کند. و در عشق، مثل همه جا حاضری: قابل اتکا، ثابت، تأمین‌کننده — به شراکت خوب‌اداره‌شده نزدیک‌تر از رمانسی که قلب را می‌رباید، اما نه کمتر وفادار به خاطرش."
    ]
  },
  9: {
    title: "نوع‌دوست",
    symbol: "افق",
    meaning: "نوع‌دوستی و اتمام. شفقت، آرمان‌گرایی، و آرزوی بازگشت دادن راهنمایت هستند.",
    strengths: ["همدلی عمیق", "آرمان‌گرایی با دید کلان", "سخاوت با وقت و منابع", "دیدگاه خردمندانه"],
    challenges: ["دشواری در رها کردن", "تمایلات شهیدانه", "از خودخواهی دیگران ناامید می‌شود"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "افق با راه رفتن به سویش به دست می‌آید، و خرد خاص تو هم همین‌طور — کمتر فلسفه قرض گرفته، بیشتر ته‌نشین واقعاً از چیزی عبور کردن و از آن سوی دیگرش بیرون آمدن. مردم دقیقاً به همین دلیل رویت تکیه می‌کنند، و تو تمایل داری اجازه بدهی، چون آنچه می‌دانی واقعاً کمک می‌کند.",
      "کششی به سوی چیزی بزرگ‌تر از خودت — معنوی، دینی، یا فقط یک احساس قوی درونی — اغلب در زیر سطح اینجا جریان دارد، کمتر به‌عنوان عادت و بیشتر به‌عنوان تعادل. وقتی منطق در میان بحران تمام می‌شود، معمولاً همین است که ثابتت می‌کند.",
      "برای هر کسی که احساس ناچیزی کرده حاضری، بدون اینکه دو بار خواسته شوی. چیز سخت‌تر اعتراف به این است که خودت آن باشی — سال‌ها بار خودت را آرام حمل کردن یعنی به‌ندرت بگذاری مردم مبارزه را ببینند، و قبول کمک در مقابل نصف سخت‌تر چرخه‌ای است که در نصف دیگرش سخاوتمندی."
    ]
  },
  11: {
    title: "شهودگر استاد",
    symbol: "آینه",
    meaning: "عدد استاد — شهود و روشنگری. یک دوِ فشرده‌شده: بینش معنوی همراه با توانایی الهام بخشیدن به دیگران.",
    strengths: ["شهود تقویت‌شده", "از طریق حضور الهام می‌بخشد", "الگوهایی می‌بیند که دیگران از دست می‌دهند", "همدلی آینده‌نگرانه"],
    challenges: ["انرژی عصبی، مستعد اضطراب", "استانداردهای غیرممکن تعیین می‌کند", "احساسات دیگران را بیش از حد شدید حس می‌کند"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "آینه چیزی را بازتاب می‌دهد که معمولاً نامرئی است، و این چیزی است که غرائز تو انجام می‌دهند — خواندن آدم‌ها و موقعیت‌ها که بسیار فراتر از حدس‌های معمول می‌رود، نزدیک‌تر به آنچه دیگران ممکن است حس ششم بنامند. هدف این هدیه هرگز فقط داشتنش نبود؛ قرار است برای کسی غیر از خودت به کار رود.",
      "حمل کردن یک عدد استاد سنگین‌تر از آنی است که به نظر می‌رسد، و ۱۱ هم استثنا نیست — تردید به خود و انرژی سیمی و مضطرب تمایل دارند این مسیر را همراهی کنند، که ایمان داشتن به آنچه درک می‌کنی را به جای تردید در آن واقعاً سخت می‌کند. بیشتر کار اینجا همان اعتماد است، نه خود حساسیت که هرگز واقعاً زیر سوال نبود.",
      "احتمالاً به چیزی بزرگ‌تر از روزمره باور داری، حتی اگر دین سازمان‌یافته هرگز دقیقاً شکلش برای تو نبوده — بیشتر درباره رسیدن به فهم واقعی است تا دنبال کردن یک اسکریپت. در روابط نزدیک اغلب احساس می‌کنی کسی به چه چیزی نیاز دارد پیش از اینکه گفته باشد، و دقیقاً به همین دلیل است که مردم بدون اینکه بدانند چرا به سوی تو کشیده می‌شوند."
    ]
  },
  22: {
    title: "بنّای استاد",
    symbol: "نقشه",
    meaning: "عدد استاد — بنّای استاد. یک چهارِ فشرده‌شده: انضباط برای تبدیل چشم‌اندازهای بزرگ به واقعیت ماندگار.",
    strengths: ["چشم‌انداز را به ساختار تبدیل می‌کند", "در مقیاس عظیم عمل می‌کند", "اجرای منضبط", "آرمان‌گرایی عملی"],
    challenges: ["فشار کشنده خودتحمیل‌شده", "ترس از برآورده نکردن پتانسیل", "دامنه را بیش از حد گسترش می‌دهد"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "نقشه فقط وقتی که ساخته شده ارزش دارد، و این معیاری است که تمایل داری خودت را با آن بسنجی — عددی که بیشترین توانایی را در تبدیل رویای مبهم به چیزی دارد که می‌توانی داخلش بایستی. وزن واقعی هم دارد: ممکن است احساس کنی هدیه‌ای به دستت رسیده که حالا باید چیزی با آن برای دنیا بسازی، حتی اگر سال‌ها طول بکشد تا بفهمی چه.",
      "آنچه تو را از کارگران سختکوش دیگر جدا می‌کند تلاش نیست، دامنه است — به‌ندرت نردبانی را بالا می‌روی فقط برای بالا رفتن، به سوی چیزی می‌سازی که از تو فراتر می‌رود. همان احساس التزام می‌تواند به ترس تندی از شکست تبدیل شود، و یاد گرفتن سوزاندن آن ترس به‌عنوان سوخت به جای یخ زدن زیرش بیشترین کار است.",
      "خوب رهبری می‌کنی، هم خودت و هم دیگران را، حتی اگر آنقدر به منطق تکیه کنی که از بیرون کاملاً کار-محور به نظر برسی. آنچه برایت واقعاً فرود می‌آید ملموس است: چیزی وجود دارد، تمام شده، در دنیا. هیچ‌کس تو را به معیار بالاتری از آنچه خودت داری نگه نمی‌دارد."
    ]
  },
  33: {
    title: "معلم استاد",
    symbol: "شعله",
    meaning: "عدد استاد — معلم استاد. یک شِشِ فشرده‌شده: مراقبت که به دعوتی ایثارگرانه و شفابخش ارتقا یافته.",
    strengths: ["فداکاری بی‌خویشانه به دیگران", "حضور شفابخش و بالابرنده", "خرد عاطفی نادر", "با مثال رهبری می‌کند"],
    challenges: ["فداکاری شدید از خود", "به‌ندرت کمک می‌خواهد", "فرسودگی از حمل بار دیگران"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "شعله نادرترین نشانه در تمام صفحه است — توافق غیرمعمولی از اعداد تاریخ تولد لازم است تا اینجا برسی، و کسانی که می‌رسند معلمان استاد نامیده می‌شوند: شفادهندگانی که راه برگشت به قلبشان را به دیگران نشان می‌دهند، بیشتر با مثال.",
      "ایثار تقریباً در همه کارهایت جاری است. گوش می‌دهی بدون اینکه منتظر نوبتت برای حرف زدن باشی، و نوعی از حمایت عاطفی ارائه می‌دهی که در جای دیگری به سختی پیدا می‌شود — دقیقاً به همین دلیل است که آدم‌های نزدیکت خودشان را خوش‌شانس می‌دانند. روی دیگر این است که همان غریزه اول دادن می‌تواند نیازهای خودت را سال‌ها بی‌توجه رها کند.",
      "حمل این مسیر به اندازه هدیه بودنش وزن دارد: عمق معنوی و همدلی واقعی، همراه با رشته‌ای از آزمون‌های سخت در طول راه. بزرگ‌ترینش یادگیری شفا دادن خودت پیش از اینکه بتوانی برای شفای واقعی هر کس دیگری کاری بکنی — درسی که ممکن است بیشتر عمر طول بکشد، اما خودشناسی که به جا می‌گذارد ارزش هر گامی از راه را دارد."
    ]
  }
};
