/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.164855
+ Revised: 	2026/12/22 10:07:51.653742
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.ar = {
  eyebrowIndex: "أداة تنجيم عددي",
  titleIndex: "مسار الحياة",
  subtitleIndex: "أدخل تاريخ ميلادك لترى أين يقع على الدائرة.",
  dialCaption: "استكشف الدائرة كاملةً ←",
  dialAriaLabel: "عرض دليل الدائرة الكاملة",
  dobLabel: "تاريخ الميلاد",
  dobClear: "مسح",
  themeToLight: "التبديل إلى الوضع الفاتح",
  themeToDark: "التبديل إلى الوضع الداكن",
  yearFieldLabel: "السنة",
  monthFieldLabel: "الشهر",
  dayFieldLabel: "اليوم",
  openCalendar: "فتح التقويم",
  calculateBtn: "اقرأ الدائرة",
  showWorking: "أظهر الحساب",
  hideWorking: "أخفِ الحساب",
  figuresLabel: "شخصيات بارزة على هذا المسار",
  footerIndex: "علم الأعداد تقليد رمزي، وليس منهجاً علمياً.",

  eyebrowGuide: "الدائرة الكاملة",
  titleGuide: "دليل الأعداد",
  subtitleGuide: "كل موقع على الدائرة، نقاط قوته وظلاله، ومن وقف هناك.",
  backToSetDate: "→ حدّد تاريخك",
  filterAll: "الكل",
  strengthsLabel: "نقاط القوة",
  challengesLabel: "التحديات",
  pairsWellWith: "يتناسق مع",
  footerGuide: "الشخصيات البارزة نسب بناءً على تاريخ الميلاد وفق علم الأعداد، ولا تمثل ادعاءات علمية. الصور والسير الذاتية تُجلب مباشرةً من ويكيبيديا.",

  seeWhoLabel: "اعرف من يشاركك هذا المسار",
  hideFiguresLabel: "إخفاء شخصيات هذا المسار",
  readFullProfile: "اقرأ الملف الكامل",
  hideFullProfile: "أخفِ الملف الكامل",
  sameDayBadge: "نفس اليوم",
  sharedBirthdayTooltip: "يشارك في عيد الميلاد هذا ({date}) مع {names}",

  lookupLabel: "أو ابحث عن اسم موجود بالفعل على الدائرة",
  lookupPlaceholder: "اكتب اسمًا…",
  lookupBtn: "اعرف مساره",
  personNotFound: "لا يوجد أحد بهذا الاسم على الدائرة بعد. تحقق من التهجئة وحاول مرة أخرى.",
  resultForPerson: "مسار حياة {name}",

  tabByDate: "حسب التاريخ",
  tabByName: "حسب الاسم",

  docTitleIndex: "حاسبة رقم مسار الحياة",
  docTitleGuide: "دليل أرقام مسار الحياة",
  calendarDialogLabel: "اختر تاريخ ميلادك",
  pagePrev: "الصفحة السابقة",
  pageNext: "الصفحة التالية",
  breakdownSum: "المجموع",
  filterLabel: "التصفية حسب الرقم",

  monthNames: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  weekdayShort: ["ح", "ن", "ث", "ر", "خ", "ج", "س"]
};

window.I18N.data.ar = {
  1: {
    title: "القائد",
    symbol: "الشرارة",
    meaning: "الاستقلالية والقيادة. أنت مدفوع لشقّ طريقك الخاص، وأخذ زمام المبادرة، وريادة أفكار جديدة.",
    strengths: ["مبادر بطبعه", "تفكير أصيل", "حاسم تحت الضغط", "سلطة طبيعية"],
    challenges: ["نفاد الصبر من وتيرة الآخرين", "يميل إلى العناد", "يصعب عليه التفويض"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "الشرارة لا تستأذن أحداً. في الغالب أنت من يرفع يده أولاً، ويرسل المسودة الخام أولاً، ويدخل الغرفة الغريبة أولاً — لا لأنك لا تهاب، بل لأن الحركة أفضل من الوقوف ريثما تعرف إن كنت خائفاً.",
      "الفِرق والعلاقات تطلب منك أن تهدئ وتيرتك لتتناسب مع الآخرين، وهذا هو ما يُضايقك في هذا المسار. تفضّل امتلاك قرار بالكامل على التفاوض فيه، مما يكسبك الكثير سريعاً لكنه قد يجعل من حولك يشعرون أنهم ركّاب لا شركاء.",
      "لا خط نهاية حقيقي هنا — الرضا الذي يأتي بعد كل إنجاز يتبخّر في أيام قليلة، ليحلّ محله هدف جديد. ليس هذا خيبة أمل، بل هكذا بُني المحرّك: دائماً متطلّعاً إلى الأمام، نادراً ما يتوقف."
    ]
  },
  2: {
    title: "الدبلوماسي",
    symbol: "الجسر",
    meaning: "الشراكة والدبلوماسية. تزدهر بالتعاون، والحساسية تجاه الآخرين، وبناء الانسجام.",
    strengths: ["يقرأ الجو على الفور", "وسيط صبور", "وفاء عميق", "يلتفت إلى التفاصيل"],
    challenges: ["يتهرّب من المواجهة", "يعطي بسخاء على حساب نفسه", "يتردد حين يكون وحده"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "الجسر موجود ليصل بين جانبين، وهكذا تعيش في الغالب — تقيس كل خيار تقريباً، من عمل إلى صداقة، بمدى تقريبه للناس أو إبعاده لهم. الشراكة التي تسير بسلاسة تعني لك أكثر من الشراكة التي تنتصر.",
      "الثمن يُدفع بصمت. تبتلع شكوى بدلاً من المخاطرة بالتوتر، أو تتركُ طلباً مشروعاً دون أن تُفصح عنه لأن المطالبة به تبدو كافتعال خلاف. على مرّ السنين قد يعني ذلك أنك آخر من يُسأل عن احتياجاته — بما في ذلك على قائمتك أنت.",
      "ما يوازن ذلك هو رادار لا يمتلكه أكثر الناس: قدرة على استشعار مزاج الغرفة أو الشخص قبل أن يقول أحد كلمة. هذا الإنذار المبكّر هو ما يُمكّنك من تفادي الشجار قبل أن يشتعل، ولهذا يقول من يعرفونك جيداً إنهم يشعرون بأنهم مرئيون حقاً."
    ]
  },
  3: {
    title: "المبدع",
    symbol: "الإلهام",
    meaning: "الإبداع والتعبير عن الذات. تنجذب إلى التواصل والفن ومنح البهجة لمن حولك.",
    strengths: ["متواصل جذّاب", "بديهة حادة", "نظرة متفائلة", "حاسة فنية فطرية"],
    challenges: ["يشتّت تركيزه بين مشاريع متعددة", "يتهرب من المشاعر الثقيلة بالفكاهة", "مزاج متقلّب"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "الإلهام يجعل من أي شيء مادة خصبة — يوم سيئ يتحوّل إلى قصة جيدة، وخاطر عابر إلى سطر يستحق الكتابة. الكلمات تأتيك بسهولة، ولهذا ينتهي كثيرون على هذا المسار على خشبة مسرح أو أمام كاميرا أو خلف قلم دون أن يكونوا قد خططوا لذلك.",
      "استقطاب الناس أمر سهل؛ إبقاؤهم قريبين هو الأصعب. تؤثر الإبقاء على الحديث خفيفاً ومتحرّكاً بدلاً من الجلوس وسط شيء ثقيل، وقد يبدأ الالتزام الطويل يشعرك بأنه يُغلق عليك بقية الاحتمالات التي لا تزال تستحق التجربة.",
      "المنطقة غير المُكتشفة في حياتك هي السكون — ثمّة طبقة أكثر هدوءاً وعمقاً من التجربة نادراً ما تتيح لها حياة مكتظة بالتعبير مساحة. لكن ما يُنقذك في اللحظات الصعبة هو موهبة حقيقية وعنيدة في إيجاد الجانب الذي يمكنك الضحك منه."
    ]
  },
  4: {
    title: "البنّاء",
    symbol: "الأساس",
    meaning: "الثبات والانضباط. تُقدّر العمل الجاد والنظام وبناء ما يدوم.",
    strengths: ["أخلاقيات عمل لا تكلّ", "موثوق تحت الضغط", "مخطّط منهجي", "وفيّ لالتزاماته"],
    challenges: ["متصلّب في أساليبه", "يقاوم التغيير المفاجئ", "يُفرط في العمل حتى الإنهاك"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "الأساس يحمل الثقل دون الحاجة إلى الإعلان عنه. نادراً ما تكون الأعلى صوتاً في الغرفة، لكنك في أغلب الأحيان الشيء الذي يعتمد عليه الجميع بصمت، لأنك تعالج الانتكسات بمنهجية لا بدراما ثم تمضي قُدُماً.",
      "تلك الثقة بالمنهج المتراكمة على مرّ السنين هي أيضاً مكان السقف. حين تُقرر أن شيئاً ما يجب أن يُنجز بطريقة بعينها، يصعب على طريقة أفضل أن تجد طريقها — الانضباط الذي يجعلك موثوقاً يمكن أن يجعلك صعب التحديث بالقدر ذاته.",
      "تحضر للناس كما تحضر لكل شيء: بصدق، في الموعد، وللمدى البعيد. نادراً ما يكون ذلك أكثر أنواع المحبة إثارة، لكنه النوع الذي لا يزال صامداً بعد عقد من الزمن، وهذا بالنسبة لك هو المغزى كله."
    ]
  },
  5: {
    title: "الروح الحرة",
    symbol: "الريح",
    meaning: "الحرية والتغيير. تبحث عن التنوع والمغامرة والقدرة على التكيّف في الحياة.",
    strengths: ["يتكيّف في اللحظة", "فضول جذّاب", "لا يهاب التغيير", "مهارات متنوعة واسعة"],
    challenges: ["الالتزام يشعره بالقيد", "قلق داخلي يُصيبه الملل بسرعة", "قرارات اندفاعية"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "الريح لا تستقر في اتجاه واحد طويلاً. تتعلم بالفعل لا بالتخطيط المسبق، وما إن يتوقف شيء ما عن تعليمك شيئاً جديداً حتى يكون جزء منك قد بدأ يبحث عن الشيء التالي الذي يستحق المطاردة.",
      "هذا الاضطراب بالذات يجعل مقابلة وجوه جديدة أمراً سهلاً لكن إبقاءها قريبة أمراً أصعب. أنت كريم ومثير في البداية مع صداقة أو علاقة عاطفية، لكن الدافع للمضي قُدُماً قد يضربك في اللحظة التي توشك فيها الأمور على أن تعمّق — والبقاء ما بعد تلك النقطة يتطلب منك جهداً حقيقياً وواعياً.",
      "شيء واحد لن يمنحك إياه هذا المسار هو الملل. قد لا تعرف بالضبط إلى أين ستتجه بعد ذلك، لكن هذه المجهولية أقرب إلى الجاذبية منها إلى العقبة."
    ]
  },
  6: {
    title: "الراعي",
    symbol: "المدفأة",
    meaning: "الرعاية والمسؤولية. منحازٌ نحو العناية بالآخرين والمجتمع والانسجام في العلاقات.",
    strengths: ["مقدّم رعاية فطري", "إحساس قوي بالعدل", "يبني المجتمع", "مرساة يُعتمد عليها"],
    challenges: ["يحمّل نفسه مسؤوليات أكثر مما ينبغي", "قد يكون متحكماً 'لمصلحتهم'", "يُهمل احتياجاته الخاصة"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "المدفأة تُدفئ الغرفة بمجرد وجودها فيها. من أمامك — غريب أو صديق مقرّب أو شخص لا يجمعك به شيء في الغالب — يحظى بالمعاملة نفسها: الصبر والاحترام وعرض حقيقي للمساعدة، ولهذا كثيراً ما يجد الإرشاد والتعليم والتوجيه أصحاب هذا المسار دون أن يبحثوا عنها.",
      "هذه الغريزة تتجاوز دائرتك الضيقة. الحضور لقضية ما، أو دعم شخص يُغفل عنه، أو أن تكون ببساطة من يلاحظ أن شخصاً ما يحتاج إلى مساعدة — يبدو ذلك لك أقل من كونه كرماً وأشبه بما هو واضح وبديهي.",
      "ما يُكلّفك هو نسيان أن اسمك على القائمة أيضاً. سيجد شريكك تفانيك مذهلاً إن كان معتاداً على أقل من ذلك، لكنك ستُنضب نفسك بالعطاء للجميع قبل أن يخطر ببالك أن تصبّ شيئاً لنفسك."
    ]
  },
  7: {
    title: "الباحث",
    symbol: "الفانوس",
    meaning: "التأمل والتحليل. تنجذب إلى الحكمة الداخلية والبحث وفهم الحقائق العميقة.",
    strengths: ["عقل تحليلي حادّ", "مرتاح وحده", "دراسة عميقة ومركّزة", "يثق بحدسه"],
    challenges: ["ينسحب من الآخرين", "يُفرط في التفكير", "يحرس مشاعره بإحكام"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "الفانوس للإضاءة لا للحشود — تميل إلى قضاء وقت أطول في تقليب سؤال بمفردك بدلاً من مناقشته بصوت عالٍ. ما يجعل هذه العادة مفيدة لا مجرد انطواء هو الجمع بين التحليل الدقيق وحدس يكون غالباً على صواب، لذا نادراً ما تقبل بأول تفسير يُطرح.",
      "ستنغمس بسعادة في موضوع ما بشروطك الخاصة، لكن قاعدة لا تنثني حين تظهر أدلة جديدة ستفقدك بسرعة — سواء كان ذلك في الدين المنظّم أو في السياسات الإدارية. الوقت وحدك ليس نقصاً بالنسبة لك؛ إنه الشرط الوحيد الذي يصفو فيه تفكيرك فعلاً.",
      "هذا الاكتفاء الذاتي يُقرأ كمسافة من قِبَل من يحاولون الاقتراب. أنت ماهر حقاً في الفضول الأولي للتعرف على شخص ما — الأسئلة، الملاحظة — لكن المتابعة العاطفية بعد ذلك لا تأتيك بنفس الطبيعية. أعطِك مشكلة حقيقية وغرفة هادئة للعمل فيها، وستصمد أطول من أي شخص آخر لا يزال فيها."
    ]
  },
  8: {
    title: "الطموح",
    symbol: "الميزان",
    meaning: "الطموح والنجاح المادي. لديك دافع فطري نحو الإنجاز والسلطة والوفرة.",
    strengths: ["طموح استراتيجي", "حكم سليم في إدارة الموارد", "حضور قيادي طبيعي", "مرن أمام الانتكسات"],
    challenges: ["يربط قيمة نفسه بالنتائج", "قد يُقدّم العمل على الناس", "صراعات على السلطة"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "الميزان يزن الجهد مقابل النتيجة، وهكذا تميل إلى تقييم حياتك الخاصة — كلّما كان الهدف أكبر، كان الوصول إليه أكثر أهمية. المال والمكانة ليسا الهدف الحقيقي بقدر ما هما الإيصال الذي يُثبت أن العمل تمّ.",
      "تلقّي أوامر من شخص لا تحترمه يكاد يكون أمراً لا يُطاق. تقود بشكل طبيعي كما تتنفس، لذا فإن التحدي للسلطة يكاد يكون تلقائياً لديك، حتى حين يكون الانصياع سيُكلّف أقل وضوحاً. الدرس الأصعب هو أن كل علاقة، بما فيها مع رئيسك في العمل، تسير على المبادلة لا فقط على صحة رأيك.",
      "إذا تُركت دون إدارة، تتحوّل تلك الطاقة إلى حمل من الضغط يُبطئ في نهاية المطاف التسلق الذي يُغذّيه. وفي الحب، تحضر كما تحضر في كل مكان: موثوقاً وثابتاً وبانياً — أقرب إلى شراكة محكمة منها إلى رومانسية تطير بالقلب، لكنك لا تقلّ وفاءً بسببها."
    ]
  },
  9: {
    title: "الإنساني",
    symbol: "الأفق",
    meaning: "الإنسانية والاكتمال. يقودك التعاطف والمثالية والرغبة في العطاء والمشاركة.",
    strengths: ["تعاطف عميق", "مثالية واسعة الأفق", "سخي بوقته وموارده", "منظور حكيم"],
    challenges: ["يعاني من صعوبة الإفراج عن الأشياء", "نزعة الاستشهاد", "يخيب أمله من أنانية الآخرين"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "الأفق يُكتسب بالسير نحوه، وكذلك نوع الحكمة التي تمتلكها — أقل استعارة من الفلسفة وأكثر ترسّباً من المرور الحقيقي بتجربة والخروج منها. الناس ينتهون إلى الاتكاء عليك لهذا السبب بالذات، وتميل إلى السماح لهم، لأن ما تعرفه يُساعد حقاً.",
      "جذب نحو شيء أكبر منك — روحي أو ديني أو مجرد إحساس قوي في أعماقك — يجري في الغالب تحت السطح هنا، ليس كعادة بقدر ما هو ثِقل موازن. حين ينفد المنطق في منتصف أزمة، هذا ما يُثبّتك عادةً.",
      "ستحضر لأي شخص شعر بالتهميش، دون الحاجة إلى أن يُطلب منك مرتين. الأصعب هو الاعتراف حين تكون أنت في تلك الحالة — سنوات من حمل ثقلك بصمت تعني أنك نادراً ما تُظهر الكفاح، وقبول المساعدة هو النصف الأشق من دورة أنت كريم جداً بنصفها الآخر."
    ]
  },
  11: {
    title: "الحدسي الأسمى",
    symbol: "المرآة",
    meaning: "عدد سيّد — الحدس والاستنارة. ثنائية مُكثَّفة: بصيرة روحية مقرونة بإمكانية إلهام الآخرين.",
    strengths: ["حدس مُعزَّز", "يُلهم بحضوره", "يرى أنماطاً يفوتها الآخرون", "تعاطف استشرافي"],
    challenges: ["طاقة عصبية وقلق متأصّل", "يضع معايير مستحيلة", "يستشعر مشاعر الآخرين بحدة شديدة"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "المرآة تعكس ما هو خفي في الغالب، وهذا قريب مما تفعله غرائزك — قراءة للناس والمواقف تتجاوز الحدس العادي بكثير، أقرب إلى ما قد يسمّيه الآخرون حاسة سادسة. الغرض من هذه الهبة لم يكن مجرد امتلاكها؛ إنها مُعدّة للاستخدام لمصلحة غيرك.",
      "حمل عدد سيّد أثقل مما يبدو، والـ11 ليست استثناءً — الشك بالنفس وطاقة متوتّرة وقلقة تميلان إلى ملازمة هذا المسار، مما يجعل الثقة فيما تستشعره أمراً صعباً حقاً بدلاً من التشكيك فيه. معظم العمل هنا هو ذلك الثقة، لا الحساسية نفسها التي لم تكن موضع شك أصلاً.",
      "ربما تؤمن بشيء أكبر من اليومي، حتى لو لم يكن الدين المنظّم يوماً هو شكله بالنسبة لك — الأمر أكثر تعلقاً بالوصول إلى الفهم الحقيقي منه باتباع نص محدد. في العلاقات الوثيقة ستشعر في أغلب الأحيان بما يحتاجه شخص ما قبل أن يقوله، وهذا بالضبط ما يجعل الناس ينجذبون إليك دون أن يعرفوا تماماً لماذا."
    ]
  },
  22: {
    title: "البنّاء الأسمى",
    symbol: "المخطط",
    meaning: "عدد سيّد — البنّاء الأسمى. رباعية مُكثَّفة: الانضباط اللازم لتحويل الرؤى الكبيرة إلى واقع دائم.",
    strengths: ["يحوّل الرؤية إلى بنية", "يعمل على نطاق واسع", "تنفيذ منضبط", "مثالية عملية"],
    challenges: ["ضغط ذاتي ساحق", "خوف من عدم تحقيق إمكاناته", "يمتد أكثر مما ينبغي في نطاق عمله"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "المخطط لا قيمة له إلا بعد البناء، وهذا المعيار الذي تميل إلى محاسبة نفسك عليه — الأكثر قدرة من بين الأعداد على تحويل حلم ضبابي إلى شيء يمكنك الوقوف داخله فعلاً. ثمة ثقل حقيقي في ذلك أيضاً: قد يبدو الأمر كأنك وُهبت موهبة وأنت مدين للعالم بشيء مبني بها، حتى لو استغرق ذلك سنوات لتكتشف ما هو.",
      "ما يميّزك عن العمّالين الآخرين ليس الجهد بل النطاق — نادراً ما تتسلق سلّماً فقط لتتسلقه، أنت تبني نحو شيء يتجاوزك. هذا الإحساس بالالتزام قد يتحوّل إلى خوف حاد من الإخفاق، وتعلّم حرق هذا الخوف كوقود بدلاً من التجمّد تحته هو معظم المهمة.",
      "تقود جيداً، نفسك والآخرين، حتى لو اعتمدت على المنطق بما يكفي لتبدو من الخارج كلّي عمل وجدية. ما يُجدي معك هو الملموس: الشيء موجود، منجز، في العالم. لا أحد يضعك أمام معيار أعلى مما تضع نفسك فيه."
    ]
  },
  33: {
    title: "المعلّم الأسمى",
    symbol: "اللهب",
    meaning: "عدد سيّد — المعلّم الأسمى. سداسية مُكثَّفة: رعاية ترتقي إلى دعوة إيثارية شافية.",
    strengths: ["تفانٍ إيثاري للآخرين", "حضور شافٍ ورافع", "حكمة عاطفية نادرة", "يقود بالقدوة"],
    challenges: ["تضحية ذاتية مفرطة", "نادراً ما يطلب المساعدة", "الإنهاك من حمل أثقال الآخرين"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "اللهب هو أندر علامة على الدائرة كلها — يتطلب توافقاً غير معتاد لأرقام تاريخ الميلاد للوصول إلى هنا، والذين يفعلون يُسمَّون المعلمين الأسمى: معالجون يدلّون الآخرين على طريق العودة إلى قلوبهم، أساساً بالقدوة.",
      "الإيثار يسري في كل ما تفعله تقريباً. تستمع دون انتظار دورك في الحديث، وتقدّم نوعاً من الدعم العاطفي يصعب العثور عليه في أماكن أخرى — وهذا بالضبط ما يجعل من يقربون منك يعتبرون أنفسهم محظوظين. الجانب الآخر هو أن الغريزة ذاتها في العطاء أولاً قد تترك احتياجاتك الخاصة دون اهتمام لسنوات متتالية.",
      "حمل هذا المسار ثقل بقدر ما هو موهبة: عمق روحي وتعاطف حقيقيان، مقرونان بسلسلة من الاختبارات الصعبة على الطريق. أكبرها هو تعلّم شفاء نفسك قبل أن تتمكن من إحداث شفاء حقيقي لأي شخص آخر — درس قد يستغرق معظم العمر، لكن الفهم الذاتي الذي يُخلّفه يستحق كل ميل من الطريق."
    ]
  }
};
