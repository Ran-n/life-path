/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.528697
+ Revised: 	2026/12/22 10:07:52.493056
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.fr = {
  eyebrowIndex: "Un Instrument de Numérologie",
  titleIndex: "Chemin de Vie",
  subtitleIndex: "Entrez votre date de naissance pour voir où elle tombe sur le cadran.",
  dialCaption: "Explorer le cadran complet →",
  dialAriaLabel: "Voir le guide complet du cadran",
  dobLabel: "Date de naissance",
  dobClear: "Effacer",
  themeToLight: "Passer au mode clair",
  themeToDark: "Passer au mode sombre",
  yearFieldLabel: "Année",
  monthFieldLabel: "Mois",
  dayFieldLabel: "Jour",
  openCalendar: "Ouvrir le calendrier",
  calculateBtn: "Lire le Cadran",
  showWorking: "Afficher le calcul",
  hideWorking: "Masquer le calcul",
  figuresLabel: "Personnalités notables sur ce chemin",
  footerIndex: "La numérologie est une tradition symbolique, pas une méthode scientifique.",

  eyebrowGuide: "Le Cadran Complet",
  titleGuide: "Guide des Nombres",
  subtitleGuide: "Chaque position sur le cadran, ses forces et ses ombres, et ceux qui s'y sont tenus.",
  backToSetDate: "← Définir votre date",
  filterAll: "Tous",
  strengthsLabel: "Points forts",
  challengesLabel: "Défis",
  pairsWellWith: "S'accorde bien avec",
  footerGuide: "Les personnalités notables sont des attributions numérológiques basées sur la date de naissance, et non des affirmations scientifiques. Les photos et biographies sont récupérées en direct depuis Wikipedia.",

  seeWhoLabel: "Voir qui est sur ce chemin",
  hideFiguresLabel: "Masquer les personnalités de ce chemin",
  readFullProfile: "Lire le profil complet",
  hideFullProfile: "Masquer le profil complet",
  sameDayBadge: "Même jour",
  sharedBirthdayTooltip: "Partage cet anniversaire ({date}) avec {names}",

  lookupLabel: "Ou trouvez un nom déjà présent sur le cadran",
  lookupPlaceholder: "Tapez un nom…",
  lookupBtn: "Trouver son Chemin",
  personNotFound: "Personne portant ce nom n'est encore sur le cadran. Vérifiez l'orthographe et réessayez.",
  resultForPerson: "Le Chemin de Vie de {name}",

  tabByDate: "Par Date",
  tabByName: "Par Nom",

  docTitleIndex: "Calculateur du nombre de Chemin de Vie",
  docTitleGuide: "Guide des nombres de Chemin de Vie",
  calendarDialogLabel: "Choisissez votre date de naissance",
  pagePrev: "Page précédente",
  pageNext: "Page suivante",
  breakdownSum: "Somme",
  filterLabel: "Filtrer par nombre",

  monthNames: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
  weekdayShort: ["D", "L", "M", "M", "J", "V", "S"]
};

window.I18N.data.fr = {
  1: {
    title: "Le Meneur",
    symbol: "L'Étincelle",
    meaning: "Indépendance et leadership. Vous êtes porté à tracer votre propre route, à prendre des initiatives et à ouvrir la voie à de nouvelles idées.",
    strengths: ["Capacité d'initiative", "Pensée originale", "Décisif sous pression", "Autorité naturelle"],
    challenges: ["Impatience face au rythme des autres", "Peut basculer dans l'entêtement", "Difficultés à déléguer"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "L'Étincelle n'attend pas la permission. C'est presque toujours vous qui levez la main en premier, qui livrez le brouillon avant qu'il soit parfait, ou qui entrez dans la salle inconnue sans que personne ne l'ait demandé — non par intrépidité, mais parce qu'avancer l'emporte toujours sur l'immobilisme pendant que vous décidez si vous avez peur.",
      "Les équipes et les relations vous demandent de ralentir pour vous caler sur le rythme d'autrui, et c'est là que le chemin frotte. Vous préférez prendre une décision seul plutôt que de la négocier, ce qui vous ouvre beaucoup de terrain rapidement, mais peut laisser votre entourage se sentir passager plutôt que co-pilote.",
      "Il n'y a pas de ligne d'arrivée ici — la satisfaction d'une victoire a tendance à s'évaporer en quelques jours, remplacée par la cible suivante. Ce n'est pas de l'insatisfaction : c'est simplement ainsi que le moteur est construit, toujours tourné vers l'avant, rarement au point mort."
    ]
  },
  2: {
    title: "Le Diplomate",
    symbol: "Le Pont",
    meaning: "Partenariat et diplomatie. Vous vous épanouissez dans la coopération, la sensibilité aux autres et la construction de l'harmonie.",
    strengths: ["Lit l'ambiance instantanément", "Médiateur patient", "D'une grande loyauté", "Attentif aux détails"],
    challenges: ["Fuit le conflit", "Se donne trop au détriment de soi", "Indécis seul"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "Le Pont existe pour relier deux rives, et c'est ainsi que vous vivez — en soupesant presque chaque décision, d'un emploi à une amitié, selon qu'elle rapproche ou éloigne les gens. Une relation qui fonctionne harmonieusement compte plus pour vous qu'une relation qui gagne.",
      "L'usure s'installe discrètement. Vous ravallez une plainte plutôt que de risquer une tension, ou vous laissez une demande légitime sans la formuler parce que l'insister ressemblerait à chercher querelle. Sur la durée, cette habitude peut faire de vous le dernier sur la liste des personnes dont les besoins sont satisfaits — y compris votre propre liste.",
      "Ce qui rétablit l'équilibre, c'est un radar que la plupart n'ont pas : la capacité de percevoir l'humeur d'une pièce, ou d'une personne, avant que quiconque ait dit un mot. Ce système d'alerte précoce est ce qui vous permet de désamorcer une dispute avant qu'elle éclate, et c'est pourquoi ceux qui vous connaissent vraiment disent souvent qu'ils se sentent pleinement vus."
    ]
  },
  3: {
    title: "Le Créatif",
    symbol: "La Muse",
    meaning: "Créativité et expression de soi. Vous êtes attiré par la communication, l'art et le fait d'apporter de la joie à votre entourage.",
    strengths: ["Communicant magnétique", "Esprit vif", "Optimisme naturel", "Instinct artistique"],
    challenges: ["Éparpille son attention sur trop de projets", "Esquive les émotions difficiles par l'humour", "Sujet aux sautes d'humeur"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "La Muse transforme presque tout en matière première — une mauvaise journée devient une bonne histoire, une pensée fugace devient une formule qui vaut la peine d'être écrite. Les mots vous viennent facilement, ce qui explique pourquoi tant de personnes sur ce chemin se retrouvent sur scène, devant une caméra ou derrière une signature sans l'avoir vraiment prévu.",
      "Attirer les gens est la partie facile ; les garder proches est la plus difficile. Vous préférez qu'une conversation reste légère et vivante plutôt que de rester dans quelque chose de lourd, et un engagement long peut commencer à ressembler à une clôture qui barre encore toutes les autres possibilités qui restent à explorer.",
      "Le territoire inexploré pour vous est le silence — il existe une couche d'expérience plus calme et plus introspective qu'une vie pleine et expressive laisse rarement l'occasion de trouver. Ce qui vous porte dans les moments difficiles, en revanche, c'est un talent authentique et presque têtu pour trouver la version des événements dont vous pouvez encore rire."
    ]
  },
  4: {
    title: "Le Bâtisseur",
    symbol: "Les Fondations",
    meaning: "Stabilité et discipline. Vous valorisez le travail acharné, l'ordre et la construction de choses qui durent.",
    strengths: ["Éthique de travail inébranlable", "Fiable sous pression", "Planificateur méthodique", "Loyal envers ses engagements"],
    challenges: ["Rigide sur la méthode", "Résistant au changement soudain", "Peut s'épuiser à la tâche"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Les Fondations portent un poids sans avoir besoin de l'annoncer. Vous êtes rarement la présence la plus bruyante dans une pièce, mais vous êtes souvent ce sur quoi tout le monde s'appuie discrètement, parce que vous traitez un revers de façon méthodique plutôt que dramatique, puis vous continuez simplement.",
      "Cette confiance dans la méthode, forgée au fil des années, est aussi là où se trouve le plafond. Une fois que vous avez décidé comment quelque chose doit être fait, une meilleure façon a du mal à passer la porte — la discipline qui vous rend fiable peut tout aussi bien vous rendre difficile à faire évoluer.",
      "Vous vous présentez aux gens comme vous vous présentez à tout : honnêtement, à l'heure et sur la durée. C'est rarement le type d'engagement le plus spectaculaire, mais c'est celui qui tient encore dix ans plus tard, ce qui pour vous est précisément tout l'intérêt."
    ]
  },
  5: {
    title: "L'Esprit Libre",
    symbol: "Le Vent",
    meaning: "Liberté et changement. Vous recherchez la variété, l'aventure et l'adaptabilité dans la vie.",
    strengths: ["S'adapte à la volée", "Curiosité magnétique", "Intrépide face au changement", "Éventail de compétences large"],
    challenges: ["L'engagement semble contraignant", "Agité, s'ennuie vite", "Décisions impulsives"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "Le Vent ne s'installe pas longtemps dans une seule direction. Vous apprenez en faisant plutôt qu'en planifiant d'abord, et dès qu'une chose cesse de vous apprendre quelque chose de nouveau, une partie de vous est déjà en train de scruter la prochaine chose qui mérite d'être poursuivie.",
      "Cette même agitation rend les nouvelles rencontres faciles et les liens durables difficiles. Vous êtes généreux et pétillant au début d'une amitié ou d'une romance, mais l'envie de bouger peut surgir juste au moment où les choses sont sur le point de devenir profondes — et rester au-delà de ce point demande un effort réel et délibéré de votre part.",
      "Une chose que ce chemin ne vous offrira pas, c'est l'ennui. Vous savez rarement exactement où vous vous dirigez, mais l'incertitude ressemble davantage à l'attrait qu'à l'obstacle."
    ]
  },
  6: {
    title: "Le Protecteur",
    symbol: "Le Foyer",
    meaning: "Soin et responsabilité. Vous êtes orienté vers la bienveillance, la communauté et l'harmonie dans les relations.",
    strengths: ["Bienveillant de nature", "Fort sens de la justice", "Fédère les communautés", "Ancre solide"],
    challenges: ["Prend trop de responsabilités sur soi", "Peut devenir contrôlant 'pour leur bien'", "Néglige ses propres besoins"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "Le Foyer réchauffe une pièce rien qu'en y étant. Qui que ce soit face à vous — un inconnu, un ami proche, quelqu'un avec qui vous n'auriez a priori rien en commun — a tendance à recevoir le même traitement de votre part : de la patience, du respect et une aide sincère, ce qui explique pourquoi le conseil, l'enseignement et le mentorat trouvent si souvent les personnes sur ce chemin, et non l'inverse.",
      "Cet instinct dépasse votre cercle proche. Se mobiliser pour une cause, soutenir quelqu'un qu'on ignore, ou simplement être celui qui remarque qu'une personne a besoin d'aide vous semble moins de la générosité que la chose la plus naturelle à faire.",
      "Le coût se paie dans l'oubli de votre propre nom sur la liste. Un partenaire trouvera votre dévouement presque saisissant s'il y est peu habitué, mais vous vous épuiserez volontiers à vous déverser sur tout votre entourage avant qu'il vous vienne à l'idée d'en garder un peu pour vous."
    ]
  },
  7: {
    title: "Le Chercheur",
    symbol: "La Lanterne",
    meaning: "Introspection et analyse. Vous êtes attiré par la sagesse intérieure, la recherche et la compréhension de vérités plus profondes.",
    strengths: ["Esprit analytique acéré", "À l'aise dans la solitude", "Étude approfondie et concentrée", "Fait confiance à son intuition"],
    challenges: ["Se retire des autres", "Réfléchit trop aux décisions", "Protège ses émotions"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "La Lanterne sert à voir clair, pas à attirer la foule — vous avez tendance à retourner une question en privé bien plus longtemps qu'à en parler à voix haute. Ce qui rend cette habitude utile plutôt que simplement introvertie, c'est d'associer une analyse rigoureuse à un instinct généralement juste, de sorte que vous vous contentez rarement de la première explication venue.",
      "Vous plongez volontiers dans un sujet à votre propre rythme, mais un règlement qui ne plie pas face à de nouvelles preuves vous perd rapidement — aussi bien en matière de religion organisée que de politique d'entreprise. La solitude n'est pas un manque pour vous ; c'est la seule condition dans laquelle votre pensée se clarifie vraiment.",
      "Cette même autosuffisance se lit comme de la distance pour ceux qui cherchent à s'approcher. Vous êtes sincèrement à l'aise dans la curiosité des débuts — les questions, l'attention portée à l'autre — mais le suivi émotionnel qui suit ne vient pas aussi naturellement. Donnez-vous un vrai problème et une pièce calme pour travailler, pourtant, et vous tiendrez plus longtemps que presque n'importe qui d'autre."
    ]
  },
  8: {
    title: "L'Ambitieux",
    symbol: "La Balance",
    meaning: "Ambition et réussite matérielle. Vous avez un élan naturel vers l'accomplissement, l'autorité et l'abondance.",
    strengths: ["Ambition stratégique", "Bon jugement sur les ressources", "Présence exécutive naturelle", "Résilient face aux revers"],
    challenges: ["Lie l'estime de soi aux résultats", "Peut privilégier le travail sur les personnes", "Conflits de pouvoir"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "La Balance pèse l'effort face au résultat, et vous avez tendance à évaluer votre propre vie de la même façon — plus la cible est grande, plus l'atteindre compte vraiment. L'argent et le statut ne sont pas réellement votre but ; ils sont le reçu qui prouve que le travail a eu lieu.",
      "Recevoir des ordres de quelqu'un que vous ne respectez pas est presque insupportable. Vous menez aussi naturellement que vous respirez, si bien que contester l'autorité est presque un réflexe, même quand obéir coûterait clairement moins cher. La leçon la plus lente est que toute relation, patron inclus, fonctionne encore sur le donnant-donnant, et pas seulement sur le fait d'avoir raison.",
      "Sans y prendre garde, cette énergie se transforme en une charge de stress qui finit par ralentir l'ascension même qu'elle alimente. Et en amour, vous vous présentez comme vous vous présentez partout : fiable, solide, pourvoyeur — plus proche d'un partenariat bien rodé que d'un coup de foudre, mais pas moins loyal pour autant."
    ]
  },
  9: {
    title: "L'Humaniste",
    symbol: "L'Horizon",
    meaning: "Humanisme et accomplissement. Vous êtes guidé par la compassion, l'idéalisme et le désir de redonner.",
    strengths: ["Empathie profonde", "Idéalisme à grande échelle", "Généreux en temps et en ressources", "Perspective sage"],
    challenges: ["Peine à lâcher prise", "Tendances au martyre", "Déçu par l'égoïsme des autres"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "L'Horizon se mérite en marchant vers lui, et c'est ainsi qu'est forgée votre sagesse particulière — moins une philosophie empruntée que le résidu d'avoir vraiment traversé quelque chose et d'en être sorti de l'autre côté. Les gens finissent par s'appuyer sur vous précisément pour cela, et vous les laissez faire, parce que ce que vous savez aide vraiment.",
      "Une attirance vers quelque chose de plus grand que vous — spirituelle, religieuse, ou simplement un fort pressentiment viscéral — court souvent sous la surface, moins comme une habitude que comme un lest. Quand la logique s'épuise au milieu d'une crise, c'est généralement ce qui vous stabilise.",
      "Vous serez là pour quiconque a été rabaissé, sans qu'on vous le demande deux fois. Ce qui est plus difficile, c'est d'admettre que ce quelqu'un peut être vous — des années à porter votre propre poids en silence signifient que vous laissez rarement les gens voir la lutte, et accepter de l'aide en retour est la moitié la plus difficile d'un cycle dont vous êtes, par ailleurs, si généreux."
    ]
  },
  11: {
    title: "Le Maître Intuitif",
    symbol: "Le Miroir",
    meaning: "Nombre Maître — intuition et illumination. Un 2 intensifié : discernement spirituel allié au potentiel d'inspirer les autres.",
    strengths: ["Intuition aiguisée", "Inspire par sa présence", "Perçoit des schémas que les autres ratent", "Empathie visionnaire"],
    challenges: ["Énergie nerveuse, sujet à l'anxiété", "Se fixe des standards impossibles", "Ressent les émotions des autres trop intensément"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "Le Miroir reflète ce qui est ordinairement invisible, et c'est ce que font vos instincts — une lecture des personnes et des situations qui va bien au-delà des simples pressentiments, plus proche de ce que d'autres appelleraient un sixième sens. Ce don n'a jamais eu pour but d'être simplement possédé ; il est fait pour être mis au service de quelqu'un d'autre que vous.",
      "Porter un Nombre Maître est une charge plus lourde qu'il n'y paraît, et le 11 ne fait pas exception — le doute de soi et une énergie tendue, nerveuse, ont tendance à accompagner ce chemin, rendant genuinement difficile de faire confiance à ce que vous percevez plutôt que de le remettre en question. L'essentiel du travail est cette confiance, pas la sensibilité elle-même, qui n'a jamais vraiment été en cause.",
      "Vous croyez probablement en quelque chose de plus grand que le quotidien, même si la religion organisée n'en a jamais tout à fait eu la forme pour vous — il s'agit davantage d'atteindre une vraie compréhension que de suivre un script. Dans les relations proches, vous percevez souvent ce dont quelqu'un a besoin avant qu'il l'ait dit, ce qui explique précisément pourquoi les gens se sentent attirés vers vous sans trop savoir pourquoi."
    ]
  },
  22: {
    title: "Le Grand Bâtisseur",
    symbol: "Le Plan",
    meaning: "Nombre Maître — le grand bâtisseur. Un 4 intensifié : la discipline pour transformer de grandes visions en réalités durables.",
    strengths: ["Traduit la vision en structure", "Opère à très grande échelle", "Exécution disciplinée", "Idéalisme pragmatique"],
    challenges: ["Pression auto-imposée écrasante", "Peur de ne pas être à la hauteur de son potentiel", "Voit trop grand dans la portée"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "Le Plan ne vaut quelque chose qu'une fois construit, et c'est la norme à laquelle vous avez tendance à vous tenir — le nombre le plus capable de transformer un rêve flou en quelque chose à l'intérieur duquel vous pouvez réellement vous tenir. Il y a un vrai poids là-dedans aussi : on a parfois l'impression qu'un don vous a été confié et que vous devez désormais au monde quelque chose de bâti avec lui, même s'il faut des années pour comprendre quoi.",
      "Ce qui vous distingue des autres travailleurs acharnés, ce n'est pas l'effort, c'est l'échelle — vous gravissez rarement une échelle juste pour la grimper ; vous construisez vers quelque chose qui vous survivra. Ce même sens du devoir peut tourner en une peur aiguë de ne pas être à la hauteur, et apprendre à brûler cette peur comme carburant plutôt que de se figer sous son poids est l'essentiel du travail.",
      "Vous dirigez bien, vous-même comme les autres, même si vous vous appuyez tellement sur la logique que vous paraissez purement pragmatique de l'extérieur. Ce qui compte vraiment pour vous, c'est le concret : la chose qui existe, achevée, dans le monde. Personne ne vous impose un standard plus élevé que celui que vous vous imposez déjà."
    ]
  },
  33: {
    title: "Le Maître Enseignant",
    symbol: "La Flamme",
    meaning: "Nombre Maître — le maître enseignant. Un 6 intensifié : le soin élevé à une vocation altruiste et guérisseuse.",
    strengths: ["Dévouement altruiste aux autres", "Présence guérisseuse et édifiante", "Sagesse émotionnelle rare", "Mène par l'exemple"],
    challenges: ["Sacrifice de soi extrême", "Demande rarement de l'aide", "Épuisement à force de porter les autres"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "La Flamme est la marque la plus rare de tout le cadran — il faut un alignement inhabituel de chiffres de date de naissance pour y atterrir, et les personnes qui y parviennent sont appelées Maîtres Enseignants : des guérisseurs qui montrent aux autres le chemin vers leur propre cœur, principalement par l'exemple.",
      "L'altruisme traverse presque tout ce que vous faites. Vous écoutez sans attendre votre tour de parler, et vous offrez un type de soutien émotionnel genuinement difficile à trouver ailleurs — c'est précisément pourquoi ceux qui vous sont proches s'estiment chanceux. Le revers est que ce même instinct de donner en premier peut laisser vos propres besoins sans attention pendant des années.",
      "Tenir ce chemin est autant un poids qu'un don : une vraie profondeur spirituelle et une vraie empathie, assorties d'une série d'épreuves difficiles en cours de route. La plus grande est d'apprendre à se guérir soi-même avant de pouvoir faire du bien à la guérison des autres — une leçon qui peut prendre presque toute une vie, mais la connaissance de soi qu'elle laisse vaut chaque kilomètre du chemin."
    ]
  }
};
