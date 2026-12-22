/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:37.095477
+ Revised: 	2026/12/22 10:07:53.137068
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.tr = {
  eyebrowIndex: "Bir Numeroloji Aleti",
  titleIndex: "Yaşam Yolu",
  subtitleIndex: "Doğum tarihinizi girin ve kadranınızdaki yerinizi görün.",
  dialCaption: "Kadranı keşfedin →",
  dialAriaLabel: "Tam kadran rehberini görüntüle",
  dobLabel: "Doğum tarihi",
  dobClear: "Temizle",
  themeToLight: "Açık moda geç",
  themeToDark: "Koyu moda geç",
  yearFieldLabel: "Yıl",
  monthFieldLabel: "Ay",
  dayFieldLabel: "Gün",
  openCalendar: "Takvimi aç",
  calculateBtn: "Kadranı Oku",
  showWorking: "Hesaplamayı göster",
  hideWorking: "Hesaplamayı gizle",
  figuresLabel: "Bu yoldan geçmiş önemli isimler",
  footerIndex: "Numeroloji sembolik bir gelenektir, bilimsel bir yöntem değil.",

  eyebrowGuide: "Tam Kadran",
  titleGuide: "Sayılar Rehberi",
  subtitleGuide: "Kadranda her konum, güçlü ve gölgeli yanları ve orada yürümüş olanlar.",
  backToSetDate: "← Tarih Belirle",
  filterAll: "Tümü",
  strengthsLabel: "Güçlü Yönler",
  challengesLabel: "Zorluklar",
  pairsWellWith: "Uyumlu sayılar",
  footerGuide: "Önemli isimler, doğum tarihine dayalı numeroloji hesaplamalarına dayanır; bilimsel iddia değildir. Fotoğraflar ve biyografiler Wikipedia'dan canlı olarak alınır.",

  seeWhoLabel: "Bu yoldaki isimleri gör",
  hideFiguresLabel: "Bu yolun isimlerini gizle",
  readFullProfile: "Tam profili oku",
  hideFullProfile: "Tam profili gizle",
  sameDayBadge: "Aynı Gün",
  sharedBirthdayTooltip: "Bu doğum gününü ({date}) {names} ile paylaşıyor",

  lookupLabel: "Ya da kadranda zaten bulunan bir ismi ara",
  lookupPlaceholder: "Bir isim yazın…",
  lookupBtn: "Yolunu Bul",
  personNotFound: "Bu isimde henüz kimse kadranda yok. Yazımı kontrol edip tekrar deneyin.",
  resultForPerson: "{name}'in Yaşam Yolu",

  tabByDate: "Tarihe Göre",
  tabByName: "İsme Göre",

  docTitleIndex: "Yaşam Yolu Sayısı Hesaplayıcı",
  docTitleGuide: "Yaşam Yolu Sayıları Rehberi",
  calendarDialogLabel: "Doğum tarihinizi seçin",
  pagePrev: "Önceki sayfa",
  pageNext: "Sonraki sayfa",
  breakdownSum: "Toplam",
  filterLabel: "Sayıya göre süz",

  monthNames: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  weekdayShort: ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"]
};

window.I18N.data.tr = {
  1: {
    title: "Lider",
    symbol: "Kıvılcım",
    meaning: "Bağımsızlık ve liderlik. Kendi yolunu çizmek, inisiyatif almak ve yeni fikirlere öncülük etmek için harekete geçersin.",
    strengths: ["Kendi kendine başlar", "Özgün düşünce", "Baskı altında kararlı", "Doğal otorite"],
    challenges: ["Başkalarının temposuna sabırsızlık", "İnatçılığa kayabilir", "Yetki devretmekte zorlanır"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "Kıvılcım izin beklemez. Genellikle ilk el kaldıran, taslağı ilk teslim eden ya da tanımadık odaya ilk adım atan sen olursun — korkusuz olduğun için değil, hareketin korkup korkmadığını düşünürken yerinde saymaktan her zaman daha iyi olduğu için.",
      "Takımlar ve ilişkiler senden başkasının temposuna uymanı ister; bu yolun seni en çok zorlayan tarafı da budur. Bir kararı tartışıp müzakere etmekten çok doğrudan sahiplenmek istersin — bu yaklaşım seni hızla ilerletir ama etrafındaki insanları zaman zaman yardımcı pilot değil, yolcu gibi hissettirebilir.",
      "Burada gerçek bir bitiş çizgisi yok; bir zaferden gelen tatmin genellikle günler içinde buharlaşır, yerini hemen sonraki hedefe bırakır. Bu hoşnutsuzluk değil, sadece bu makinenin çalışma biçimi: her zaman ileriye bakar, neredeyse hiç rölantiye geçmez."
    ]
  },
  2: {
    title: "Diplomat",
    symbol: "Köprü",
    meaning: "Ortaklık ve diplomasi. İşbirliğinde, başkalarına duyarlılıkta ve uyum inşasında gelişirsin.",
    strengths: ["Ortamı anında okur", "Sabırlı arabulucu", "Derin bağlılık", "Ayrıntılara dikkat"],
    challenges: ["Çatışmadan kaçınır", "Kendi pahasına fazla verir", "Tek başına kararsız kalır"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "Köprü iki tarafı birbirine bağlamak için vardır ve sen de hayatını böyle yaşarsın — işten dostluğa her seçimde neredeyse hep şunu ölçersin: insanları birbirine yaklaştırıyor mu, yoksa uzaklaştırıyor mu? Sorunsuz işleyen bir ortaklık, kazanılmış bir ortaklıktan her zaman daha değerlidir sana göre.",
      "Yıpranma sessizce gelir. Gerginlik riskini göze almak yerine bir şikayeti yutarsın ya da hak ettiğin bir şeyi istemekten vazgeçersin, çünkü talep etmek kavga çıkarmak gibi hissettiriyor. Yıllar içinde bu alışkanlık, ihtiyaçları en son karşılanan isim olmana yol açabilir — kendi listende bile.",
      "Dengeyi sağlayan şey, çoğu insanda bulunmayan bir radar: ortamdaki ya da bir kişideki havayı, kimse bir şey söylemeden önce hissedebilmek. Bu erken uyarı sistemi, kavgaları başlamadan söndürmeni sağlar; sana yakın olanların seni gerçekten görüldüklerini hissettiren biri olarak tanımlamasının nedeni de tam budur."
    ]
  },
  3: {
    title: "Yaratıcı",
    symbol: "İlham Perisi",
    meaning: "Yaratıcılık ve kendini ifade etme. İletişim, sanat ve etrafındakilere neşe katmaya yönelirsin.",
    strengths: ["Büyüleyici iletişimci", "Hızlı zeka", "İyimser bakış", "Sanatsal içgüdü"],
    challenges: ["Odağı projeler arasında dağıtır", "Ağır duyguları mizahla geçiştirir", "Ruh hali değişkenliğine eğilimli"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "İlham Perisi hemen her şeyi malzemeye dönüştürür — kötü bir gün iyi bir hikayeye, anlık bir düşünce yazılmaya değer bir metne dönüşür. Söz sana kolay gelir; bu yolda yürüyen pek çok kişi fazla planlamadan bir sahneye, kameraya ya da imzalı bir yazıya kavuşur.",
      "İnsanları çekmek kolay kısmı; yakın tutmak ise zor olan. Bir sohbeti eğlenceli ve canlı tutmayı tercih edersin ağır bir his içinde oturmaya; uzun süreli bağlılıklar zamanla hâlâ denenmemiş pek çok olasılığı kafese kilitleyiyormuş gibi hissettirmeye başlayabilir.",
      "Senin için henüz keşfedilmemiş alan sessizliktir — ifade dolu, yoğun bir yaşam bu daha derin, daha sorgulayıcı deneyim katmanına pek yer bırakmaz. Seni zor anlarda ayakta tutan ise neredeyse inatçı bir yetenektir: yaşananların hâlâ gülebileceğin versiyonunu bulma becerisi."
    ]
  },
  4: {
    title: "İnşaatçı",
    symbol: "Temel",
    meaning: "İstikrar ve disiplin. Çok çalışmaya, düzene ve kalıcı şeyler inşa etmeye değer verirsin.",
    strengths: ["Amansız çalışma disiplini", "Baskı altında güvenilir", "Metodolojik planlayıcı", "Taahhütlere sadık"],
    challenges: ["Sürece katı bağlılık", "Ani değişimlere direnç", "Tükenmişliğe kadar çalışabilir"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Temel, ağırlık taşır; bunu duyurmasına gerek yoktur. Odada en yüksek sesli varlık genellikle sen değilsindir, ama çoğu zaman herkesin sessizce güvendiği isimsin — çünkü bir aksilikle dramatik değil, metodolojik bir şekilde yüzleşir ve sonra yoluna devam edersin.",
      "Yıllarca biriken bu yönteme duyulan güven, aynı zamanda tavanın da oturduğu yerdir. Bir şeyin nasıl yapılması gerektiğine karar verdikten sonra, daha iyi bir yol kapıdan içeri girmekte güçlük çeker — seni güvenilir kılan disiplin, tam olarak seni güncellenmesi zor biri de yapabilir.",
      "İnsanlara her şeye yaklaştığın gibi yaklaşırsın: dürüstçe, zamanında ve uzun vadeli düşünerek. Bu, en dramatik sevgi türü olmayabilir; ama on yıl sonra hâlâ ayakta olan türdür. Senin için önemli olan da zaten budur."
    ]
  },
  5: {
    title: "Özgür Ruh",
    symbol: "Rüzgar",
    meaning: "Özgürlük ve değişim. Hayatta çeşitliliği, macerası ve uyum yeteneğini ararsın.",
    strengths: ["Anında adapte olur", "Büyüleyici merak", "Değişimden korkmaz", "Geniş beceri yelpazesi"],
    challenges: ["Bağlılık bunaltıcı hissettiriyor", "Huzursuz, kolayca sıkılır", "Dürtüsel kararlar"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "Rüzgar uzun süre aynı yönde esmez. Önce planlamak yerine yaparak öğrenirsin; bir şey sana yeni bir şey öğretmeyi bırakır bırakmaz içinin bir köşesi zaten peşinden değecek bir sonraki şeyi tarıyor olur.",
      "Aynı huzursuzluk, yeni insanlarla tanışmayı kolaylaştırır ama onları tutmayı güçleştirir. Bir dostluğun ya da aşkın ilk aşamasında cömert ve heyecanlısın; ama devam etme dürtüsü tam her şey derinleşmek üzereyken gelebilir — o noktanın ötesinde kalmak senden gerçek, kasıtlı bir çaba ister.",
      "Bu yol sana sıkıntı vermez. Sonrasının tam olarak nereye gittiğini nadiren bilirsin, ama o bilmemek, engelden çok çekiciliğin kendisine yakındır."
    ]
  },
  6: {
    title: "Koruyucu",
    symbol: "Ocak",
    meaning: "Şefkat ve sorumluluk. İnsanlara bakmaya, topluluk oluşturmaya ve ilişkilerde uyuma yönelirsin.",
    strengths: ["Doğal bakım verici", "Güçlü adalet duygusu", "Topluluk kurar", "Güvenilir destek"],
    challenges: ["Çok fazla sorumluluk üstlenir", "'İyiliğin için' kontrolcü olabilir", "Kendi ihtiyaçlarını ihmal eder"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "Ocak, sadece orada bulunarak odayı ısıtır. Karşındaki kim olursa olsun — yabancı, yakın bir dost ya da normalde ortak noktanız olmayan biri — genellikle aynı muameleyi görür: sabır, saygı ve gerçek bir yardım teklifi. Bu yüzden danışmanlık, öğretmenlik ve mentorluk bu yoldaki insanlara çoğu zaman kendi aramalarından önce gelir.",
      "Bu içgüdü kendi çevreni aşar. Bir davayı desteklemek, gözden kaçırılan birinin yanında olmak ya da sadece birisinin yardıma ihtiyacı olduğunu fark eden kişi olmak, sana cömertlik gibi değil, yapılması gereken şey gibi hissettiriyor.",
      "Bunun bedeli, kendi isminin de listede olduğunu unutmaktır. Bir partner, alışık değilse bağlılığını şaşırtıcı bulacaktır; ama sen kendine biraz dökmeden önce etrafındaki herkese dolusu dolusu akıtarak kendini tüketebilirsin."
    ]
  },
  7: {
    title: "Arayıcı",
    symbol: "Fener",
    meaning: "İç gözlem ve analiz. İç bilgeliğe, araştırmaya ve daha derin gerçekleri anlamaya yönelirsin.",
    strengths: ["Keskin analitik zihin", "Yalnızlıktan rahat", "Derin, odaklı çalışma", "Sezgiye güvenir"],
    challenges: ["Başkalarından çekilir", "Kararları fazla düşünür", "Duygularını sıkı saklar"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "Fener kalabalıklar için değil, yolu aydınlatmak için vardır — bir soruyu yüksek sesle tartışmak yerine kendi içinde çevirip durarak daha fazla zaman geçirirsin. Bu alışkanlığı yalnızca içe dönüklük olmaktan çıkaran şey, sert analizle çoğunlukla haklı çıkan bir sezgiyi birleştirmendir; bu yüzden karşına çıkan ilk açıklamaya nadiren razı olursun.",
      "Bir konuya kendi koşullarında derinlemesine girmeye razısın; ama yeni kanıtlar geldiğinde eğilemeyen bir kural kitabı seni hızla kaybeder — bu dini dogma için de geçerli, ofis politikası için de. Yalnız zaman senin için bir eksiklik değil, düşüncenin gerçekten netleştiği tek koşuldur.",
      "Aynı öz yeterlilik, sana yakınlaşmaya çalışan insanlara mesafelilik gibi görünür. Birileriyle yeni tanışmanın erken aşamasında iyisin — sorular, fark etmek — ama ardından gelen duygusal takip o kadar doğal gelmez. Buna karşın, sana gerçek bir sorun ve sessiz bir çalışma odası ver; neredeyse herkesten daha uzun süre orada kalırsın."
    ]
  },
  8: {
    title: "Başarı İnsanı",
    symbol: "Terazi",
    meaning: "Hırs ve maddi başarı. Başarıya, otoriteye ve bolluğa doğal bir yönelimin var.",
    strengths: ["Stratejik hırs", "Kaynaklarda sağlam yargı", "Doğal liderlik duruşu", "Aksiliklere karşı dirençli"],
    challenges: ["Öz değerini sonuçlara bağlar", "İşi insanların önüne koyabilir", "Güç mücadeleleri"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "Terazi çabayı sonuçla ölçer ve sen de kendi hayatını aynı şekilde değerlendirirsin — hedef ne kadar büyükse, gerçekten ulaşmak o kadar anlam taşır. Para ve statü senin için asıl amaç değil; işin yapıldığını kanıtlayan makbuz gibidir.",
      "Saymadığın birinin sana ne yapacağını söylemesi neredeyse dayanılmaz gelir. Liderlik senin için nefes almak kadar doğaldır, bu yüzden otoriteye karşı çıkmak neredeyse otomatik bir reflekstir — uymak açıkça daha az maliyetli olsa bile. Daha uzun sürede öğrenilen ders şudur: her ilişki, patron dahil, hâlâ karşılıklı vermek-almak üzerine kuruludur; sadece senin okumanın doğru olması üzerine değil.",
      "Yönetilmezse, o dürtü zamanla tırmandığı yükselişi yavaşlatan bir stres yüküne dönüşür. Aşkta ise her yerde olduğun gibi karşına çıkarsın: güvenilir, istikrarlı, sağlayan — romantikten çok iyi işleyen bir ortaklığa benzer; ama bağlılık hiç de az değildir."
    ]
  },
  9: {
    title: "İnsancıl",
    symbol: "Ufuk",
    meaning: "İnsancıllık ve tamamlanma. Şefkat, idealizm ve geri verme arzusuyla yol alırsın.",
    strengths: ["Derin empati", "Büyük resim idealizmi", "Zaman ve kaynaklarda cömert", "Olgun perspektif"],
    challenges: ["Bırakmakta zorlanır", "Şehit eğilimi", "Başkalarının bencilliğinden hayal kırıklığı"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "Ufuk ona doğru yürüyerek kazanılır; senin özgün bilgeliğin de öyle — ödünç alınmış bir felsefe değil, gerçekten bir şeylerden geçip öte taraftan çıkmanın bıraktığı tortu. İnsanlar tam da bu yüzden sana yaslanır ve sen de genellikle izin verirsin, çünkü bildiklerin gerçekten işe yarar.",
      "Senden daha büyük bir şeye — ruhsal, dinî ya da sadece güçlü bir iç sese — yönelik bir çekim, bu yolun yüzeyinin altında çoğu zaman akar; bir alışkanlıktan çok bir denge taşı gibi. Bir kriz ortasında mantık tükendiğinde, seni genellikle dengede tutan budur.",
      "Küçük düşürülmüş herkese, sorulmadan iki kez düşünmeden destek çıkarsın. Daha zor olan, bazen o kişinin sen olduğunu kabul etmektir — yıllar boyunca kendi yükünü sessizce taşımak, mücadeleni başkalarının görmesine nadiren izin verdiğin anlamına gelir; yardım kabul etmek ise bu döngünün zaten cömert olduğun öte yanı."
    ]
  },
  11: {
    title: "Üstat Sezgici",
    symbol: "Ayna",
    meaning: "Üstat Sayı — sezgi ve aydınlanma. Güçlendirilmiş bir 2: manevi içgörü ile başkalarına ilham verme potansiyeli bir arada.",
    strengths: ["Yüksek sezgi", "Varlığıyla ilham verir", "Başkalarının kaçırdığı kalıpları görür", "Vizyoner empati"],
    challenges: ["Gergin enerji, kaygıya eğilimli", "Ulaşılamaz yüksek standartlar koyar", "Başkalarının duygularını çok yoğun hisseder"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "Ayna genellikle görünmez olanı yansıtır; senin sezgilerin de tam bunu yapar — insan ve durum okuman sıradan önsezilerin çok ötesine geçer, başkalarının altıncı his diyebileceği bir şeye yaklaşır. Bu yeteneğin anlamı sadece ona sahip olmak değildi; kendinin dışındaki biri için kullanılmak üzere verildi.",
      "Bir Üstat Sayı taşımak göründüğünden ağır bir yüktür ve 11 de bunun dışında değil — öz şüphe ve gergin, kaygılı bir enerji bu yolu gölgelemeye eğilimlidir; bu da algıladıklarına güvenmek yerine ikinci kez sorgulamayı gerçekten zorlaştırır. Buradaki çalışmanın büyük bölümü o güveni geliştirmektir; zaten hiç sorgulanmamış olan duyarlılık değil.",
      "Düzenli din hiçbir zaman tam olarak şekli olmasa bile, gündelik olanın ötesinde bir şeye muhtemelen inanırsın — daha çok gerçek anlamaya ulaşmakla ilgilidir, bir senaryoyu takip etmekle değil. Yakın ilişkilerde çoğu zaman birisinin ihtiyacını söylemeden önce hissedebilirsin; insanların sebebini tam olarak bilmeden sana çekilmesinin nedeni de budur."
    ]
  },
  22: {
    title: "Üstat Yapıcı",
    symbol: "Plan",
    meaning: "Üstat Sayı — üstat yapıcı. Güçlendirilmiş bir 4: büyük vizyonları kalıcı gerçekliğe dönüştürme disiplini.",
    strengths: ["Vizyonu yapıya dönüştürür", "Büyük ölçekte çalışır", "Disiplinli uygulama", "Pratik idealizm"],
    challenges: ["Ezici öz dayatılmış baskı", "Potansiyelini karşılayamama korkusu", "Kapsam konusunda aşırı yüklenme"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "Plan, ancak inşa edildikten sonra değer taşır ve sen de kendini bu standarda göre değerlendirirsin — bulanık bir hayali içinde gerçekten durabileceğin bir şeye dönüştürme kapasitesi en yüksek sayı. Buna gerçek bir ağırlık da eşlik eder: sanki ne kadar süreceğini bulmak yıllar alsa da, elindeki bir hediyeyle dünyaya bir şeyler inşa etme borçlusun gibi hissedebilirsin.",
      "Seni diğer çok çalışanlardan ayıran çaba değil, ölçektir — merdiveni sadece çıkmak için tırmanmak nadiren hedefin olur; seni aşacak bir şeye doğru inşa ediyorsun. Aynı sorumluluk duygusu zamanla keskin bir yetersizlik korkusuna dönüşebilir; bu korku donarak altına çökmek yerine yakıt olarak yakmayı öğrenmek işin büyük bölümüdür.",
      "Hem kendini hem başkalarını iyi yönetirsin; mantığa olan güvenin dışarıdan tamamen işe odaklı gösterse de. Sana gerçekten yerleşen somut olandır: şeyin var olması, tamamlanmış olması, dünyada durması. Kimse sana zaten kendi tuttuğundan daha yüksek bir çıta koymaz."
    ]
  },
  33: {
    title: "Üstat Öğretmen",
    symbol: "Alev",
    meaning: "Üstat Sayı — üstat öğretmen. Güçlendirilmiş bir 6: şefkat, özverili ve iyileştirici bir çağrıya yükseltilmiş.",
    strengths: ["Başkalarına özverili adanmışlık", "İyileştiren ve yükseltici varlık", "Nadir duygusal bilgelik", "Örnek olarak lider"],
    challenges: ["Aşırı öz fedakarlık", "Nadiren yardım ister", "Başkalarını taşımaktan tükenir"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "Alev, tüm kadranda en nadir işarettir — buraya düşmek için doğum tarihi rakamlarının olağandışı bir hizalanması gerekir; buraya gelenler Üstat Öğretmenler olarak anılır: başkalarına kendi kalplerinin yolunu bulduran iyileştiriciler, çoğunlukla örnek olarak.",
      "Özverisizlik yaptığın hemen her şeyde işler. Kendi sıranı beklerken dağınık bir dinleyici değilsin; başka yerde bulmak zor olan duygusal desteği sunarsan — yakınındaki insanların kendilerini şanslı saydığının nedeni de tam budur. Öte yanda, aynı önce verme içgüdüsü senin kendi ihtiyaçlarının yıllarca, uzun süreler boyunca beklemesine yol açabilir.",
      "Bu yolu taşımak, bir hediye olduğu kadar ağırlıktır: gerçek ruhsal derinlik ve empati, yol boyunca zorlu sınavlarla birlikte. En büyük sınav, başkasını iyileştirmeye başlamadan önce kendini iyileştirmeyi öğrenmektir — bu ders bir ömrün büyük bölümünü alabilir, ama sana bıraktığı öz anlayış, bu yolun her kilometresine değer."
    ]
  }
};
