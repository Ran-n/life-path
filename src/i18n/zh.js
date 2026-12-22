/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:37.213031
+ Revised: 	2026/12/22 10:07:53.393497
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.zh = {
  eyebrowIndex: "数字命理仪器",
  titleIndex: "生命之路",
  subtitleIndex: "输入您的出生日期，查看您在命盘上的位置。",
  dialCaption: "探索完整命盘 →",
  dialAriaLabel: "查看完整命盘指南",
  dobLabel: "出生日期",
  dobClear: "清除",
  themeToLight: "切换到浅色模式",
  themeToDark: "切换到深色模式",
  yearFieldLabel: "年",
  monthFieldLabel: "月",
  dayFieldLabel: "日",
  openCalendar: "打开日历",
  calculateBtn: "解读命盘",
  showWorking: "显示计算过程",
  hideWorking: "隐藏计算过程",
  figuresLabel: "走过这条路的名人",
  footerIndex: "数字命理学是一种象征性传统，并非科学方法。",

  eyebrowGuide: "完整命盘",
  titleGuide: "数字指南",
  subtitleGuide: "命盘上的每一个位置，其优势与阴影，以及曾驻足于此的人们。",
  backToSetDate: "← 设置日期",
  filterAll: "全部",
  strengthsLabel: "优势",
  challengesLabel: "挑战",
  pairsWellWith: "相配数字",
  footerGuide: "名人归属基于出生日期的数字命理推算，并非科学主张。照片和简介实时从维基百科获取。",

  seeWhoLabel: "查看走过这条路的人",
  hideFiguresLabel: "隐藏此路径的名人",
  readFullProfile: "阅读完整档案",
  hideFullProfile: "收起完整档案",
  sameDayBadge: "同一天",
  sharedBirthdayTooltip: "与 {names} 共享生日（{date}）",

  lookupLabel: "或查找已在命盘上的名人",
  lookupPlaceholder: "输入姓名…",
  lookupBtn: "查看其命路",
  personNotFound: "命盘上还没有这个名字。请检查拼写后重试。",
  resultForPerson: "{name}的生命之路",

  tabByDate: "按日期",
  tabByName: "按姓名",

  docTitleIndex: "生命之路数字计算器",
  docTitleGuide: "生命之路数字指南",
  calendarDialogLabel: "选择你的出生日期",
  pagePrev: "上一页",
  pageNext: "下一页",
  breakdownSum: "总和",
  filterLabel: "按数字筛选",

  monthNames: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  weekdayShort: ["日", "一", "二", "三", "四", "五", "六"]
};

window.I18N.data.zh = {
  1: {
    title: "领袖",
    symbol: "火花",
    meaning: "独立与领导力。你天生就要走出自己的路，主动出击，开拓崭新的思路。",
    strengths: ["自主行动", "原创思维", "压力下果断", "天然权威感"],
    challenges: ["对他人的节奏缺乏耐心", "容易陷入固执", "难以放手授权"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "火花从不等待许可。通常是你第一个举手、第一个交出草稿、第一个走进陌生房间——不是因为你无所畏惧，而是因为行动永远好过原地踏步地揣摩自己是否害怕。",
      "团队和亲密关系要你迁就别人的节奏，而这恰恰是这条路上最令你磨擦的部分。你宁愿独自拍板，也不愿反复协商，这让你能迅速攻城略地，却也容易让身边的人觉得自己不过是乘客，而非并肩的副驾驶。",
      "这里没有真正的终点线——一场胜利带来的满足感往往几天内便烟消云散，随即被下一个目标取而代之。这不是不满足，而是这台引擎本来的构造：永远朝前，几乎从不怠速。"
    ]
  },
  2: {
    title: "外交官",
    symbol: "桥梁",
    meaning: "伙伴关系与外交智慧。你在合作中绽放，擅长体察他人、营造和谐。",
    strengths: ["瞬间读懂氛围", "耐心调解者", "忠诚深厚", "注重细节"],
    challenges: ["回避冲突", "过度付出而牺牲自己", "独处时优柔寡断"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "桥梁生来便是为了连接两端，这也是你生活的方式——几乎每一个选择，从工作到友谊，你都会衡量它是让人们更靠近还是更疏远。一段顺畅运转的关系，对你来说远比一段赢得漂亮的关系更重要。",
      "磨损往往悄然而至。你宁愿咽下一句抱怨，也不愿冒着制造紧张的风险；该争取的事你也会沉默，因为开口要求感觉像是挑起争端。日积月累，你往往是那个需求最后才被顾及的人——包括你自己的清单上。",
      "让你保持平衡的，是一种大多数人都没有的雷达：在任何人开口之前，你就能感知到一个房间或一个人的情绪。这套预警系统让你能在冲突爆发前将其化解，也正因如此，身边的人常说在你面前才真正感到被看见。"
    ]
  },
  3: {
    title: "创意人",
    symbol: "缪斯",
    meaning: "创造力与自我表达。你被沟通、艺术所吸引，并乐于为身边的人带来欢乐。",
    strengths: ["极具感召力的沟通者", "思维敏捷", "乐观的眼光", "艺术本能"],
    challenges: ["精力分散于多个项目", "用幽默回避沉重情绪", "情绪起伏较大"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "缪斯能把几乎任何事情变成素材——糟糕的一天化为精彩的故事，一个随机的念头化为值得记录的文字。语言对你来说是轻而易举的事，所以走在这条路上的许多人，往往在毫无预谋的情况下，就站上了舞台、出现在镜头前或拥有了署名。",
      "吸引人很容易，留住人才是难题。你宁愿让对话保持轻松流动，也不愿坐在沉重的情绪里，而一段长久的承诺有时会让你感觉像是把所有其他值得探索的可能都圈了出去。",
      "对你来说，未曾触碰的领域是静默——一种更安静、更深沉的体验层次，而丰富热烈的表达性生活很少为它留出空间。真正支撑你度过艰难时刻的，是你那几乎固执的天赋：总能找到一个还能让自己发笑的版本。"
    ]
  },
  4: {
    title: "建设者",
    symbol: "基石",
    meaning: "稳定与纪律。你珍视勤奋、秩序，以及能够经久不衰的事物。",
    strengths: ["坚韧的工作精神", "压力下可靠稳重", "有条不紊的规划者", "忠于承诺"],
    challenges: ["对流程过于固执", "抗拒突如其来的变化", "容易过度工作至精疲力竭"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "基石默默承担重量，不需要宣告。你在房间里很少是声音最大的那个，却往往是所有人暗暗依赖的那个——因为你遇到挫折时会有条理地应对而非大张旗鼓，然后继续前行。",
      "这种对方法的信任，经年积累，也形成了上限所在。一旦你认定某件事该怎么做，更好的方式往往很难得到你的门。让你可靠的那份纪律，同样容易让你难以接受更新。",
      "你对待人的方式，和你对待一切事情的方式如出一辙：诚实、准时、着眼长远。这或许不是最戏剧化的爱，但这是十年后依然还在的那种——对你而言，这才是全部意义所在。"
    ]
  },
  5: {
    title: "自由灵魂",
    symbol: "风",
    meaning: "自由与变化。你在生活中追寻多样、冒险与随机应变的能力。",
    strengths: ["即兴适应", "充满感染力的好奇心", "面对变化无所畏惧", "技能广泛"],
    challenges: ["承诺让你感到束缚", "躁动，容易感到无聊", "冲动决策"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "风不会在一个方向停留太久。你是在实践中学习的人，而不是先规划好再行动；一件事一旦停止给你带来新东西，你内心的某个部分就已经在扫描下一个值得追寻的目标了。",
      "同样的躁动，让你很容易结交新朋友，却难以长久留住他们。在一段友谊或恋情的初期，你慷慨而令人兴奋，但想要离开的冲动往往在关系刚要深入的时候袭来——留下来，需要你真正刻意地努力。",
      "这条路不会给你无聊。你或许很少确切知道下一步去哪里，但那种未知感对你来说更像是吸引力，而不是障碍。"
    ]
  },
  6: {
    title: "守护者",
    symbol: "炉火",
    meaning: "养育与责任。你以照料他人、建设社群、维系关系和谐为人生导向。",
    strengths: ["天生的照料者", "强烈的正义感", "凝聚社群", "可靠的定海神针"],
    challenges: ["承担过多责任", "以'为你好'为由控制他人", "忽视自身需求"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "炉火仅凭存在便能温暖一个房间。无论站在你面前的是陌生人、挚友还是平日里毫无共同点的人，你对待他们的方式往往如出一辙：耐心、尊重，以及真诚的帮助——这也正是为什么辅导、教育和指导工作往往是主动找上这条路上的人，而非他们主动寻觅。",
      "这份本能延伸到你自己的圈子之外。为某个事业挺身而出，为被忽视的人发声，或只是注意到某人需要帮助——对你而言这不像是慷慨，更像是顺理成章的事。",
      "这条路的代价，是你忘了自己的名字也在清单上。一个习惯于被善待较少的伴侣，会被你的付出深深震撼，但你会心甘情愿地把自己榨干，浇灌周围的每一个人，直到不知不觉才想起也要回头浇灌自己。"
    ]
  },
  7: {
    title: "探寻者",
    symbol: "灯笼",
    meaning: "内省与分析。你向往内在智慧、深入研究，以及探索更深层的真理。",
    strengths: ["敏锐的分析思维", "独处时自在", "专注而深入的钻研", "信任直觉"],
    challenges: ["退缩回避他人", "过度思考决策", "严密守护自己的情感"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "灯笼是用来照路的，而不是用来吸引人群的——你倾向于花更多时间在内心独自翻转一个问题，而不是大声讲出来讨论。让这个习惯变得有用而不仅仅是内向的，是你将严密的分析与通常准确的直觉结合在一起，所以你很少止步于第一个出现的解释。",
      "你愿意按自己的方式深入某个领域，但一套遇到新证据时无法弯曲的规则很快就会让你失去兴趣——无论是宗教教条还是办公室规程都一样。独处对你而言不是欠缺，而是你的思维真正清晰的唯一条件。",
      "这同样的自给自足，在试图靠近你的人眼中显得像疏远。你在认识一个人的早期阶段表现很好——提问、观察——但之后的情感跟进并不像前者那样自然。不过，给你一个真实的问题和一个安静的空间，你能比几乎所有人都坚持得更久。"
    ]
  },
  8: {
    title: "成就者",
    symbol: "天秤",
    meaning: "野心与物质成就。你天生渴望成就、权威与丰盛。",
    strengths: ["战略性野心", "对资源的良好判断", "天然的领导气场", "挫折中的韧性"],
    challenges: ["将自我价值与结果挂钩", "可能将工作置于人情之上", "权力争夺"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "天秤衡量付出与回报，你对自己人生的评分方式也如出一辙——目标越大，真正实现它就越有意义。金钱和地位对你而言并非真正的目的，而更像是一张证明工作已经完成的收据。",
      "被一个你不尊重的人指手画脚，对你来说几乎难以忍受。领导对你来说像呼吸一样自然，所以对权威的反弹几乎是本能，即便顺着走显然代价更小。更需要时间学会的是：每一段关系，包括和上司的关系，都依然建立在给予与接受之上，而不仅仅是你的判断正确。",
      "若不加管理，那股驱动力会转化为一种压力负荷，最终拖慢它本来要推动的攀升。在爱情中，你的出现方式和在其他地方一样：可靠、稳定、提供支撑——更接近一段运作良好的伙伴关系，而不是令人心动的浪漫，但忠诚丝毫不减。"
    ]
  },
  9: {
    title: "人道主义者",
    symbol: "地平线",
    meaning: "人道主义与圆满。你被慈悲、理想主义以及回馈世界的愿望所引领。",
    strengths: ["深刻的同理心", "宏观的理想主义", "慷慨地给予时间与资源", "深远的智慧"],
    challenges: ["难以放手", "殉道者倾向", "对他人自私感到失望"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "地平线是走向它才能抵达的，你那种独特的智慧也是如此——不是借来的哲学，而是真正经历过某些事、并从另一端走出来之后留下的沉淀。人们依赖你，正是出于这个原因，而你往往会接受这份依赖，因为你所知道的确实能帮到人。",
      "一种指向比自身更宏大之物的牵引——无论是灵性的、宗教的，还是强烈的直觉感——往往在这条路的表面之下流淌，与其说是一种习惯，不如说是一种压舱石。当危机中途逻辑耗尽时，通常就是它让你稳住。",
      "任何曾被轻视的人，你都会二话不说地挺身而出。更难的是承认有时候那个人就是你——多年来默默独自承担，让你很少允许别人看见挣扎，而接受他人的回馈，是这个你本已慷慨的循环中更艰难的那一半。"
    ]
  },
  11: {
    title: "大师直觉者",
    symbol: "镜子",
    meaning: "大师数——直觉与启示。强化版的2：灵性洞察力与激励他人的潜能并存。",
    strengths: ["超凡的直觉", "以存在本身激励他人", "看见他人忽略的规律", "有远见的共情力"],
    challenges: ["神经质的能量，易焦虑", "对自己设置不可能的高标准", "对他人情绪感知过于强烈"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "镜子反映通常不可见的东西，这也接近于你的直觉所做的——对人和情境的感知远超普通的直觉，更近乎他人所说的第六感。这份礼物的意义从来不只是拥有它；它生来就是为了服务于你自己以外的人。",
      "承载大师数是一份比外表看起来更沉重的负担，11号也不例外——自我怀疑与一种紧绷、焦虑的能量往往会笼罩这条路，让你真的很难相信自己所感知到的，而不是反复质疑它。这条路上大部分的工作就在于这份信任，而不是感知力本身——那从来都不是问题所在。",
      "你大概相信某种超越日常的事物，即便有组织的宗教从来不是它的形状——更多是关于触及真正的理解，而不是遵循一个剧本。在亲密关系中，你往往在对方开口之前就感知到他们需要什么，这正是为什么人们常常在不明所以的情况下就被你吸引。"
    ]
  },
  22: {
    title: "大师建造者",
    symbol: "蓝图",
    meaning: "大师数——大师建造者。强化版的4：将宏大愿景转化为持久现实的纪律与能力。",
    strengths: ["将愿景转化为结构", "在宏大规模上运作", "严谨的执行力", "务实的理想主义"],
    challenges: ["自我施加的巨大压力", "害怕辜负潜能", "项目范围过度扩张"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "蓝图只有在建成之后才有价值，这也是你倾向于衡量自己的标准——这个数字是最有能力将模糊的梦想变成你真正可以站在其中的东西的。它也确实有分量：感觉像是你被赋予了一份礼物，而你现在欠世界一个用它建造出来的成果，即便弄清楚那是什么要花上数年时间。",
      "让你与其他努力工作者区别开来的，不是付出的程度，而是格局——你很少只是为了爬梯子而爬，你是在朝着一个超越你自身的东西建造。同样的使命感也可能变质为一种强烈的害怕不达标的恐惧，学会把那份恐惧当作燃料燃烧，而不是在它之下冻结，是这份工作的核心。",
      "你既能领导自己，也能带领他人，即便你对逻辑的依赖重到从外面看像是一个生意人。真正落地的，对你来说是具体的：那件事存在了，完成了，在世界上。没有人能比你更严苛地要求你自己。"
    ]
  },
  33: {
    title: "大师导师",
    symbol: "火焰",
    meaning: "大师数——大师导师。强化版的6：养育的本能升华为无私的治愈使命。",
    strengths: ["无私地奉献于他人", "治愈人心、振奋精神的存在", "罕见的情感智慧", "以身作则地领导"],
    challenges: ["极度自我牺牲", "几乎从不寻求帮助", "因承载他人而精疲力竭"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "火焰是整个命盘上最稀有的标记——需要出生日期数字极不寻常的排列才能落于此处，而走到这里的人被称为大师导师：治愈者，他们主要以身作则，引领他人找回通往自己内心的路。",
      "无私几乎贯穿你所做的一切。你不会在等待自己发言时心不在焉地倾听，你提供的那种情感支持在别处很难找到——这也正是为什么身边的人会觉得自己是幸运的。另一面是，同样的先给予的本能，可能让你自己的需求在岁月中被搁置多年。",
      "承载这条路，与其说是礼物，不如说是等重的重担：真实的灵性深度与共情力，伴随着一路上的重重考验。最大的考验是在治愈任何人之前先学会治愈自己——这一课或许需要大半生，但它留给你的自我理解，值得这一路走过的每一里。"
    ]
  }
};
