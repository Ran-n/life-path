/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.679768
+ Revised: 	2026/12/22 10:07:52.609747
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.id = {
  eyebrowIndex: "Instrumen Numerologi",
  titleIndex: "Jalur Kehidupan",
  subtitleIndex: "Masukkan tanggal lahirmu dan lihat posisimu di lingkaran.",
  dialCaption: "Jelajahi lingkaran penuh →",
  dialAriaLabel: "Lihat panduan lingkaran penuh",
  dobLabel: "Tanggal lahir",
  dobClear: "Hapus",
  themeToLight: "Beralih ke mode terang",
  themeToDark: "Beralih ke mode gelap",
  yearFieldLabel: "Tahun",
  monthFieldLabel: "Bulan",
  dayFieldLabel: "Hari",
  openCalendar: "Buka kalender",
  calculateBtn: "Baca Lingkaran",
  showWorking: "Tampilkan perhitungan",
  hideWorking: "Sembunyikan perhitungan",
  figuresLabel: "Tokoh terkenal di jalur ini",
  footerIndex: "Numerologi adalah tradisi simbolis, bukan metode ilmiah.",

  eyebrowGuide: "Lingkaran Penuh",
  titleGuide: "Panduan Angka",
  subtitleGuide: "Setiap posisi di lingkaran, kekuatan dan bayangnya, serta siapa yang pernah berdiri di sana.",
  backToSetDate: "← Atur Tanggalmu",
  filterAll: "Semua",
  strengthsLabel: "Kekuatan",
  challengesLabel: "Tantangan",
  pairsWellWith: "Cocok dengan",
  footerGuide: "Tokoh terkenal adalah atribusi numerologi berdasarkan tanggal lahir, bukan klaim ilmiah. Foto dan biografi diambil langsung dari Wikipedia.",

  seeWhoLabel: "Lihat siapa yang ada di jalur ini",
  hideFiguresLabel: "Sembunyikan tokoh jalur ini",
  readFullProfile: "Baca profil lengkap",
  hideFullProfile: "Sembunyikan profil lengkap",
  sameDayBadge: "Hari yang sama",
  sharedBirthdayTooltip: "Berbagi hari ulang tahun ini ({date}) dengan {names}",

  lookupLabel: "Atau cari nama yang sudah ada di lingkaran",
  lookupPlaceholder: "Ketik nama…",
  lookupBtn: "Cari Jalurnya",
  personNotFound: "Belum ada nama itu di lingkaran. Periksa ejaan dan coba lagi.",
  resultForPerson: "Jalur Hidup {name}",

  tabByDate: "Berdasarkan Tanggal",
  tabByName: "Berdasarkan Nama",

  docTitleIndex: "Kalkulator Angka Jalur Kehidupan",
  docTitleGuide: "Panduan Angka Jalur Kehidupan",
  calendarDialogLabel: "Pilih tanggal lahir Anda",
  pagePrev: "Halaman sebelumnya",
  pageNext: "Halaman berikutnya",
  breakdownSum: "Jumlah",
  filterLabel: "Saring menurut angka",

  monthNames: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
  weekdayShort: ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]
};

window.I18N.data.id = {
  1: {
    title: "Sang Pemimpin",
    symbol: "Percikan Api",
    meaning: "Kemandirian dan kepemimpinan. Kamu terdorong untuk membuka jalanmu sendiri, mengambil inisiatif, dan menjadi pelopor gagasan baru.",
    strengths: ["Berinisiatif sendiri", "Berpikir orisinal", "Tegas di bawah tekanan", "Otoritas alami"],
    challenges: ["Tidak sabar dengan tempo orang lain", "Mudah bergeser ke keras kepala", "Sulit mendelegasikan"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "Percikan Api tidak menunggu izin. Kamu biasanya yang pertama mengangkat tangan, pertama menyerahkan draf kasar, atau pertama melangkah masuk ke ruangan yang asing — bukan karena kamu tanpa rasa takut, tapi karena bergerak selalu lebih baik daripada berdiri diam sambil mencari tahu apakah kamu takut.",
      "Tim dan hubungan memintamu memperlambat langkah mengikuti orang lain, dan itulah bagian dari jalur ini yang paling mengganjal. Kamu lebih suka memutuskan sendiri daripada bernegosiasi, yang membawamu melaju cepat tapi kadang membuat orang-orang di sekitarmu merasa seperti penumpang, bukan ko-pilot.",
      "Tidak ada garis akhir yang sesungguhnya di sini — kepuasan dari satu kemenangan biasanya menguap dalam hitungan hari, digantikan oleh target berikutnya. Ini bukan ketidakpuasan, melainkan cara mesin ini bekerja: selalu menghadap ke depan, hampir tak pernah berhenti."
    ]
  },
  2: {
    title: "Sang Diplomat",
    symbol: "Jembatan",
    meaning: "Kemitraan dan diplomasi. Kamu berkembang lewat kerja sama, kepekaan terhadap orang lain, dan membangun keselarasan.",
    strengths: ["Langsung membaca suasana", "Mediator yang sabar", "Sangat setia", "Penuh perhatian pada detail"],
    challenges: ["Menghindari konflik", "Memberi terlalu banyak hingga merugikan diri sendiri", "Ragu-ragu bila sendirian"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "Jembatan ada untuk menghubungkan dua sisi, dan begitulah caramu menjalani hidup — menimbang hampir setiap pilihan, dari pekerjaan hingga persahabatan, dengan ukuran apakah itu mendekatkan atau menjauhkan orang. Kemitraan yang berjalan mulus lebih berharga bagimu daripada kemitraan yang menang.",
      "Kelelahan datang secara diam-diam. Kamu akan menelan keluhan daripada berisiko menciptakan ketegangan, atau membiarkan permintaan yang wajar tak terucap karena menyuarakannya terasa seperti mencari pertengkaran. Bertahun-tahun menjalani kebiasaan itu bisa berarti namamu ada paling akhir dalam daftar orang yang kebutuhannya terpenuhi — termasuk dalam daftarmu sendiri.",
      "Yang menyeimbangkannya adalah radar yang kebanyakan orang tidak punya: kemampuan merasakan suasana hati sebuah ruangan, atau seseorang, sebelum ada yang bersuara. Sistem peringatan dini itulah yang membuatmu bisa meredakan pertengkaran sebelum dimulai, dan itulah mengapa orang-orang yang dekat denganmu sering berkata mereka merasa benar-benar dilihat."
    ]
  },
  3: {
    title: "Si Kreatif",
    symbol: "Muse",
    meaning: "Kreativitas dan ekspresi diri. Kamu tertarik pada komunikasi, seni, dan membawa kegembiraan bagi orang-orang di sekitarmu.",
    strengths: ["Komunikator yang memukau", "Kecerdasan tajam", "Pandangan optimistis", "Naluri artistik"],
    challenges: ["Fokus tersebar ke banyak proyek", "Menghindari emosi berat dengan humor", "Mudah berubah suasana hati"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "Muse mengubah hampir segalanya menjadi bahan — hari yang buruk menjadi cerita yang bagus, pikiran acak menjadi tulisan yang layak dibuat. Kata-kata mengalir mudah bagimu, itulah mengapa begitu banyak orang di jalur ini akhirnya naik panggung, di depan kamera, atau punya nama di bawah artikel tanpa benar-benar merencanakannya.",
      "Menarik orang adalah bagian yang mudah; mempertahankan mereka adalah yang lebih sulit. Kamu lebih suka percakapan yang tetap menyenangkan dan mengalir daripada duduk di dalam sesuatu yang berat, dan komitmen panjang bisa mulai terasa seperti memagari semua kemungkinan lain yang masih layak dicoba.",
      "Wilayah yang belum kamu jelajahi adalah keheningan — ada lapisan pengalaman yang lebih tenang dan lebih mendalam yang jarang disisihkan oleh kehidupan yang ekspresif dan padat. Yang menopangmu melewati masa-masa sulit adalah bakat yang hampir keras kepala: kemampuan menemukan versi kejadian yang masih bisa kamu tertawakan."
    ]
  },
  4: {
    title: "Sang Pembangun",
    symbol: "Fondasi",
    meaning: "Stabilitas dan disiplin. Kamu menghargai kerja keras, keteraturan, dan membangun hal-hal yang bertahan lama.",
    strengths: ["Etos kerja tanpa henti", "Andal di bawah tekanan", "Perencana yang metodis", "Setia pada komitmen"],
    challenges: ["Kaku soal proses", "Menolak perubahan mendadak", "Bisa bekerja sampai kelelahan"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Fondasi menopang beban tanpa perlu mengumumkannya. Kamu jarang yang paling berisik di ruangan, tapi seringkali kamu yang diam-diam diandalkan semua orang — karena kamu menghadapi kemunduran secara metodis, bukan dramatis, lalu terus melangkah.",
      "Kepercayaan pada metode yang dibangun selama bertahun-tahun juga adalah tempat langit-langit berada. Begitu kamu memutuskan bagaimana sesuatu seharusnya dilakukan, cara yang lebih baik akan sulit menembus pintu — disiplin yang membuatmu andal bisa sama mudahnya membuatmu sulit diperbarui.",
      "Kamu hadir untuk orang lain seperti kamu hadir untuk segalanya: jujur, tepat waktu, dan untuk jangka panjang. Ini jarang menjadi jenis cinta yang paling dramatis, tapi ini adalah jenis yang masih ada satu dekade kemudian — dan bagi kamu, itulah seluruh maknanya."
    ]
  },
  5: {
    title: "Jiwa Bebas",
    symbol: "Angin",
    meaning: "Kebebasan dan perubahan. Kamu mencari variasi, petualangan, dan kemampuan beradaptasi dalam hidup.",
    strengths: ["Beradaptasi dengan cepat", "Rasa ingin tahu yang menular", "Berani menghadapi perubahan", "Kemampuan luas"],
    challenges: ["Komitmen terasa membelenggu", "Gelisah, mudah bosan", "Keputusan impulsif"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "Angin tidak menetap lama di satu arah. Kamu belajar dengan melakukan, bukan dengan merencanakan terlebih dahulu, dan begitu sesuatu berhenti mengajarimu hal baru, sebagian dari dirimu sudah mulai memindai hal berikutnya yang layak dikejar.",
      "Kegelisahan yang sama membuat orang baru mudah ditemui tapi sulit dipertahankan. Kamu murah hati dan mengasyikkan di awal sebuah persahabatan atau romansa, tapi dorongan untuk pindah bisa datang tepat saat segalanya akan semakin dalam — dan tetap tinggal melewati titik itu butuh usaha sungguh-sungguh darimu.",
      "Satu hal yang tidak akan diberikan jalur ini adalah kebosanan. Kamu mungkin jarang tahu pasti ke mana melangkah berikutnya, tapi ketidaktahuan itu lebih dekat ke daya tarik daripada hambatan."
    ]
  },
  6: {
    title: "Sang Pengasuh",
    symbol: "Perapian",
    meaning: "Pengasuhan dan tanggung jawab. Kamu berorientasi pada merawat, membangun komunitas, dan harmoni dalam hubungan.",
    strengths: ["Pengasuh alami", "Rasa keadilan yang kuat", "Membangun komunitas", "Sandaran yang bisa diandalkan"],
    challenges: ["Mengambil terlalu banyak tanggung jawab", "Bisa mengontrol 'demi kebaikan mereka'", "Mengabaikan kebutuhan sendiri"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "Perapian menghangatkan ruangan hanya dengan berada di sana. Siapapun yang ada di depanmu — orang asing, sahabat dekat, seseorang yang biasanya tidak ada persamaan denganmu — cenderung mendapat perlakuan yang sama: kesabaran, rasa hormat, dan tawaran bantuan yang tulus, itulah mengapa konseling, pengajaran, dan pembimbingan seringkali menemukan orang-orang di jalur ini, bukan sebaliknya.",
      "Naluri itu melampaui lingkaranmu sendiri. Mendukung suatu tujuan, membela seseorang yang diabaikan, atau sekadar menjadi orang yang memperhatikan ketika seseorang butuh bantuan — bagimu itu terasa bukan seperti kemurahan hati, melainkan hal yang semestinya dilakukan.",
      "Biaya yang kamu bayar adalah lupa bahwa namamu juga ada di daftar itu. Pasangan akan menemukan pengabdianmu mengejutkan jika mereka terbiasa dengan lebih sedikit, tapi kamu dengan senang hati menguras dirimu sendiri sambil menuang ke semua orang di sekitarmu, sebelum terpikir untuk menuang sebagian kembali ke dirimu sendiri."
    ]
  },
  7: {
    title: "Sang Pencari",
    symbol: "Lentera",
    meaning: "Introspeksi dan analisis. Kamu tertarik pada kebijaksanaan batin, penelitian, dan memahami kebenaran yang lebih dalam.",
    strengths: ["Pikiran analitis yang tajam", "Nyaman sendirian", "Studi mendalam dan terfokus", "Percaya pada intuisi"],
    challenges: ["Menarik diri dari orang lain", "Terlalu banyak memikirkan keputusan", "Menjaga emosi dengan ketat"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "Lentera bukan untuk keramaian — ia digunakan untuk menerangi jalan. Kamu cenderung menghabiskan lebih banyak waktu membalik-balik pertanyaan secara pribadi daripada membicarakannya dengan lantang. Yang membuat kebiasaan itu berguna, bukan sekadar introvert, adalah memadukan analisis keras dengan naluri yang biasanya tepat, sehingga kamu jarang puas dengan penjelasan pertama yang muncul.",
      "Kamu dengan senang hati menyelami suatu topik sesuai ketentuanmu sendiri, tapi buku aturan yang tidak bisa lentur ketika bukti baru muncul cepat membuatmu kehilangan minat — itu berlaku untuk agama terorganisir maupun kebijakan kantor. Waktu sendirian bukan kekurangan bagimu; itu adalah satu-satunya kondisi di mana pikiranmu benar-benar menjadi jernih.",
      "Swasembada yang sama terbaca sebagai jarak bagi orang-orang yang mencoba mendekat. Kamu pandai di fase awal mengenal seseorang — pertanyaan, memperhatikan — tapi tindak lanjut emosional setelahnya tidak datang semudah itu. Namun, berikan kamu masalah nyata dan ruangan tenang untuk dikerjakan, dan kamu akan bertahan lebih lama dari hampir siapapun."
    ]
  },
  8: {
    title: "Sang Pencapai",
    symbol: "Timbangan",
    meaning: "Ambisi dan kesuksesan material. Kamu punya dorongan alami untuk pencapaian, otoritas, dan kelimpahan.",
    strengths: ["Ambisi strategis", "Penilaian sumber daya yang tepat", "Kehadiran eksekutif alami", "Tangguh menghadapi kemunduran"],
    challenges: ["Mengikat harga diri pada hasil", "Bisa mendahulukan pekerjaan dari orang", "Perebutan kekuasaan"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "Timbangan menimbang upaya terhadap hasil, dan kamu cenderung menilai hidupmu dengan cara yang sama — semakin besar targetnya, semakin bermakna ketika benar-benar mencapainya. Uang dan status sebenarnya bukan tujuan bagimu, melainkan kwitansi yang membuktikan pekerjaan telah selesai.",
      "Diperintah oleh seseorang yang tidak kamu hormati hampir tidak tertahankan. Kamu memimpin dengan semudah bernapas, jadi menentang otoritas hampir otomatis, bahkan ketika mengalah jelas-jelas lebih menghemat biaya. Pelajaran yang lebih lambat adalah bahwa setiap hubungan, termasuk dengan atasan, tetap berjalan pada memberi dan menerima, bukan hanya pada pendapatmu yang benar.",
      "Jika tidak dikelola, dorongan itu berubah menjadi beban stres yang akhirnya memperlambat pendakian yang sedang dipicu. Dan dalam cinta, kamu hadir seperti kamu hadir di mana-mana: andal, stabil, memberi — lebih mendekati kemitraan yang berjalan baik daripada romansa yang menggila, tapi tidak kurang setia."
    ]
  },
  9: {
    title: "Sang Humanis",
    symbol: "Cakrawala",
    meaning: "Kemanusiaan dan penyelesaian. Kamu dipandu oleh belas kasih, idealisme, dan keinginan untuk memberi kembali.",
    strengths: ["Empati yang dalam", "Idealisme berpandangan luas", "Murah hati dengan waktu dan sumber daya", "Perspektif yang bijak"],
    challenges: ["Sulit melepaskan", "Kecenderungan sebagai martir", "Kecewa dengan kepentingan diri orang lain"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "Cakrawala diraih dengan berjalan menuju ke sana, dan begitu pula kebijaksanaan khasmu — bukan filsafat pinjaman, melainkan endapan dari benar-benar telah melewati sesuatu dan keluar di sisi lain. Orang-orang bersandar padamu karena alasan itu, dan kamu cenderung membiarkan mereka, karena apa yang kamu ketahui benar-benar membantu.",
      "Tarikan menuju sesuatu yang lebih besar dari dirimu — spiritual, religius, atau sekadar naluri batin yang kuat — seringkali mengalir di bawah permukaan di sini, bukan sebagai kebiasaan melainkan sebagai pemberat. Ketika logika habis di tengah krisis, itulah yang biasanya menstabilkanmu.",
      "Kamu akan muncul untuk siapapun yang dibuat merasa kecil, tanpa perlu diminta dua kali. Yang lebih sulit adalah mengakui ketika itu kamu sendiri — bertahun-tahun menanggung bebanmu sendiri dengan diam berarti kamu jarang membiarkan orang melihat perjuangan itu, dan menerima bantuan kembali adalah separuh yang lebih sulit dari siklus yang sudah kamu jalani dengan murah hati."
    ]
  },
  11: {
    title: "Intuitor Utama",
    symbol: "Cermin",
    meaning: "Angka Utama — intuisi dan pencerahan. Versi yang diperkuat dari 2: wawasan spiritual berpadu dengan potensi untuk menginspirasi orang lain.",
    strengths: ["Intuisi yang tinggi", "Menginspirasi lewat kehadiran", "Melihat pola yang luput dari orang lain", "Empati visioner"],
    challenges: ["Energi gelisah, rentan kecemasan", "Menetapkan standar yang mustahil", "Terlalu kuat merasakan emosi orang lain"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "Cermin memantulkan yang biasanya tidak terlihat, dan itulah yang hampir dilakukan oleh intuisimu — pembacaan orang dan situasi yang jauh melampaui firasat biasa, lebih dekat ke apa yang orang lain sebut indera keenam. Tujuan dari karunia itu bukan sekadar memilikinya; ia dimaksudkan untuk digunakan bagi seseorang selain dirimu sendiri.",
      "Membawa Angka Utama adalah beban yang lebih berat dari kelihatannya, dan 11 bukan pengecualian — keraguan diri dan energi yang tegang dan cemas cenderung menaungi jalur ini, membuat sulit untuk benar-benar mempercayai apa yang kamu rasakan daripada meragukannya lagi. Sebagian besar pekerjaan di sini adalah kepercayaan itu, bukan sensitivitasnya sendiri, yang sebenarnya tidak pernah dipertanyakan.",
      "Kamu mungkin percaya pada sesuatu yang lebih besar dari keseharian, bahkan jika agama terorganisir tidak pernah benar-benar menjadi bentuknya bagimu — ini lebih tentang mencapai pemahaman sejati daripada mengikuti naskah. Dalam hubungan dekat, kamu sering merasakan apa yang seseorang butuhkan sebelum mereka mengucapkannya, itulah tepatnya mengapa orang merasa tertarik padamu tanpa tahu alasannya."
    ]
  },
  22: {
    title: "Pembangun Utama",
    symbol: "Cetak Biru",
    meaning: "Angka Utama — pembangun utama. Versi yang diperkuat dari 4: disiplin untuk mengubah visi besar menjadi kenyataan yang abadi.",
    strengths: ["Mengubah visi menjadi struktur", "Beroperasi dalam skala besar", "Pelaksanaan yang disiplin", "Idealisme praktis"],
    challenges: ["Tekanan besar yang diberlakukan sendiri", "Takut tidak memenuhi potensi", "Terlalu jauh memperluas cakupan"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "Cetak biru hanya bernilai setelah dibangun, dan itulah standar yang cenderung kamu pegang untuk dirimu sendiri — angka yang paling mampu mengubah mimpi kabur menjadi sesuatu yang benar-benar bisa kamu berdiri di dalamnya. Ada bobot nyata di sana juga: bisa terasa seperti kamu diberi karunia yang kini harus kamu bangun sesuatu dengannya untuk dunia, bahkan jika butuh bertahun-tahun untuk mengetahui apa itu.",
      "Yang membedakanmu dari pekerja keras lainnya bukan upaya, melainkan skala — kamu jarang mendaki tangga hanya untuk mendakinya, kamu membangun menuju sesuatu yang melampaui dirimu. Rasa kewajiban yang sama bisa mengental menjadi ketakutan tajam akan kegagalan memenuhi standar, dan belajar membakar ketakutan itu sebagai bahan bakar daripada membeku di bawahnya adalah sebagian besar pekerjaan.",
      "Kamu memimpin dengan baik, baik dirimu maupun orang lain, meskipun kepercayaanmu pada logika cukup keras untuk terlihat serba-bisnis dari luar. Yang benar-benar mengena bagimu adalah konkret: sesuatu yang ada, selesai, ada di dunia. Tidak ada yang menuntutmu pada standar yang lebih tinggi dari yang sudah kamu tuntut pada dirimu sendiri."
    ]
  },
  33: {
    title: "Guru Utama",
    symbol: "Nyala Api",
    meaning: "Angka Utama — guru utama. Versi yang diperkuat dari 6: pengasuhan yang diangkat menjadi panggilan penyembuhan yang tanpa pamrih.",
    strengths: ["Pengabdian tanpa pamrih kepada orang lain", "Kehadiran yang menyembuhkan dan mengangkat", "Kebijaksanaan emosional yang langka", "Memimpin dengan teladan"],
    challenges: ["Pengorbanan diri yang ekstrem", "Jarang meminta bantuan", "Kelelahan karena menanggung orang lain"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "Nyala Api adalah tanda paling langka di seluruh lingkaran — dibutuhkan keselarasan yang tidak biasa dari angka-angka tanggal lahir untuk bisa mendarat di sini, dan orang-orang yang mendarat disebut Guru Utama: penyembuh yang menunjukkan jalan kembali ke hati orang lain, terutama melalui teladan.",
      "Tanpa pamrih mengalir melalui hampir semua yang kamu lakukan. Kamu mendengarkan tanpa menunggu giliranmu berbicara, dan kamu menawarkan jenis dukungan emosional yang benar-benar sulit ditemukan di tempat lain — itulah tepatnya mengapa orang-orang yang dekat denganmu menganggap diri mereka beruntung. Sisi lainnya adalah naluri untuk memberi lebih dulu yang sama bisa berarti kebutuhanmu sendiri tidak terpenuhi selama bertahun-tahun.",
      "Membawa jalur ini adalah beban sebesar karunianya: kedalaman spiritual dan empati yang nyata, berpasangan dengan serangkaian ujian berat di sepanjang jalan. Yang terbesar adalah belajar menyembuhkan dirimu sendiri sebelum kamu bisa benar-benar menyembuhkan orang lain — pelajaran yang bisa mengambil sebagian besar seumur hidup, tapi pemahaman diri yang ditinggalkannya sangat berharga untuk setiap kilometer perjalanannya."
    ]
  }
};
