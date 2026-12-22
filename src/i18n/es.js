/*
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/12/22 09:57:36.406549
+ Revised: 	2026/12/22 10:07:52.412088
*/

window.I18N = window.I18N || { strings: {}, data: {} };

window.I18N.strings.es = {
  eyebrowIndex: "Un Instrumento de Numerología",
  titleIndex: "Camino de Vida",
  subtitleIndex: "Ingresa tu fecha de nacimiento para ver dónde cae en el dial.",
  dialCaption: "Explorar el dial completo →",
  dialAriaLabel: "Ver la guía completa del dial",
  dobLabel: "Fecha de nacimiento",
  dobClear: "Borrar",
  themeToLight: "Cambiar a modo claro",
  themeToDark: "Cambiar a modo oscuro",
  yearFieldLabel: "Año",
  monthFieldLabel: "Mes",
  dayFieldLabel: "Día",
  openCalendar: "Abrir calendario",
  calculateBtn: "Leer el Dial",
  showWorking: "Mostrar el cálculo",
  hideWorking: "Ocultar el cálculo",
  figuresLabel: "Figuras notables en este camino",
  footerIndex: "La numerología es una tradición simbólica, no un método científico.",

  eyebrowGuide: "El Dial Completo",
  titleGuide: "Guía de Números",
  subtitleGuide: "Cada posición en el dial, sus fortalezas y sombras, y quiénes han estado ahí.",
  backToSetDate: "← Establecer tu fecha",
  filterAll: "Todos",
  strengthsLabel: "Fortalezas",
  challengesLabel: "Desafíos",
  pairsWellWith: "Buena combinación con",
  footerGuide: "Las figuras notables son atribuciones numerológicas basadas en la fecha de nacimiento, no afirmaciones científicas. Las fotos y biografías se obtienen en vivo desde Wikipedia.",

  seeWhoLabel: "Ver quiénes están en este camino",
  hideFiguresLabel: "Ocultar las figuras de este camino",
  readFullProfile: "Leer el perfil completo",
  hideFullProfile: "Ocultar el perfil completo",
  sameDayBadge: "Mismo día",
  sharedBirthdayTooltip: "Comparte este cumpleaños ({date}) con {names}",

  lookupLabel: "O busca un nombre que ya está en el dial",
  lookupPlaceholder: "Escribe un nombre…",
  lookupBtn: "Buscar su Camino",
  personNotFound: "Nadie con ese nombre está en el dial todavía. Revisa la ortografía e inténtalo de nuevo.",
  resultForPerson: "El Camino de Vida de {name}",

  tabByDate: "Por Fecha",
  tabByName: "Por Nombre",

  docTitleIndex: "Calculadora del número de Camino de Vida",
  docTitleGuide: "Guía de los números de Camino de Vida",
  calendarDialogLabel: "Elige tu fecha de nacimiento",
  pagePrev: "Página anterior",
  pageNext: "Página siguiente",
  breakdownSum: "Suma",
  filterLabel: "Filtrar por número",

  monthNames: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
  weekdayShort: ["D", "L", "M", "X", "J", "V", "S"]
};

window.I18N.data.es = {
  1: {
    title: "El Líder",
    symbol: "La Chispa",
    meaning: "Independencia y liderazgo. Estás impulsado a forjar tu propio camino, tomar la iniciativa y ser pionero en ideas nuevas.",
    strengths: ["Iniciativa propia", "Pensamiento original", "Decisivo bajo presión", "Autoridad natural"],
    challenges: ["Impaciencia con el ritmo ajeno", "Puede caer en la terquedad", "Le cuesta delegar"],
    compatible: [3, 5, 7],
    figures: ["Elizabeth I", "William Shakespeare", "Isaac Newton", "George Washington", "Napoleon Bonaparte", "Ada Lovelace", "Emily Brontë", "Karl Marx", "Herman Melville", "Walt Whitman", "Florence Nightingale", "Susan B. Anthony", "Leo Tolstoy", "Alfred Nobel", "Nikola Tesla", "Rabindranath Tagore", "Charlie Chaplin", "Ernest Hemingway", "Walt Disney", "Grace Hopper", "Maya Angelou", "Martin Luther King Jr.", "Wangari Maathai", "Jim Morrison", "Bruce Springsteen", "Steve Jobs", "Eminem", "LeBron James", "Lady Gaga", "James Watt", "Ernest Rutherford", "Werner Heisenberg", "Carl Sagan", "E. O. Wilson", "Eugène Delacroix", "Georges Seurat", "Piet Mondrian", "Rainer Maria Rilke", "Gabriel García Márquez", "Wole Soyinka", "Salman Rushdie", "Chuck Berry", "Marvin Gaye", "Sam Cooke", "Konrad Adenauer", "Lech Walesa", "Mikhail Gorbachev", "Oliver Tambo", "John Lewis", "Billy Graham", "Averroes", "Magic Johnson", "Tiger Woods", "Lionel Messi", "Buster Keaton", "Humphrey Bogart", "Sean Connery", "Ernest Shackleton"],
    details: [
      "La Chispa no espera permiso. Casi siempre eres tú quien levanta la mano primero, quien entrega el borrador antes de que esté perfecto, o quien entra en la sala desconocida sin que nadie lo haya pedido — no porque no sientas miedo, sino porque avanzar siempre gana sobre quedarse quieto mientras decides si lo tienes.",
      "Los equipos y las relaciones te piden que aflojes el paso al ritmo de otra persona, y ahí es donde el camino raspa. Prefieres tomar una decisión en solitario antes que negociarla, lo que te abre mucho terreno rápido pero puede dejar a la gente de tu alrededor sintiéndose pasajera en lugar de copiloto.",
      "Aquí no hay línea de llegada real — la satisfacción de un logro tiende a evaporarse en cuestión de días, reemplazada por el siguiente objetivo. Eso no es insatisfacción: así está construido el motor, siempre mirando hacia adelante, rara vez en punto muerto."
    ]
  },
  2: {
    title: "El Diplomático",
    symbol: "El Puente",
    meaning: "Compañerismo y diplomacia. Floreces en la cooperación, la sensibilidad hacia los demás y la construcción de armonía.",
    strengths: ["Lee el ambiente al instante", "Mediador paciente", "Profundamente leal", "Atento a los detalles"],
    challenges: ["Evita el conflicto", "Se entrega en exceso a costa propia", "Indeciso en solitario"],
    compatible: [4, 6, 8],
    figures: ["Elizabeth Cady Stanton", "Claude Monet", "Amelia Earhart", "Ella Fitzgerald", "Joe Biden", "Madonna", "Tony Robbins", "Barack Obama", "Jennifer Aniston", "Jennifer Lopez", "Kobe Bryant", "Gustav Klimt", "Marc Chagall", "Kazuo Ishiguro", "Gustav Mahler", "Judi Dench", "Yuri Gagarin", "Sally Ride", "John Glenn"],
    details: [
      "El Puente existe para unir dos orillas, y así es como tiendes a vivir — sopesando casi cada decisión, desde un trabajo hasta una amistad, por si acerca a las personas o las aleja. Una relación que funciona bien pesa más para ti que una que simplemente gana.",
      "El desgaste aparece en silencio. Tragas una queja antes que arriesgarte a crear tensión, o dejas sin pronunciar una petición merecida porque pedirla se siente como buscar pelea. Con los años, ese hábito puede convertirte en el último de la lista de personas cuyas necesidades se atienden — incluida tu propia lista.",
      "Lo que lo equilibra es un radar que la mayoría no tiene: la capacidad de percibir el estado de ánimo de una sala, o de una persona, antes de que nadie haya dicho una sola palabra. Ese sistema de alerta temprana es lo que te permite desactivar una discusión antes de que empiece, y por eso quienes te conocen de verdad dicen que se sienten realmente vistos."
    ]
  },
  3: {
    title: "El Creativo",
    symbol: "La Musa",
    meaning: "Creatividad y autoexpresión. Te atrae la comunicación, el arte y llevar alegría a quienes te rodean.",
    strengths: ["Comunicador magnético", "Ingenio rápido", "Optimismo natural", "Instinto artístico"],
    challenges: ["Dispersa el foco en demasiados proyectos", "Usa el humor para esquivar emociones difíciles", "Propenso a cambios de humor"],
    compatible: [1, 5, 9],
    figures: ["Andrew Jackson", "John Quincy Adams", "Jane Austen", "Charles Dickens", "Queen Victoria", "Anne Sullivan", "W.E.B. Du Bois", "Franz Kafka", "Frida Kahlo", "Indira Gandhi", "Shirley Chisholm", "Fidel Castro", "Thich Nhat Hanh", "Anne Frank", "Audrey Hepburn", "Wilma Mankiller", "David Bowie", "Hillary Clinton", "Jackie Chan", "John Travolta", "Chris Rock", "Vin Diesel", "Snoop Dogg", "Katy Perry", "Robert Koch", "Niels Bohr", "James Watson", "Salvador Dalí", "Johann Wolfgang von Goethe", "Victor Hugo", "F. Scott Fitzgerald", "Nina Simone", "Emperor Meiji", "C.S. Lewis", "Thomas Merton", "Cristiano Ronaldo", "Groucho Marx"],
    details: [
      "La Musa convierte casi cualquier cosa en material — un mal día se vuelve una buena historia, un pensamiento suelto se convierte en una frase que vale la pena escribir. Las palabras te salen con facilidad, y por eso tanta gente en este camino acaba sobre un escenario, frente a una cámara o detrás de una firma sin haberlo planeado.",
      "Atraer a la gente es la parte fácil; mantenerla cerca es la más difícil. Prefieres que una conversación sea divertida y fluida antes que quedarte dentro de algo pesado, y un compromiso largo puede empezar a sentirse como si cerrara todas las demás posibilidades que todavía quedan por explorar.",
      "El territorio sin reclamar para ti es la quietud — hay una capa de experiencia más silenciosa y reflexiva que una vida llena y expresiva raramente deja espacio para encontrar. Lo que te sostiene en los momentos difíciles, en cambio, es un talento genuino y casi terco para encontrar la versión de los hechos de la que todavía puedes reírte."
    ]
  },
  4: {
    title: "El Constructor",
    symbol: "Los Cimientos",
    meaning: "Estabilidad y disciplina. Valoras el trabajo duro, el orden y construir cosas que duren.",
    strengths: ["Ética de trabajo incansable", "Fiable bajo presión", "Planificador metódico", "Leal a sus compromisos"],
    challenges: ["Rígido con el proceso", "Resistente al cambio repentino", "Puede trabajar en exceso hasta el agotamiento"],
    compatible: [2, 6, 8],
    figures: ["Leonardo da Vinci", "Sarah Josepha Hale", "Sitting Bull", "Sigmund Freud", "Marie Curie", "Guglielmo Marconi", "Frances Perkins", "Che Guevara", "Clint Eastwood", "Harvey Milk", "Oprah Winfrey", "Bill Gates", "Demi Moore", "Kim Kardashian", "Michael Faraday", "John Snow", "Gregor Mendel", "Max Planck", "Enrico Fermi", "J. Robert Oppenheimer", "Henri Matisse", "Wassily Kandinsky", "Robert Frost", "Richard Wagner", "King George VI", "Toussaint Louverture", "Kwame Nkrumah", "Julius Nyerere", "David Ben-Gurion", "Margaret Thatcher", "Desmond Tutu", "Dietrich Bonhoeffer", "Rumi", "Babe Ruth", "Larry Bird", "Vasco da Gama"],
    details: [
      "Los Cimientos sostienen peso sin necesidad de anunciarlo. Rara vez eres la presencia más ruidosa en una sala, pero a menudo eres aquello en lo que todos los demás confían en silencio, porque procesas un contratiempo de manera metódica en lugar de dramática y luego simplemente sigues adelante.",
      "Esa confianza en el método, construida a lo largo de los años, es también donde está el techo. Una vez que has decidido cómo debe hacerse algo, una forma mejor tiene difícil pasar por la puerta — la misma disciplina que te hace fiable puede igualmente hacerte difícil de actualizar.",
      "Te presentas ante las personas como te presentas ante todo: con honestidad, a tiempo y para el largo plazo. Rara vez es el tipo de compromiso más llamativo, pero es el que sigue en pie una década después, que para ti es exactamente el punto."
    ]
  },
  5: {
    title: "El Espíritu Libre",
    symbol: "El Viento",
    meaning: "Libertad y cambio. Buscas variedad, aventura y adaptabilidad en la vida.",
    strengths: ["Se adapta sobre la marcha", "Curiosidad magnética", "Sin miedo al cambio", "Amplio rango de habilidades"],
    challenges: ["El compromiso le resulta asfixiante", "Inquieto, se aburre fácilmente", "Decisiones impulsivas"],
    compatible: [1, 3, 7],
    figures: ["Benjamin Franklin", "Thomas Jefferson", "Simón Bolívar", "Abraham Lincoln", "Charles Darwin", "Frédéric Chopin", "Søren Kierkegaard", "James Clerk Maxwell", "Vincent van Gogh", "Helen Keller", "Franklin D. Roosevelt", "Georgia O'Keeffe", "Clark Gable", "Louis Armstrong", "Malcolm X", "Steven Spielberg", "Denzel Washington", "J.K. Rowling", "Jay-Z", "Angelina Jolie", "Beyoncé", "Mark Zuckerberg", "Bruno Mars", "Linus Pauling", "Paul Cézanne", "Auguste Renoir", "Keith Haring", "Jean-Michel Basquiat", "James Joyce", "Herman Hesse", "William Faulkner", "John Steinbeck", "Jorge Luis Borges", "Yukio Mishima", "John Coltrane", "Little Richard", "José de San Martín", "Haile Selassie", "Theodore Roosevelt", "Steve Biko", "Stokely Carmichael", "Coretta Scott King", "Ibn Khaldun", "Avicenna", "Billie Jean King", "Michael Phelps", "Marlon Brando", "Sidney Poitier", "Roald Amundsen"],
    details: [
      "El Viento no se queda mucho tiempo en una sola dirección. Aprendes haciendo, no planificando de antemano, y en el momento en que algo deja de enseñarte algo nuevo, una parte de ti ya está buscando la siguiente cosa que merezca la pena perseguir.",
      "Esa misma inquietud hace que conocer gente nueva sea fácil y mantenerla cerca sea difícil. Eres generoso y emocionante al comienzo de una amistad o un romance, pero el impulso de seguir adelante puede llegar justo cuando las cosas están a punto de volverse profundas — y quedarse más allá de ese punto te exige un esfuerzo real y deliberado.",
      "Una cosa que este camino no te dará es el aburrimiento. Puede que rara vez sepas exactamente adónde vas a continuación, pero la incertidumbre está más cerca del atractivo que del obstáculo."
    ]
  },
  6: {
    title: "El Protector",
    symbol: "El Hogar",
    meaning: "Cuidado y responsabilidad. Estás orientado hacia el cuidado de los demás, la comunidad y la armonía en las relaciones.",
    strengths: ["Cuidador nato", "Fuerte sentido de la justicia", "Construye comunidad", "Ancla confiable"],
    challenges: ["Asume demasiada responsabilidad", "Puede ser controlador 'por su bien'", "Descuida sus propias necesidades"],
    compatible: [2, 4, 9],
    figures: ["Joan of Arc", "Galileo Galilei", "James Madison", "Elizabeth Fry", "Lucretia Mott", "Thomas Edison", "Albert Einstein", "Eleanor Roosevelt", "D. H. Lawrence", "Agatha Christie", "Charles de Gaulle", "Dwight D. Eisenhower", "Ho Chi Minh", "Duke Ellington", "Alan Turing", "Bayard Rustin", "Warren Buffett", "Jane Goodall", "Barbara Jordan", "John Lennon", "Neil Young", "Stevie Wonder", "Francisco Goya", "Edgar Degas", "Edvard Munch", "Jackson Pollock", "Alexandre Dumas", "Honoré de Balzac", "Thomas Mann", "T.S. Eliot", "Pablo Neruda", "Robert Schumann", "Giuseppe Verdi", "Igor Stravinsky", "Sergei Rachmaninoff", "B.B. King", "Otis Redding", "James Brown", "Jawaharlal Nehru", "Richard Nixon", "Woodrow Wilson", "Vandana Shiva", "Pope Paul VI", "Rafael Nadal", "Cary Grant", "James Dean"],
    details: [
      "El Hogar calienta una habitación con sólo estar en ella. Quien esté frente a ti — un desconocido, un amigo cercano, alguien con quien normalmente no tendrías nada en común — tiende a recibir de ti el mismo trato: paciencia, respeto y una oferta genuina de ayuda, por eso el asesoramiento, la enseñanza y la mentoría tan a menudo encuentran a las personas en este camino, y no al revés.",
      "Ese instinto se extiende más allá de tu círculo cercano. Aparecer por una causa, apoyar a alguien que está siendo ignorado, o simplemente ser quien se da cuenta de que una persona necesita ayuda te parece menos generosidad que la reacción más obvia.",
      "Donde te cuesta es en olvidar que tu propio nombre también está en la lista. Una pareja encontrará tu devoción casi sorprendente si está acostumbrada a menos, pero tú felizmente te agotarás volcándote en todos a tu alrededor antes de que se te ocurra reservar algo para ti."
    ]
  },
  7: {
    title: "El Buscador",
    symbol: "El Farol",
    meaning: "Introspección y análisis. Te atrae la sabiduría interior, la investigación y la comprensión de verdades más profundas.",
    strengths: ["Mente analítica aguda", "Cómodo en soledad", "Estudio profundo y concentrado", "Confía en la intuición"],
    challenges: ["Se retira de los demás", "Sobreanálisis de las decisiones", "Protege sus emociones"],
    compatible: [1, 5, 11],
    figures: ["Voltaire", "Frederick Douglass", "Louis Pasteur", "Emily Dickinson", "Pyotr Tchaikovsky", "Marcel Proust", "Winston Churchill", "Golda Meir", "Barbara McClintock", "Josephine Baker", "Katharine Hepburn", "Fannie Lou Hamer", "John F. Kennedy", "Marilyn Monroe", "Fred Rogers", "Toni Morrison", "Ruth Bader Ginsburg", "Bruce Lee", "Muhammad Ali", "Stephen Hawking", "Freddie Mercury", "Antonio Banderas", "Princess Diana", "Julia Roberts", "Elon Musk", "Leonardo DiCaprio", "Novak Djokovic", "Taylor Swift", "Edward Jenner", "Stephen Jay Gould", "Tim Berners-Lee", "Paul Gauguin", "Diego Rivera", "Andy Warhol", "Friedrich Schiller", "Fyodor Dostoevsky", "Franz Liszt", "Johnny Cash", "Curtis Mayfield", "Queen Elizabeth II", "Vaclav Havel", "Harry S. Truman", "Jackie Robinson", "Wilma Rudolph", "Arthur Ashe", "Simone Biles", "Ian McKellen", "Buzz Aldrin"],
    details: [
      "El Farol sirve para iluminar, no para congregar multitudes — tiendes a darle más vueltas a una pregunta en privado que a hablarla en voz alta. Lo que convierte ese hábito en algo útil en lugar de simplemente introvertido es combinar el análisis riguroso con un instinto que casi siempre acierta, por lo que rara vez te conformas con la primera explicación que aparece.",
      "Puedes ir muy hondo en un tema cuando lo decides tú, pero un reglamento que no se dobla ante nueva evidencia te pierde rápido — tanto en la religión organizada como en la política de oficina. El tiempo a solas no es un déficit para ti; es la única condición bajo la cual tu pensamiento realmente se aclara.",
      "Esa misma autosuficiencia se lee como distancia para quienes intentan acercarse. Eres genuinamente bueno en la curiosidad inicial de conocer a alguien — las preguntas, la atención — pero el seguimiento emocional posterior no sale con la misma naturalidad. Dale un problema real y una habitación tranquila para trabajar, sin embargo, y aguantarás más que casi cualquier otro."
    ]
  },
  8: {
    title: "El Triunfador",
    symbol: "La Balanza",
    meaning: "Ambición y éxito material. Tienes un impulso natural hacia el logro, la autoridad y la abundancia.",
    strengths: ["Ambición estratégica", "Buen juicio con los recursos", "Presencia ejecutiva natural", "Resiliente ante los contratiempos"],
    challenges: ["Liga la autoestima a los resultados", "Puede priorizar el trabajo sobre las personas", "Luchas de poder"],
    compatible: [2, 4, 22],
    figures: ["Michelangelo", "Rembrandt", "Catherine the Great", "Ludwig van Beethoven", "Elizabeth Blackwell", "Harriet Tubman", "Andrew Carnegie", "Alexander Graham Bell", "Oscar Wilde", "Emmeline Pankhurst", "Rudyard Kipling", "Pablo Picasso", "Dorothy Day", "George Orwell", "Jonas Salk", "Nelson Mandela", "Rosalind Franklin", "James Baldwin", "Paul Newman", "Cesar Chavez", "Neil Armstrong", "Bob Dylan", "Aretha Franklin", "Barbra Streisand", "Martin Scorsese", "Aung San Suu Kyi", "Robin Williams", "Sandra Bullock", "Matt Damon", "Dwayne Johnson", "Dmitri Mendeleev", "Erwin Schrödinger", "Richard Feynman", "Katherine Johnson", "Hedy Lamarr", "Johannes Vermeer", "Mary Cassatt", "Ezra Pound", "Henry James", "Isabel Allende", "Naguib Mahfouz", "Johann Sebastian Bach", "Buddy Holly", "Sun Yat-sen", "Willy Brandt", "Francois Mitterrand", "Boris Yeltsin", "Deng Xiaoping", "Gerald Ford", "Lyndon B. Johnson", "Ulysses S. Grant", "James Monroe", "Huey Newton", "Medgar Evers", "Ibn Battuta", "Al-Khwarizmi", "Jesse Owens", "Wayne Gretzky", "Usain Bolt", "Roger Federer", "Ingrid Bergman", "Grace Kelly", "Elizabeth Taylor"],
    details: [
      "La Balanza pesa el esfuerzo frente al resultado, y tiendes a juzgar tu propia vida de la misma manera — cuanto mayor es el objetivo, más significa alcanzarlo de verdad. El dinero y el estatus no son realmente la meta para ti, sino el recibo que demuestra que el trabajo ocurrió.",
      "Que alguien a quien no respetas te diga lo que tienes que hacer es casi intolerable. Lideras con la misma naturalidad con que respiras, por lo que enfrentarte a la autoridad es casi automático para ti, aunque ceder claramente costara menos. La lección más lenta es que toda relación, incluida la de un jefe, funciona con el dar y el recibir, no sólo con que tengas razón.",
      "Sin gestionar, ese impulso se convierte en una carga de estrés que acaba frenando el mismo ascenso que lo alimenta. Y en el amor apareces como apareces en todo: confiable, sólido, proveedor — más cercano a una sociedad bien gestionada que a un romance arrebatador, pero no menos leal por ello."
    ]
  },
  9: {
    title: "El Humanitario",
    symbol: "El Horizonte",
    meaning: "Humanitarismo y culminación. Te guía la compasión, el idealismo y el deseo de devolver algo al mundo.",
    strengths: ["Empatía profunda", "Idealismo de gran alcance", "Generoso con el tiempo y los recursos", "Perspectiva sabia"],
    challenges: ["Le cuesta soltar", "Tendencias al martirio", "Se decepciona con el egoísmo ajeno"],
    compatible: [3, 6, 33],
    figures: ["Sojourner Truth", "Henry David Thoreau", "Maria Mitchell", "Gustave Flaubert", "Louisa May Alcott", "John Muir", "John D. Rockefeller", "Anton Chekhov", "Mahatma Gandhi", "Albert Schweitzer", "Carl Jung", "Virginia Woolf", "Khalil Gibran", "Zora Neale Hurston", "Marian Anderson", "Mother Teresa", "Jimmy Carter", "Elvis Presley", "Jimi Hendrix", "Bob Marley", "Prince", "Jim Carrey", "Whitney Houston", "Alicia Keys", "Serena Williams", "Ariana Grande", "Malala Yousafzai", "Joseph Lister", "Henri de Toulouse-Lautrec", "Haruki Murakami", "George Frideric Handel", "Johannes Brahms", "Billie Holiday", "Ray Charles", "Dolores Huerta", "Angela Davis", "Thurgood Marshall", "Pope John XXIII", "G.K. Chesterton", "Jack Nicklaus", "Morgan Freeman", "Anthony Hopkins", "Ferdinand Magellan", "Marco Polo"],
    details: [
      "El Horizonte se gana caminando hacia él, y así es también tu sabiduría particular — menos filosofía prestada, más el poso de haber pasado realmente por algo y haber salido al otro lado. La gente acaba apoyándose en ti exactamente por eso, y tú sueles permitírselo, porque lo que sabes genuinamente ayuda.",
      "Una atracción hacia algo más grande que tú — espiritual, religioso, o simplemente un fuerte presentimiento — a menudo corre por debajo de la superficie, menos como hábito que como lastre. Cuando la lógica se agota en medio de una crisis, eso es lo que suele estabilizarte.",
      "Te presentarás por cualquiera que haya sido hecho sentir pequeño, sin que te lo pidan dos veces. Lo que cuesta más es admitir que a veces ese eres tú — años de cargar con tu propio peso en silencio significan que rara vez dejas que la gente vea la lucha, y aceptar ayuda es la mitad más difícil de un ciclo con el que eres generoso en la otra dirección."
    ]
  },
  11: {
    title: "El Maestro Intuitivo",
    symbol: "El Espejo",
    meaning: "Número Maestro — intuición e iluminación. Un 2 intensificado: perspicacia espiritual unida al potencial de inspirar a otros.",
    strengths: ["Intuición elevada", "Inspira con su presencia", "Ve patrones que otros no perciben", "Empatía visionaria"],
    challenges: ["Energía nerviosa, propensa a la ansiedad", "Se fija estándares imposibles", "Absorbe las emociones ajenas con demasiada intensidad"],
    compatible: [2, 7, 22],
    figures: ["Julius Caesar", "Wolfgang Amadeus Mozart", "Hans Christian Andersen", "Otto von Bismarck", "Jules Verne", "Booker T. Washington", "Beatrix Potter", "Mary McLeod Bethune", "Coco Chanel", "Rosa Parks", "Bill Clinton", "Michael Jordan", "Michelle Obama", "David Beckham", "J.M.W. Turner", "Édouard Manet", "Berthe Morisot", "Willa Cather", "Antonio Vivaldi", "Joseph Haydn", "Franz Schubert", "Giacomo Puccini", "Claude Debussy", "Édith Piaf", "Chiang Kai-shek", "Ronald Reagan", "John Adams", "Ella Baker", "Reinhold Niebuhr", "Pelé", "Diego Maradona", "Edmund Hillary", "Valentina Tereshkova"],
    details: [
      "El Espejo refleja lo que normalmente es invisible, y eso es lo que hacen tus instintos — una lectura de personas y situaciones que va mucho más allá de los presentimientos ordinarios, más cerca de lo que otros podrían llamar un sexto sentido. El propósito de ese don nunca fue solo tenerlo; está pensado para ponerse al servicio de alguien más.",
      "Cargar con un Número Maestro pesa más de lo que parece, y el 11 no es excepción — la duda de uno mismo y una energía nerviosa y tensa tienden a acompañar este camino, haciendo genuinamente difícil confiar en lo que percibes en lugar de cuestionarlo. La mayor parte del trabajo es esa confianza, no la sensibilidad en sí, que nunca estuvo realmente en duda.",
      "Probablemente crees en algo más grande que lo cotidiano, aunque la religión organizada nunca haya sido del todo la forma adecuada para ti — se trata más de alcanzar una comprensión real que de seguir un guión. En las relaciones cercanas a menudo intuyes lo que alguien necesita antes de que lo diga, que es exactamente por qué la gente se siente atraída hacia ti sin saber muy bien por qué."
    ]
  },
  22: {
    title: "El Gran Constructor",
    symbol: "El Plano",
    meaning: "Número Maestro — el gran constructor. Un 4 intensificado: la disciplina para convertir grandes visiones en realidades duraderas.",
    strengths: ["Convierte la visión en estructura", "Opera a gran escala", "Ejecución disciplinada", "Idealismo práctico"],
    challenges: ["Presión autoimpuesta aplastante", "Miedo a no estar a la altura del potencial", "Se excede en el alcance"],
    compatible: [4, 8, 11],
    figures: ["Harriet Beecher Stowe", "Mark Twain", "Ida B. Wells", "Rachel Carson", "Anne Sexton", "Dalai Lama", "Paul McCartney", "Richard Branson", "Will Smith", "Francis Crick", "Chinua Achebe", "Antonín Dvořák", "Miles Davis", "Charlie Parker", "Andrew Johnson"],
    details: [
      "El Plano solo vale algo una vez que está construido, y ese es el estándar al que tiendes a someterte — el número más capaz de convertir un sueño difuso en algo dentro de lo que puedes pararte. Hay un peso real en ello también: puede sentirse como si te hubieran entregado un don con el que ahora le debes algo construido al mundo, aunque lleve años descubrir qué.",
      "Lo que te diferencia de otros trabajadores esforzados no es el empeño, sino la escala — rara vez escalas una escalera simplemente por escalar; construyes hacia algo que te sobreviva. Ese mismo sentido de obligación puede agriarse en un miedo agudo a quedarse corto, y aprender a quemar ese miedo como combustible en lugar de paralizarse bajo él es la mayor parte del trabajo.",
      "Lideras bien, tanto a ti mismo como a los demás, aunque te apoyes tanto en la lógica que desde fuera parezca puramente práctico. Lo que realmente cuenta para ti es lo concreto: que la cosa exista, terminada, en el mundo. Nadie te exige un listón más alto del que ya te impones tú."
    ]
  },
  33: {
    title: "El Maestro Guía",
    symbol: "La Llama",
    meaning: "Número Maestro — el maestro guía. Un 6 intensificado: el cuidado elevado a una vocación desinteresada y sanadora.",
    strengths: ["Devoción desinteresada hacia los demás", "Presencia sanadora y edificante", "Sabiduría emocional poco común", "Lidera con el ejemplo"],
    challenges: ["Autosacrificio extremo", "Rara vez pide ayuda", "Agotamiento por cargar con los demás"],
    compatible: [6, 9, 11],
    figures: ["Wilbur Wright", "Vladimir Lenin", "Meryl Streep", "Fred Hampton"],
    details: [
      "La Llama es la marca más rara de todo el dial — hace falta una alineación inusual de los números de la fecha de nacimiento para llegar aquí, y quienes lo hacen reciben el nombre de Maestros Guías: sanadores que muestran a otros el camino de regreso a su propio corazón, sobre todo con el ejemplo.",
      "El desinterés atraviesa casi todo lo que haces. Escuchas sin esperar tu turno para hablar, y ofreces un tipo de apoyo emocional genuinamente difícil de encontrar en otro lugar — por eso quienes te conocen de cerca se consideran afortunados. La otra cara es que ese mismo instinto de dar primero puede dejar tus propias necesidades sin atender durante años seguidos.",
      "Sostener este camino es tanto peso como don: profundidad espiritual y empatía reales, junto a una serie de pruebas difíciles a lo largo del camino. La más importante es aprender a sanarte a ti mismo antes de poder hacer ningún bien real a la sanación de los demás — una lección que puede llevar casi toda una vida, pero el autoconocimiento que deja vale cada kilómetro del trayecto."
    ]
  }
};
