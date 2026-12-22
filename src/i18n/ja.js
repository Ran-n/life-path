/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.756043
+ Revised: 	2026/12/22 10:07:52.684119
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.ja = {
  eyebrowIndex: "数秘術ガイド",
  titleIndex: "ライフパス",
  subtitleIndex: "生年月日を入力して、ダイヤル上の位置を確認しましょう。",
  dialCaption: "ダイヤル全体を見る →",
  dialAriaLabel: "ダイヤル完全ガイドを見る",
  dobLabel: "生年月日",
  dobClear: "クリア",
  themeToLight: "ライトモードに切り替え",
  themeToDark: "ダークモードに切り替え",
  yearFieldLabel: "年",
  monthFieldLabel: "月",
  dayFieldLabel: "日",
  openCalendar: "カレンダーを開く",
  calculateBtn: "ダイヤルを読む",
  showWorking: "計算過程を表示",
  hideWorking: "計算過程を非表示",
  figuresLabel: "このパスの著名人",
  footerIndex: "数秘術は象徴的な伝統であり、科学的手法ではありません。",

  eyebrowGuide: "ダイヤル全体",
  titleGuide: "数字ガイド",
  subtitleGuide: "ダイヤル上のすべての位置、その強みと影、そしてそこに立ってきた人々。",
  backToSetDate: "← 日付を設定する",
  filterAll: "すべて",
  strengthsLabel: "強み",
  challengesLabel: "課題",
  pairsWellWith: "相性の良い数字",
  footerGuide: "著名人の帰属は生年月日に基づく数秘術的な計算によるものであり、科学的根拠ではありません。写真と略歴はWikipediaからリアルタイムで取得されます。",

  seeWhoLabel: "このパスの人物を見る",
  hideFiguresLabel: "このパスの人物を隠す",
  readFullProfile: "プロフィール全文を読む",
  hideFullProfile: "プロフィール全文を閉じる",
  sameDayBadge: "同じ日",
  sharedBirthdayTooltip: "{names}とこの誕生日（{date}）を共有",

  lookupLabel: "またはダイヤルに既にある名前を探す",
  lookupPlaceholder: "名前を入力…",
  lookupBtn: "その人のパスを見る",
  personNotFound: "その名前はまだダイヤルにありません。スペルを確認してもう一度お試しください。",
  resultForPerson: "{name}のライフパス",

  tabByDate: "日付で",
  tabByName: "名前で",

  docTitleIndex: "ライフパスナンバー計算",
  docTitleGuide: "ライフパスナンバーガイド",
  calendarDialogLabel: "生年月日を選択",
  pagePrev: "前のページ",
  pageNext: "次のページ",
  breakdownSum: "合計",
  filterLabel: "数字で絞り込む",

  monthNames: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  weekdayShort: ["日", "月", "火", "水", "木", "金", "土"]
};

window.I18N.data.ja = {
  1: {
    title: "リーダー",
    symbol: "火花",
    meaning: "独立心とリーダーシップ。自分の道を切り開き、率先して行動し、新しいアイデアの先駆者となることに駆り立てられる。",
    strengths: ["自発的に動く", "独創的な思考", "プレッシャー下での決断力", "生まれ持った威圧感"],
    challenges: ["他者のペースへの苛立ち", "頑固さに転じやすい", "権限委譲が苦手"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "火花は許可を待たない。最初に手を挙げ、最初に下書きを提出し、最初に見知らぬ部屋へ踏み込むのはたいていあなただ——恐れを知らないからではなく、恐れているかどうか考えながら立ち止まるより、動くほうがずっといいとわかっているから。",
      "チームや人間関係は、他者のペースに合わせることをあなたに求める。それがこのパスでもっとも摩擦を生む部分だ。交渉するより自分で決断したい性分は、素早く前進させてくれる一方で、周りの人たちを副操縦士ではなく乗客のように感じさせてしまうことがある。",
      "ここに本当のゴールラインはない——ひとつの勝利から得られる満足感は数日以内に消え、次の目標に取って代わられる。これは不満ではなく、このエンジンの仕組みだ。常に前を向き、ほとんどアイドリングしない。"
    ]
  },
  2: {
    title: "外交官",
    symbol: "橋",
    meaning: "パートナーシップと外交。協力すること、他者への思いやり、そして調和を築くことのなかに自分の力を発揮する。",
    strengths: ["場の空気を瞬時に読む", "忍耐強い調停者", "深い誠実さ", "細部への気配り"],
    challenges: ["対立を避ける", "自分を犠牲にして与えすぎる", "一人のときに優柔不断になる"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "橋は二つの側をつなぐために存在し、あなたもそうやって生きている——仕事から友情まで、ほぼすべての選択を「人を近づけるか遠ざけるか」という尺度で測る。うまく機能するパートナーシップは、勝てるパートナーシップより大切だ。",
      "疲弊は静かに訪れる。緊張を招くリスクより不満を飲み込み、正当な要求を口にしないまま終わらせる——それが言い争いを始めるように感じられるから。長年その習慣を続けると、ニーズが最後に満たされる人間になってしまうことがある。自分のリストの中でも。",
      "バランスを取っているのは、ほとんどの人が持ち合わせていないレーダーだ。誰かが口を開く前に、その場の空気や人の気持ちを感じ取る力。この早期警戒システムのおかげで、争いが始まる前に鎮めることができる。あなたの近くにいる人が「本当に見てもらえている」と感じる理由もここにある。"
    ]
  },
  3: {
    title: "クリエイター",
    symbol: "ミューズ",
    meaning: "創造力と自己表現。コミュニケーション、芸術、そして周囲の人々に喜びをもたらすことに引き寄せられる。",
    strengths: ["魅力的なコミュニケーター", "鋭いウィット", "楽観的な視点", "芸術的な直感"],
    challenges: ["集中が複数のプロジェクトに分散する", "重い感情をユーモアでかわす", "気分の波が激しい"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "ミューズはほとんどあらゆるものを素材に変える——最悪の一日はいい話になり、ふと浮かんだ考えは書き留める価値のある言葉になる。言葉はあなたに自然に流れてくるから、このパスにいる多くの人が、特に計画していないのにステージ上に、カメラの前に、あるいは署名入りの記事を持つことになる。",
      "人を引きつけるのは簡単な部分だ。近くに引き止めるほうが難しい。会話を楽しく流れるように保ちたいあなたは、重いものの中に座り続けることを避ける。長い付き合いは、まだ試す価値のあるほかの可能性を全部柵で囲んでしまうように感じ始めることがある。",
      "あなたにとっての未開の領域は静寂だ——表現豊かで詰め込まれた生活は、より静かで内省的な体験の層にほとんど余地を残さない。代わりに荒れた時期を乗り越えさせるのは、ほとんど頑固とも言えるある才能だ：それでも笑える出来事のバージョンを見つける力。"
    ]
  },
  4: {
    title: "建設者",
    symbol: "礎石",
    meaning: "安定と規律。努力、秩序、そして長続きするものを築くことに価値を置く。",
    strengths: ["妥協しない仕事への姿勢", "プレッシャー下での安定感", "計画性のある方法論", "約束への誠実さ"],
    challenges: ["プロセスへの固執", "急な変化への抵抗", "疲弊するまで働き続けてしまう"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "礎石は重さを支える。それをわざわざ告げる必要はない。あなたは部屋で一番声が大きい存在ではないことが多いが、しばしば他の全員が静かに頼りにしている人間だ——なぜなら挫折に対して大げさにではなく、方法論的に向き合い、そのまま進み続けるから。",
      "長年にわたって培われた方法への信頼が、同時に天井の位置でもある。ひとつのことがどうあるべきかを決めてしまうと、より良い方法がドアを通るのは難しくなる——あなたを信頼できる人物にしているその規律が、更新しにくい人物にもしてしまう。",
      "人への向き合い方は、すべてへの向き合い方と同じだ：誠実に、時間どおりに、長い目で。これはもっとも劇的な種類の愛ではないかもしれないが、十年後もまだそこにある種類の愛だ。あなたにとって、それがすべての意味だ。"
    ]
  },
  5: {
    title: "自由の魂",
    symbol: "風",
    meaning: "自由と変化。人生に多様性、冒険、そして柔軟性を求める。",
    strengths: ["素早く適応する", "人を惹きつける好奇心", "変化を恐れない", "幅広いスキル"],
    challenges: ["コミットメントが縛りに感じる", "落ち着きがなく、すぐ飽きる", "衝動的な決断"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "風は一方向に長く留まらない。まず計画を立ててからではなく、やりながら学ぶ。何かが新しいことを教えてくれなくなった瞬間、心の一部はすでに次に追う価値のあるものを探し始めている。",
      "同じ落ち着きのなさが、新しい人との出会いを容易にし、関係を維持することを難しくする。友情やロマンスの初期には気前よく充実しているが、深まりかけたまさにそのとき離れたい衝動が来ることがある——そこを過ぎても留まるには、意識的な努力が本当に必要だ。",
      "このパスが与えないものがひとつある——退屈だ。次にどこへ向かうか正確にわかることは滅多にないが、そのわからなさは障害よりも魅力に近い。"
    ]
  },
  6: {
    title: "養育者",
    symbol: "炉辺",
    meaning: "養育と責任感。他者の世話をすること、コミュニティを作ること、そして関係の中の調和を目指す。",
    strengths: ["生まれ持った世話好き", "強い正義感", "コミュニティを育む", "頼りになる存在"],
    challenges: ["責任を抱え込みすぎる", "「あなたのため」という名の過干渉", "自分のニーズを後回しにする"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "炉辺はそこにいるだけで部屋を温める。目の前にいる人が誰であれ——見知らぬ人、親友、普段は接点のない人——だいたい同じ扱いをされる：忍耐、敬意、そして本物の助けの申し出。だからカウンセリング、教育、メンタリングがこのパスにいる人々のもとへ自ずとやってくる。",
      "その本能はあなた自身の輪の外にも及ぶ。ある大義のために立ち上がること、見過ごされている誰かの味方をすること、誰かが助けを必要としているとただ気づくこと——それはあなたにとって寛大さというより、当然のことのように感じられる。",
      "それが代償を払う部分は、自分の名前もそのリストにあることを忘れることだ。あなたの献身は、もっと少ないものに慣れているパートナーには驚きだろう。でもあなたは、自分に少し注ぎ直すことを思い出す前に、周りのみんなへ注ぎ続けて自分を空っぽにしてしまう。"
    ]
  },
  7: {
    title: "探求者",
    symbol: "ランタン",
    meaning: "内省と分析。内なる知恵、探求、そしてより深い真実の理解に引き寄せられる。",
    strengths: ["鋭い分析的思考", "一人でも平気", "深く集中した探究", "直感を信じる"],
    challenges: ["他者から距離を置く", "決断を考えすぎる", "感情を固く守る"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "ランタンは人を集めるためではなく、道を照らすためにある——あなたは問いを声に出して話し合うより、一人で心の中でじっくり転がすことに多くの時間を使う。この習慣を単なる内向きではなく有用なものにしているのは、厳密な分析と大抵は正しい直感を組み合わせることだ。だから最初に出てきた説明で満足することはほとんどない。",
      "自分のペースで深くある分野に潜り込める一方、新しい証拠が出ても曲がれない規則集はすぐに興味を失わせる——宗教的な教義でもオフィスの方針でも同じだ。一人の時間はあなたにとって不足ではなく、思考が本当にクリアになる唯一の状態だ。",
      "その自立心は、近づこうとする人には距離感として映る。誰かを知り始める初期段階は得意だ——質問すること、観察すること——でもその後の感情的なフォローアップは同じようには自然に来ない。それでも、本当の問題と静かな部屋を与えてくれれば、ほとんどの人より長く粘り続ける。"
    ]
  },
  8: {
    title: "達成者",
    symbol: "天秤",
    meaning: "野心と物質的成功。達成、権威、そして豊かさへの生まれ持った意欲がある。",
    strengths: ["戦略的な野心", "リソースへの確かな判断力", "自然なリーダーシップ", "逆境への粘り強さ"],
    challenges: ["自己評価を結果に結びつける", "人より仕事を優先しがち", "権力争い"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "天秤は努力と結果を秤にかける。あなたも自分の人生を同じように評価する——目標が大きいほど、実際に達成することに意味がある。お金と地位は本当の目的ではなく、仕事が成し遂げられた証明書のようなものだ。",
      "尊敬していない人に指図されることはほぼ耐えられない。リードすることはあなたにとって呼吸と同じくらい自然だから、権威に対して反発するのはほぼ自動的だ——従うほうがどう見てもコストが低い場合でも。時間をかけて学ぶ教訓は、上司を含むすべての関係がまだ与え合いの上で成立しているということだ。あなたの読みが正しいというだけではない。",
      "管理されなければ、その駆動力はやがて追い上げを遅らせるストレスの重荷になる。愛においてはどこにいても同じように現れる：信頼でき、安定していて、支えになる——華やかなロマンスより、うまく機能するパートナーシップに近い。でも誠実さは少しも劣らない。"
    ]
  },
  9: {
    title: "ヒューマニスト",
    symbol: "地平線",
    meaning: "人道主義と完成。思いやり、理想主義、そして還元したいという思いに導かれる。",
    strengths: ["深い共感力", "大きな理想主義", "時間と資源への気前の良さ", "成熟した洞察"],
    challenges: ["手放すのが難しい", "殉教者的傾向", "他者の利己心に失望する"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "地平線はそこへ歩いて初めて届く。あなたの固有の知恵も同じだ——借り物の哲学ではなく、実際に何かを経験して反対側から出てきた後に残る沈殿物。人々がそのためにあなたに寄りかかる。そしてあなたはたいていそれを受け入れる。なぜなら知っていることが本当に助けになるから。",
      "自分より大きな何か——精神的、宗教的、あるいはただ強い直感——への引力が、このパスの表面下でよく流れている。習慣というより、安定のための重りとして。危機の途中で論理が尽きたとき、大抵それがあなたを支える。",
      "小さく扱われてきた人のために、二度言わなくても立ち上がる。難しいのは、それが自分自身である場合を認めることだ——自分の重さを長年静かに運んできたということは、苦しみを見せることがほとんどなかったということだ。助けを受け取ることは、あなたがすでに寛大に行っているそのサイクルの、難しいほうの半分だ。"
    ]
  },
  11: {
    title: "マスター直観者",
    symbol: "鏡",
    meaning: "マスターナンバー——直観と啓示。強化された2：霊的洞察力と他者を鼓舞する可能性を兼ね備える。",
    strengths: ["高められた直観力", "存在そのもので人を鼓舞する", "他者が見逃すパターンを見抜く", "ビジョナリーな共感力"],
    challenges: ["神経質なエネルギー、不安になりやすい", "不可能なほど高い基準を設ける", "他者の感情を強く感じすぎる"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "鏡は通常見えないものを映し出す。あなたの直観もほぼそれをする——人や状況への読みは普通の勘をはるかに超え、他者が第六感と呼ぶものに近い。その才能の意味は、ただ持っているだけではなかった。自分以外の誰かのために使うために与えられた。",
      "マスターナンバーを持つことは見た目より重い荷だ。11も例外ではない——自己不信と張り詰めた不安なエネルギーがこのパスを覆いがちで、感じ取っていることを信じるより疑うほうが本当に難しくなる。ここでの仕事の大部分はその信頼を育てることだ。もともと疑問視されていなかった感受性ではなく。",
      "組織化された宗教が自分にとってのかたちではなかったとしても、日常を超えた何かをおそらく信じている——脚本に従うことより、本当の理解に到達することに近い。親密な関係では、相手が言葉にする前に必要としていることを感じ取ることが多い。理由がわからないまま人が引き寄せられるのは、まさにそのためだ。"
    ]
  },
  22: {
    title: "マスタービルダー",
    symbol: "設計図",
    meaning: "マスターナンバー——マスタービルダー。強化された4：大きなビジョンを永続する現実に変える規律。",
    strengths: ["ビジョンを構造に変える", "大きなスケールで動く", "規律ある実行力", "実践的な理想主義"],
    challenges: ["自分に課す重い重圧", "潜在力に応えられないことへの恐れ", "スコープの広げすぎ"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "設計図は建てられて初めて価値を持つ。それがあなたが自分に課す基準だ——漠然とした夢を、実際に中に立てるものに変える能力が最も高い数字。それには本当の重さもある：与えられた才能で世界のために何かを作る義務を感じることがある。それが何かを解明するのに何年かかっても。",
      "他の働き者と違うのは努力ではなくスケールだ——ただ梯子を登るために登ることはほとんどない。自分を超えて続くものを作っている。同じ義務感は、期待に応えられないことへの強い恐れに変わることがある。その恐れを麻痺の原因ではなく燃料として燃やすことを学ぶのが、仕事の大部分だ。",
      "自分自身も他の人も、よくリードする。論理への信頼は外から見るとビジネスライクに見えるほどだけれど。実際に腑に落ちるのは具体的なもの：そのものが存在し、完成し、世界にある。あなた自身がすでに自分に課している基準より高いものを、誰も課せない。"
    ]
  },
  33: {
    title: "マスターティーチャー",
    symbol: "炎",
    meaning: "マスターナンバー——マスターティーチャー。強化された6：養育の心が無私の癒しの使命へと高められた。",
    strengths: ["他者への無私の献身", "癒しと高揚をもたらす存在", "稀有な感情的知恵", "模範によるリード"],
    challenges: ["極度の自己犠牲", "ほとんど助けを求めない", "他者を支えることで燃え尽きる"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "炎はダイヤル全体でもっとも稀なしるしだ——ここに落ちるには生年月日の数字が異例の並びにならなければならない。ここにいる人はマスターティーチャーと呼ばれる：他者が自分の心への道を取り戻す手助けをする癒し手たち、主に生き方によって。",
      "無私があなたのすることのほぼすべてを流れている。自分の番を待ちながら上の空で聞くのではなく、本当に耳を傾ける。他ではなかなか見つからない種類の感情的サポートを提供する——だからこそ近くにいる人たちは自分を幸運だと思う。裏返せば、同じ「まず与える」本能があなた自身のニーズを何年も放置することになりうる。",
      "このパスを持つことは、贈り物であると同時に同じくらいの重さだ：真の霊的深みと共感力、そして途上の数々の試練。最大の試練は、他者を癒す前にまず自分自身を癒すことを学ぶことだ——その教訓は一生の大半をかけることもあるが、残してくれる自己理解は、その道の一里一里すべてに値する。"
    ]
  }
};
