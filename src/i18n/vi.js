/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:37.175166
+ Revised: 	2026/12/22 10:07:53.298149
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.vi = {
  eyebrowIndex: "Công Cụ Thần Số Học",
  titleIndex: "Con Đường Số Mệnh",
  subtitleIndex: "Nhập ngày sinh để xem vị trí của bạn trên vòng quay.",
  dialCaption: "Khám phá vòng quay đầy đủ →",
  dialAriaLabel: "Xem hướng dẫn vòng quay đầy đủ",
  dobLabel: "Ngày sinh",
  dobClear: "Xóa",
  themeToLight: "Chuyển sang chế độ sáng",
  themeToDark: "Chuyển sang chế độ tối",
  yearFieldLabel: "Năm",
  monthFieldLabel: "Tháng",
  dayFieldLabel: "Ngày",
  openCalendar: "Mở lịch",
  calculateBtn: "Đọc Vòng Quay",
  showWorking: "Hiện cách tính",
  hideWorking: "Ẩn cách tính",
  figuresLabel: "Nhân vật nổi tiếng trên con đường này",
  footerIndex: "Thần số học là một truyền thống biểu tượng, không phải phương pháp khoa học.",

  eyebrowGuide: "Vòng Quay Đầy Đủ",
  titleGuide: "Hướng Dẫn Con Số",
  subtitleGuide: "Mỗi vị trí trên vòng quay, điểm mạnh và bóng tối của nó, cùng những người đã đứng ở đó.",
  backToSetDate: "← Đặt Ngày Của Bạn",
  filterAll: "Tất cả",
  strengthsLabel: "Điểm mạnh",
  challengesLabel: "Thách thức",
  pairsWellWith: "Hợp với",
  footerGuide: "Nhân vật nổi tiếng được quy gán dựa trên ngày sinh theo thần số học, không phải khẳng định khoa học. Ảnh và tiểu sử được tải trực tiếp từ Wikipedia.",

  seeWhoLabel: "Xem ai đang trên con đường này",
  hideFiguresLabel: "Ẩn nhân vật của con đường này",
  readFullProfile: "Đọc hồ sơ đầy đủ",
  hideFullProfile: "Ẩn hồ sơ đầy đủ",
  sameDayBadge: "Cùng Ngày",
  sharedBirthdayTooltip: "Chia sẻ ngày sinh này ({date}) với {names}",

  lookupLabel: "Hoặc tìm một cái tên đã có trên vòng quay",
  lookupPlaceholder: "Nhập tên…",
  lookupBtn: "Tìm Con Đường Của Họ",
  personNotFound: "Chưa có ai tên này trên vòng quay. Hãy kiểm tra chính tả và thử lại.",
  resultForPerson: "Con Đường Đời của {name}",

  tabByDate: "Theo Ngày",
  tabByName: "Theo Tên",

  docTitleIndex: "Máy tính Con Số Đường Đời",
  docTitleGuide: "Hướng dẫn Con Số Đường Đời",
  calendarDialogLabel: "Chọn ngày sinh của bạn",
  pagePrev: "Trang trước",
  pageNext: "Trang sau",
  breakdownSum: "Tổng",
  filterLabel: "Lọc theo số",

  monthNames: ["Tháng Một", "Tháng Hai", "Tháng Ba", "Tháng Tư", "Tháng Năm", "Tháng Sáu", "Tháng Bảy", "Tháng Tám", "Tháng Chín", "Tháng Mười", "Tháng Mười Một", "Tháng Mười Hai"],
  weekdayShort: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]
};

window.I18N.data.vi = {
  1: {
    title: "Nhà Lãnh Đạo",
    symbol: "Tia Lửa",
    meaning: "Độc lập và lãnh đạo. Bạn được thôi thúc tự mình khai phá con đường riêng, chủ động tiến lên và đi tiên phong với những ý tưởng mới.",
    strengths: ["Tự khởi động", "Tư duy sáng tạo", "Quyết đoán dưới áp lực", "Quyền uy tự nhiên"],
    challenges: ["Thiếu kiên nhẫn với nhịp độ của người khác", "Dễ trở nên cứng đầu", "Khó lòng ủy quyền cho người khác"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "Tia Lửa không chờ ai cho phép. Thường là bạn — người đầu tiên giơ tay, đầu tiên nộp bản nháp, đầu tiên bước vào căn phòng xa lạ — không phải vì bạn không biết sợ, mà vì hành động luôn thắng đứng yên mà suy nghĩ xem mình có đang sợ không.",
      "Trong nhóm và trong các mối quan hệ, người ta muốn bạn theo kịp nhịp của họ — và đó chính là phần gai góc nhất trên con đường này. Bạn thà tự quyết định hoàn toàn còn hơn phải thương lượng dài dòng, điều đó giúp bạn tiến nhanh nhưng dễ khiến những người xung quanh cảm thấy họ chỉ là hành khách chứ không phải đồng hành thực sự.",
      "Không có đích đến thực sự ở đây — sự thỏa mãn từ một chiến thắng thường tan biến chỉ vài ngày sau, nhường chỗ cho mục tiêu tiếp theo. Đó không phải là không hài lòng, đó chỉ là cách cỗ máy này vận hành: luôn hướng về phía trước, gần như không bao giờ dừng lại."
    ]
  },
  2: {
    title: "Nhà Ngoại Giao",
    symbol: "Cây Cầu",
    meaning: "Quan hệ đối tác và ngoại giao. Bạn phát triển nhờ sự hợp tác, nhạy cảm với người khác và xây dựng sự hài hòa.",
    strengths: ["Đọc vị bầu không khí tức thì", "Người hòa giải kiên nhẫn", "Trung thành sâu sắc", "Chú ý đến từng chi tiết"],
    challenges: ["Ngại xung đột", "Cho đi quá mức mà quên bản thân", "Thiếu quyết đoán khi một mình"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "Cây Cầu sinh ra để nối liền hai phía, và đó cũng là cách bạn sống — hầu như mọi lựa chọn, từ công việc đến tình bạn, bạn đều cân nhắc xem nó kéo mọi người lại gần nhau hay đẩy họ ra xa. Một mối quan hệ vận hành trơn tru quan trọng với bạn hơn một mối quan hệ thắng lợi.",
      "Sự hao mòn xuất hiện thầm lặng. Bạn sẽ nuốt một lời phàn nàn thay vì liều tạo ra căng thẳng, hoặc để yên một điều xứng đáng đòi hỏi vì cất tiếng yêu cầu có cảm giác như gây chiến. Theo năm tháng, thói quen đó có thể khiến bạn là người cuối cùng trong danh sách những ai được đáp ứng nhu cầu — kể cả danh sách của chính bạn.",
      "Điều cân bằng lại là một thứ ra-đa mà hầu hết mọi người không có: khả năng cảm nhận tâm trạng của cả phòng, hay của một người, trước khi ai đó lên tiếng. Hệ thống cảnh báo sớm đó giúp bạn hóa giải một cuộc xung đột trước khi nó bùng phát, và đó cũng là lý do những người thân thiết với bạn hay nói rằng ở bên bạn họ mới thực sự cảm thấy được nhìn thấy."
    ]
  },
  3: {
    title: "Người Sáng Tạo",
    symbol: "Nàng Thơ",
    meaning: "Sáng tạo và tự biểu đạt. Bạn bị thu hút bởi giao tiếp, nghệ thuật và mang lại niềm vui cho những người xung quanh.",
    strengths: ["Người truyền đạt cuốn hút", "Nhanh trí", "Cái nhìn lạc quan", "Bản năng nghệ thuật"],
    challenges: ["Phân tán sự tập trung vào nhiều dự án", "Dùng sự hài hước để né tránh cảm xúc nặng nề", "Dễ thay đổi tâm trạng"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "Nàng Thơ biến gần như mọi thứ thành chất liệu — một ngày tồi tệ trở thành một câu chuyện hay, một suy nghĩ thoáng qua trở thành một dòng đáng viết. Ngôn từ đến với bạn dễ dàng, đó là lý do vì sao nhiều người trên con đường này rốt cuộc đứng trên sân khấu, trước máy quay hay dưới một bút danh mà không hề có chủ đích từ trước.",
      "Lôi cuốn người khác là phần dễ; giữ họ ở lại mới là phần khó hơn. Bạn thà để cuộc trò chuyện vui vẻ và tiếp tục chuyển động còn hơn phải ngồi chìm trong điều gì đó nặng nề, và một cam kết dài hạn đôi khi có thể bắt đầu cảm giác như đang rào lại tất cả những khả năng khác vẫn còn ở ngoài kia đáng để thử.",
      "Vùng đất chưa khai thác với bạn là sự tĩnh lặng — có một tầng trải nghiệm sâu hơn, trầm lặng hơn mà một cuộc sống biểu đạt sôi động, phong phú hiếm khi dành chỗ cho. Điều thực sự giúp bạn vượt qua những giai đoạn khó khăn là một tài năng thực sự, gần như bướng bỉnh: luôn tìm được phiên bản của mọi chuyện mà bạn vẫn có thể cười về."
    ]
  },
  4: {
    title: "Người Xây Dựng",
    symbol: "Nền Móng",
    meaning: "Sự ổn định và kỷ luật. Bạn coi trọng sự chăm chỉ, trật tự và xây dựng những thứ trường tồn.",
    strengths: ["Đạo đức làm việc bền bỉ", "Đáng tin cậy dưới áp lực", "Lập kế hoạch có phương pháp", "Trung thành với các cam kết"],
    challenges: ["Cứng nhắc về quy trình", "Kháng cự thay đổi đột ngột", "Có thể làm việc quá sức đến kiệt sức"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Nền Móng chịu đựng sức nặng mà không cần thông báo. Bạn hiếm khi là sự hiện diện ồn ào nhất trong phòng, nhưng thường là điều mà mọi người đều âm thầm dựa vào — vì bạn xử lý một thất bại một cách có phương pháp thay vì kịch tính, rồi cứ thế tiếp tục đi.",
      "Niềm tin vào phương pháp đó, được xây dựng qua nhiều năm, cũng là nơi mà giới hạn nằm. Một khi bạn đã quyết định cách làm một việc gì đó, một cách tốt hơn sẽ rất khó lọt qua cửa — kỷ luật giúp bạn đáng tin cậy có thể khiến bạn khó được cập nhật như nhau.",
      "Bạn xuất hiện vì người khác theo cách bạn xuất hiện vì mọi thứ: thành thật, đúng giờ và cho chặng đường dài. Đó hiếm khi là kiểu tình yêu kịch tính nhất, nhưng là kiểu vẫn còn đó mười năm sau — và với bạn, đó mới là toàn bộ ý nghĩa."
    ]
  },
  5: {
    title: "Tâm Hồn Tự Do",
    symbol: "Làn Gió",
    meaning: "Tự do và thay đổi. Bạn tìm kiếm sự đa dạng, phiêu lưu và khả năng thích nghi trong cuộc sống.",
    strengths: ["Thích nghi linh hoạt", "Sự tò mò cuốn hút", "Không sợ thay đổi", "Kỹ năng đa dạng"],
    challenges: ["Cam kết cảm thấy gò bó", "Hay bồn chồn, dễ chán", "Quyết định bốc đồng"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "Làn Gió không ở lâu ở một hướng. Bạn học bằng cách làm chứ không phải bằng cách lên kế hoạch trước, và ngay khi điều gì đó ngừng dạy cho bạn điều mới, một phần trong bạn đã bắt đầu quét tìm thứ tiếp theo đáng để theo đuổi.",
      "Sự bồn chồn đó cũng khiến bạn dễ gặp gỡ người mới nhưng khó giữ họ. Bạn hào phóng và thú vị trong giai đoạn đầu của một tình bạn hay một mối tình, nhưng sức kéo để bước đi có thể ập đến ngay khi mọi thứ sắp trở nên sâu sắc — và ở lại qua điểm đó đòi hỏi một nỗ lực thực sự, có chủ ý từ phía bạn.",
      "Một thứ con đường này sẽ không cho bạn là sự nhàm chán. Bạn có thể hiếm khi biết chính xác mình sắp đi đâu, nhưng sự không biết đó gần hơn với sức hấp dẫn hơn là trở ngại."
    ]
  },
  6: {
    title: "Người Chăm Sóc",
    symbol: "Lò Sưởi",
    meaning: "Nuôi dưỡng và trách nhiệm. Bạn hướng đến việc chăm sóc, xây dựng cộng đồng và hài hòa trong các mối quan hệ.",
    strengths: ["Người chăm sóc tự nhiên", "Ý thức công bằng mạnh mẽ", "Xây dựng cộng đồng", "Điểm tựa đáng tin cậy"],
    challenges: ["Gánh quá nhiều trách nhiệm", "Có thể kiểm soát người khác 'vì lợi ích của họ'", "Bỏ bê nhu cầu của bản thân"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "Lò Sưởi làm ấm một căn phòng chỉ bằng sự hiện diện. Dù ai đứng trước mặt bạn — người lạ, người thân, hay ai đó mà bình thường bạn chẳng có gì chung — đều có xu hướng nhận được sự đối xử như nhau: sự kiên nhẫn, tôn trọng và một lời đề nghị giúp đỡ thực lòng, đó là lý do công việc tư vấn, giảng dạy và hướng dẫn thường tìm đến những người trên con đường này chứ không phải ngược lại.",
      "Bản năng đó vươn ra ngoài vòng tròn của riêng bạn. Đứng ra vì một lý tưởng, bênh vực người bị bỏ qua, hay đơn giản là người nhận ra khi ai đó cần giúp đỡ — với bạn điều đó ít giống lòng hào phóng hơn mà giống là điều hiển nhiên phải làm.",
      "Cái giá phải trả là bạn quên tên mình cũng nằm trong danh sách. Một người bạn đời sẽ thấy sự tận tụy của bạn gần như choáng ngợp nếu họ quen được cho ít hơn, nhưng bạn sẽ vui lòng tự cạn kiệt mình rót vào mọi người xung quanh trước khi nghĩ đến việc rót lại cho chính mình."
    ]
  },
  7: {
    title: "Người Tìm Kiếm",
    symbol: "Chiếc Đèn Lồng",
    meaning: "Nội tâm và phân tích. Bạn bị thu hút bởi trí tuệ nội tại, nghiên cứu và hiểu biết những sự thật sâu xa hơn.",
    strengths: ["Tư duy phân tích sắc bén", "Thoải mái khi ở một mình", "Nghiên cứu sâu và tập trung", "Tin vào trực giác"],
    challenges: ["Rút lui khỏi người khác", "Suy nghĩ quá mức về các quyết định", "Bảo vệ cảm xúc của mình kỹ lưỡng"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "Chiếc Đèn Lồng là để soi đường, không phải để thu hút đám đông — bạn có xu hướng dành nhiều thời gian lật đi lật lại một câu hỏi trong riêng tư hơn là thảo luận lớn tiếng. Điều làm cho thói quen đó hữu ích chứ không chỉ là hướng nội là bạn kết hợp phân tích sâu sắc với trực giác thường đúng, nên bạn hiếm khi chấp nhận giải thích đầu tiên xuất hiện.",
      "Bạn sẵn sàng đi sâu vào một chủ đề theo cách của mình, nhưng một bộ quy tắc không thể uốn cong khi có bằng chứng mới sẽ làm bạn mất hứng nhanh chóng — điều đó đúng với tôn giáo có tổ chức cũng như chính sách văn phòng. Thời gian một mình không phải là thiếu hụt với bạn; đó là điều kiện duy nhất mà suy nghĩ của bạn thực sự trở nên rõ ràng.",
      "Sự tự lập đó trông như khoảng cách đối với những người cố gắng đến gần. Bạn thực sự giỏi ở giai đoạn tò mò ban đầu khi làm quen với ai đó — những câu hỏi, sự chú ý — nhưng bước theo dõi cảm xúc sau đó không đến tự nhiên như vậy. Trao cho bạn một vấn đề thực sự và một căn phòng yên tĩnh để làm việc, và bạn sẽ bền bỉ hơn hầu hết ai còn đang làm điều đó."
    ]
  },
  8: {
    title: "Người Thành Đạt",
    symbol: "Cán Cân",
    meaning: "Tham vọng và thành công vật chất. Bạn có động lực tự nhiên hướng đến thành tích, quyền uy và sự sung túc.",
    strengths: ["Tham vọng chiến lược", "Phán đoán nguồn lực chính xác", "Sự hiện diện lãnh đạo tự nhiên", "Kiên cường trước thất bại"],
    challenges: ["Gắn giá trị bản thân với kết quả", "Có thể ưu tiên công việc hơn con người", "Tranh giành quyền lực"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "Cán Cân cân bằng nỗ lực với kết quả, và bạn có xu hướng đánh giá cuộc sống của mình theo cách tương tự — mục tiêu càng lớn, việc thực sự đạt được nó càng có ý nghĩa. Tiền bạc và địa vị không thực sự là mục tiêu với bạn, mà giống như tờ biên lai chứng minh công việc đã hoàn thành.",
      "Bị một người mà bạn không tôn trọng sai bảo gần như là không thể chịu đựng được. Bạn dẫn dắt tự nhiên như hít thở, nên phản kháng lại quyền lực gần như là tự động với bạn, ngay cả khi thuận theo rõ ràng sẽ tốn ít hơn. Bài học chậm hơn là mọi mối quan hệ, kể cả với sếp, vẫn vận hành dựa trên sự cho và nhận, chứ không chỉ là bạn đúng.",
      "Nếu không kiểm soát được, động lực đó biến thành một gánh nặng căng thẳng cuối cùng làm chậm chính cuộc leo mà nó đang thúc đẩy. Và trong tình yêu, bạn xuất hiện theo cách bạn xuất hiện ở khắp nơi: đáng tin cậy, ổn định, chu cấp — gần hơn với một mối quan hệ đối tác vận hành tốt hơn là một cuộc tình lãng mạn cuốn hút, nhưng không kém trung thành vì điều đó."
    ]
  },
  9: {
    title: "Người Nhân Đạo",
    symbol: "Chân Trời",
    meaning: "Nhân đạo và hoàn thiện. Bạn được dẫn dắt bởi lòng trắc ẩn, chủ nghĩa lý tưởng và mong muốn cống hiến.",
    strengths: ["Sự đồng cảm sâu sắc", "Chủ nghĩa lý tưởng rộng lớn", "Hào phóng với thời gian và nguồn lực", "Quan điểm thấu suốt"],
    challenges: ["Khó buông bỏ", "Xu hướng tử vì đạo", "Thất vọng vì sự ích kỷ của người khác"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "Chân Trời được chinh phục bằng cách bước về phía nó, và trí tuệ đặc biệt của bạn cũng vậy — ít là triết học mượn từ người khác, mà là tinh chất còn lại sau khi thực sự đã trải qua điều gì đó và bước ra ở phía bên kia. Người ta tựa vào bạn chính vì lý do đó, và bạn thường để họ, vì những gì bạn biết thực sự giúp ích.",
      "Một sức kéo về phía điều gì đó lớn hơn bản thân — tâm linh, tôn giáo hay chỉ là một cảm giác trực giác mạnh mẽ — thường chảy phía dưới bề mặt ở đây, ít như một thói quen hơn như một chất ổn định. Khi logic cạn giữa chừng trong khủng hoảng, thường là nó giúp bạn vững lại.",
      "Bạn sẽ xuất hiện vì bất kỳ ai đã bị khiến cảm thấy nhỏ bé, không cần được hỏi hai lần. Điều khó hơn là thừa nhận khi đó là bạn — nhiều năm tự âm thầm gánh chịu có nghĩa là bạn hiếm khi để người khác thấy cuộc đấu tranh, và chấp nhận sự giúp đỡ trở lại là nửa khó hơn của một vòng tròn mà bạn vốn đã hào phóng."
    ]
  },
  11: {
    title: "Bậc Thầy Trực Giác",
    symbol: "Chiếc Gương",
    meaning: "Số Chủ — trực giác và khai sáng. Một số 2 được tăng cường: trực giác tâm linh kết hợp với tiềm năng truyền cảm hứng cho người khác.",
    strengths: ["Trực giác nâng cao", "Truyền cảm hứng qua sự hiện diện", "Nhìn thấy khuôn mẫu người khác bỏ lỡ", "Sự đồng cảm có tầm nhìn"],
    challenges: ["Năng lượng lo lắng, dễ lo âu", "Đặt tiêu chuẩn bất khả thi cho bản thân", "Cảm nhận cảm xúc của người khác quá mạnh mẽ"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "Chiếc Gương phản chiếu những gì thường vô hình, và đó gần như là điều trực giác của bạn làm — một khả năng đọc con người và tình huống vượt xa những cảm giác thông thường, gần hơn với điều người khác có thể gọi là giác quan thứ sáu. Điểm của món quà đó chưa bao giờ chỉ là để có nó; nó sinh ra để được dùng cho ai đó ngoài chính bạn.",
      "Mang một Số Chủ là gánh nặng nặng hơn vẻ ngoài, và 11 cũng không ngoại lệ — sự nghi ngờ bản thân và năng lượng lo lắng, căng thẳng có xu hướng theo bóng con đường này, khiến thực sự khó tin vào những gì bạn đang cảm nhận hơn là hoài nghi về nó. Hầu hết công việc ở đây là niềm tin đó, không phải sự nhạy cảm — thứ mà chưa bao giờ thực sự là vấn đề.",
      "Bạn có lẽ tin vào điều gì đó lớn hơn cuộc sống hàng ngày, ngay cả khi tôn giáo có tổ chức chưa bao giờ là hình dạng phù hợp với bạn — nó thiên về việc đạt được sự hiểu biết thực sự hơn là làm theo một kịch bản. Trong các mối quan hệ gần gũi, bạn thường cảm nhận được điều ai đó cần trước khi họ nói ra, và đó chính xác là lý do người ta thấy mình bị thu hút về phía bạn mà không biết tại sao."
    ]
  },
  22: {
    title: "Bậc Thầy Xây Dựng",
    symbol: "Bản Thiết Kế",
    meaning: "Số Chủ — bậc thầy xây dựng. Một số 4 được tăng cường: kỷ luật để biến những tầm nhìn lớn thành hiện thực lâu dài.",
    strengths: ["Biến tầm nhìn thành cấu trúc", "Vận hành ở quy mô lớn", "Thực thi kỷ luật", "Chủ nghĩa lý tưởng thực tiễn"],
    challenges: ["Áp lực tự áp đặt khổng lồ", "Sợ không đáp ứng được tiềm năng", "Phạm vi dự án quá lớn"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "Bản Thiết Kế chỉ có giá trị khi đã được xây dựng, và đó là tiêu chuẩn bạn thường tự đặt ra — con số có năng lực nhất để biến một giấc mơ mờ nhạt thành thứ bạn thực sự có thể đứng bên trong. Nó cũng mang theo trọng lượng thực sự: có thể cảm giác như bạn đã được trao một món quà mà bạn nợ thế giới điều gì đó được xây bằng nó, ngay cả khi phải mất nhiều năm để tìm ra đó là gì.",
      "Điều phân biệt bạn với những người làm việc chăm chỉ khác không phải là nỗ lực, mà là quy mô — bạn hiếm khi leo thang chỉ để leo, bạn đang xây dựng hướng tới điều gì đó sẽ tồn tại lâu hơn bạn. Cảm giác nghĩa vụ tương tự đó có thể trở thành nỗi sợ sụp đổ sắc bén, và học cách đốt nỗi sợ đó thành nhiên liệu thay vì đóng băng dưới nó là phần cốt lõi của công việc.",
      "Bạn dẫn dắt tốt, cả bản thân lẫn người khác, ngay cả khi bạn dựa vào logic đủ mạnh để trông hoàn toàn cứng nhắc từ bên ngoài. Điều thực sự có ý nghĩa với bạn là cụ thể: thứ đó tồn tại, hoàn thành, trong thế giới. Không ai giữ bạn ở một tiêu chuẩn cao hơn bạn đã tự giữ."
    ]
  },
  33: {
    title: "Bậc Thầy Giảng Dạy",
    symbol: "Ngọn Lửa",
    meaning: "Số Chủ — bậc thầy giảng dạy. Một số 6 được tăng cường: sự nuôi dưỡng nâng lên thành một sứ mệnh chữa lành vô tư.",
    strengths: ["Tận tụy vô tư với người khác", "Sự hiện diện chữa lành, nâng đỡ", "Trí tuệ cảm xúc hiếm có", "Lãnh đạo bằng gương mẫu"],
    challenges: ["Hy sinh bản thân quá mức", "Hiếm khi nhờ giúp đỡ", "Kiệt sức vì gánh chịu người khác"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "Ngọn Lửa là dấu hiệu hiếm gặp nhất trên toàn bộ vòng quay — cần một sự sắp xếp bất thường của các con số ngày sinh để rơi vào đây, và những người đạt được điều đó được gọi là Bậc Thầy Giảng Dạy: những người chữa lành dẫn đường cho người khác tìm lại trái tim của chính họ, chủ yếu bằng gương mẫu.",
      "Sự vô tư gần như thấm qua mọi thứ bạn làm. Bạn lắng nghe mà không đợi đến lượt mình nói, và bạn cung cấp một loại hỗ trợ cảm xúc thực sự khó tìm thấy ở nơi khác — đó chính xác là lý do tại sao những người gần bạn coi mình là may mắn. Mặt kia là bản năng trao đi trước có thể khiến nhu cầu của bạn ngồi không được chăm sóc trong nhiều năm.",
      "Mang con đường này nặng bằng với là món quà: chiều sâu tâm linh và sự đồng cảm thực sự, kết hợp với một loạt thử thách khó khăn trên đường. Thử thách lớn nhất là học cách chữa lành bản thân trước khi có thể làm bất kỳ sự chữa lành nào thực sự tốt cho người khác — một bài học có thể mất hầu hết một cuộc đời, nhưng sự tự hiểu biết mà nó để lại cho bạn xứng đáng với mọi dặm đường."
    ]
  }
};
