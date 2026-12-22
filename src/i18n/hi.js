/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.624587
+ Revised: 	2026/12/22 10:07:52.572510
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.hi = {
  eyebrowIndex: "अंकज्योतिष यंत्र",
  titleIndex: "जीवन पथ",
  subtitleIndex: "अपनी जन्म तिथि डालें और देखें कि आप इस चक्र पर कहाँ पड़ते हैं।",
  dialCaption: "पूरा चक्र देखें →",
  dialAriaLabel: "पूरा चक्र मार्गदर्शिका देखें",
  dobLabel: "जन्म तिथि",
  dobClear: "मिटाएँ",
  themeToLight: "लाइट मोड में बदलें",
  themeToDark: "डार्क मोड में बदलें",
  yearFieldLabel: "वर्ष",
  monthFieldLabel: "महीना",
  dayFieldLabel: "दिन",
  openCalendar: "कैलेंडर खोलें",
  calculateBtn: "चक्र पढ़ें",
  showWorking: "गणना दिखाएँ",
  hideWorking: "गणना छुपाएँ",
  figuresLabel: "इस पथ पर उल्लेखनीय हस्तियाँ",
  footerIndex: "अंकज्योतिष एक प्रतीकात्मक परंपरा है, कोई वैज्ञानिक पद्धति नहीं।",

  eyebrowGuide: "पूरा चक्र",
  titleGuide: "अंक मार्गदर्शिका",
  subtitleGuide: "चक्र पर हर स्थान, उसकी शक्तियाँ और छायाएँ, और वे जो वहाँ खड़े रहे।",
  backToSetDate: "← तिथि चुनें",
  filterAll: "सभी",
  strengthsLabel: "शक्तियाँ",
  challengesLabel: "चुनौतियाँ",
  pairsWellWith: "संगत अंक",
  footerGuide: "उल्लेखनीय हस्तियाँ जन्म तिथि पर आधारित अंकज्योतिष आरोपण हैं, कोई वैज्ञानिक दावा नहीं। फ़ोटो और जीवनी विकिपीडिया से लाइव प्राप्त की जाती हैं।",

  seeWhoLabel: "देखें इस पथ पर कौन हैं",
  hideFiguresLabel: "इस पथ की हस्तियाँ छुपाएँ",
  readFullProfile: "पूरा प्रोफ़ाइल पढ़ें",
  hideFullProfile: "पूरा प्रोफ़ाइल छुपाएँ",
  sameDayBadge: "वही दिन",
  sharedBirthdayTooltip: "{date} को यह जन्मदिन {names} के साथ साझा करता है",

  lookupLabel: "या चक्र पर पहले से मौजूद किसी नाम को खोजें",
  lookupPlaceholder: "नाम लिखें…",
  lookupBtn: "उनका पथ खोजें",
  personNotFound: "इस नाम से कोई चक्र पर नहीं है। वर्तनी जाँचें और फिर से प्रयास करें।",
  resultForPerson: "{name} का जीवन पथ",

  tabByDate: "तिथि से",
  tabByName: "नाम से",

  docTitleIndex: "जीवन पथ अंक कैलकुलेटर",
  docTitleGuide: "जीवन पथ अंक मार्गदर्शिका",
  calendarDialogLabel: "अपनी जन्म तिथि चुनें",
  pagePrev: "पिछला पृष्ठ",
  pageNext: "अगला पृष्ठ",
  breakdownSum: "योग",
  filterLabel: "अंक के अनुसार छाँटें",

  monthNames: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  weekdayShort: ["र", "सो", "मं", "बु", "गु", "शु", "श"]
};

window.I18N.data.hi = {
  1: {
    title: "नेता",
    symbol: "चिंगारी",
    meaning: "स्वतंत्रता और नेतृत्व। आप अपना रास्ता खुद बनाते हैं, पहल करते हैं, और नए विचारों का बीड़ा उठाते हैं।",
    strengths: ["स्वयं-प्रेरित", "मौलिक सोच", "दबाव में निर्णायक", "स्वाभाविक प्रभुत्व"],
    challenges: ["दूसरों की गति से अधीरता", "हठ की ओर झुकाव", "काम सौंपने में कठिनाई"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "चिंगारी कभी अनुमति का इंतज़ार नहीं करती। ज़्यादातर वही आप होते हैं जो पहले हाथ उठाते हैं, पहले कच्चा मसौदा सामने रखते हैं, या पहले किसी अनजान कमरे में क़दम रखते हैं — इसलिए नहीं कि आप निडर हैं, बल्कि इसलिए कि हिलते रहना उस जगह खड़े रहने से बेहतर है जहाँ आप यह तय करते रहें कि डरते हैं या नहीं।",
      "टीमें और रिश्ते आपसे माँगते हैं कि आप किसी और की रफ़्तार के हिसाब से चलें, और यही इस पथ पर सबसे ज़्यादा रगड़ने वाली बात है। आप किसी फ़ैसले को अकेले अपने हाथ में रखना पसंद करते हैं, बजाय उसे बातचीत में घिसने के — यह आपको तेज़ी से ज़मीन दिलाता है, लेकिन आसपास के लोग खुद को सह-चालक की बजाय यात्री जैसा महसूस कर सकते हैं।",
      "यहाँ कोई असली अंतिम रेखा नहीं है — एक जीत की संतुष्टि कुछ ही दिनों में उड़ जाती है, और अगला लक्ष्य उसकी जगह ले लेता है। यह असंतोष नहीं है, यह तो बस इंजन की बनावट है: हमेशा आगे देखता, शायद ही कभी थमता।"
    ]
  },
  2: {
    title: "कूटनीतिज्ञ",
    symbol: "सेतु",
    meaning: "साझेदारी और कूटनीति। आप सहयोग में खिलते हैं, दूसरों के प्रति संवेदनशील हैं, और सामंजस्य बनाने में माहिर हैं।",
    strengths: ["कमरे का मिज़ाज फ़ौरन भाँप लेते हैं", "धैर्यवान मध्यस्थ", "गहरी वफ़ादारी", "बारीकियों पर ध्यान"],
    challenges: ["संघर्ष से बचते हैं", "खुद की कीमत पर बहुत ज़्यादा देते हैं", "अकेले निर्णय में झिझकते हैं"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "सेतु दो किनारों को जोड़ने के लिए बना होता है, और आप भी कुछ ऐसे ही जीते हैं — लगभग हर चुनाव, नौकरी हो या दोस्ती, इस कसौटी पर तौलते हैं कि वह लोगों को पास लाता है या दूर करता है। एक रिश्ता जो सुचारू चले, आपके लिए उससे कहीं ज़्यादा मायने रखता है जो जीत में खत्म हो।",
      "घिसाव चुपचाप होता है। आप तनाव के डर से एक शिकायत निगल जाएँगे, या एक वाजिब माँग अनकही छोड़ देंगे क्योंकि उसे कहना लड़ाई मोल लेने जैसा लगता है। सालों तक इस आदत का मतलब यह हो सकता है कि जिन लोगों की ज़रूरतें पूरी होती हैं, उस सूची में आपका नाम सबसे आखिर में है — यहाँ तक कि आपकी अपनी सूची में भी।",
      "जो चीज़ इसे संतुलित करती है वह एक ऐसा रडार है जो ज़्यादातर लोगों के पास नहीं होता: किसी के मुँह खोलने से पहले कमरे का या किसी इंसान का मिज़ाज भाँपने की क्षमता। यही पूर्व-चेतावनी प्रणाली आपको झगड़ा शुरू होने से पहले शांत करने देती है, और इसीलिए जो लोग आपके क़रीब होते हैं वे अक्सर कहते हैं कि आपके सामने उन्हें सच में देखा हुआ महसूस होता है।"
    ]
  },
  3: {
    title: "सृजनकार",
    symbol: "मूज़",
    meaning: "सृजनशीलता और आत्म-अभिव्यक्ति। आप संचार, कला, और अपने आसपास के लोगों में खुशी भरने की ओर खिंचते हैं।",
    strengths: ["आकर्षक संचारक", "तीखी बुद्धि", "आशावादी दृष्टि", "कलात्मक सहज-ज्ञान"],
    challenges: ["कई परियोजनाओं में ध्यान बिखरता है", "हास्य से भारी भावनाओं को टालते हैं", "मिज़ाज में उतार-चढ़ाव"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "मूज़ लगभग हर चीज़ को सामग्री में बदल लेती है — बुरा दिन एक अच्छी कहानी बन जाता है, एक आवारा विचार लिखने लायक एक पंक्ति। शब्द आपके लिए सहजता से आते हैं, इसीलिए इस पथ पर चलने वाले बहुत से लोग बिना किसी खास योजना के ही किसी मंच पर, कैमरे के सामने, या किसी बायलाइन के पीछे पहुँच जाते हैं।",
      "लोगों को खींचना आसान है; उन्हें पास रखना मुश्किल। आप किसी बातचीत को हल्का और चलता रखना पसंद करते हैं बजाय किसी भारी चीज़ के भीतर बैठने के, और एक लंबी प्रतिबद्धता धीरे-धीरे ऐसी लगने लगती है जैसे वह बाहर अभी भी जाँचने लायक हर दूसरी संभावना को बाड़ में बंद कर रही हो।",
      "आपके लिए अनछुई जगह है — स्थिरता। एक शांत, अधिक गहरी परत का अनुभव है जिसके लिए एक भरा-पूरा, अभिव्यंजक जीवन शायद ही जगह छोड़ता है। जो चीज़ आपको मुश्किल वक्त में टिकाए रखती है वह है एक सच्ची, लगभग ज़िद्दी प्रतिभा — हर घटना का वह संस्करण खोजने की जिस पर आप अभी भी हँस सकते हैं।"
    ]
  },
  4: {
    title: "निर्माता",
    symbol: "नींव",
    meaning: "स्थिरता और अनुशासन। आप कड़ी मेहनत, व्यवस्था, और टिकाऊ चीज़ें बनाने को अहमियत देते हैं।",
    strengths: ["अदम्य कार्य-नैतिकता", "दबाव में विश्वसनीय", "व्यवस्थित योजनाकार", "प्रतिबद्धताओं के प्रति वफ़ादार"],
    challenges: ["प्रक्रिया में कठोरता", "अचानक बदलाव का प्रतिरोध", "अत्यधिक काम से थकान"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "नींव बोझ उठाती है बिना उसका ऐलान किए। आप शायद ही कभी कमरे में सबसे ऊँची आवाज़ हों, लेकिन अक्सर वही होते हैं जिस पर बाकी सब चुपचाप टिके होते हैं — क्योंकि आप किसी झटके को नाटकीयता की बजाय व्यवस्थित तरीके से संभालते हैं और फिर बस चलते रहते हैं।",
      "सालों में बनी तरीके पर यह आस्था वही है जहाँ छत भी है। जब एक बार आप तय कर लेते हैं कि कोई काम कैसे होना चाहिए, तो एक बेहतर तरीके का दरवाज़े से गुज़रना मुश्किल हो जाता है — जो अनुशासन आपको विश्वसनीय बनाता है, वही आपको अपडेट होने में कठिन बना सकता है।",
      "आप लोगों के लिए उसी तरह हाज़िर होते हैं जिस तरह हर चीज़ के लिए होते हैं: ईमानदारी से, वक्त पर, और लंबे समय के लिए। यह शायद सबसे नाटकीय प्यार नहीं है, लेकिन एक दशक बाद भी जो टिका होता है वह यही है — और आपके लिए यही सब कुछ का मतलब है।"
    ]
  },
  5: {
    title: "मुक्त आत्मा",
    symbol: "वायु",
    meaning: "स्वतंत्रता और परिवर्तन। आप जीवन में विविधता, रोमांच, और अनुकूलनशीलता खोजते हैं।",
    strengths: ["तुरंत ढल जाते हैं", "आकर्षक जिज्ञासा", "बदलाव से बेख़ौफ़", "विस्तृत कौशल-सीमा"],
    challenges: ["प्रतिबद्धता बंधन जैसी लगती है", "बेचैन, जल्दी ऊब जाते हैं", "आवेगी निर्णय"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "वायु लंबे समय तक एक दिशा में नहीं टिकती। आप पहले योजना बनाकर नहीं, बल्कि करके सीखते हैं — और जिस पल कोई चीज़ आपको कुछ नया सिखाना बंद कर देती है, आपके भीतर का कोई हिस्सा पहले ही अगली चीज़ की तलाश में लग जाता है जो चाहे पीछा करने लायक हो।",
      "यही बेचैनी नए लोगों से मिलना आसान बनाती है और उन्हें रोकना मुश्किल। किसी दोस्ती या रोमांस के शुरुआती दौर में आप उदार और रोमांचक होते हैं, लेकिन आगे बढ़ने की खिंचाव ठीक उस वक्त आती है जब चीज़ें गहरी होने वाली होती हैं — और उस बिंदु के बाद टिके रहना आपके लिए सचमुच जानबूझकर की गई कोशिश माँगता है।",
      "एक चीज़ जो यह पथ आपको नहीं देगा वह है उबाऊपन। आप शायद ही कभी बिल्कुल जानते हों कि आगे कहाँ जा रहे हैं, लेकिन वह न-जानना अड़चन से ज़्यादा आकर्षण के करीब है।"
    ]
  },
  6: {
    title: "पोषणकर्ता",
    symbol: "चूल्हा",
    meaning: "पोषण और ज़िम्मेदारी। आप देखभाल, समुदाय, और रिश्तों में सामंजस्य की ओर उन्मुख हैं।",
    strengths: ["स्वाभाविक देखभालकर्ता", "न्याय की प्रबल भावना", "समुदाय बनाते हैं", "भरोसेमंद आधार"],
    challenges: ["बहुत ज़्यादा ज़िम्मेदारी उठाते हैं", "'उनके भले के लिए' नियंत्रण करने लगते हैं", "अपनी ज़रूरतें नज़रअंदाज़ करते हैं"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "चूल्हा बस वहाँ रहकर कमरे को गर्म कर देता है। आपके सामने कोई भी हो — अजनबी, क़रीबी दोस्त, या ऐसा व्यक्ति जिससे आपकी आम तौर पर कोई समानता न हो — आपका उनसे बर्ताव लगभग एक जैसा होता है: धैर्य, सम्मान, और मदद का एक सच्चा प्रस्ताव। यही वजह है कि परामर्श, शिक्षण, और मार्गदर्शन इस पथ पर चलने वाले लोगों के पास अक्सर खुद चलकर आते हैं।",
      "यह प्रवृत्ति आपके अपने दायरे से भी आगे फैली होती है। किसी काम के लिए खड़े होना, किसी अनदेखे व्यक्ति का साथ देना, या बस यह नोट करना कि किसी को मदद की ज़रूरत है — यह आपके लिए उदारता नहीं लगती, यह तो बस वही है जो ज़ाहिर होना चाहिए।",
      "यह आपको वहाँ महँगा पड़ता है जहाँ आप यह भूल जाते हैं कि आपका नाम भी सूची में है। एक साथी को आपका समर्पण लगभग चौंकाने वाला लगेगा अगर वे कम के आदी हों, लेकिन आप अपने आस-पास के सभी लोगों में उँडेलते-उँडेलते खुद को सूखा कर लेंगे, इससे पहले कि यह ख़्याल आए कि कुछ खुद में भी वापस उँडेलें।"
    ]
  },
  7: {
    title: "खोजी",
    symbol: "दीपक",
    meaning: "आत्म-मनन और विश्लेषण। आप आंतरिक ज्ञान, शोध, और गहरे सत्यों को समझने की ओर खिंचते हैं।",
    strengths: ["तीक्ष्ण विश्लेषणात्मक मन", "अकेले में सहज", "गहरा, केंद्रित अध्ययन", "अंतर्ज्ञान पर भरोसा"],
    challenges: ["दूसरों से दूरी बना लेते हैं", "निर्णयों को ज़रूरत से ज़्यादा सोचते हैं", "भावनाओं को क़रीब से संजोते हैं"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "दीपक रोशनी देने के लिए है, भीड़ के लिए नहीं — आप किसी सवाल को अंदर ही पलटते-परखते रहने में ज़्यादा वक्त बिताते हैं बजाय उसे ज़ोर से बोलकर सुलझाने के। यह आदत महज़ अंतर्मुखता नहीं रहती जब आप सख्त विश्लेषण को एक अंतर्ज्ञान से जोड़ते हैं जो आमतौर पर सही निकलता है — इसलिए आप पहली मिली व्याख्या पर कभी नहीं रुकते।",
      "आप अपनी शर्तों पर किसी विषय में गहरे उतर सकते हैं, लेकिन एक नियम-पुस्तिका जो नए सबूत सामने आने पर नहीं झुकती वह आपको जल्दी खो देती है — चाहे वह धर्म हो या दफ़्तर की नीति। अकेला समय आपके लिए कमी नहीं है; यह वही एकमात्र परिस्थिति है जिसमें आपकी सोच सच में साफ़ होती है।",
      "यही आत्मनिर्भरता पास आने की कोशिश करने वाले लोगों को दूरी जैसी लगती है। किसी को जानने की शुरुआती जिज्ञासा में आप अच्छे होते हैं — सवाल, ध्यान देना — लेकिन बाद का भावनात्मक अनुसरण उतनी स्वाभाविकता से नहीं आता। पर आपको एक असली समस्या और एक शांत कमरा दे दीजिए, और आप लगभग किसी भी दूसरे को पीछे छोड़ देंगे जो अभी भी उसमें लगा हो।"
    ]
  },
  8: {
    title: "उपलब्धिकर्ता",
    symbol: "तराज़ू",
    meaning: "महत्वाकांक्षा और भौतिक सफलता। आपमें उपलब्धि, अधिकार, और प्रचुरता के लिए एक स्वाभाविक ललक है।",
    strengths: ["रणनीतिक महत्वाकांक्षा", "संसाधनों पर सटीक निर्णय", "स्वाभाविक कार्यकारी उपस्थिति", "झटकों में लचीलापन"],
    challenges: ["आत्म-मूल्य को नतीजों से जोड़ते हैं", "काम को लोगों से ऊपर रख सकते हैं", "सत्ता-संघर्ष"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "तराज़ू मेहनत और नतीजे को तौलती है, और आप अपनी ज़िंदगी को भी कुछ ऐसे ही आँकते हैं — जितना बड़ा लक्ष्य, उसे सच में हासिल करने का उतना ही मतलब। पैसा और रुतबा आपके लिए असली मकसद नहीं है — वे तो बस वह रसीद हैं जो साबित करती है कि काम हुआ।",
      "किसी ऐसे व्यक्ति का हुक्म मानना जिसका आप सम्मान नहीं करते, आपके लिए लगभग असहनीय है। नेतृत्व आपके लिए साँस लेने जितना स्वाभाविक है, इसलिए अधिकार से टकराना लगभग अपने-आप होता है, भले ही माना लेना साफ़ तौर पर कम खर्चीला हो। धीरे-धीरे जो सबक आता है वह यह है कि हर रिश्ता — बॉस भी — देना और लेना दोनों पर चलता है, केवल आपके सही होने पर नहीं।",
      "बिना संभाले, वह ड्राइव एक ऐसे दबाव में बदल जाती है जो उस चढ़ाई को धीमा कर देती है जिसे वह बढ़ावा देने के लिए थी। और प्यार में, आप वैसे ही आते हैं जैसे हर जगह आते हैं: भरोसेमंद, स्थिर, प्रदाता — एक अच्छी तरह चलने वाली साझेदारी के करीब, न कि दिल बहलाने वाले रोमांस के, पर इससे वफ़ादारी ज़रा भी कम नहीं होती।"
    ]
  },
  9: {
    title: "मानवतावादी",
    symbol: "क्षितिज",
    meaning: "मानवता-प्रेम और पूर्णता। आप करुणा, आदर्शवाद, और वापस लौटाने की इच्छा से निर्देशित हैं।",
    strengths: ["गहरी सहानुभूति", "बड़े सोच का आदर्शवाद", "समय और संसाधनों में उदार", "परिपक्व दृष्टिकोण"],
    challenges: ["छोड़ने में कठिनाई", "शहीद होने की प्रवृत्ति", "दूसरों के स्वार्थ से निराश होते हैं"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "क्षितिज उसकी ओर चलने से मिलता है, और आपकी ख़ास तरह की बुद्धिमत्ता भी — उधार का दर्शन नहीं, बल्कि किसी चीज़ से वाकई गुज़रने और दूसरी तरफ निकलने के बाद जो बचता है वह। लोग इसीलिए आप पर टिके रहते हैं, और आप उन्हें टिकने देते हैं, क्योंकि आप जो जानते हैं वह सच में काम आता है।",
      "खुद से बड़ी किसी चीज़ की ओर खिंचाव — आध्यात्मिक, धार्मिक, या बस एक गहरी अंतर-भावना — अक्सर इस पथ की सतह के नीचे बहता है, आदत की तरह नहीं बल्कि जहाज़ के पत्थर की तरह। जब किसी संकट के बीच तर्क जवाब दे दे, तो यही आमतौर पर आपको थामे रखता है।",
      "जिसे भी छोटा महसूस कराया गया हो, आप बिना दूसरी बार पूछे उसके लिए खड़े होंगे। मुश्किल यह मानना है कि कभी-कभी वह आप खुद हों — अपना बोझ चुपचाप उठाते वर्षों ने आपको अपनी तकलीफ़ दिखाने से रोक दिया है, और मदद वापस स्वीकार करना उस चक्र का कठिनतर आधा है जिसमें आप वरना बहुत उदार हैं।"
    ]
  },
  11: {
    title: "महागुरु अंतर्ज्ञानी",
    symbol: "दर्पण",
    meaning: "महाअंक — अंतर्ज्ञान और प्रकाश। तीव्र 2: आध्यात्मिक अंतर्दृष्टि और दूसरों को प्रेरित करने की क्षमता साथ-साथ।",
    strengths: ["उन्नत अंतर्ज्ञान", "उपस्थिति मात्र से प्रेरित करते हैं", "वे पैटर्न देखते हैं जो दूसरे चूक जाते हैं", "दूरदर्शी सहानुभूति"],
    challenges: ["नर्वस ऊर्जा, चिंता की प्रवृत्ति", "असंभव रूप से ऊँचे मानदंड", "दूसरों की भावनाएँ बहुत तीव्रता से महसूस करते हैं"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "दर्पण वही दिखाता है जो आमतौर पर अदृश्य होता है, और आपका अंतर्ज्ञान लगभग ऐसा ही करता है — लोगों और परिस्थितियों की एक ऐसी समझ जो आम सहज-ज्ञान से कहीं आगे जाती है, करीब-करीब वैसा जिसे दूसरे छठी इंद्रिय कहते हैं। इस उपहार का मकसद कभी सिर्फ़ इसे रखना नहीं था — यह आपके अलावा किसी और के लिए इस्तेमाल होने के लिए है।",
      "एक महाअंक उठाना उससे ज़्यादा भारी बोझ है जितना दिखता है, और 11 भी इससे अलग नहीं — आत्म-संदेह और एक तनावपूर्ण, चिंतित ऊर्जा इस पथ पर साथ चलती है, जिससे जो आप महसूस करते हैं उस पर भरोसा करना — बजाय उसे बार-बार शक में डालने के — सच में मुश्किल हो जाता है। यहाँ ज़्यादातर काम उस भरोसे पर है, संवेदनशीलता पर नहीं — वह तो कभी सवाल में थी ही नहीं।",
      "आप शायद कुछ ऐसा मानते हैं जो रोज़मर्रा से बड़ा है, भले ही संगठित धर्म कभी उसका सही आकार न रहा हो — यह ज़्यादा किसी स्क्रिप्ट को फॉलो करने की बजाय असली समझ तक पहुँचने के बारे में है। करीबी रिश्तों में आप अक्सर यह भाँप लेते हैं कि किसी को क्या चाहिए इससे पहले कि वे कुछ कहें, और यही वजह है कि लोग आपकी तरफ खिंचे चले आते हैं बिना यह समझे कि क्यों।"
    ]
  },
  22: {
    title: "महागुरु निर्माता",
    symbol: "नक्शा",
    meaning: "महाअंक — महागुरु निर्माता। तीव्र 4: बड़े सपनों को टिकाऊ हक़ीकत में बदलने का अनुशासन और क्षमता।",
    strengths: ["सपने को ढाँचे में ढालते हैं", "विशाल पैमाने पर काम करते हैं", "अनुशासित क्रियान्वयन", "व्यावहारिक आदर्शवाद"],
    challenges: ["खुद पर लादा भारी दबाव", "संभावना पर खरे न उतरने का डर", "दायरे में ज़रूरत से ज़्यादा फैल जाते हैं"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "नक्शे का मूल्य तभी है जब कुछ बन जाए, और यही वह मानक है जिस पर आप खुद को परखते हैं — यह वह अंक है जो एक धुंधले सपने को किसी ऐसी चीज़ में बदलने में सबसे सक्षम है जिसके भीतर आप वाकई खड़े हो सकें। इसका असली वज़न भी है: ऐसा लग सकता है कि आपको एक उपहार मिला है और अब आप पर दुनिया का कुछ बनाने का क़र्ज़ है, भले ही यह समझने में सालों लगें कि वह क्या है।",
      "जो चीज़ आपको दूसरे मेहनती लोगों से अलग करती है वह प्रयास नहीं, बल्कि दायरा है — आप शायद ही कभी सीढ़ी चढ़ने के लिए चढ़ रहे हों, आप किसी ऐसी चीज़ की ओर बना रहे हैं जो आपसे आगे तक रहे। वही उत्तरदायित्व की भावना चूक जाने के एक तीखे डर में बदल सकती है, और उस डर को जमने की बजाय ईंधन की तरह जलाना सीखना इस काम का बड़ा हिस्सा है।",
      "आप खुद को भी अच्छी तरह चलाते हैं और दूसरों को भी, भले ही आप तर्क पर इतना ज़ोर डालें कि बाहर से पूरे कारोबारी दिखें। जो असल में उतरता है वह ठोस है: वह चीज़ जो मौजूद हो, पूरी हो, दुनिया में हो। कोई भी आप पर उतना ऊँचा पैमाना नहीं रखता जितना आप खुद रखते हैं।"
    ]
  },
  33: {
    title: "महागुरु शिक्षक",
    symbol: "ज्योति",
    meaning: "महाअंक — महागुरु शिक्षक। तीव्र 6: पोषण की प्रवृत्ति एक निःस्वार्थ, उपचारक बुलावे तक उठती है।",
    strengths: ["दूसरों के लिए निःस्वार्थ समर्पण", "उपचार करने वाली, उत्थानकारी उपस्थिति", "दुर्लभ भावनात्मक ज्ञान", "उदाहरण से नेतृत्व"],
    challenges: ["अत्यधिक आत्म-बलिदान", "शायद ही कभी मदद माँगते हैं", "दूसरों को उठाने से थकान"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "ज्योति पूरे चक्र पर सबसे दुर्लभ निशान है — जन्म तिथि के अंकों की एक असामान्य संयोजना ही यहाँ पहुँचा सकती है, और यहाँ आने वाले लोगों को महागुरु शिक्षक कहा जाता है: वे उपचारक जो दूसरों को अपने दिल की राह वापस दिखाते हैं, अधिकतर अपने उदाहरण से।",
      "निःस्वार्थता लगभग हर उस चीज़ में है जो आप करते हैं। आप बिना अपनी बारी का इंतज़ार किए सुनते हैं, और आप जो भावनात्मक सहारा देते हैं वह कहीं और मुश्किल से मिलता है — यही कारण है कि आपके क़रीबी लोग खुद को ख़ुशकिस्मत समझते हैं। दूसरा पहलू यह है कि पहले देने की यही प्रवृत्ति आपकी अपनी ज़रूरतों को वर्षों तक अनदेखा छोड़ सकती है।",
      "इस पथ को संभालना उतना ही भार है जितना उपहार: असली आध्यात्मिक गहराई और संवेदनशीलता, रास्ते में कड़ी परीक्षाओं के साथ। सबसे बड़ी परीक्षा यह है कि किसी और की चंगाई करने से पहले खुद को चंगा करना सीखें — यह सबक अधिकतर पूरी ज़िंदगी ले सकता है, लेकिन जो आत्म-समझ यह छोड़ जाता है वह रास्ते के हर मील के लायक है।"
    ]
  }
};
