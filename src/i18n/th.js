/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:37.049470
+ Revised: 	2026/12/22 10:07:53.072487
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.th = {
  eyebrowIndex: "เครื่องมือเลขศาสตร์",
  titleIndex: "เส้นทางชีวิต",
  subtitleIndex: "ใส่วันเกิดของคุณเพื่อดูตำแหน่งบนหน้าปัด",
  dialCaption: "สำรวจหน้าปัดทั้งหมด →",
  dialAriaLabel: "ดูคู่มือหน้าปัดทั้งหมด",
  dobLabel: "วันเกิด",
  dobClear: "ล้าง",
  themeToLight: "เปลี่ยนเป็นโหมดสว่าง",
  themeToDark: "เปลี่ยนเป็นโหมดมืด",
  yearFieldLabel: "ปี",
  monthFieldLabel: "เดือน",
  dayFieldLabel: "วัน",
  openCalendar: "เปิดปฏิทิน",
  calculateBtn: "อ่านหน้าปัด",
  showWorking: "แสดงการคำนวณ",
  hideWorking: "ซ่อนการคำนวณ",
  figuresLabel: "บุคคลสำคัญบนเส้นทางนี้",
  footerIndex: "เลขศาสตร์เป็นประเพณีเชิงสัญลักษณ์ ไม่ใช่วิธีการทางวิทยาศาสตร์",

  eyebrowGuide: "หน้าปัดทั้งหมด",
  titleGuide: "คู่มือตัวเลข",
  subtitleGuide: "ทุกตำแหน่งบนหน้าปัด จุดแข็งและเงามืด และผู้คนที่เคยยืนอยู่ที่นั่น",
  backToSetDate: "← กำหนดวันที่ของคุณ",
  filterAll: "ทั้งหมด",
  strengthsLabel: "จุดแข็ง",
  challengesLabel: "ความท้าทาย",
  pairsWellWith: "เข้ากันดีกับ",
  footerGuide: "บุคคลสำคัญเป็นการระบุตามเลขศาสตร์จากวันเกิด ไม่ใช่การอ้างสิทธิ์ทางวิทยาศาสตร์ รูปภาพและประวัติดึงข้อมูลสดจากวิกิพีเดีย",

  seeWhoLabel: "ดูว่าใครอยู่บนเส้นทางนี้",
  hideFiguresLabel: "ซ่อนบุคคลของเส้นทางนี้",
  readFullProfile: "อ่านโปรไฟล์เต็ม",
  hideFullProfile: "ซ่อนโปรไฟล์เต็ม",
  sameDayBadge: "วันเดียวกัน",
  sharedBirthdayTooltip: "แชร์วันเกิดนี้ ({date}) กับ {names}",

  lookupLabel: "หรือค้นหาชื่อที่มีอยู่บนหน้าปัดแล้ว",
  lookupPlaceholder: "พิมพ์ชื่อ…",
  lookupBtn: "ค้นหาเส้นทางของเขา",
  personNotFound: "ยังไม่มีชื่อนี้บนหน้าปัด ตรวจสอบการสะกดแล้วลองอีกครั้ง",
  resultForPerson: "เส้นทางชีวิตของ {name}",

  tabByDate: "ตามวันที่",
  tabByName: "ตามชื่อ",

  docTitleIndex: "เครื่องคำนวณเลขเส้นทางชีวิต",
  docTitleGuide: "คู่มือเลขเส้นทางชีวิต",
  calendarDialogLabel: "เลือกวันเกิดของคุณ",
  pagePrev: "หน้าก่อนหน้า",
  pageNext: "หน้าถัดไป",
  breakdownSum: "ผลรวม",
  filterLabel: "กรองตามตัวเลข",

  monthNames: ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"],
  weekdayShort: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"]
};

window.I18N.data.th = {
  1: {
    title: "ผู้นำ",
    symbol: "ประกายไฟ",
    meaning: "ความเป็นอิสระและภาวะผู้นำ คุณขับเคลื่อนอยู่ตลอดเวลาเพื่อแกะสลักเส้นทางของตัวเอง ริเริ่มสิ่งใหม่ และบุกเบิกแนวคิดที่ไม่เคยมีใครทำมาก่อน",
    strengths: ["ริเริ่มได้ด้วยตัวเอง", "ความคิดสร้างสรรค์ดั้งเดิม", "ตัดสินใจได้ในยามกดดัน", "มีอำนาจโดยธรรมชาติ"],
    challenges: ["ขาดความอดทนต่อจังหวะของคนอื่น", "อาจแข็งกร้าวในความเห็นของตัวเอง", "มอบหมายงานให้คนอื่นได้ยาก"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "ประกายไฟไม่รอคำอนุญาต โดยปกติแล้วคุณจะเป็นคนแรกที่ยกมือ คนแรกที่ส่งงานฉบับร่าง หรือคนแรกที่ก้าวเข้าไปในห้องที่ไม่คุ้นเคย ไม่ใช่เพราะคุณไม่กลัว แต่เพราะการเคลื่อนไหวดีกว่ายืนค้างอยู่กับที่ขณะที่คุณยังไม่รู้ว่าตัวเองกลัวหรือเปล่า",
      "ทีมงานและความสัมพันธ์ต้องการให้คุณชะลอจังหวะลงเพื่อคนอื่น และนั่นคือส่วนที่ขัดใจบนเส้นทางนี้มากที่สุด คุณอยากตัดสินใจแบบเบ็ดเสร็จมากกว่าเจรจาต่อรอง ซึ่งทำให้คุณได้พื้นที่มากและเร็ว แต่คนรอบข้างอาจรู้สึกเหมือนนั่งอยู่ฝั่งหลังมากกว่าร่วมขับเคลื่อน",
      "ไม่มีเส้นชัยที่แท้จริงที่นี่ ความพึงพอใจจากชัยชนะหนึ่งมักจะจางหายภายในไม่กี่วัน แล้วก็ถูกแทนที่ด้วยเป้าหมายถัดไป นั่นไม่ใช่ความไม่พอใจ แค่เป็นวิธีที่เครื่องยนต์นี้สร้างขึ้นมา หันหน้าไปข้างหน้าเสมอ แทบไม่เคยเดินเบาๆ เลย"
    ]
  },
  2: {
    title: "นักการทูต",
    symbol: "สะพาน",
    meaning: "ความร่วมมือและการทูต คุณเบ่งบานในความสัมพันธ์ มีความละเอียดอ่อนต่อผู้อื่น และสร้างความสมดุลอยู่เสมอ",
    strengths: ["อ่านบรรยากาศได้ทันที", "ผู้ไกล่เกลี่ยที่อดทน", "ซื่อสัตย์อย่างลึกซึ้ง", "ใส่ใจในรายละเอียด"],
    challenges: ["หลีกเลี่ยงความขัดแย้ง", "ให้จนเกินไปโดยไม่ดูแลตัวเอง", "ลังเลเมื่ออยู่คนเดียว"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "สะพานมีไว้เพื่อเชื่อมสองฝั่ง และนั่นคือวิถีที่คุณมักดำเนินชีวิต คุณวัดการตัดสินใจแทบทุกอย่างตั้งแต่งานไปถึงมิตรภาพด้วยคำถามว่ามันดึงผู้คนเข้าหากันหรือผลักพวกเขาออกจากกัน ความสัมพันธ์ที่ราบรื่นมีความหมายกับคุณมากกว่าความสัมพันธ์ที่ชนะ",
      "ความล้าปรากฏขึ้นเงียบๆ คุณอาจกลืนคำบ่นเพื่อหลีกเลี่ยงความตึงเครียด หรือปล่อยให้สิ่งที่ควรเรียกร้องผ่านไปโดยไม่พูด เพราะการผลักดันรู้สึกเหมือนกำลังเริ่มทะเลาะ เมื่อเวลาผ่านไป นั่นอาจแปลว่าคุณเป็นชื่อสุดท้ายในรายการคนที่ความต้องการจะได้รับการดูแล รวมถึงในรายการของคุณเองด้วย",
      "สิ่งที่ทำให้คุณสมดุลคือเรดาร์ที่คนส่วนใหญ่ไม่มี ความสามารถในการรับรู้อารมณ์ของห้องหรือของบุคคลก่อนที่ใครจะพูดคำใด ระบบเตือนภัยล่วงหน้านั้นช่วยให้คุณดับไฟก่อนที่มันจะลุกลาม และนั่นคือเหตุผลที่คนที่ใกล้ชิดคุณมักบอกว่าพวกเขารู้สึกถูกมองเห็นอย่างแท้จริง"
    ]
  },
  3: {
    title: "นักสร้างสรรค์",
    symbol: "มิวส์",
    meaning: "ความคิดสร้างสรรค์และการแสดงออก คุณถูกดึงดูดด้วยการสื่อสาร ศิลปะ และการนำความสุขมาสู่ผู้คนรอบข้าง",
    strengths: ["สื่อสารได้อย่างน่าหลงใหล", "ไหวพริบเฉียบแหลม", "มองโลกในแง่ดี", "สัญชาตญาณทางศิลปะ"],
    challenges: ["กระจายสมาธิไปหลายโครงการ", "ใช้อารมณ์ขันเพื่อหลีกเลี่ยงความรู้สึกหนัก", "อารมณ์แปรปรวน"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "มิวส์แปลงเกือบทุกอย่างให้กลายเป็นวัตถุดิบ วันที่แย่กลายเป็นเรื่องเล่าที่ดี ความคิดที่ผ่านมากลายเป็นประโยคที่คุ้มค่าเขียน คำพูดมาหาคุณง่ายดาย นั่นคือเหตุผลที่คนจำนวนมากบนเส้นทางนี้จบลงด้วยการยืนอยู่บนเวที หน้ากล้อง หรือมีชื่อโดยบรรทัดโดยไม่ได้วางแผนมาก่อน",
      "ดึงดูดคนเป็นส่วนที่ง่าย รักษาพวกเขาให้ใกล้คือส่วนที่ยากกว่า คุณอยากให้บทสนทนาสนุกและไหลลื่นมากกว่าจะนั่งอยู่กับความรู้สึกหนักๆ และความผูกพันที่ยาวนานอาจเริ่มรู้สึกเหมือนมันล้อมรั้วไว้ซึ่งความเป็นไปได้อีกมากมายที่ยังคุ้มค่าลองสัมผัส",
      "อาณาเขตที่ยังไม่ได้สำรวจสำหรับคุณคือความสงบนิ่ง มีชั้นประสบการณ์ที่เงียบกว่าและลึกกว่าซึ่งชีวิตที่เต็มไปด้วยการแสดงออกแทบไม่เคยเปิดพื้นที่ให้ แต่สิ่งที่คอยพยุงคุณผ่านช่วงเวลาที่ยากลำบากคือพรสวรรค์ที่แทบจะดื้อรั้น นั่นคือการหาเวอร์ชันของเหตุการณ์ที่คุณยังหัวเราะได้เสมอ"
    ]
  },
  4: {
    title: "ผู้สร้าง",
    symbol: "รากฐาน",
    meaning: "ความมั่นคงและวินัย คุณให้คุณค่ากับความขยันหมั่นเพียร ความเป็นระเบียบ และสิ่งที่คงทนยืนนาน",
    strengths: ["จริยธรรมการทำงานที่ไม่ย่อท้อ", "น่าเชื่อถือในยามกดดัน", "นักวางแผนที่มีระเบียบ", "ซื่อสัตย์ต่อพันธะสัญญา"],
    challenges: ["ยึดติดกับกระบวนการ", "ต้านทานการเปลี่ยนแปลงกะทันหัน", "อาจทำงานหนักจนหมดแรง"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "รากฐานรับน้ำหนักโดยไม่ต้องประกาศ คุณแทบไม่ใช่เสียงที่ดังที่สุดในห้อง แต่มักเป็นสิ่งที่ทุกคนพึ่งพาเงียบๆ เพราะคุณรับมือกับความผิดหวังอย่างมีระเบียบแทนที่จะทำให้เป็นเรื่องใหญ่ แล้วก็เดินหน้าต่อไป",
      "ความไว้วางใจในวิธีการนั้น สะสมมานับปี ก็คือที่ที่เพดานตั้งอยู่เช่นกัน เมื่อคุณตัดสินใจแล้วว่าควรทำสิ่งหนึ่งอย่างไร วิธีที่ดีกว่าก็ยากที่จะผ่านประตูมาได้ วินัยที่ทำให้คุณน่าเชื่อถือก็ง่ายพอๆ กันที่จะทำให้คุณอัปเดตได้ยาก",
      "คุณปรากฏตัวให้กับผู้คนแบบเดียวกับที่คุณปรากฏตัวให้กับทุกสิ่ง ซื่อสัตย์ ตรงเวลา และเพื่อระยะยาว ไม่ใช่ความรักที่โรแมนติกที่สุด แต่เป็นแบบที่ยังยืนหยัดอยู่หลังจากสิบปีผ่านไป และนั่นสำหรับคุณคือจุดสำคัญทั้งหมด"
    ]
  },
  5: {
    title: "จิตวิญญาณอิสระ",
    symbol: "สายลม",
    meaning: "เสรีภาพและการเปลี่ยนแปลง คุณแสวงหาความหลากหลาย การผจญภัย และความสามารถในการปรับตัวในชีวิต",
    strengths: ["ปรับตัวได้ทันที", "ความอยากรู้อยากเห็นที่ดึงดูดใจ", "ไม่กลัวการเปลี่ยนแปลง", "ทักษะที่หลากหลาย"],
    challenges: ["ความผูกพันรู้สึกอึดอัด", "กระสับกระส่าย เบื่อง่าย", "ตัดสินใจตามอารมณ์"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "สายลมไม่ยึดอยู่กับทิศทางเดียวนาน คุณเรียนรู้จากการลงมือทำมากกว่าการวางแผนล่วงหน้า และในทันทีที่สิ่งใดหยุดสอนอะไรใหม่แก่คุณ บางส่วนในตัวคุณก็เริ่มมองหาสิ่งต่อไปที่คุ้มค่าไล่ตามแล้ว",
      "ความกระสับกระส่ายนั้นทำให้พบคนใหม่ง่ายแต่รักษาพวกเขาไว้ได้ยาก คุณใจกว้างและน่าตื่นเต้นในช่วงแรกของมิตรภาพหรือความรัก แต่แรงดึงให้เดินหน้าอาจมาถึงพอดีตอนที่ทุกอย่างกำลังจะลึกขึ้น และการอยู่เลยจุดนั้นต้องอาศัยความพยายามที่จงใจจริงๆ จากคุณ",
      "สิ่งหนึ่งที่เส้นทางนี้จะไม่มีให้คุณคือความเบื่อ คุณอาจแทบไม่รู้ว่าจะไปทางไหนต่อ แต่ความไม่รู้นั้นใกล้กับแรงดึงดูดมากกว่าอุปสรรค"
    ]
  },
  6: {
    title: "ผู้เลี้ยงดู",
    symbol: "เตาไฟ",
    meaning: "การดูแลเอาใจใส่และความรับผิดชอบ คุณมุ่งไปที่การดูแลผู้อื่น ชุมชน และความสมดุลในความสัมพันธ์",
    strengths: ["ผู้ดูแลโดยธรรมชาติ", "ความรู้สึกยุติธรรมที่แข็งแกร่ง", "สร้างชุมชน", "จุดยึดที่เชื่อถือได้"],
    challenges: ["รับภาระมากเกินไป", "อาจควบคุม 'เพื่อประโยชน์ของเขา'", "ละเลยความต้องการของตัวเอง"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "เตาไฟทำให้ห้องอบอุ่นเพียงแค่อยู่ในนั้น ใครก็ตามที่อยู่ตรงหน้าคุณ ไม่ว่าจะเป็นคนแปลกหน้า เพื่อนสนิท หรือใครที่ปกติคุณไม่มีอะไรร่วมกัน มักได้รับการปฏิบัติแบบเดียวกันจากคุณ ความอดทน ความเคารพ และการเสนอความช่วยเหลืออย่างจริงใจ นั่นคือเหตุผลที่การให้คำปรึกษา การสอน และการเป็นพี่เลี้ยงมักพบคนบนเส้นทางนี้โดยที่ไม่ต้องออกตามหา",
      "สัญชาตญาณนั้นขยายออกไปนอกวงของคุณเอง การลุกขึ้นเพื่อเหตุการณ์หนึ่ง การสนับสนุนคนที่ถูกมองข้าม หรือเพียงแค่เป็นคนที่สังเกตเห็นว่าใครต้องการความช่วยเหลือ สำหรับคุณนั้นรู้สึกน้อยกว่าความเอื้อเฟื้อ และมากกว่าสิ่งที่ชัดเจนควรทำ",
      "จุดที่มันทำให้คุณเสียหายคือการลืมว่าชื่อของคุณก็อยู่ในรายการนั้นด้วย คู่ครองจะพบว่าความทุ่มเทของคุณน่าประหลาดใจหากพวกเขาเคยชินกับน้อยกว่านั้น แต่คุณก็พร้อมที่จะเหนื่อยล้าตัวเองโดยเทให้กับทุกคนรอบข้างก่อนที่จะนึกถึงการเติมพลังให้ตัวเอง"
    ]
  },
  7: {
    title: "ผู้แสวงหา",
    symbol: "ตะเกียง",
    meaning: "การพินิจพิเคราะห์และการวิเคราะห์ คุณถูกดึงดูดสู่ปัญญาภายใน การค้นคว้า และการทำความเข้าใจความจริงที่ลึกกว่า",
    strengths: ["จิตใจวิเคราะห์ที่คมกริบ", "สบายใจเมื่ออยู่คนเดียว", "การศึกษาที่ลึกและมีสมาธิ", "ไว้วางใจสัญชาตญาณ"],
    challenges: ["ถอยหนีจากผู้อื่น", "คิดมากในการตัดสินใจ", "ปกป้องความรู้สึกอย่างเข้มแข็ง"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "ตะเกียงมีไว้เพื่อส่องทาง ไม่ใช่เพื่อฝูงชน คุณมักใช้เวลามากขึ้นในการพลิกคำถามอยู่คนเดียวมากกว่าพูดคุยออกมาดังๆ สิ่งที่ทำให้นิสัยนั้นมีประโยชน์มากกว่าแค่การเป็นคนเก็บตัวคือการจับคู่การวิเคราะห์ที่หนักแน่นเข้ากับความรู้สึกที่ถูกต้องโดยปกติ ดังนั้นคุณแทบไม่เคยยอมรับคำอธิบายแรกที่ปรากฏ",
      "คุณยินดีที่จะดำดิ่งในเรื่องหนึ่งตามเงื่อนไขของตัวเอง แต่หนังสือกฎที่งอไม่ได้เมื่อมีหลักฐานใหม่ปรากฏจะทำให้คุณเสียความสนใจอย่างรวดเร็ว ทั้งศาสนาที่จัดตั้งขึ้นและนโยบายสำนักงานก็เช่นกัน เวลาที่อยู่คนเดียวไม่ใช่การขาดทุนสำหรับคุณ มันคือเงื่อนไขเดียวที่ความคิดของคุณจะกระจ่างจริงๆ",
      "ความพอเพียงในตัวเองนั้นดูเหมือนความห่างเหินสำหรับคนที่พยายามเข้าใกล้ คุณเก่งในช่วงแรกของการทำความรู้จักใครสักคน การถาม การสังเกต แต่การติดตามทางอารมณ์หลังจากนั้นไม่ได้มาตามธรรมชาติเท่ากัน อย่างไรก็ตาม มอบปัญหาที่แท้จริงและห้องที่เงียบสงบให้คุณ คุณจะอดทนได้นานกว่าใครอื่นที่ยังคงอยู่ในนั้น"
    ]
  },
  8: {
    title: "ผู้บรรลุเป้าหมาย",
    symbol: "ตาชั่ง",
    meaning: "ความทะเยอทะยานและความสำเร็จทางวัตถุ คุณมีแรงขับตามธรรมชาติสู่ความสำเร็จ อำนาจ และความอุดมสมบูรณ์",
    strengths: ["ความทะเยอทะยานเชิงกลยุทธ์", "การตัดสินใจที่ดีเกี่ยวกับทรัพยากร", "ความเป็นผู้นำโดยธรรมชาติ", "ฟื้นตัวได้ดีหลังความล้มเหลว"],
    challenges: ["ผูกคุณค่าตัวเองกับผลลัพธ์", "อาจให้งานมาก่อนคน", "การต่อสู้เพื่ออำนาจ"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "ตาชั่งวัดความพยายามเทียบกับผลลัพธ์ และคุณมักให้คะแนนชีวิตตัวเองด้วยวิธีเดียวกัน เป้าหมายยิ่งใหญ่ขึ้น การบรรลุมันก็ยิ่งมีความหมายมากขึ้น เงินและสถานะไม่ใช่เป้าหมายที่แท้จริงสำหรับคุณมากเท่ากับเป็นใบเสร็จที่พิสูจน์ว่างานเกิดขึ้นแล้ว",
      "การถูกบอกให้ทำโดยคนที่คุณไม่เคารพนั้นแทบไม่อาจทน คุณเป็นผู้นำตามธรรมชาติเหมือนการหายใจ ดังนั้นการต่อต้านอำนาจจึงเกือบจะอัตโนมัติสำหรับคุณ แม้ว่าการทำตามจะเสียค่าน้อยกว่าอย่างชัดเจน บทเรียนที่ช้ากว่าคือความสัมพันธ์ทุกอย่าง รวมถึงเจ้านาย ยังคงดำเนินด้วยการให้และรับ ไม่ใช่แค่การอ่านของคุณที่ถูกต้อง",
      "หากไม่ได้รับการจัดการ แรงขับนั้นจะเปลี่ยนเป็นน้ำหนักความเครียดที่ในที่สุดจะทำให้การปีนขึ้นที่มันกำลังขับเคลื่อนช้าลง และในความรัก คุณปรากฏตัวเหมือนที่คุณปรากฏตัวทุกที่ ไว้วางใจได้ มั่นคง มีให้เสมอ ใกล้กับความร่วมมือที่บริหารดีมากกว่าโรแมนซ์ที่โลดโผน แต่ก็ไม่ด้อยความซื่อสัตย์แม้แต่น้อย"
    ]
  },
  9: {
    title: "นักมนุษยธรรม",
    symbol: "ขอบฟ้า",
    meaning: "มนุษยธรรมและความสมบูรณ์ คุณถูกนำทางด้วยความเมตตา อุดมคติ และความปรารถนาที่จะตอบแทน",
    strengths: ["ความเห็นอกเห็นใจที่ลึกซึ้ง", "อุดมคตินิยมในภาพรวม", "ใจกว้างด้วยเวลาและทรัพยากร", "มุมมองที่ฉลาดรอบรู้"],
    challenges: ["ปล่อยวางได้ยาก", "แนวโน้มผู้พลีชีพ", "ผิดหวังกับความเห็นแก่ตัวของผู้อื่น"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "ขอบฟ้าได้มาจากการเดินไปหา และปัญญาแบบเฉพาะของคุณก็เช่นกัน ไม่ใช่ปรัชญาที่ยืมมา แต่เป็นสิ่งที่ตกค้างจากการได้ผ่านบางสิ่งมาจริงๆ และออกมาจากอีกด้านหนึ่ง ผู้คนพึ่งพาคุณด้วยเหตุผลนั้น และคุณมักจะยอมให้พวกเขา เพราะสิ่งที่คุณรู้ช่วยได้จริงๆ",
      "แรงดึงไปสู่บางสิ่งที่ยิ่งใหญ่กว่าตัวเอง ไม่ว่าจะเป็นทางจิตวิญญาณ ศาสนา หรือแค่ความรู้สึกในลำไส้ที่แข็งแกร่ง มักไหลอยู่ใต้พื้นผิวที่นี่ น้อยกว่าความเป็นนิสัยและมากกว่าเป็นน้ำถ่วง เมื่อตรรกะหมดกลางวิกฤต นั่นมักเป็นสิ่งที่ทำให้คุณมั่นคง",
      "คุณจะลุกขึ้นสำหรับทุกคนที่ถูกทำให้รู้สึกเล็กน้อย โดยไม่ต้องถูกขอสองครั้ง สิ่งที่ยากกว่าคือการยอมรับเมื่อนั้นคือตัวคุณเอง หลายปีที่แบกรับน้ำหนักตัวเองอย่างเงียบๆ แปลว่าคุณแทบไม่ยอมให้ผู้คนเห็นการต่อสู้ และการรับความช่วยเหลือกลับคืนมาเป็นครึ่งที่ยากกว่าของวงจรที่คุณมีความเอื้อเฟื้อเผื่อแผ่ต่อคนอื่น"
    ]
  },
  11: {
    title: "ผู้เชี่ยวชาญแห่งสัญชาตญาณ",
    symbol: "กระจก",
    meaning: "เลขมหาบารมี — สัญชาตญาณและการส่องสว่าง เลข 2 ที่เข้มข้นขึ้น ข้อมูลเชิงลึกทางจิตวิญญาณควบคู่กับศักยภาพในการสร้างแรงบันดาลใจให้ผู้อื่น",
    strengths: ["สัญชาตญาณที่เพิ่มสูงขึ้น", "สร้างแรงบันดาลใจผ่านการมีอยู่", "เห็นรูปแบบที่คนอื่นพลาด", "ความเห็นอกเห็นใจเชิงวิสัยทัศน์"],
    challenges: ["พลังงานที่ตึงเครียด เสี่ยงต่อความวิตกกังวล", "ตั้งมาตรฐานที่สูงเกินไปสำหรับตัวเอง", "รับรู้อารมณ์ของผู้อื่นอย่างเข้มข้นเกินไป"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "กระจกสะท้อนสิ่งที่มักมองไม่เห็น และนั่นใกล้กับสิ่งที่สัญชาตญาณของคุณทำ การอ่านผู้คนและสถานการณ์ที่ไปได้ไกลกว่าความรู้สึกธรรมดา ใกล้กับสิ่งที่คนอื่นเรียกว่าประสาทสัมผัสที่หก จุดประสงค์ของพรนั้นไม่เคยแค่เพื่อมีมัน มันถูกตั้งใจให้ใช้เพื่อคนอื่นนอกจากตัวคุณ",
      "การแบกเลขมหาบารมีเป็นภาระหนักกว่าที่ดูจากภายนอก และ 11 ก็ไม่ต่างกัน ความสงสัยในตัวเองและพลังงานที่ตึงเครียดและกังวลมักจะเงาอยู่บนเส้นทางนี้ ทำให้ยากอย่างแท้จริงที่จะไว้วางใจสิ่งที่คุณรับรู้แทนที่จะสงสัยซ้ำซาก งานส่วนใหญ่ที่นี่คือความไว้วางใจนั้น ไม่ใช่ความละเอียดอ่อนเอง ซึ่งไม่เคยเป็นปัญหาจริงๆ",
      "คุณน่าจะเชื่อในบางสิ่งที่ยิ่งใหญ่กว่าชีวิตประจำวัน แม้ว่าศาสนาที่จัดตั้งขึ้นจะไม่ใช่รูปแบบของมันสำหรับคุณ มันเกี่ยวกับการเข้าถึงความเข้าใจที่แท้จริงมากกว่าการทำตามบทบาท ในความสัมพันธ์ใกล้ชิดคุณมักรู้สึกว่าใครต้องการอะไรก่อนที่พวกเขาจะพูด ซึ่งเป็นเหตุผลที่ผู้คนมักพบว่าตัวเองถูกดึงดูดไปหาคุณโดยไม่รู้ว่าทำไม"
    ]
  },
  22: {
    title: "ผู้สร้างมหาบารมี",
    symbol: "พิมพ์เขียว",
    meaning: "เลขมหาบารมี — ผู้สร้างมหาบารมี เลข 4 ที่เข้มข้นขึ้น วินัยในการเปลี่ยนวิสัยทัศน์อันยิ่งใหญ่ให้กลายเป็นความเป็นจริงที่ยั่งยืน",
    strengths: ["เปลี่ยนวิสัยทัศน์ให้กลายเป็นโครงสร้าง", "ทำงานในระดับขนาดใหญ่", "การดำเนินงานที่มีวินัย", "อุดมคตินิยมเชิงปฏิบัติ"],
    challenges: ["ความกดดันที่กำหนดเองอย่างหนักหน่วง", "กลัวไม่บรรลุศักยภาพ", "ขยายขอบเขตมากเกินไป"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "พิมพ์เขียวมีคุณค่าก็ต่อเมื่อสร้างขึ้นมาแล้ว และนั่นคือมาตรฐานที่คุณมักจะยึดตัวเอง เลขที่มีความสามารถสูงสุดในการเปลี่ยนความฝันที่ยังเลือนรางให้กลายเป็นสิ่งที่คุณยืนอยู่ในนั้นได้จริงๆ มันมีน้ำหนักจริงๆ เช่นกัน อาจรู้สึกเหมือนคุณได้รับของขวัญที่คุณต้องค้างชำระโลกด้วยสิ่งที่สร้างจากมัน แม้ว่าจะต้องใช้เวลาหลายปีกว่าจะรู้ว่านั้นคืออะไร",
      "สิ่งที่แยกคุณออกจากคนที่ทำงานหนักคนอื่นๆ ไม่ใช่ความพยายาม แต่เป็นขอบเขต คุณไม่ค่อยปีนบันไดเพียงเพื่อปีน คุณกำลังสร้างไปสู่สิ่งที่ยังคงอยู่นานกว่าตัวคุณ ความรู้สึกถึงพันธะเดียวกันนั้นอาจเปลี่ยนเป็นความกลัวอย่างแหลมคมที่จะล้มเหลว และการเรียนรู้ที่จะเผาไหม้ความกลัวนั้นเป็นเชื้อเพลิงแทนที่จะแข็งค้างอยู่ใต้มันคืองานส่วนใหญ่",
      "คุณนำทั้งตัวเองและคนอื่นได้ดี แม้ว่าคุณจะพึ่งพาตรรกะอย่างหนักจนดูเหมือนทำธุรกิจล้วนๆ จากภายนอก สิ่งที่ลงตัวสำหรับคุณจริงๆ คือสิ่งที่จับต้องได้ สิ่งนั้นมีอยู่ เสร็จสมบูรณ์ อยู่ในโลก ไม่มีใครยึดคุณไว้กับมาตรฐานที่สูงกว่าที่คุณยึดตัวเองอยู่แล้ว"
    ]
  },
  33: {
    title: "ครูมหาบารมี",
    symbol: "เปลวไฟ",
    meaning: "เลขมหาบารมี — ครูมหาบารมี เลข 6 ที่เข้มข้นขึ้น การเลี้ยงดูที่ยกระดับสู่การเรียกทางจิตวิญญาณเพื่อการเยียวยาอย่างไม่เห็นแก่ตัว",
    strengths: ["ทุ่มเทเพื่อผู้อื่นอย่างไม่เห็นแก่ตัว", "การมีอยู่ที่เยียวยาและยกระดับจิตใจ", "ปัญญาทางอารมณ์ที่หาได้ยาก", "นำโดยการเป็นแบบอย่าง"],
    challenges: ["การเสียสละตัวเองอย่างสุดขีด", "แทบไม่เคยขอความช่วยเหลือ", "หมดแรงจากการแบกรับผู้อื่น"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "เปลวไฟคือเครื่องหมายที่หายากที่สุดบนหน้าปัดทั้งหมด ต้องใช้การจัดเรียงตัวเลขวันเกิดที่ผิดปกติอย่างยิ่งถึงจะมาลงที่นี่ได้ และผู้คนที่มาถึงที่นี่ถูกเรียกว่าครูมหาบารมี ผู้รักษาที่แสดงให้คนอื่นเห็นทางกลับสู่หัวใจของตัวเอง โดยส่วนใหญ่ทำผ่านการเป็นแบบอย่าง",
      "ความไม่เห็นแก่ตัวไหลผ่านเกือบทุกสิ่งที่คุณทำ คุณฟังโดยไม่รอให้ถึงตาพูด และคุณเสนอการสนับสนุนทางอารมณ์ที่แทบจะหาจากที่อื่นไม่ได้ ซึ่งเป็นเหตุผลที่ผู้คนใกล้ชิดคุณรู้สึกว่าตัวเองโชคดี ด้านตรงข้ามคือสัญชาตญาณให้ก่อนเดียวกันนั้นอาจทำให้ความต้องการของตัวเองถูกทิ้งไว้โดยไม่มีใครดูแลเป็นเวลาหลายปี",
      "การถือเส้นทางนี้มีน้ำหนักเท่ากับเป็นของขวัญ ความลึกทางจิตวิญญาณและความเห็นอกเห็นใจที่แท้จริง ควบคู่กับการทดสอบที่ยากตลอดทาง การทดสอบที่ยิ่งใหญ่ที่สุดคือการเรียนรู้ที่จะเยียวยาตัวเองก่อนที่จะสามารถทำการเยียวยาของคนอื่นได้อย่างดี บทเรียนที่อาจต้องใช้เวลาส่วนใหญ่ของชีวิต แต่ความเข้าใจในตัวเองที่มันทิ้งไว้นั้นคุ้มค่ากับทุกไมล์ของเส้นทาง"
    ]
  }
};
