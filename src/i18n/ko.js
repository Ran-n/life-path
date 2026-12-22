/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.794086
+ Revised: 	2026/12/22 10:07:52.722148
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.ko = {
  eyebrowIndex: "수비학 도구",
  titleIndex: "라이프 패스",
  subtitleIndex: "생년월일을 입력하고 다이얼 위의 위치를 확인하세요.",
  dialCaption: "전체 다이얼 탐색 →",
  dialAriaLabel: "전체 다이얼 가이드 보기",
  dobLabel: "생년월일",
  dobClear: "지우기",
  themeToLight: "라이트 모드로 전환",
  themeToDark: "다크 모드로 전환",
  yearFieldLabel: "년",
  monthFieldLabel: "월",
  dayFieldLabel: "일",
  openCalendar: "달력 열기",
  calculateBtn: "다이얼 읽기",
  showWorking: "계산 과정 보기",
  hideWorking: "계산 과정 숨기기",
  figuresLabel: "이 패스의 저명인사",
  footerIndex: "수비학은 상징적인 전통이며 과학적 방법이 아닙니다.",

  eyebrowGuide: "전체 다이얼",
  titleGuide: "숫자 가이드",
  subtitleGuide: "다이얼의 모든 위치, 그 강점과 그림자, 그리고 그곳에 섰던 사람들.",
  backToSetDate: "← 날짜 설정하기",
  filterAll: "전체",
  strengthsLabel: "강점",
  challengesLabel: "과제",
  pairsWellWith: "잘 맞는 숫자",
  footerGuide: "저명인사의 배치는 생년월일 기반 수비학 계산에 의한 것이며 과학적 주장이 아닙니다. 사진과 약력은 위키피디아에서 실시간으로 가져옵니다.",

  seeWhoLabel: "이 패스의 인물 보기",
  hideFiguresLabel: "이 패스의 인물 숨기기",
  readFullProfile: "전체 프로필 읽기",
  hideFullProfile: "전체 프로필 접기",
  sameDayBadge: "같은 날",
  sharedBirthdayTooltip: "{names}와(과) 이 생일({date})을 공유합니다",

  lookupLabel: "또는 다이얼에 이미 있는 이름을 찾아보세요",
  lookupPlaceholder: "이름을 입력하세요…",
  lookupBtn: "그들의 패스 찾기",
  personNotFound: "아직 다이얼에 그 이름이 없습니다. 철자를 확인하고 다시 시도하세요.",
  resultForPerson: "{name}의 라이프 패스",

  tabByDate: "날짜로",
  tabByName: "이름으로",

  docTitleIndex: "라이프 패스 넘버 계산기",
  docTitleGuide: "라이프 패스 넘버 가이드",
  calendarDialogLabel: "생년월일 선택",
  pagePrev: "이전 페이지",
  pageNext: "다음 페이지",
  breakdownSum: "합계",
  filterLabel: "숫자로 거르기",

  monthNames: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  weekdayShort: ["일", "월", "화", "수", "목", "금", "토"]
};

window.I18N.data.ko = {
  1: {
    title: "리더",
    symbol: "불꽃",
    meaning: "독립심과 리더십. 자신만의 길을 개척하고, 먼저 나서고, 새로운 아이디어의 선구자가 되도록 이끌린다.",
    strengths: ["스스로 시작하는 힘", "독창적 사고", "압박 속 결단력", "타고난 권위"],
    challenges: ["다른 사람의 속도에 대한 조급함", "고집으로 흘러가기 쉬움", "권한 위임이 어려움"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "불꽃은 허락을 기다리지 않는다. 대개 당신이 가장 먼저 손을 들고, 가장 먼저 초안을 제출하고, 가장 먼저 낯선 방에 발을 디딘다——두려움이 없어서가 아니라, 두려운지 아닌지 고민하며 멈춰 있는 것보다 움직이는 편이 항상 낫다는 걸 알기 때문이다.",
      "팀과 관계는 당신에게 다른 사람의 속도에 맞추길 요구한다. 이 길에서 가장 마찰을 일으키는 부분이다. 협상하는 것보다 혼자 결정하는 쪽을 선호하는 성향은 빠르게 앞서나갈 수 있게 해주지만, 주변 사람들이 공동 조종사가 아닌 승객처럼 느끼게 만들 수 있다.",
      "여기엔 진짜 결승선이 없다——하나의 승리에서 오는 만족감은 며칠 안에 사라지고, 다음 목표로 대체된다. 이건 불만이 아니라, 이 엔진이 만들어진 방식이다. 항상 앞을 향하고, 거의 공회전하지 않는다."
    ]
  },
  2: {
    title: "외교관",
    symbol: "다리",
    meaning: "파트너십과 외교. 협력과 타인에 대한 감수성, 화합을 만들어 내는 일에서 빛을 발한다.",
    strengths: ["분위기를 즉시 파악함", "인내심 있는 중재자", "깊은 충성심", "세심한 주의력"],
    challenges: ["갈등 회피", "자신을 희생하며 지나치게 줌", "혼자일 때 우유부단함"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "다리는 두 쪽을 연결하기 위해 존재하고, 당신도 그렇게 산다——일에서 우정까지 거의 모든 선택을 '사람들을 가까이 당기는가, 밀어내는가'라는 기준으로 잰다. 원활하게 돌아가는 파트너십이 이기는 파트너십보다 더 소중하다.",
      "피로는 조용히 찾아온다. 긴장을 만들 위험을 감수하느니 불만을 삼키고, 당연한 요구를 말하지 않는다——말하는 것이 싸움을 거는 것처럼 느껴지기 때문이다. 수년간 그 습관을 지속하면 자신의 필요가 마지막으로 채워지는 사람이 될 수 있다. 자신의 목록에서도.",
      "균형을 잡아주는 건 대부분의 사람에게 없는 레이더다. 누군가 입을 열기 전에 방의 분위기나 한 사람의 감정을 감지하는 능력. 그 조기 경보 시스템 덕분에 싸움이 시작되기 전에 진화할 수 있고, 그것이 당신과 가까운 사람들이 '진정으로 보여지는 느낌'을 받는다고 말하는 이유다."
    ]
  },
  3: {
    title: "크리에이터",
    symbol: "뮤즈",
    meaning: "창의성과 자기표현. 소통과 예술, 그리고 주변 사람들에게 기쁨을 가져다주는 일에 이끌린다.",
    strengths: ["사람을 끌어당기는 소통 능력", "날카로운 재치", "낙관적인 시각", "예술적 본능"],
    challenges: ["여러 프로젝트에 집중력 분산", "유머로 무거운 감정을 회피", "기분 기복이 심함"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "뮤즈는 거의 모든 것을 소재로 만든다——최악의 하루가 좋은 이야기가 되고, 스치는 생각이 적어둘 가치 있는 문장이 된다. 말이 쉽게 흘러나오기에, 이 길의 많은 사람이 딱히 계획하지 않았는데도 무대 위, 카메라 앞, 혹은 기명 칼럼 뒤에 서게 된다.",
      "사람을 끌어당기는 건 쉬운 부분이고, 가까이 붙잡아두는 게 더 어렵다. 대화를 즐겁고 흐르는 상태로 유지하고 싶은 마음에 무거운 것 안에 오래 앉아 있기 힘들고, 긴 관계는 아직 시도해볼 만한 다른 모든 가능성을 가두는 것처럼 느껴지기 시작할 수 있다.",
      "당신에게 아직 개척되지 않은 영역은 고요함이다——표현이 풍부하고 빽빽한 삶은 더 조용하고 깊은 경험의 층에 거의 여지를 남기지 않는다. 대신 거친 시간을 버티게 해주는 건 거의 고집스럽다고 할 만한 재능이다: 여전히 웃을 수 있는 사건의 버전을 찾는 능력."
    ]
  },
  4: {
    title: "건설자",
    symbol: "초석",
    meaning: "안정과 규율. 열심히 일하고, 질서를 지키고, 오래가는 것을 만드는 데 가치를 둔다.",
    strengths: ["굽힘 없는 직업 윤리", "압박 속에서도 믿음직함", "체계적인 계획가", "약속에 충실함"],
    challenges: ["과정에 대한 경직성", "갑작스러운 변화 저항", "지칠 때까지 일할 수 있음"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "초석은 무게를 지탱하면서 그걸 알릴 필요가 없다. 방에서 가장 큰 목소리가 아닐 때가 많지만, 모두가 조용히 의지하는 사람인 경우가 많다——역경을 극적이지 않게, 방법론적으로 처리하고 그냥 계속 나아가기 때문이다.",
      "오랜 세월 쌓인 방식에 대한 신뢰는 동시에 천장이 놓이는 자리이기도 하다. 어떤 것이 어떻게 되어야 하는지 한번 결정하면, 더 나은 방법이 문을 통과하기 어려워진다——당신을 믿음직하게 만드는 규율이 바로 업데이트하기 어려운 사람으로도 만들 수 있다.",
      "사람을 대하는 방식은 모든 것을 대하는 방식과 같다: 솔직하게, 시간에 맞춰, 그리고 장기적으로. 가장 극적인 종류의 사랑은 아닐지 모르지만, 10년 후에도 여전히 거기 있는 종류의 사랑이다. 당신에게는 그게 전부의 의미다."
    ]
  },
  5: {
    title: "자유로운 영혼",
    symbol: "바람",
    meaning: "자유와 변화. 삶에서 다양성과 모험, 적응력을 추구한다.",
    strengths: ["즉각적인 적응력", "사람을 끄는 호기심", "변화를 두려워하지 않음", "폭넓은 기술 범위"],
    challenges: ["헌신이 제약처럼 느껴짐", "불안정하고 쉽게 지루함", "충동적인 결정"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "바람은 한 방향으로 오래 머물지 않는다. 먼저 계획하기보다 하면서 배우고, 무언가가 새로운 것을 가르쳐주지 않는 순간 마음 한켠은 이미 다음에 쫓을 만한 것을 스캔하고 있다.",
      "같은 불안정함이 새로운 사람을 만나기는 쉽게, 붙잡아두기는 어렵게 만든다. 우정이나 연애의 초반에 너그럽고 신나지만, 모든 것이 깊어질 바로 그 때 떠나고 싶은 충동이 올 수 있다——그 지점을 넘어 머무는 건 의도적인 노력이 필요하다.",
      "이 길이 주지 않는 한 가지가 있다——지루함이다. 다음에 정확히 어디로 갈지 알 때가 드물지만, 그 모름은 장애물보다 매력에 가깝다."
    ]
  },
  6: {
    title: "돌봄이",
    symbol: "난로",
    meaning: "양육과 책임. 돌봄과 공동체 형성, 관계에서의 조화를 지향한다.",
    strengths: ["타고난 돌봄 기질", "강한 정의감", "공동체를 세움", "든든한 버팀목"],
    challenges: ["책임을 너무 많이 짊어짐", "'그들을 위해'라는 이름의 통제", "자신의 필요를 소홀히 함"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "난로는 거기 있기만 해도 방을 따뜻하게 만든다. 당신 앞에 있는 사람이 누구이든——낯선 사람, 가까운 친구, 평소에는 공통점이 없는 사람——대개 같은 대우를 받는다: 인내, 존중, 그리고 진심 어린 도움. 그래서 상담, 교육, 멘토링이 이 길의 사람들에게 먼저 찾아오는 경우가 많다.",
      "그 본능은 자신의 울타리를 넘어 뻗는다. 어떤 일을 지지하거나, 무시당하는 누군가의 편에 서거나, 도움이 필요한 사람을 알아차리는 것——당신에게 그건 관대함이 아니라 당연히 해야 할 일처럼 느껴진다.",
      "대가는 자신의 이름도 그 목록에 있다는 걸 잊는 것이다. 헌신에 익숙하지 않은 파트너는 당신의 전심이 놀라울 것이다. 하지만 당신은 자신에게 조금이라도 돌릴 생각이 나기 전에, 주변 모든 사람에게 쏟아부으며 자신을 말라붙힐 수 있다."
    ]
  },
  7: {
    title: "탐구자",
    symbol: "등불",
    meaning: "내성과 분석. 내면의 지혜와 탐구, 더 깊은 진실의 이해에 이끌린다.",
    strengths: ["예리한 분석적 사고", "혼자여도 편안함", "깊고 집중된 탐구", "직관을 신뢰함"],
    challenges: ["타인으로부터 물러남", "결정을 지나치게 생각함", "감정을 단단히 지킴"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "등불은 군중을 위한 게 아니라 길을 밝히기 위한 것이다——당신은 질문을 소리 내어 풀어보기보다 혼자 마음속에서 뒤집고 돌려보는 데 더 많은 시간을 쓴다. 그 습관을 단순한 내향성이 아니라 유용하게 만드는 건, 엄밀한 분석과 대개 맞아떨어지는 직관을 함께 사용하는 것이다. 그래서 처음 나온 설명에 좀처럼 만족하지 않는다.",
      "자신만의 방식으로 한 주제에 깊이 빠져들 수 있지만, 새로운 증거가 나와도 구부러지지 않는 규칙집은 금방 흥미를 잃게 만든다——종교적 교리든 사무실 방침이든 마찬가지다. 혼자만의 시간은 결핍이 아니라, 당신의 사고가 실제로 맑아지는 유일한 조건이다.",
      "그 자립심은 다가오려는 사람에게는 거리감으로 읽힌다. 누군가와 처음 알아가는 초반에는 잘한다——질문하고, 관찰하고. 하지만 그 이후의 감정적 후속 조치는 그만큼 자연스럽게 오지 않는다. 그래도 진짜 문제와 조용한 방을 주면 거의 누구보다 오래 거기 머문다."
    ]
  },
  8: {
    title: "성취자",
    symbol: "저울",
    meaning: "야망과 물질적 성공. 성취와 권위, 풍요를 향한 타고난 추진력이 있다.",
    strengths: ["전략적 야망", "자원에 대한 탁월한 판단력", "타고난 리더의 존재감", "역경에 대한 회복력"],
    challenges: ["자기 가치를 결과에 연결함", "사람보다 일을 우선할 수 있음", "권력 다툼"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "저울은 노력을 결과와 대조하고, 당신도 자신의 삶을 그렇게 평가한다——목표가 클수록 실제로 이루는 것이 더 의미 있다. 돈과 지위는 진정한 목표가 아니라 일이 이루어졌다는 영수증에 가깝다.",
      "존중하지 않는 사람에게 지시받는 건 거의 견디기 힘들다. 리드하는 게 숨쉬기만큼 자연스러워서, 권위에 맞서는 건 거의 자동적이다——따르는 게 분명히 비용이 적게 들 때도. 더 오래 걸려 배우는 교훈은, 상사를 포함한 모든 관계는 여전히 주고받음 위에서 돌아간다는 것이다. 당신의 판단이 맞는 것만으로는 부족하다.",
      "관리되지 않으면, 그 추진력은 결국 자신이 연료를 공급하는 그 상승을 늦추는 스트레스 하중이 된다. 사랑에서는 어디서든 나타나는 것처럼 나타난다: 믿음직하고, 안정되고, 제공하는——가슴이 뛰는 로맨스보다는 잘 돌아가는 파트너십에 가깝지만 충성심은 조금도 덜하지 않다."
    ]
  },
  9: {
    title: "인도주의자",
    symbol: "지평선",
    meaning: "인류애와 완성. 연민과 이상주의, 그리고 되돌려 주고 싶은 마음에 이끌린다.",
    strengths: ["깊은 공감 능력", "큰 그림의 이상주의", "시간과 자원에 너그러움", "성숙한 관점"],
    challenges: ["내려놓기 어려움", "순교자 성향", "타인의 이기심에 실망함"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "지평선은 걸어가야 닿는다. 당신만의 지혜도 마찬가지다——빌려온 철학이 아니라, 실제로 무언가를 겪고 반대편으로 나온 뒤에 남은 침전물이다. 사람들이 바로 그 이유로 당신에게 기댄다. 그리고 당신은 대개 그걸 받아들인다. 알고 있는 것이 진짜 도움이 되기 때문이다.",
      "자신보다 큰 무언가를 향한 끌림——영적이든, 종교적이든, 혹은 강한 직관적 감각이든——이 길의 표면 아래에서 자주 흐른다. 습관이라기보다 안정을 위한 무게추처럼. 위기 중간에 논리가 바닥났을 때, 대개 그게 당신을 지탱한다.",
      "작게 대우받아온 누구에게든, 두 번 묻지 않고 나선다. 더 어려운 건 그게 자신임을 인정하는 것이다——수년간 자신의 무게를 조용히 짊어져왔다는 건 투쟁을 거의 보이지 않았다는 뜻이고, 도움을 받아들이는 건 당신이 이미 너그럽게 행하는 그 순환의 더 어려운 절반이다."
    ]
  },
  11: {
    title: "마스터 직관자",
    symbol: "거울",
    meaning: "마스터 넘버——직관과 깨달음. 강화된 2: 영적 통찰력과 타인을 영감 주는 잠재력을 함께 지닌다.",
    strengths: ["높아진 직관력", "존재 자체로 영감을 줌", "타인이 놓치는 패턴을 봄", "선견지명의 공감 능력"],
    challenges: ["신경성 에너지, 불안 경향", "불가능할 만큼 높은 기준 설정", "타인의 감정을 너무 강하게 느낌"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "거울은 보통 보이지 않는 것을 비추고, 당신의 직관도 그것에 가깝다——사람과 상황에 대한 읽기가 평범한 예감을 훨씬 넘어, 다른 사람들이 여섯 번째 감각이라 부를 것에 가깝다. 그 재능의 의미는 그냥 갖는 게 아니었다. 자신 외의 누군가를 위해 쓰도록 주어졌다.",
      "마스터 넘버를 갖는 건 보이는 것보다 무거운 짐이다. 11도 예외가 아니다——자기 의심과 긴장되고 불안한 에너지가 이 길을 그늘지게 하는 경향이 있어, 느끼는 것을 믿기보다 다시 의심하는 게 진짜로 어렵다. 여기서의 작업 대부분은 그 신뢰를 키우는 것이다. 처음부터 의심받지 않았던 감수성이 아니라.",
      "조직화된 종교가 자신에게 맞는 형태가 아니었더라도, 일상을 넘어선 무언가를 아마 믿을 것이다——그건 각본을 따르는 것보다 진정한 이해에 닿는 것에 가깝다. 가까운 관계에서 상대가 말하기 전에 필요로 하는 것을 느끼는 경우가 많은데, 이유를 모르면서도 사람들이 당신에게 끌리는 게 바로 그 때문이다."
    ]
  },
  22: {
    title: "마스터 건설자",
    symbol: "청사진",
    meaning: "마스터 넘버——마스터 건설자. 강화된 4: 큰 비전을 지속적인 현실로 바꾸는 규율.",
    strengths: ["비전을 구조로 바꿈", "대규모에서 활동함", "규율 있는 실행력", "실용적 이상주의"],
    challenges: ["스스로 부과하는 큰 압박", "잠재력에 못 미칠까 봐 두려움", "범위를 과도하게 확장함"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "청사진은 지어진 후에야 가치가 있고, 그게 당신이 자신에게 적용하는 기준이다——막연한 꿈을 실제로 안에 서 있을 수 있는 것으로 바꾸는 능력이 가장 뛰어난 숫자. 거기엔 진짜 무게도 있다: 받은 재능으로 세상에 무언가를 만들어야 한다는 의무감. 그게 무엇인지 파악하는 데 수년이 걸리더라도.",
      "다른 열심히 일하는 사람들과 구분되는 건 노력이 아니라 규모다——사다리를 그냥 오르기 위해 오르는 일이 드물고, 자신을 넘어 지속될 무언가를 향해 짓는다. 같은 사명감이 기대에 못 미칠 것 같다는 날카로운 두려움으로 변질될 수 있다. 그 두려움을 마비의 원인이 아닌 연료로 태우는 법을 배우는 게 일의 대부분이다.",
      "자신도 다른 사람도 잘 이끈다. 논리에 대한 신뢰가 겉에서 보면 완전히 사무적으로 보일 만큼 강하더라도. 실제로 마음에 닿는 건 구체적인 것이다: 그것이 존재하고, 완성되고, 세상에 있다는 것. 아무도 당신이 이미 자신에게 적용하는 기준보다 높은 기준을 부과하지 않는다."
    ]
  },
  33: {
    title: "마스터 교사",
    symbol: "불꽃",
    meaning: "마스터 넘버——마스터 교사. 강화된 6: 양육이 이타적인 치유의 소명으로 격상된다.",
    strengths: ["타인에 대한 이타적 헌신", "치유하고 고양하는 존재감", "드문 감정적 지혜", "모범으로 이끔"],
    challenges: ["극단적인 자기희생", "거의 도움을 구하지 않음", "타인을 짊어지다 번아웃"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "불꽃은 전체 다이얼에서 가장 희귀한 표시다——여기에 오려면 생년월일 숫자가 특별한 방식으로 정렬되어야 한다. 이곳에 오는 사람들은 마스터 교사라 불린다: 다른 사람들이 자신의 마음으로 돌아가는 길을 찾도록 안내하는 치유자들, 대부분 삶의 모범으로.",
      "이타심이 당신이 하는 거의 모든 일을 관통한다. 자기 차례를 기다리며 건성으로 듣지 않고, 다른 곳에서 찾기 어려운 감정적 지지를 제공한다——그것이 바로 당신 가까이 있는 사람들이 자신을 운이 좋다고 여기는 이유다. 뒤집어 보면, 같은 '먼저 주는' 본능이 자신의 필요를 수년간 방치하게 만들 수 있다.",
      "이 길을 지니는 건 선물만큼의 무게를 함께 지는 일이다: 진정한 영적 깊이와 공감, 그리고 함께 오는 일련의 어려운 시험들. 가장 큰 시험은 다른 사람을 치유하기 전에 먼저 자신을 치유하는 법을 배우는 것이다——그 교훈은 인생의 대부분을 차지할 수 있지만, 남겨주는 자기 이해는 그 길의 모든 한 발 한 발을 값지게 만든다."
    ]
  }
};
