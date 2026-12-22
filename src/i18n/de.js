/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.239319
+ Revised: 	2026/12/22 10:07:51.792938
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.de = {
  eyebrowIndex: "Ein Numerologie-Instrument",
  titleIndex: "Lebenspfad",
  subtitleIndex: "Gib dein Geburtsdatum ein, um deinen Platz auf dem Zifferblatt zu sehen.",
  dialCaption: "Das vollständige Zifferblatt erkunden →",
  dialAriaLabel: "Den vollständigen Zifferblatt-Leitfaden anzeigen",
  dobLabel: "Geburtsdatum",
  dobClear: "Löschen",
  themeToLight: "Zum hellen Modus wechseln",
  themeToDark: "Zum dunklen Modus wechseln",
  yearFieldLabel: "Jahr",
  monthFieldLabel: "Monat",
  dayFieldLabel: "Tag",
  openCalendar: "Kalender öffnen",
  calculateBtn: "Zifferblatt lesen",
  showWorking: "Rechenweg anzeigen",
  hideWorking: "Rechenweg ausblenden",
  figuresLabel: "Bekannte Persönlichkeiten auf diesem Pfad",
  footerIndex: "Numerologie ist eine symbolische Tradition, keine wissenschaftliche Methode.",

  eyebrowGuide: "Das vollständige Zifferblatt",
  titleGuide: "Zahlen-Leitfaden",
  subtitleGuide: "Jede Position auf dem Zifferblatt, ihre Stärken und Schatten, und wer dort stand.",
  backToSetDate: "← Datum festlegen",
  filterAll: "Alle",
  strengthsLabel: "Stärken",
  challengesLabel: "Herausforderungen",
  pairsWellWith: "Harmoniert mit",
  footerGuide: "Bekannte Persönlichkeiten sind numerologische Zuordnungen nach Geburtsdatum, keine wissenschaftlichen Aussagen. Fotos und Biografien werden live von Wikipedia geladen.",

  seeWhoLabel: "Persönlichkeiten auf diesem Pfad",
  hideFiguresLabel: "Persönlichkeiten ausblenden",
  readFullProfile: "Vollständiges Profil lesen",
  hideFullProfile: "Vollständiges Profil ausblenden",
  sameDayBadge: "Gleicher Tag",
  sharedBirthdayTooltip: "Teilt diesen Geburtstag ({date}) mit {names}",

  lookupLabel: "Oder suche einen Namen, der schon auf dem Zifferblatt steht",
  lookupPlaceholder: "Namen eingeben…",
  lookupBtn: "Pfad Finden",
  personNotFound: "Niemand mit diesem Namen ist bisher auf dem Zifferblatt. Prüfe die Schreibweise und versuche es erneut.",
  resultForPerson: "{name}s Lebenspfad",

  tabByDate: "Nach Datum",
  tabByName: "Nach Name",

  docTitleIndex: "Lebenspfad-Zahl berechnen",
  docTitleGuide: "Leitfaden zu den Lebenspfad-Zahlen",
  calendarDialogLabel: "Geburtsdatum wählen",
  pagePrev: "Vorherige Seite",
  pageNext: "Nächste Seite",
  breakdownSum: "Summe",
  filterLabel: "Nach Zahl filtern",

  monthNames: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  weekdayShort: ["S", "M", "D", "M", "D", "F", "S"]
};

window.I18N.data.de = {
  1: {
    title: "Der Anführer",
    symbol: "Der Funke",
    meaning: "Unabhängigkeit und Führung. Du bist angetrieben, deinen eigenen Weg zu gehen, Initiative zu ergreifen und neue Ideen zu erschließen.",
    strengths: ["Eigeninitiative", "Originelles Denken", "Entschlusskraft unter Druck", "Natürliche Autorität"],
    challenges: ["Ungeduld mit dem Tempo anderer", "Kann in Sturheit kippen", "Schwierigkeiten beim Delegieren"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "Der Funke wartet nicht auf Erlaubnis. Meistens bist du derjenige, der zuerst die Hand hebt, den ersten Entwurf einreicht oder als erster einen unbekannten Raum betritt — nicht weil du keine Angst hast, sondern weil Handeln besser ist als stillzustehen, während du noch überlegst, ob du Angst haben solltest.",
      "Teams und Beziehungen verlangen von dir, dein Tempo an das anderer anzupassen — das ist der Teil dieses Pfades, der reibt. Du übernimmst lieber alleine eine Entscheidung, als sie auszuhandeln. Das bringt dir schnell viel Boden, kann aber dazu führen, dass sich die Menschen um dich herum eher wie Passagiere denn wie Mitpiloten fühlen.",
      "Es gibt hier keine wirkliche Ziellinie — die Befriedigung eines Erfolgs verflüchtigt sich meist innerhalb weniger Tage und wird durch das nächste Ziel ersetzt. Das ist keine Unzufriedenheit, so ist der Motor eben gebaut: immer nach vorne gerichtet, selten im Leerlauf."
    ]
  },
  2: {
    title: "Der Diplomat",
    symbol: "Die Brücke",
    meaning: "Partnerschaft und Diplomatie. Du gedeiht durch Zusammenarbeit, Einfühlungsvermögen und das Schaffen von Harmonie.",
    strengths: ["Liest Stimmungen sofort", "Geduldiger Vermittler", "Tiefe Loyalität", "Aufmerksamkeit für Details"],
    challenges: ["Konfliktscheu", "Gibt sich selbst zu viel", "Unentschlossen alleine"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "Die Brücke verbindet zwei Seiten — so lebst du auch. Fast jede Entscheidung, von einem Job bis zu einer Freundschaft, misst du daran, ob sie Menschen einander näherbringt oder auseinandertreibt. Eine Partnerschaft, die reibungslos läuft, bedeutet dir mehr als eine, die gewinnt.",
      "Die Abnutzung zeigt sich leise. Du schluckst lieber eine Beschwerde herunter, als eine Spannung zu riskieren, oder lässt einen berechtigten Wunsch unausgesprochen, weil ihn zu äußern sich anfühlt wie Streit zu suchen. Über Jahre kann das dazu führen, dass du der letzte auf der Liste bist, dessen Bedürfnisse erfüllt werden — einschließlich deiner eigenen.",
      "Was das ausgleicht, ist ein Radar, den die meisten Menschen nicht haben: die Fähigkeit, die Stimmung in einem Raum oder bei einer Person zu spüren, bevor jemand ein Wort sagt. Dieses Frühwarnsystem ermöglicht es dir, einen Streit zu entschärfen, bevor er beginnt — und genau deshalb sagen Menschen, die dir nahestehen, oft, dass sie sich von dir wirklich gesehen fühlen."
    ]
  },
  3: {
    title: "Der Kreative",
    symbol: "Die Muse",
    meaning: "Kreativität und Selbstausdruck. Du bist von Kommunikation, Kunst und dem Wunsch angezogen, anderen Freude zu bringen.",
    strengths: ["Magnetische Ausdruckskraft", "Schlagfertiger Witz", "Optimistische Haltung", "Künstlerischer Instinkt"],
    challenges: ["Verteilt Fokus auf zu viele Projekte", "Weicht schwierigen Emotionen mit Humor aus", "Neigt zu Stimmungsschwankungen"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "Die Muse macht aus fast allem Material — ein schlechter Tag wird zur guten Geschichte, ein flüchtiger Gedanke zur Bildunterschrift, die es wert ist, aufgeschrieben zu werden. Worte kommen dir leicht, weshalb so viele Menschen auf diesem Pfad auf einer Bühne, vor einer Kamera oder mit einer Kolumne landen, ohne das je geplant zu haben.",
      "Menschen anzuziehen ist das Einfache; sie nah zu halten ist das Schwerere. Du hältst ein Gespräch lieber leicht und in Bewegung, als dich in etwas Schweres hineinzusetzen, und eine lange Verpflichtung kann sich anfühlen, als würde sie jede andere Möglichkeit abzäunen, die es da draußen noch zu erkunden gäbe.",
      "Das unerkundete Terrain für dich ist die Stille — in einem vollen, ausdrucksstarken Leben findet eine ruhigere, suchendere Erfahrungsschicht selten Platz. Was dich stattdessen durch schwierige Phasen trägt, ist ein echtes, fast hartnäckiges Talent dafür, die Version der Ereignisse zu finden, über die du noch lachen kannst."
    ]
  },
  4: {
    title: "Der Erbauer",
    symbol: "Das Fundament",
    meaning: "Stabilität und Disziplin. Du schätzt harte Arbeit, Ordnung und das Erschaffen von Dingen, die Bestand haben.",
    strengths: ["Unermüdliche Arbeitsmoral", "Zuverlässig unter Druck", "Methodischer Planer", "Treu seinen Verpflichtungen"],
    challenges: ["Starr in Bezug auf Prozesse", "Widersetzt sich plötzlichen Veränderungen", "Kann sich in Arbeit erschöpfen"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Das Fundament trägt Gewicht, ohne es ankündigen zu müssen. Du bist selten die lauteste Stimme in einem Raum, aber oft das Einzige, worauf alle anderen still vertrauen — weil du mit Rückschlägen methodisch statt dramatisch umgehst und dann einfach weitermachst.",
      "Dieses Vertrauen in die Methode, das über Jahre aufgebaut wurde, ist auch die Stelle, an der die Decke sitzt. Wenn du einmal entschieden hast, wie etwas gemacht werden soll, hat ein besserer Weg es schwer, durch die Tür zu kommen — die Disziplin, die dich zuverlässig macht, kann dich ebenso leicht schwer aktualisierbar machen.",
      "Du bist für Menschen da, wie du für alles da bist: ehrlich, pünktlich und auf die lange Sicht. Das ist selten die dramatischste Form der Zuneigung, aber es ist die Art, die zehn Jahre später noch steht — und für dich ist das der eigentliche Punkt."
    ]
  },
  5: {
    title: "Der Freigeist",
    symbol: "Der Wind",
    meaning: "Freiheit und Wandel. Du suchst Abwechslung, Abenteuer und Anpassungsfähigkeit im Leben.",
    strengths: ["Passt sich im Handumdrehen an", "Magnetische Neugier", "Furchtlos gegenüber Veränderungen", "Breites Fähigkeitsspektrum"],
    challenges: ["Bindung fühlt sich einengend an", "Rastlos, leicht gelangweilt", "Impulsive Entscheidungen"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "Der Wind hält nicht lange in eine Richtung. Du lernst durch Tun statt durch vorheriges Planen, und sobald etwas aufhört, dir etwas Neues beizubringen, scannt ein Teil von dir bereits nach dem nächsten Ding, das es wert ist, verfolgt zu werden.",
      "Dieselbe Rastlosigkeit macht es einfach, neue Menschen kennenzulernen, und schwer, sie zu halten. Du bist großzügig und aufregend in der Anfangsphase einer Freundschaft oder Romanze, aber der Drang, weiterzuziehen, kann genau dann einsetzen, wenn es tiefer werden sollte — und über diesen Punkt hinaus zu bleiben, erfordert echte, bewusste Anstrengung.",
      "Eines wird dir dieser Pfad nicht bieten: Langeweile. Du weißt vielleicht selten genau, wohin es als nächstes geht, aber das Nicht-Wissen ist eher der Reiz als das Hindernis."
    ]
  },
  6: {
    title: "Der Fürsorger",
    symbol: "Der Herd",
    meaning: "Fürsorge und Verantwortung. Du bist auf Pflege, Gemeinschaft und Harmonie in Beziehungen ausgerichtet.",
    strengths: ["Geborener Fürsorger", "Ausgeprägtes Gerechtigkeitsgefühl", "Baut Gemeinschaft auf", "Verlässlicher Anker"],
    challenges: ["Übernimmt zu viel Verantwortung", "Kann bevormundend sein 'zu deren Besten'", "Vernachlässigt eigene Bedürfnisse"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "Der Herd wärmt einen Raum allein durch seine Anwesenheit. Wer auch immer vor dir steht — ein Fremder, ein enger Freund, jemand, mit dem du normalerweise wenig gemeinsam hättest — bekommt von dir dieselbe Behandlung: Geduld, Respekt und ein echtes Hilfsangebot. Deshalb finden Beratung, Lehren und Mentoring die Menschen auf diesem Pfad oft, anstatt umgekehrt.",
      "Dieser Instinkt reicht über deinen eigenen Kreis hinaus. Für eine Sache einzustehen, jemanden zu unterstützen, der übersehen wird, oder einfach derjenige zu sein, dem auffällt, wenn jemand Hilfe braucht — das fühlt sich für dich weniger wie Großzügigkeit an und mehr wie das Selbstverständliche.",
      "Was dich das kostet, ist, den eigenen Namen auf der Liste zu vergessen. Ein Partner wird deine Hingabe fast erschütternd finden, wenn er weniger gewohnt ist — aber du gibst dir selbst bereitwillig bis zur Erschöpfung aus, bevor es dir einfällt, auch etwas an dich selbst zurückzugeben."
    ]
  },
  7: {
    title: "Der Sucher",
    symbol: "Die Laterne",
    meaning: "Introspektion und Analyse. Du bist von innerer Weisheit, Forschung und dem Verständnis tieferer Wahrheiten angezogen.",
    strengths: ["Scharfer analytischer Verstand", "Wohlfühlt sich alleine", "Tiefes, fokussiertes Studium", "Vertraut der Intuition"],
    challenges: ["Zieht sich von anderen zurück", "Überdenkt Entscheidungen", "Hütet Emotionen sorgfältig"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "Die Laterne dient dem Sehen, nicht der Menge — du neigst dazu, eine Frage länger im Stillen zu durchdenken, als sie laut zu besprechen. Was diese Gewohnheit nützlich statt nur introvertiert macht, ist die Verbindung harter Analyse mit einem Bauchgefühl, das meistens stimmt, sodass du dich selten mit der ersten Erklärung zufriedengibst, die auftaucht.",
      "Du vertiefst dich gerne in ein Thema zu deinen eigenen Bedingungen, aber ein Regelwerk, das bei neuen Belegen nicht nachgeben kann, verliert dich schnell — das gilt für institutionelle Religion genauso wie für Büropolitik. Zeit alleine ist kein Defizit für dich; es ist die einzige Bedingung, unter der dein Denken wirklich klar wird.",
      "Diese Selbstständigkeit wirkt auf Menschen, die dir näherkommen wollen, wie Distanz. Du bist gut in der anfänglichen Neugier des Kennenlernens — die Fragen, das Beobachten — aber das emotionale Folgehandeln danach kommt nicht so natürlich. Gib dir ein echtes Problem und einen ruhigen Raum zum Arbeiten, und du überdauerst fast jeden anderen, der noch daran sitzt."
    ]
  },
  8: {
    title: "Der Macher",
    symbol: "Die Waage",
    meaning: "Ehrgeiz und materieller Erfolg. Du hast einen natürlichen Antrieb für Leistung, Autorität und Überfluss.",
    strengths: ["Strategischer Ehrgeiz", "Solides Urteilsvermögen mit Ressourcen", "Natürliche Führungspräsenz", "Widerstandsfähig bei Rückschlägen"],
    challenges: ["Knüpft Selbstwert an Ergebnisse", "Kann Arbeit über Menschen stellen", "Machtkämpfe"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "Die Waage misst Aufwand gegen Ergebnis, und du neigst dazu, dein eigenes Leben genauso zu bewerten — je größer das Ziel, desto mehr bedeutet es, es wirklich zu erreichen. Geld und Status sind für dich nicht wirklich das Ziel, sondern eher der Quittungsbeleg dafür, dass die Arbeit stattgefunden hat.",
      "Von jemandem Anweisungen entgegenzunehmen, den du nicht respektierst, grenzt ans Unerträgliche. Du führst so natürlich wie du atmest, weshalb Widerstand gegen Autorität für dich fast automatisch ist, selbst wenn das Mitmachen eindeutig weniger kosten würde. Die langsamere Lektion ist, dass jede Beziehung — auch die mit einem Vorgesetzten — auf Geben und Nehmen beruht, nicht nur darauf, dass deine Einschätzung stimmt.",
      "Unkontrolliert verwandelt sich dieser Antrieb in eine Stresslast, die schließlich den Aufstieg verlangsamt, den sie eigentlich antreiben soll. Und in der Liebe zeigst du dich so, wie du dich überall zeigst: verlässlich, beständig, fürsorglich — eher eine gut geführte Partnerschaft als eine romantische Schwärmerei, aber nicht weniger treu dafür."
    ]
  },
  9: {
    title: "Der Humanist",
    symbol: "Der Horizont",
    meaning: "Humanitarismus und Vollendung. Du wirst von Mitgefühl, Idealismus und dem Wunsch, etwas zurückzugeben, geleitet.",
    strengths: ["Tiefe Empathie", "Idealismus im großen Maßstab", "Großzügig mit Zeit und Ressourcen", "Weise Perspektive"],
    challenges: ["Schwierigkeiten beim Loslassen", "Märtyrer-Tendenzen", "Enttäuscht vom Eigennutz anderer"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "Der Horizont wird durch das Zugehen auf ihn verdient — so ist auch deine besondere Art von Weisheit. Weniger geborgene Philosophie, mehr der Rückstand dessen, wirklich etwas durchlebt und auf der anderen Seite herausgekommen zu sein. Menschen lehnen sich genau deshalb an dich, und du lässt sie in der Regel, weil das, was du weißt, wirklich hilft.",
      "Ein Zug zu etwas Größerem als dir selbst — spirituell, religiös oder einfach ein starkes Bauchgefühl — läuft hier oft unter der Oberfläche, weniger als Gewohnheit denn als Ballast. Wenn die Logik mitten in einer Krise ausläuft, ist das meist das, was dich stabilisiert.",
      "Du springst für jeden ein, der klein gemacht wurde, ohne zweimal gefragt zu werden. Was schwieriger ist, ist zuzugeben, wenn das du bist — jahrelang dein eigenes Gewicht still zu tragen bedeutet, dass du kaum jemals jemanden den Kampf sehen lässt, und Hilfe anzunehmen ist die härtere Hälfte eines Kreislaufs, mit dem du sonst so großzügig bist."
    ]
  },
  11: {
    title: "Der Meister der Intuition",
    symbol: "Der Spiegel",
    meaning: "Meisterzahl — Intuition und Erleuchtung. Eine verstärkte 2: spirituelle Einsicht gepaart mit dem Potenzial, andere zu inspirieren.",
    strengths: ["Gesteigerte Intuition", "Inspiriert durch Präsenz", "Sieht Muster, die andere übersehen", "Visionäre Empathie"],
    challenges: ["Nervöse Energie, angstanfällig", "Setzt unmöglich hohe Maßstäbe", "Fühlt die Emotionen anderer zu intensiv"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "Der Spiegel reflektiert, was normalerweise unsichtbar ist — das kommt deinen Instinkten nahe. Eine Einschätzung von Menschen und Situationen, die weit über gewöhnliche Ahnungen hinausgeht, nahezu einem sechsten Sinn gleicht. Der Sinn dieser Gabe war nie nur, sie zu haben; sie soll für jemanden außer dir selbst genutzt werden.",
      "Eine Meisterzahl zu tragen ist eine schwerere Last, als sie aussieht, und 11 ist keine Ausnahme — Selbstzweifel und eine angespannte, ängstliche Energie neigen dazu, diesen Pfad zu beschatten, was es wirklich schwer macht, dem zu vertrauen, was du wahrnimmst, anstatt es in Frage zu stellen. Die meiste Arbeit hier ist dieses Vertrauen, nicht die Sensibilität selbst, die nie wirklich infrage stand.",
      "Du glaubst wahrscheinlich an etwas Größeres als den Alltag, auch wenn eine organisierte Religion nie ganz die richtige Form dafür war — es geht mehr ums echte Verstehen als ums Befolgen eines Skripts. In engen Beziehungen spürst du oft, was jemand braucht, bevor er es gesagt hat, was genau der Grund ist, warum Menschen sich zu dir hingezogen fühlen, ohne genau zu wissen warum."
    ]
  },
  22: {
    title: "Der Meisterbauer",
    symbol: "Der Bauplan",
    meaning: "Meisterzahl — der Meisterbauer. Eine verstärkte 4: die Disziplin, große Visionen in dauerhafte Wirklichkeit umzuwandeln.",
    strengths: ["Wandelt Vision in Struktur um", "Agiert in großem Maßstab", "Disziplinierte Umsetzung", "Praktischer Idealismus"],
    challenges: ["Erdrückender Eigendruck", "Angst, dem Potenzial nicht gerecht zu werden", "Übernimmt sich im Umfang"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "Der Bauplan ist nur dann etwas wert, wenn er gebaut wird — das ist der Maßstab, an dem du dich misst. Die Zahl, die am ehesten in der Lage ist, einen vagen Traum in etwas zu verwandeln, in dem man wirklich stehen kann. Es ist auch ein echtes Gewicht dabei: Es kann sich anfühlen, als hättest du ein Geschenk erhalten, mit dem du der Welt nun etwas schuldet — auch wenn es Jahre dauert herauszufinden, was.",
      "Was dich von anderen Hartarbeitern unterscheidet, ist nicht der Einsatz, sondern der Umfang — du erklimmst selten eine Leiter, nur um sie zu erklimmen; du baust auf etwas hin, das dich überdauert. Dieses Pflichtgefühl kann in eine scharfe Angst des Scheiterns umschlagen, und die Kunst, diese Angst als Treibstoff zu verbrennen statt darunter zu erstarren, ist das Wesentliche dieser Aufgabe.",
      "Du führst gut, dich selbst und andere, auch wenn du so sehr auf Logik setzt, dass du von außen ganz nüchtern wirkst. Was wirklich zählt für dich, ist das Konkrete: das Ding, das existiert, fertig, in der Welt. Niemand setzt die Latte für dich höher als du selbst."
    ]
  },
  33: {
    title: "Der Meisterlehrer",
    symbol: "Die Flamme",
    meaning: "Meisterzahl — der Meisterlehrer. Eine verstärkte 6: Fürsorge zur selbstlosen, heilenden Berufung erhoben.",
    strengths: ["Selbstlose Hingabe an andere", "Heilende, erhebende Präsenz", "Seltene emotionale Weisheit", "Führt durch Vorbild"],
    challenges: ["Extreme Selbstaufopferung", "Bittet selten um Hilfe", "Erschöpfung durch das Tragen anderer"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "Die Flamme ist das seltenste Zeichen auf dem gesamten Zifferblatt — es braucht eine ungewöhnliche Ausrichtung der Geburtsdatumszahlen, um hier zu landen, und die Menschen, die es tun, werden Meisterlehrer genannt: Heiler, die anderen den Weg zurück zu ihrem eigenen Herzen zeigen, meist durch ihr Beispiel.",
      "Selbstlosigkeit durchzieht fast alles, was du tust. Du hörst zu, ohne auf deinen Zug zu warten, und bietest eine Art emotionaler Unterstützung, die anderswo wirklich schwer zu finden ist — genau deshalb schätzen sich die Menschen, die dir nahestehen, glücklich. Die Kehrseite ist, dass derselbe Instinkt, zuerst zu geben, deine eigenen Bedürfnisse jahrelang unbeachtet lassen kann.",
      "Diesen Pfad zu halten ist so viel Gewicht wie Geschenk: echte spirituelle Tiefe und Empathie, gepaart mit einer Reihe harter Prüfungen auf dem Weg. Die größte davon ist zu lernen, sich selbst zu heilen, bevor man irgendjemand anderen wirklich heilen kann — eine Lektion, die den größten Teil eines Lebens in Anspruch nehmen kann, aber das Selbstverständnis, das sie hinterlässt, ist jeden Meter des Weges wert."
    ]
  }
};
