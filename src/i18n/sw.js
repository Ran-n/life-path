/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.943074
+ Revised: 	2026/12/22 10:07:52.924521
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.sw = {
  eyebrowIndex: "Chombo cha Nambari",
  titleIndex: "Njia ya Maisha",
  subtitleIndex: "Weka tarehe yako ya kuzaliwa ili kuona mahali pako kwenye dial.",
  dialCaption: "Chunguza dial nzima →",
  dialAriaLabel: "Tazama mwongozo kamili wa dial",
  dobLabel: "Tarehe ya kuzaliwa",
  dobClear: "Futa",
  themeToLight: "Badilisha kuwa hali nyepesi",
  themeToDark: "Badilisha kuwa hali ya giza",
  yearFieldLabel: "Mwaka",
  monthFieldLabel: "Mwezi",
  dayFieldLabel: "Siku",
  openCalendar: "Fungua kalenda",
  calculateBtn: "Soma Dial",
  showWorking: "Onyesha hesabu",
  hideWorking: "Ficha hesabu",
  figuresLabel: "Watu maarufu kwenye njia hii",
  footerIndex: "Nambari ni mila ya ishara, si mbinu ya kisayansi.",

  eyebrowGuide: "Dial Nzima",
  titleGuide: "Mwongozo wa Nambari",
  subtitleGuide: "Kila nafasi kwenye dial, nguvu zake na vivuli vyake, na waliowahi kusimama hapa.",
  backToSetDate: "← Weka Tarehe Yako",
  filterAll: "Zote",
  strengthsLabel: "Nguvu",
  challengesLabel: "Changamoto",
  pairsWellWith: "Inaendana vizuri na",
  footerGuide: "Watu maarufu ni makisio ya nambari kulingana na tarehe ya kuzaliwa, si madai ya kisayansi. Picha na wasifu zinapatikana moja kwa moja kutoka Wikipedia.",

  seeWhoLabel: "Tazama walio kwenye njia hii",
  hideFiguresLabel: "Ficha watu wa njia hii",
  readFullProfile: "Soma wasifu kamili",
  hideFullProfile: "Ficha wasifu kamili",
  sameDayBadge: "Siku Ile Ile",
  sharedBirthdayTooltip: "Anashiriki siku hii ya kuzaliwa ({date}) na {names}",

  lookupLabel: "Au tafuta jina lililo tayari kwenye dial",
  lookupPlaceholder: "Andika jina…",
  lookupBtn: "Tafuta Njia Yao",
  personNotFound: "Hakuna mtu kwa jina hilo kwenye dial bado. Angalia tahajia na ujaribu tena.",
  resultForPerson: "Njia ya Maisha ya {name}",

  tabByDate: "Kwa Tarehe",
  tabByName: "Kwa Jina",

  docTitleIndex: "Kikokotoo cha Nambari ya Njia ya Maisha",
  docTitleGuide: "Mwongozo wa Nambari za Njia ya Maisha",
  calendarDialogLabel: "Chagua tarehe yako ya kuzaliwa",
  pagePrev: "Ukurasa uliotangulia",
  pageNext: "Ukurasa unaofuata",
  breakdownSum: "Jumla",
  filterLabel: "Chuja kwa nambari",

  monthNames: ["Januari", "Februari", "Machi", "Aprili", "Mei", "Juni", "Julai", "Agosti", "Septemba", "Oktoba", "Novemba", "Desemba"],
  weekdayShort: ["J", "J", "T", "A", "A", "I", "J"]
};

window.I18N.data.sw = {
  1: {
    title: "Kiongozi",
    symbol: "Cheche",
    meaning: "Uhuru na uongozi. Unasukumwa kuchora njia yako mwenyewe, kuchukua hatua, na kuanzisha mawazo mapya.",
    strengths: ["Anajianzishia mwenyewe", "Mawazo asilia", "Maamuzi thabiti chini ya shinikizo", "Mamlaka ya asili"],
    challenges: ["Kukosa uvumilivu na kasi ya wengine", "Anaweza kugeuka kuwa mkaidi", "Anasumbuka kukabidhi kazi"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "Cheche haisubiri ruhusa. Mara nyingi wewe ndiye unayeinua mkono kwanza, unayetoa rasimu kabla haijapika, au unayeingia kwenye chumba kisichojulikana bila mtu kukuomba — si kwa sababu huna hofu, bali kwa sababu kusonga mbele daima kushinda kusimama ukisubiri kujua kama unaogopa.",
      "Timu na mahusiano yanakuomba upunguze kasi yako ilingane na ya mtu mwingine, na hapo ndipo njia hii inapokuchafua. Unapendelea kumiliki uamuzi peke yako kuliko kuujadiliana, ambayo inakupisha ardhi nyingi haraka lakini inaweza kuwacha watu wanaokuzunguka wakihisi kama abiria badala ya marubani wenza.",
      "Hakuna mstari wa kweli wa kumalizia hapa — ridhaa ya ushindi mmoja huwa inapotea ndani ya siku chache, ikibadilishwa na lengo jingine. Hiyo si kutoridhika; ni jinsi injini ilivyojengwa: daima ikiangalia mbele, haidhibitiwa mara chache."
    ]
  },
  2: {
    title: "Mpatanishi",
    symbol: "Daraja",
    meaning: "Ushirikiano na ufafanuzi. Unastawi katika ushirikiano, unyeti kwa wengine, na kujenga ulinganifu.",
    strengths: ["Anasoma hali ya chumba papo hapo", "Mpatanishi mwenye uvumilivu", "Mwaminifu sana", "Makini kwa maelezo"],
    challenges: ["Anaepuka migogoro", "Anajitoa kupita kiasi kwa gharama yake mwenyewe", "Anashindwa kufanya maamuzi peke yake"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "Daraja lipo ili kuunganisha pande mbili, na hivyo ndivyo unavyoelekea kuishi — ukipima karibu kila uamuzi, kuanzia kazi hadi urafiki, kwa kuona kama unawakaribisha watu pamoja au kuwafarakisha. Ushirikiano unaofanya kazi vizuri una thamani zaidi kwako kuliko ule unaoshinda tu.",
      "Uchovu huonekana kimya kimya. Utameza malalamiko badala ya kuhatarisha mvutano, au utaacha ombi linalostahiliwa lisemwe kwa sababu kulilazimisha kunahisi kama kutafuta ugomvi. Kwa miaka, tabia hiyo inaweza kukufanya kuwa wa mwisho kwenye orodha ya watu ambao mahitaji yao yanashughulikiwa — ikiwemo orodha yako mwenyewe.",
      "Kinachosawazisha ni rada ambayo watu wengi hawana: njia ya kuhisi hali ya chumba, au ya mtu, kabla mtu yeyote hajasema neno. Mfumo huo wa tahadhari ya mapema ndiyo unaokuwezesha kuzima ugomvi kabla haujanza, na ndiyo maana watu wanaokujua vizuri mara nyingi husema wanahisi kuonekana kweli kweli."
    ]
  },
  3: {
    title: "Mbunifu",
    symbol: "Msisimko",
    meaning: "Ubunifu na kujieleza. Unavutiwa na mawasiliano, sanaa, na kuleta furaha kwa wanaokuzunguka.",
    strengths: ["Mwasiliani wa kuvutia", "Akili ya haraka", "Mtazamo wa matumaini", "Silika ya kisanaa"],
    challenges: ["Anasambaza umakini katika miradi mingi", "Anatumia ucheshi kuepuka hisia ngumu", "Anabadilika kwa haraka kihisia"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "Msisimko hubadilisha karibu kitu chochote kuwa nyenzo — siku mbaya inakuwa hadithi nzuri, wazo la nasibu linakuwa maneno yanayostahili kuandikwa. Maneno yanakujia kwa urahisi, ndiyo maana watu wengi kwenye njia hii wanajikuta jukwaani, mbele ya kamera, au nyuma ya kalaamu bila kukusudia.",
      "Kuvutia watu ni sehemu rahisi; kuwakeepa karibu ndiyo ngumu. Unapendelea mazungumzo kuwa ya kufurahisha na yanayosogea kuliko kukaa ndani ya kitu kizito, na ahadi ndefu inaweza kuanza kuhisi kama inafunga fursa zingine zote bado zinazostahili kujaribu.",
      "Eneo ambalo bado halijadaiwa kwako ni utulivu — kuna safu ya uzoefu ya utulivu zaidi na utafutaji ambao maisha yaliyojaa na ya kuelezea mara chache huacha nafasi. Kinachokubeba katika nyakati ngumu badala yake ni kipaji cha kweli na cha karibu kigumu cha kupata toleo la matukio unaloweza bado kucheka."
    ]
  },
  4: {
    title: "Mjenzi",
    symbol: "Msingi",
    meaning: "Utulivu na nidhamu. Unathamini kazi ngumu, mpangilio, na kujenga vitu vya kudumu.",
    strengths: ["Maadili ya kazi yasiyochoka", "Mwaminifu chini ya shinikizo", "Mpangaji wa kimbinu", "Mwaminifu kwa ahadi"],
    challenges: ["Mgumu kuhusu mchakato", "Anapinga mabadiliko ya ghafla", "Anaweza kufanya kazi kupita kiasi hadi kuchoka"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Msingi unabeba uzito bila kuhitaji kutangaza. Mara chache wewe ndiye unaosikika zaidi kwenye chumba, lakini mara nyingi wewe ndiye kitu ambacho wengine wote wanategemea kimya kimya, kwa sababu unashughulikia kikwazo kwa njia ya kimbinu badala ya ya kuigiza kisha unaendelea tu.",
      "Imani hiyo katika mbinu, iliyojengwa kwa miaka, pia ndiyo mahali ambapo dari linakaa. Mara tu umefanya uamuzi jinsi kitu kinavyopaswa kufanywa, njia bora inaweza kushindwa kupita mlangoni — nidhamu inayokufanya mwaminifu inaweza pia kukufanya ugumu kubadilishwa.",
      "Unajitokeza kwa watu jinsi unavyojitokeza kwa kila kitu: kwa uaminifu, kwa wakati, na kwa muda mrefu. Mara chache ni aina ya upendo wa kutisha zaidi, lakini ni ile inayosimama baada ya muongo mmoja, ambayo kwako ndiyo pointi nzima."
    ]
  },
  5: {
    title: "Roho Huru",
    symbol: "Upepo",
    meaning: "Uhuru na mabadiliko. Unatafuta anuai, adventure, na kubadilika katika maisha.",
    strengths: ["Anabadilika haraka", "Udadisi wa kuvutia", "Hana hofu na mabadiliko", "Ujuzi mpana"],
    challenges: ["Kujitolea kunahisi kufungwa", "Ana wasiwasi, anachoka haraka", "Maamuzi ya haraka haraka"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "Upepo haushikamani mwelekeo mmoja kwa muda mrefu. Unajifunza kwa kufanya badala ya kupanga kwanza, na mara kitu kinacha kukufundisha kitu kipya, sehemu fulani yako tayari inachunguza kitu kingine kinachostahili kufuatiwa.",
      "Wasiwasi huo huo unafanya kukutana na watu wapya iwe rahisi na kuwakeepa iwe ngumu. Wewe ni mkarimu na wa kusisimua katika sehemu ya mapema ya urafiki au mapenzi, lakini mvuto wa kuendelea unaweza kukuja hasa vitu vinapoanza kupata uzito — na kubaki zaidi ya hatua hiyo kunahitaji juhudi ya kweli na ya makusudi kwako.",
      "Kitu kimoja ambacho njia hii haitakupa ni uchovu. Huenda mara chache ukajua hasa unapoelekea, lakini kutojua ni karibu na mvuto zaidi kuliko kikwazo."
    ]
  },
  6: {
    title: "Mlezi",
    symbol: "Makao",
    meaning: "Utunzaji na wajibu. Unaelekea kwa kutunza, jamii, na maelewano katika mahusiano.",
    strengths: ["Mlezi wa asili", "Hisia kali ya haki", "Anajenga jamii", "Nanga ya kuaminika"],
    challenges: ["Anachukua wajibu mwingi kupita kiasi", "Anaweza kuwa mkali 'kwa ajili yao wenyewe'", "Anapuuza mahitaji yake mwenyewe"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "Makao yanajaza chumba joto kwa kuwepo tu. Yeyote aliye mbele yako — mgeni, rafiki wa karibu, mtu ambaye kawaida hungekuwa na kitu chochote cha pamoja naye — anapata matibabu sawa kutoka kwako: uvumilivu, heshima, na ofa ya kweli ya msaada, ndiyo maana ushauri, ufundishaji, na ushauri wa kiakili mara nyingi huwapata watu kwenye njia hii badala ya kinyume chake.",
      "Silika hiyo inaendelea zaidi ya duara lako mwenyewe. Kuonekana kwa sababu, kusaidia mtu anayepuuzwa, au tu kuwa yule anayegundua mtu anahitaji msaada unahisi kama jambo dhahiri zaidi kuliko ukarimu kwako.",
      "Mahali inapokugharimu ni kusahau jina lako mwenyewe liko kwenye orodha pia. Mpenzi atapata ibada yako kuwa ya kushangaza karibu kama amezoea kidogo, lakini utafurahi kujimwagilia kwa kila mtu wanaokuzunguka kabla ya kukufikia kujimwagilia wewe mwenyewe."
    ]
  },
  7: {
    title: "Mtafutaji",
    symbol: "Taa",
    meaning: "Kutafakari na uchambuzi. Unavutiwa na hekima ya ndani, utafiti, na kuelewa ukweli wa kina zaidi.",
    strengths: ["Akili kali ya uchambuzi", "Yastarehe peke yake", "Mafunzo ya kina na ya makini", "Anaamini intuition yake"],
    challenges: ["Anajitenga na wengine", "Anafikiria kupita kiasi kuhusu maamuzi", "Analinda hisia zake kwa makini"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "Taa ni kwa ajili ya kuona, si kwa makundi — unajielekeza kutumia muda mrefu ukigeuza swali kimya kimya kuliko kulizungumza kwa sauti. Kinachofanya tabia hiyo kuwa muhimu badala ya kuwa introvert tu ni kuchanganya uchambuzi wa kina na hisia ya tumbo inayokuwa sahihi mara nyingi, kwa hivyo mara chache unaridhika na maelezo ya kwanza yanayokuja.",
      "Utafurahi kwenda kina katika somo kwa masharti yako mwenyewe, lakini kitabu cha sheria kisichoweza kuinama mbele ya ushahidi mpya hukipotezi haraka — hiyo inahusu dini iliyopangwa kama inahusu sera ya ofisi. Wakati peke yako si upungufu kwako; ni hali pekee ambayo chini yake fikira zako zinaelewa kweli.",
      "Kujitegemea huko huko kunasomwa kama umbali na watu wanaojaribu kukaribia. Wewe ni mzuri kweli kweli katika udadisi wa mapema wa kumjua mtu — maswali, kuzingatia — lakini ufuatiliaji wa kihisia baadaye hauja kwa urahisi sawa. Mpe tatizo la kweli na chumba cha utulivu cha kufanyia kazi, hata hivyo, na utabaki muda mrefu zaidi kuliko karibu mtu mwingine yeyote aliyebaki ndani yake."
    ]
  },
  8: {
    title: "Mfanikisho",
    symbol: "Mizani",
    meaning: "Tamaa na mafanikio ya kimwili. Una nguvu ya asili ya mafanikio, mamlaka, na utajiri.",
    strengths: ["Tamaa ya kimkakati", "Hukumu nzuri na rasilimali", "Uwepo wa kiutawala wa asili", "Thabiti mbele ya vikwazo"],
    challenges: ["Anaunganisha kujistahi na matokeo", "Anaweza kuweka kipaumbele cha kazi juu ya watu", "Ugomvi wa mamlaka"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "Mizani hupima juhudi dhidi ya matokeo, nawe huwa unaishi maisha yako kwa njia hiyo hiyo — lengo kubwa zaidi, ndivyo inavyomaanisha zaidi kulifika kweli kweli. Pesa na hadhi si lengo lako halisi bali risiti inayothibitisha kazi ilifanyika.",
      "Kuambiwa unachofanya na mtu usiyemheshimu ni karibu na kutolivumilika. Unaongoza kwa urahisi kama unavyopumua, kwa hivyo kupinga mamlaka ni ya karibu ya otomatiki kwako, hata kukubali kwa wazi kungegharimu kidogo. Somo la polepole ni kwamba kila uhusiano, bosi ikiwemo, bado unafanya kazi kwa kutoa na kupokea, si tu kusoma kwako kuwa sahihi.",
      "Bila kudhibitiwa, nguvu hiyo inakuwa mzigo wa msongo wa mawazo ambao hatimaye unapunguza kupanda huku huku kukichochea. Na katika upendo, unajitokeza jinsi unavyojitokeza kila mahali: mwaminifu, imara, anayetoa — karibu na ushirikiano unaofanya kazi vizuri kuliko raha ya kupigwa na burudani, lakini si mwaminifu kidogo kwa sababu ya hilo."
    ]
  },
  9: {
    title: "Mtu wa Kibinadamu",
    symbol: "Upeo wa Macho",
    meaning: "Ubinadamu na ukamilishaji. Unaongozwa na huruma, udhanifu, na hamu ya kurudisha.",
    strengths: ["Huruma ya kina", "Udhanifu wa picha kubwa", "Mkarimu na wakati na rasilimali", "Mtazamo wa busara"],
    challenges: ["Anashindwa kuacha", "Tabia za kishahidi", "Amekatishwa tamaa na ubinafsi wa wengine"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "Upeo wa Macho unaopatikana kwa kutembea kwake, na hivyo ndivyo hekima yako ya aina yake inavyopatikana — si falsafa iliyokopwa kidogo, bali mabaki ya kupita kweli kweli kitu na kutoka upande wa pili. Watu wanakutegemea kwa sababu hiyo hasa, nawe huwa unawaacha, kwa sababu unachojua husaidia kweli kweli.",
      "Mvuto kuelekea kitu kikubwa zaidi ya wewe mwenyewe — cha kiroho, cha kidini, au hisia kali tu ya tumbo — mara nyingi hutiririka chini ya uso hapa, si kama tabia bali kama mzigo wa usawa. Wakati mantiki inaisha katikati ya msukosuko, hiyo ndiyo kawaida inayokusimamisha.",
      "Utajitokeza kwa yeyote aliyefanywa kuhisi mdogo, bila kuombwa mara mbili. Kinachokuwa kigumu zaidi ni kukubali wakati hiyo ni wewe — miaka ya kubeba uzito wako mwenyewe kimya kimya inamaanisha mara chache unawaacha watu waone mapambano, na kukubali msaada kurudi ni nusu ngumu zaidi ya mzunguko ambao wewe ni mkarimu wake kwa upande mwingine."
    ]
  },
  11: {
    title: "Intuitive Mkuu",
    symbol: "Kioo",
    meaning: "Nambari Kuu — intuition na mwanga. Nambari 2 iliyoimarishwa: ufahamu wa kiroho pamoja na uwezo wa kuhamasisha wengine.",
    strengths: ["Intuition iliyoongezeka", "Inahamasisha kwa uwepo", "Inaona mifumo ambayo wengine hawakosi", "Huruma ya mwonaji"],
    challenges: ["Nishati ya wasiwasi, inayoelekea wasiwasi", "Inaweka viwango visivyowezekana", "Anahisi hisia za wengine kwa nguvu sana"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "Kioo kinaonyesha kinachokuwa kisichoonekana kawaida, na hiyo ndiyo karibu na kile intuition yako inafanya — usomaji wa watu na hali ambao unaendelea mbali zaidi ya hisia za kawaida, karibu na kile wengine wangeweza kuita hisi ya sita. Lengo la kipawa hicho halikuwa kukiwa nacho tu; kikusudiwa kutumika kwa mtu zaidi yako mwenyewe.",
      "Kubeba Nambari Kuu ni mzigo mzito zaidi ya unavyoonekana, na 11 si tofauti — mashaka ya nafsi na nishati ya wasiwasi yenye nguvu huwa yanafuatana na njia hii, ikifanya iwe ngumu kweli kweli kuamini unachogundua badala ya kushuku. Sehemu kubwa ya kazi hapa ni imani hiyo, si unyeti yenyewe, ambao haukuwahi kweli kuwa katika maswali.",
      "Huenda unaamini katika kitu kikubwa zaidi ya kila siku, hata kama dini iliyopangwa haikuwa sura yake kamili kwako — ni zaidi kuhusu kufikia uelewa wa kweli kuliko kufuata hati. Katika mahusiano ya karibu mara nyingi utahisi mtu anahitaji nini kabla hajamaliza kusema, ambayo ndiyo sababu watu hujihisi wakivutiwa kwako bila kujua hasa kwa nini."
    ]
  },
  22: {
    title: "Mjenzi Mkuu",
    symbol: "Mpango",
    meaning: "Nambari Kuu — mjenzi mkuu. Nambari 4 iliyoimarishwa: nidhamu ya kugeuka maono makubwa kuwa ukweli wa kudumu.",
    strengths: ["Anaigeuza maono kuwa muundo", "Anafanya kazi kwa kiwango kikubwa", "Utekelezaji wenye nidhamu", "Udhanifu wa vitendo"],
    challenges: ["Shinikizo zito la kujilazimisha", "Hofu ya kutotimia uwezo", "Anazidi mipaka ya wigo"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "Mpango una thamani tu ukisha kujengwa, na hiyo ndiyo kiwango ambacho huwa unajiweka — nambari inayoweza zaidi kuigeuza ndoto isiyowazi kuwa kitu unachoweza kweli kusimama ndani yake. Kuna uzito wa kweli pia: inaweza kuhisi kama umepewa kipawa ambacho sasa unadaiwa dunia kitu kilichojengwa nacho, hata kama inachukua miaka kugundua ni nini.",
      "Kinachokutofautisha na wafanyakazi wengine wa bidii si juhudi, ni wigo — mara chache unapanda ngazi tu kwa kupanda; unajenga kuelekea kitu kinachokusalia. Hisia hiyo hiyo ya wajibu inaweza kugeuka kuwa hofu kali ya kutoshinda, na kujifunza kuchoma hofu hiyo kama mafuta badala ya kuganda chini yake ndiyo sehemu kubwa ya kazi.",
      "Unaongoza vizuri, wewe mwenyewe na watu wengine, hata kama unaegemea mantiki kwa nguvu kiasi cha kuonekana ni biashara tu kutoka nje. Kinachokufanya kweli kweli ni cha kimwili: kitu kilichopo, kilichokamilika, duniani. Hakuna anayekuwekea kiwango cha juu zaidi kuliko unachojiwekea tayari."
    ]
  },
  33: {
    title: "Mwalimu Mkuu",
    symbol: "Mwali",
    meaning: "Nambari Kuu — mwalimu mkuu. Nambari 6 iliyoimarishwa: utunzaji ulioinuliwa hadi wito wa kujisahau na wa kuponya.",
    strengths: ["Ibada ya kujisahau kwa wengine", "Uwepo wa kupona na kuinua", "Hekima ya kihisia ya nadra", "Anaongoza kwa mfano"],
    challenges: ["Kujitoa muhanga kupita kiasi", "Haulizi msaada mara chache", "Kuchoka kwa kubeba wengine"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "Mwali ni alama ya nadra zaidi kwenye dial nzima — inachukua mfumo usio wa kawaida wa nambari za tarehe ya kuzaliwa kufikia hapa, na wanaofika hupewa jina la Walimu Wakuu: waponya wanaoonyesha wengine njia ya kurudi moyoni mwao wenyewe, hasa kwa mfano.",
      "Kujisahau kunatiririka kupitia karibu kila unachofanya. Unasikia bila kusubiri zamu yako ya kuzungumza, na unatoa aina ya msaada wa kihisia ambao ni ngumu kweli kweli kupata mahali pengine — ndiyo maana watu walio karibu nawe wanajihisi wafupi. Upande mwingine ni kwamba silika hiyo hiyo ya kutoa kwanza inaweza kuacha mahitaji yako mwenyewe bila kushughulikiwa kwa miaka mfululizo.",
      "Kubeba njia hii ni mzigo kama vile ni kipawa: kina cha kweli cha kiroho na huruma, pamoja na mfululizo wa majaribio magumu njiani. Kubwa zaidi ni kujifunza kujiponya mwenyewe kabla ya kuweza kufanya uponya mzuri wa kweli kwa wengine — somo ambalo linaweza kuchukua karibu maisha yote, lakini uelewa wa nafsi ambao unaacha ni wa thamani kwa kila maili ya barabara."
    ]
  }
};
