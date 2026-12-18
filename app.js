const ASSETS = {
  hero: "assets/hero-architecture.png",
  reading: "assets/reading-still-life.png",
  studio: "assets/studio-process.png",
  portrait: "assets/sarita-camargo-prado.jpg",
  animals: "assets/animales-arquitectos.jpeg",
  readingOneCard: "assets/lectura-01-animales-arquitectos-4x3.png",
  readingOneHero: "assets/lectura-01-animales-arquitectos-16x9.png",
  readingTwoCard: "assets/lectura-02-genius-loci-4x3.png",
  readingTwoHero: "assets/lectura-02-genius-loci-16x9.png",
  readingThree: "assets/lectura-03-arquitectura-de-la-ciudad.jpeg",
  readingFour: "assets/lectura-04-arquitectura-sin-arquitectos.jpeg",
  readingFourCard: "assets/lectura-04-arquitectura-sin-arquitectos-4x3.png",
  readingFourHero: "assets/lectura-04-arquitectura-sin-arquitectos-16x9.png",
  readingFiveCard: "assets/lectura-05-manual-de-conceptos-4x3.jpg",
  readingFiveHero: "assets/lectura-05-manual-de-conceptos-16x9.jpg",
  readingSixCard: "assets/lectura-06-casa-farnsworth-4x3.png",
  readingSixHero: "assets/lectura-06-casa-farnsworth-16x9.png",
  readingSixSupport: "assets/lectura-06-casa-farnsworth-apoyo.jpg",
  readingSevenCard: "assets/lectura-07-pensar-con-las-manos-4x3.jpg",
  readingSevenHero: "assets/lectura-07-pensar-con-las-manos-16x9.jpg",
  exerciseStructure: "assets/ejercicio-01-estructura.jpeg",
  exerciseDrawing: "assets/ejercicio-01-dibujo.jpeg",
  exerciseModel: "assets/ejercicio-01-maqueta.jpeg",
  exerciseModelCard: "assets/ejercicio-01-maqueta-4x3.png",
  exerciseModelHero: "assets/ejercicio-01-maqueta-16x9.png",
  exerciseInterior: "assets/ejercicio-01-interior.jpeg",
  exerciseTwoCard: "assets/ejercicio-02-portada-4x3.png",
  exerciseTwoHero: "assets/ejercicio-02-portada-16x9.png",
  exerciseTwoPerspective: "assets/ejercicio-02-perspectiva-casa-universidad.png",
  exerciseTwoRoute: "assets/ejercicio-02-recorrido.png",
  exerciseTwoRoomPerspective: "assets/ejercicio-02-habitacion-perspectiva.png",
  exerciseTwoRoomPlan: "assets/ejercicio-02-habitacion-planta.png",
  exerciseThreeCard: "assets/ejercicio-03-vegetales-4x3.jpg",
  exerciseThreeHero: "assets/ejercicio-03-vegetales-16x9.jpg",
  exerciseFourCard: "assets/ejercicio-04-maqueta-4x3.jpg",
  exerciseFourHero: "assets/ejercicio-04-maqueta-16x9.jpg",
  exerciseFourPhotos: [1, 2, 3, 4, 5, 6].map(n => `assets/ejercicio-04-fotografia-0${n}.jpg`),
  exerciseFiveCard: "assets/ejercicio-05-theo-jansen-4x3.jpg",
  exerciseFiveHero: "assets/ejercicio-05-theo-jansen-16x9.jpg"
};

// Edita este bloque durante el semestre: cada objeto crea automáticamente una tarjeta y su página individual.
const content = {
  lecturas: [
    {
      id: "lectura-01",
      number: "01",
      date: "02/09/2026",
      title: "Animales Arquitectos",
      author: "Juhani Pallasmaa",
      image: ASSETS.readingOneCard,
      heroImage: ASSETS.readingOneHero,
      excerpt: "Una mirada a las construcciones de los animales y a su capacidad para transformar paisajes y ecosistemas.",
      information: "El texto explica cómo las estructuras y actividades constructivas de los animales pueden transformar el paisaje y los ecosistemas. Se presentan ejemplos de hormigas, termitas, castores, conejos, ovejas y aves, mostrando que sus construcciones pueden alcanzar grandes escalas y generar cambios importantes en el ambiente.",
      ideas: [
        "Los animales pueden modificar significativamente su entorno mediante sus construcciones.",
        "Las construcciones animales pueden transformar el suelo, la vegetación y los ecosistemas.",
        "Algunas especies trabajan o interactúan con otras para producir grandes transformaciones en el paisaje.",
        "Las estructuras animales pueden generar nuevos hábitats y favorecer la biodiversidad.",
        "La arquitectura animal está relacionada con la adaptación al ambiente y con las necesidades de cada especie."
      ],
      concepts: [
        ["Adaptación ecológica", "capacidad de un organismo para responder y adaptarse a las condiciones de su entorno."],
        ["Transformación del paisaje", "cambios físicos producidos en un territorio por seres vivos."],
        ["Hábitat", "espacio que proporciona las condiciones necesarias para que una especie pueda vivir."],
        ["Biodiversidad", "variedad de especies que existen en un ecosistema."],
        ["Arquitectura animal", "construcción y modificación del entorno realizada por los animales para satisfacer sus necesidades."]
      ],
      interpretation: "Para mí, la lectura muestra que la arquitectura no es exclusiva de los seres humanos, ya que los animales también construyen y transforman su entorno de acuerdo con sus necesidades. Sus estructuras no solo sirven como refugio, sino que pueden modificar todo un ecosistema. Esto permite entender que la arquitectura puede surgir de la adaptación, la necesidad y la relación con el ambiente, algo que también puede servir como inspiración para la arquitectura humana."
    },
    {
      id: "lectura-02",
      number: "02",
      date: "16/09/2026",
      title: "Genius Loci — Paisaje, ambiente y arquitectura",
      author: "Christian Norberg-Schulz",
      image: ASSETS.readingTwoCard,
      heroImage: ASSETS.readingTwoHero,
      excerpt: "Una lectura sobre la identidad, el carácter y el espíritu del lugar, y sobre cómo la arquitectura puede responder a su entorno.",
      information: "Según la lectura, el lugar se define como una totalidad concreta que posee una identidad y un carácter propios. Desde este enfoque fenomenológico, la idea del habitar no consiste solamente en ocupar físicamente un espacio, sino en orientarse y sentirse identificado con el ambiente. Para ello, intervienen elementos fundamentales como el paisaje, el asentamiento, el espacio, el carácter, el exterior, el interior, la tierra, el cielo, los límites, la orientación, la identificación y el genius loci. En consecuencia, el propósito de la arquitectura y su relación con el entorno es responder al carácter del lugar y ayudar a convertir un sitio en un lugar significativo, descubriendo y expresando los significados que ya están presentes en el ambiente.",
      ideas: [
        "El lugar está formado por espacio y carácter.",
        "Cada lugar tiene una identidad particular.",
        "La arquitectura debe relacionarse con las características del lugar.",
        "Habitar significa poder orientarse y sentirse identificado con un lugar.",
        "El Genius Loci representa el espíritu o carácter propio de un lugar."
      ],
      concepts: [
        ["Lugar", "espacio con características e identidad."],
        ["Espacio", "organización física del lugar."],
        ["Carácter", "cualidades que hacen único a un lugar."],
        ["Genius Loci", "espíritu o identidad del lugar."],
        ["Habitar", "relacionarse y sentirse parte de un lugar."],
        ["Orientación", "saber dónde estamos y cómo ubicarnos."],
        ["Identificación", "sentir que pertenecemos a un lugar."]
      ],
      interpretation: "Para mí, la lectura muestra que la arquitectura no debe pensarse solamente como construir un espacio, sino como crear lugares que tengan identidad y que hagan que las personas se sientan parte de ellos."
    },
    {
      id: "lectura-03",
      number: "03",
      date: "07/10/2026",
      title: "La arquitectura de la ciudad",
      author: "Aldo Rossi",
      image: ASSETS.readingThree,
      heroImage: ASSETS.readingThree,
      imageFit: "contain",
      ideasNumbered: true,
      excerpt: "La ciudad como una construcción arquitectónica, histórica y colectiva que se transforma a lo largo del tiempo.",
      information: "Según la lectura, la ciudad se entiende como una construcción arquitectónica, histórica y colectiva que se transforma a lo largo del tiempo. Desde este enfoque, la arquitectura no consiste solamente en diseñar edificios, sino también en crear espacios que respondan a las necesidades de las personas y reflejen la identidad de la sociedad. Para comprender la ciudad, intervienen elementos fundamentales como los hechos urbanos, los monumentos, las viviendas, los espacios públicos y privados, la historia, la cultura y las características propias de cada lugar. Asimismo, la relación entre el individuo y la colectividad permite entender cómo las personas construyen y transforman su entorno. En consecuencia, el propósito de la arquitectura y del urbanismo es estudiar la ciudad de manera integral, reconociendo los elementos que permanecen en el tiempo y los cambios que experimenta, para comprender su organización, conservar su memoria y contribuir a su desarrollo.",
      ideas: [
        "La ciudad como construcción arquitectónica: la ciudad no es únicamente un conjunto de edificios, sino una obra colectiva que evoluciona con el tiempo.",
        "La arquitectura y la sociedad: la arquitectura responde a las necesidades humanas y refleja las costumbres, los valores y la organización de una comunidad.",
        "La relación entre lo individual y lo colectivo: en la ciudad se relacionan las necesidades de cada persona con los intereses de la sociedad, mediante los espacios privados y públicos.",
        "La importancia de la historia: conocer el origen y las transformaciones de una ciudad permite comprender su identidad y su estructura actual.",
        "Los hechos urbanos particulares: cada ciudad tiene características propias que deben estudiarse antes de establecer teorías o proponer intervenciones urbanísticas.",
        "Los monumentos y la memoria colectiva: los monumentos representan la historia y los valores de una sociedad, y funcionan como elementos significativos dentro de la ciudad.",
        "La transformación urbana: las ciudades cambian por procesos sociales, económicos y políticos que modifican sus construcciones, sus usos y su organización.",
        "La necesidad de una teoría urbana integral: para comprender la ciudad es necesario combinar métodos históricos, comparativos y arquitectónicos, sin limitarse a una sola perspectiva."
      ],
      concepts: [
        ["Hechos urbanos", "son los elementos y fenómenos que conforman la ciudad, como edificios, calles, viviendas, barrios y monumentos. Su análisis permite comprender la organización y evolución urbana."],
        ["Arquitectura de la ciudad", "es la comprensión de la ciudad como una construcción colectiva que expresa las relaciones entre el espacio, la sociedad y el tiempo."],
        ["Esfera pública y esfera privada", "la esfera pública comprende espacios compartidos, como calles, plazas y parques; la esfera privada incluye lugares de uso particular, como las viviendas. Ambas forman parte de la estructura urbana."],
        ["Monumentos urbanos", "son construcciones que representan la memoria histórica y la identidad de una comunidad, y que pueden permanecer como referencias importantes a lo largo del tiempo."],
        ["Permanencias urbanas", "son los elementos que continúan existiendo a pesar de las transformaciones de la ciudad, como ciertas calles, edificios históricos y monumentos."],
        ["Dinámica urbana", "es el proceso de cambio y desarrollo de la ciudad como resultado de factores sociales, económicos, políticos y arquitectónicos."],
        ["Locus", "es el lugar concreto donde se desarrolla una construcción o un hecho urbano, cuyas características físicas, históricas y culturales influyen en su significado."],
        ["Teoría urbana", "es el conjunto de principios, conceptos y métodos que permiten estudiar la ciudad, comprender su estructura y explicar su evolución."]
      ],
      interpretation: [
        "Considero que esta lectura me permite comprender que la ciudad es mucho más que un conjunto de edificios y calles, porque representa la historia, las experiencias y las necesidades de las personas que la habitan. Entiendo que la arquitectura tiene una responsabilidad importante, ya que los espacios que se diseñan influyen en la manera en que las personas viven, se relacionan y se sienten dentro de su entorno.",
        "También interpreto que cada ciudad tiene una identidad propia, determinada por su historia, su ubicación y sus características sociales y culturales. Por eso, antes de proponer una intervención arquitectónica, es importante conocer el lugar, reconocer sus elementos significativos y comprender las necesidades de sus habitantes.",
        "Me parece importante la idea de que algunos elementos urbanos permanezcan en el tiempo, porque ayudan a conservar la memoria colectiva, mientras que otros se transforman para responder a nuevas necesidades. Esto demuestra que la arquitectura debe encontrar un equilibrio entre conservar el pasado y permitir el desarrollo de la ciudad.",
        "En conclusión, entiendo que estudiar la ciudad desde la arquitectura significa analizarla como un sistema en el que se relacionan el espacio, el tiempo y la sociedad. Como estudiante de arquitectura, considero que este conocimiento es fundamental para diseñar espacios que no solo sean funcionales y estéticos, sino que también respeten la identidad del lugar y contribuyan al bienestar de las personas."
      ]
    },
    {
      id: "lectura-04",
      number: "04",
      date: "20/10/2026",
      title: "Arquitectura sin arquitectos",
      author: "Bernard Rudofsky",
      image: ASSETS.readingFourCard,
      heroImage: ASSETS.readingFourHero,
      excerpt: "La arquitectura como expresión de las necesidades humanas, la cultura y la relación de las comunidades con su entorno.",
      information: "Según la lectura Arquitectura sin arquitectos, de Bernard Rudofsky, la arquitectura se entiende como una expresión de las necesidades humanas, la cultura y la relación entre las comunidades y su entorno. Desde este enfoque, construir no depende exclusivamente de arquitectos profesionales, sino también de los conocimientos tradicionales que las personas desarrollan y transmiten a través del tiempo. Para comprender estas construcciones, es importante reconocer elementos como los materiales locales, el clima, el relieve, las costumbres y las formas de organización de cada sociedad. Asimismo, la arquitectura vernácula demuestra cómo las comunidades crean espacios funcionales y adaptados a sus condiciones de vida. En consecuencia, el propósito del autor es destacar el valor de estas construcciones, ampliar la visión tradicional de la historia de la arquitectura y reconocer la importancia de las soluciones arquitectónicas creadas por las propias comunidades.",
      ideas: [
        "La arquitectura va más allá de los arquitectos: las comunidades también desarrollan soluciones constructivas a partir de sus experiencias y conocimientos.",
        "Adaptación al entorno: las construcciones tradicionales responden al clima, al terreno y a los materiales disponibles en cada lugar.",
        "Relación entre arquitectura y cultura: las viviendas reflejan las costumbres, las necesidades y las formas de vida de sus habitantes.",
        "Valor de la arquitectura popular: estas construcciones poseen importancia funcional, histórica y estética, aunque no siempre sean reconocidas por la arquitectura académica.",
        "Importancia de la comunidad: la experiencia colectiva permite crear espacios que responden a las condiciones particulares de cada sociedad."
      ],
      concepts: [
        ["Arquitectura vernácula", "construcciones tradicionales desarrolladas por las comunidades mediante conocimientos transmitidos entre generaciones."],
        ["Arquitectura sin genealogía", "perspectiva que busca reconocer formas de arquitectura que quedan fuera de los relatos históricos convencionales."],
        ["Adaptación al entorno", "relación entre las características de una construcción y las condiciones naturales del lugar."],
        ["Conocimiento tradicional", "saberes y técnicas constructivas que se desarrollan mediante la experiencia y se transmiten a lo largo del tiempo."],
        ["Identidad cultural", "características y costumbres de una comunidad que se reflejan en sus espacios y construcciones."],
        ["Funcionalidad", "capacidad de la arquitectura para responder a las necesidades cotidianas de las personas."]
      ],
      interpretation: "Considero que Arquitectura sin arquitectos nos invita a reconocer que la arquitectura no se limita al diseño de edificios realizados por profesionales, sino que también surge de la creatividad, la experiencia y las necesidades de las comunidades. Desde mi perspectiva como estudiante de arquitectura, considero importante observar cómo las construcciones tradicionales aprovechan los materiales disponibles y se adaptan al clima y al terreno. Esto demuestra que una buena solución arquitectónica no depende únicamente de la apariencia, sino también de su funcionalidad y de su relación con el contexto. Además, la lectura me permite comprender la importancia de valorar la identidad cultural de cada lugar y aprender de las técnicas constructivas tradicionales. Por ello, pienso que la arquitectura debe integrar el conocimiento técnico con las necesidades humanas, respetando tanto el entorno natural como las costumbres de quienes habitan los espacios."
    },
    {
      id: "lectura-05",
      number: "05",
      date: "04/11/2026",
      title: "Manual de conceptos de formas arquitectónicas",
      author: "Edward T. White",
      image: ASSETS.readingFiveCard,
      heroImage: ASSETS.readingFiveHero,
      excerpt: "Una recopilación de conceptos fundamentales para comprender y desarrollar el proceso de diseño arquitectónico.",
      information: "El libro presenta una recopilación de conceptos fundamentales para comprender y desarrollar el proceso de diseño arquitectónico. El autor busca proporcionar un vocabulario que permita analizar, organizar y representar las ideas que surgen durante la creación de un proyecto. A lo largo del texto se desarrollan temas relacionados con el agrupamiento y la zonificación funcional, el espacio arquitectónico, la circulación y la forma del edificio, la respuesta al contexto y la envoltura del edificio. Asimismo, explica la importancia de utilizar los conceptos arquitectónicos como herramientas para tomar decisiones durante el diseño y encontrar soluciones coherentes con las necesidades del proyecto.",
      ideas: [
        "Los conceptos arquitectónicos funcionan como herramientas que permiten organizar y desarrollar las ideas durante el proceso de diseño.",
        "Es importante contar con un vocabulario arquitectónico que facilite la comprensión y aplicación de los diferentes principios del diseño.",
        "La organización y zonificación funcional permiten establecer relaciones entre los espacios de acuerdo con las actividades que se desarrollan en ellos.",
        "El espacio arquitectónico debe analizarse teniendo en cuenta sus características, dimensiones, cualidades y posibilidades de uso.",
        "La circulación y la forma del edificio deben relacionarse para garantizar una organización adecuada de los espacios.",
        "El diseño arquitectónico debe considerar las condiciones del contexto y la relación del edificio con su entorno.",
        "La envoltura del edificio constituye un elemento importante en la configuración y definición de la propuesta arquitectónica."
      ],
      concepts: [
        ["Agrupamiento y zonificación funcional", "organización de los espacios de acuerdo con sus funciones, actividades y relaciones, permitiendo establecer una distribución coherente dentro del proyecto."],
        ["Espacio arquitectónico", "lugar diseñado y organizado para desarrollar actividades humanas, teniendo en cuenta aspectos como sus dimensiones, características y cualidades espaciales."],
        ["Circulación", "sistema de recorridos y conexiones que permite el desplazamiento de las personas entre los diferentes espacios de una edificación."],
        ["Forma del edificio", "configuración física y geométrica de una construcción, determinada por la relación y disposición de sus elementos arquitectónicos."],
        ["Respuesta al contexto", "relación que establece el proyecto arquitectónico con las condiciones de su entorno, considerando aspectos físicos, ambientales y sociales."],
        ["Envoltura del edificio", "conjunto de elementos que delimitan y protegen el espacio interior de una edificación, estableciendo una relación entre el interior y el exterior."]
      ],
      interpretation: "Desde mi perspectiva, esta lectura permite comprender que la arquitectura va mucho más allá de crear formas visualmente atractivas, ya que cada decisión dentro de un proyecto debe tener una intención y responder a una necesidad. Considero que los conceptos presentados por el autor son fundamentales para desarrollar un pensamiento arquitectónico más organizado, porque permiten entender cómo se relacionan los espacios, cómo se distribuyen las actividades y cómo influye el entorno en el diseño. También considero importante reconocer que la forma, la función y la circulación no deben trabajarse de manera independiente, sino como elementos que se complementan para lograr una propuesta arquitectónica coherente. Como estudiante de arquitectura, esta lectura me ayuda a comprender que diseñar implica analizar, experimentar y tomar decisiones conscientes que le den sentido a cada espacio."
    },
    {
      id: "lectura-06",
      number: "06",
      date: "11/11/2026",
      title: "Casa Farnsworth de Mies van der Rohe",
      author: "Entrevista a Ramón Esteve",
      image: ASSETS.readingSixCard,
      heroImage: ASSETS.readingSixHero,
      excerpt: "La importancia arquitectónica de la Casa Farnsworth y el debate entre la belleza y la habitabilidad.",
      information: "El texto analiza la importancia arquitectónica de la Casa Farnsworth, diseñada por Ludwig Mies van der Rohe, y su influencia en la arquitectura moderna. A través de una entrevista al arquitecto Ramón Esteve, se explica cómo esta vivienda se convirtió en un referente por su transparencia, su organización espacial, el uso de estructuras metálicas y su conexión con la naturaleza. También se aborda el debate entre la belleza y la habitabilidad, debido a que, aunque la casa tiene un gran valor arquitectónico, presentó problemas de comodidad, privacidad, temperatura e inundaciones.",
      ideas: [
        "La Casa Farnsworth es una de las obras más representativas e influyentes de la arquitectura del siglo XX.",
        "Su diseño se caracteriza por la transparencia, los grandes paneles de vidrio y una estructura metálica que permite crear espacios abiertos.",
        "La vivienda establece una conexión directa entre los espacios interiores y la naturaleza.",
        "La belleza arquitectónica no siempre garantiza la comodidad y funcionalidad de una vivienda.",
        "La organización espacial busca reducir las divisiones tradicionales y generar continuidad entre los diferentes ambientes.",
        "Los avances tecnológicos actuales permiten solucionar muchos de los problemas que presentó esta construcción.",
        "La Casa Farnsworth demuestra que una obra puede tener imperfecciones como vivienda y, aun así, realizar grandes aportes a la arquitectura."
      ],
      concepts: [
        ["Transparencia arquitectónica", "uso de materiales como el vidrio para permitir la entrada de luz y generar una conexión visual entre el interior y el exterior."],
        ["Organización espacial", "forma en que se distribuyen y relacionan los diferentes espacios dentro de una construcción, de acuerdo con sus usos y funciones."],
        ["Steel frame (estructura metálica)", "sistema constructivo que utiliza elementos de acero para soportar una edificación y permitir espacios amplios con menos divisiones."],
        ["Habitabilidad", "condiciones que debe tener un espacio para garantizar la comodidad, seguridad y bienestar de las personas que lo utilizan."],
        ["Integración con la naturaleza", "relación entre la arquitectura y el entorno natural, buscando conectar la vivienda con el paisaje mediante la visual, la iluminación y la continuidad espacial."],
        ["Unidad espacial", "concepto que busca generar continuidad entre los ambientes, evitando divisiones innecesarias y permitiendo que los espacios se relacionen entre sí."]
      ],
      interpretation: [
        "Para mí, la lectura muestra que la arquitectura no consiste solamente en diseñar construcciones visualmente atractivas, sino también en crear espacios que respondan a las necesidades de quienes los habitan. La Casa Farnsworth es un ejemplo de cómo una idea innovadora puede transformar la manera de entender la arquitectura, especialmente por su transparencia, sus espacios abiertos y su relación con la naturaleza.",
        "Sin embargo, también permite comprender que la belleza y la funcionalidad deben trabajar juntas, porque una vivienda no solo debe ser contemplada, sino que debe ofrecer condiciones adecuadas para vivir. Considero que su mayor enseñanza es que no debemos copiar las formas de las grandes obras arquitectónicas, sino comprender sus ideas y aplicarlas de manera responsable en nuestros propios diseños."
      ],
      support: [[ASSETS.readingSixSupport, "Casa Farnsworth, de Ludwig Mies van der Rohe"]]
    },
    {
      id: "lectura-07",
      number: "07",
      date: "25/11/2026",
      title: "Pensar con las manos",
      author: "Alberto Campo Baeza (2009)",
      image: ASSETS.readingSevenCard,
      heroImage: ASSETS.readingSevenHero,
      excerpt: "La arquitectura comprendida a partir de la relación entre la construcción, la estructura y el entorno.",
      information: "Según las lecturas, la arquitectura se comprende a partir de la relación entre la construcción, la estructura y el entorno. El autor explica cómo existen diferentes maneras de relacionar los edificios con la tierra, mediante lo estereotómico y lo tectónico. También destaca la importancia de los instrumentos de dibujo y las herramientas digitales como medios para comunicar y compartir las ideas arquitectónicas. Finalmente, presenta la obra de Manuel Sánchez Arcas, resaltando la sencillez de sus diseños, la relación entre estructura y espacio, la iluminación y la funcionalidad. En conjunto, estas ideas permiten entender que la arquitectura no consiste solamente en construir, sino en pensar cómo se organiza, se sostiene y se experimenta el espacio.",
      ideas: [
        "La arquitectura puede relacionarse con la tierra de dos maneras: mediante lo estereotómico, que se integra con ella, y lo tectónico, que se separa del suelo.",
        "Los instrumentos de dibujo y las herramientas digitales permiten representar, comunicar y compartir los proyectos arquitectónicos.",
        "La arquitectura debe tener una relación coherente entre la estructura, la construcción y el espacio.",
        "La obra de Manuel Sánchez Arcas demuestra que la sencillez formal puede ir acompañada de calidad espacial, iluminación y funcionalidad."
      ],
      concepts: [
        ["Estereotómico", "arquitectura que se relaciona con la tierra y parece surgir de ella."],
        ["Tectónico", "arquitectura que se separa del suelo y expresa ligereza mediante su estructura."],
        ["Estructura", "elementos que sostienen y dan estabilidad a una construcción."],
        ["Instrumentos de dibujo", "herramientas que permiten representar y desarrollar las ideas arquitectónicas."],
        ["Diafanidad", "cualidad de un espacio abierto, claro y visualmente fluido."],
        ["Funcionalidad", "capacidad de un espacio para responder a las necesidades para las que fue diseñado."]
      ],
      interpretation: "Estas lecturas me permiten comprender que la arquitectura no depende únicamente de la apariencia de una construcción, sino también de cómo se relaciona con el suelo, cómo se sostiene y cómo se organiza el espacio. También entiendo que las herramientas de dibujo y los medios digitales son importantes para expresar nuestras ideas y comunicar los proyectos. Como estudiante de arquitectura, considero que es importante aprender a diseñar teniendo en cuenta tanto los aspectos técnicos y estructurales como la experiencia de las personas que utilizan los espacios."
    }
  ],
  ejercicios: [
    {
      id: "ejercicio-01",
      number: "01",
      date: "16/09/2026",
      title: "Animales Arquitectos",
      image: ASSETS.exerciseModelCard,
      heroImage: ASSETS.exerciseModelHero,
      excerpt: "Representación de un panal de abejas y de la organización de sus celdas.",
      objective: "Reconocer una estructura realizada por un animal.",
      structure: "Panal de abejas.",
      explanation: "Quise representar un panal de abejas, ya que es una estructura natural creada por estos animales a partir de módulos hexagonales que se repiten. Para hacer la forma del panal utilicé un botellón de agua como base y lo fui cubriendo y moldeando con papel kraft. Después agregué las formas hexagonales tanto por fuera como por dentro utilizando cartón, para representar las celdas que conforman el panal y su organización interna.",
      gallery: [
        [ASSETS.exerciseStructure, "Fotografía de la estructura natural"],
        [ASSETS.exerciseDrawing, "Dibujo del panal"],
        [ASSETS.exerciseModel, "Maqueta"],
        [ASSETS.exerciseInterior, "Interior de la maqueta"]
      ]
    },
    {
      id: "ejercicio-02",
      number: "02",
      date: "22/09/2026",
      title: "El espíritu del lugar",
      image: ASSETS.exerciseTwoCard,
      heroImage: ASSETS.exerciseTwoHero,
      excerpt: "Reflexión sobre el espíritu del lugar y su relación con la forma en que habitamos y comprendemos los espacios.",
      objective: "Realizar un manuscrito sobre la lectura donde se realice una reflexión personal sobre el espíritu del lugar y dibujar nuestra habitación y el recorrido desde la casa a la universidad.",
      manuscript: [
        "Para mí, el espíritu del lugar es aquello que hace que un espacio tenga una identidad propia y que lo diferencie de otros. Después de leer a Christian Norberg-Schulz, entendí que un lugar no es solamente un espacio físico, sino que también está relacionado con lo que transmite y con la forma en que las personas lo perciben. Cada lugar tiene características propias que se pueden reconocer en su ambiente, su paisaje, sus formas y sus elementos. Por eso, considero que conocer un lugar antes de intervenirlo es importante, porque la arquitectura debe tener en cuenta lo que ya existe.",
        "También entendí que el espíritu del lugar está muy relacionado con la manera en que las personas lo habitan. Un espacio puede ser bonito, pero si no permite que las personas se orienten, se identifiquen o se sientan cómodas, puede no llegar a convertirse en un verdadero lugar. Para mí, habitar significa crear una relación con el espacio y sentir que pertenecemos a él. Esto me hace pensar que los recuerdos y las experiencias también influyen en la forma en que percibimos un lugar. Por ejemplo, un espacio puede tener un significado especial para una persona debido a las experiencias que ha vivido allí.",
        "Como estudiante de arquitectura, esta lectura me hace pensar que diseñar no consiste solamente en crear una construcción, sino en entender el contexto donde esta se va a desarrollar. El espíritu del lugar puede servir como una guía para crear espacios que tengan sentido y que se relacionen con su entorno. Creo que una buena arquitectura debería respetar las características del lugar y, al mismo tiempo, aportar algo nuevo sin perder su identidad. Después de esta lectura, entiendo que la arquitectura también tiene la responsabilidad de crear lugares donde las personas puedan orientarse, identificarse y sentirse parte de ellos."
      ],
      galleryLabel: "Evidencias",
      gallery: [
        [ASSETS.exerciseTwoRoute, "Recorrido desde la casa hasta la universidad"],
        [ASSETS.exerciseTwoRoomPerspective, "Perspectiva de la habitación"],
        [ASSETS.exerciseTwoRoomPlan, "Planta de la habitación"],
        [ASSETS.exerciseTwoPerspective, "Perspectiva de la casa a la universidad"]
      ]
    },
    {
      id: "ejercicio-03",
      number: "03",
      date: "28/10/2026",
      title: "El vegetal como generador de espacialidad",
      image: ASSETS.exerciseThreeCard,
      heroImage: ASSETS.exerciseThreeHero,
      excerpt: "Exploración de las posibilidades formales y espaciales del pimentón, el tomate y la cebolla a partir de sus estructuras internas.",
      sections: [
        ["Descripción del ejercicio", [
          "El ejercicio consistió en explorar las posibilidades formales y espaciales de diferentes vegetales a partir de sus estructuras internas. Para su desarrollo se seleccionaron tres vegetales: pimentón, tomate y cebolla, realizando cortes que permitieran reconocer sus configuraciones internas y obtener superficies para elaborar sellos e imprimir sus formas sobre una hoja de papel.",
          "A partir de las impresiones obtenidas, se buscó identificar las geometrías, los vacíos, las texturas y las relaciones entre los elementos, interpretándolos como posibles espacios arquitectónicos."
        ]],
        ["Interpretación arquitectónica", [
          "A partir de las impresiones se realizó una interpretación de las formas obtenidas, entendiendo los vacíos como espacios habitables y las partes sólidas como posibles elementos de delimitación o configuración espacial.",
          "Se incorporó la figura humana como referencia de escala, permitiendo establecer una relación entre las dimensiones de las formas y el cuerpo humano, y comprender cómo podría experimentarse la espacialidad propuesta."
        ]],
        ["Reflexión personal", [
          "Este ejercicio permitió comprender cómo elementos naturales, como los vegetales, pueden convertirse en referentes para la exploración y creación de espacios arquitectónicos. A través de sus cortes fue posible reconocer que las formas orgánicas poseen diferentes configuraciones, proporciones, texturas y vacíos que pueden reinterpretarse desde la arquitectura."
        ]]
      ]
    },
    {
      id: "ejercicio-04",
      number: "04",
      date: "04/11/2026",
      title: "Exploración fotográfica de la maqueta de taller 1 como herramienta arquitectónica",
      image: ASSETS.exerciseFourCard,
      heroImage: ASSETS.exerciseFourHero,
      excerpt: "Representación y análisis de la maqueta a través de diferentes encuadres, perspectivas, luces y sombras.",
      sections: [
        ["Descripción del ejercicio", [
          "Esta exploración fotográfica tiene como propósito representar y analizar la maqueta a través de diferentes encuadres y perspectivas. Mediante el manejo de la luz, las sombras y los contrastes, se busca destacar los volúmenes, las formas y las relaciones espaciales que componen la propuesta. A través de cada fotografía, es posible descubrir nuevos detalles y maneras de interpretar el espacio, comprendiendo cómo la composición puede generar diferentes sensaciones visuales y arquitectónicas."
        ]]
      ],
      galleryLabel: "Evidencias",
      gallery: ASSETS.exerciseFourPhotos.map((photo, index) => [photo, `Fotografía ${index + 1}`])
    },
    {
      id: "ejercicio-05",
      number: "05",
      date: "11/11/2026",
      title: "Reflexión sobre la obra de Theo Jansen",
      image: ASSETS.exerciseFiveCard,
      heroImage: ASSETS.exerciseFiveHero,
      excerpt: "Reflexión sobre las «Bestias de la playa» de Theo Jansen y su relación con la arquitectura y la tecnología.",
      sections: [
        ["¿Qué nos enseña el video?", [
          "El video nos enseña que la creatividad y la ciencia pueden trabajar juntas para crear cosas extraordinarias. Theo Jansen demuestra que es posible construir estructuras capaces de moverse por sí mismas utilizando materiales sencillos, como tubos de plástico, y aprovechando la fuerza del viento.",
          "Sus creaciones, conocidas como “Bestias de la playa”, nos hacen reflexionar sobre cómo podemos observar la naturaleza e inspirarnos en ella para desarrollar nuevas ideas. También nos enseñan que la innovación no depende únicamente de la tecnología avanzada, sino de la imaginación, la experimentación y el conocimiento."
        ]],
        ["¿Se puede relacionar con la arquitectura?", [
          "Sí, porque tanto la obra de Theo Jansen como la arquitectura buscan crear estructuras que tengan una función y respondan a su entorno. Sus mecanismos nos permiten entender la importancia de la geometría, las proporciones, el equilibrio y la estabilidad.",
          "Además, sus obras demuestran cómo una estructura puede adaptarse a las condiciones del ambiente, algo que también se tiene en cuenta al diseñar edificios, especialmente al aprovechar factores naturales como el viento, la luz y el movimiento del entorno."
        ]],
        ["¿Cuál sería la relación entre arquitectura y tecnología?", [
          "La relación entre arquitectura y tecnología está en cómo ambas se complementan para encontrar nuevas soluciones a las necesidades humanas. La tecnología permite experimentar con nuevos materiales, herramientas y sistemas constructivos que hacen posible crear espacios más eficientes, resistentes y sostenibles.",
          "La obra de Theo Jansen es un ejemplo de cómo el conocimiento científico y tecnológico puede convertirse en una creación funcional. De la misma manera, en la arquitectura se pueden utilizar mecanismos, automatización y energías naturales para diseñar edificios que aprovechen mejor los recursos y se adapten a su entorno."
        ]],
        ["Reflexión final", [
          "Personalmente, considero que la obra de Theo Jansen nos demuestra que la arquitectura no debe limitarse solamente a diseñar edificios que sean visualmente atractivos, sino que también debe explorar nuevas posibilidades a través de la creatividad, la ciencia y la tecnología. Me parece interesante cómo, a partir de elementos simples, se pueden crear estructuras complejas capaces de moverse y relacionarse con la naturaleza. Esto me hace pensar que, como futuros arquitectos, debemos aprender a observar nuestro entorno y encontrar formas innovadoras de aprovechar los recursos naturales para crear espacios que no solo sean estéticos, sino también funcionales y sostenibles."
        ]]
      ],
      video: { id: "gYS0fhFI4AU", title: "Theo Jansen y sus «bestias de la playa» | Euromaxx", source: "DW Español" }
    }
  ],
  trabajos: [
    {
      id: "trabajo-01",
      number: "01",
      date: "25/11/2026",
      title: "El Genius Loci (Espíritu del Lugar)",
      theme: "Jardín Botánico de la Universidad del Tolima",
      image: "assets/trabajo-01-genius-loci-4x3.jpg",
      heroImage: "assets/trabajo-01-genius-loci-16x9.jpg",
      excerpt: "Visita a un lugar de la Universidad y ejercicio de observación sobre su espíritu: el Jardín Botánico de la Universidad del Tolima.",
      sections: [
        ["Objetivo", [
          "Realizar una visita a un lugar de la Universidad y realizar un ejercicio de observación."
        ]],
        ["Preguntas orientadoras", [
          { list: [
            "¿Qué hace único o especial a este lugar?",
            "¿Qué sensaciones transmite?",
            "¿Qué sonidos, olores, colores y texturas predominan?",
            "¿Cómo se comportan las personas en él?",
            "¿Qué elementos naturales o construidos contribuyen a su identidad?"
          ] }
        ]],
        ["Entregable", [
          { list: [
            "Fotografías.",
            "Dibujos realizados a mano.",
            "Identificación del espacio: qué elementos naturales y construidos tiene, cómo es la ventilación, la iluminación natural y artificial, la relación de las personas en el lugar y los recorridos.",
            "Párrafo de reflexión personal (100 palabras)."
          ] }
        ]],
        ["Identificación del espacio", [
          "Lugar: Jardín Botánico de la Universidad del Tolima.",
          "El lugar observado corresponde al Jardín Botánico de la Universidad del Tolima. Es un espacio que integra la arquitectura con la naturaleza, caracterizado por la presencia de árboles, plantas y un edificio de varios niveles. Su diseño combina materiales naturales y elementos modernos, creando un ambiente agradable para la comunidad universitaria."
        ]],
        ["Elementos naturales y construidos", [
          { title: "Elementos naturales", list: [
            "Árboles de gran altura.",
            "Vegetación abundante.",
            "Plantas trepadoras en algunas fachadas.",
            "Luz natural filtrada por las hojas."
          ] },
          { title: "Elementos construidos", list: [
            "Edificio de dos niveles.",
            "Grandes ventanales.",
            "Estructuras de madera.",
            "Muros revestidos en piedra.",
            "Espacio cubierto en el primer nivel.",
            "Senderos y zonas de circulación peatonal."
          ] }
        ]],
        ["Iluminación y ventilación", [
          "La iluminación natural es importante en este espacio, ya que los grandes ventanales permiten el ingreso de luz al interior del edificio. Los árboles generan sombras y contrastes que hacen más agradable el ambiente.",
          "La ventilación se favorece por los espacios parcialmente abiertos y la presencia de vegetación, que proporciona sombra y frescura. El área cubierta permite que las personas permanezcan protegidas del sol y disfruten del entorno."
        ]],
        ["Colores y texturas", [
          "En el lugar predominan los tonos verdes de la vegetación, el café rojizo de las estructuras de madera, los tonos beige de la piedra y el gris del pavimento.",
          "Se encuentran diferentes texturas, como la rugosidad de la piedra, la superficie lisa del vidrio, la madera y las hojas de las plantas. La combinación de estos materiales genera un contraste entre lo natural y lo construido."
        ]],
        ["Recorridos y relación con las personas", [
          "El espacio permite la circulación y permanencia de estudiantes. El área cubierta funciona como un lugar de encuentro, descanso y conversación. Los senderos conectan el edificio con las zonas exteriores y permiten recorrer el entorno.",
          "Las personas utilizan este lugar para compartir, descansar y relacionarse con la naturaleza, convirtiéndolo en un espacio importante dentro de la universidad."
        ]],
        ["Sensaciones que transmite", [
          "El lugar transmite tranquilidad, frescura y conexión con la naturaleza. La vegetación genera una sensación de protección y privacidad, mientras que la arquitectura aporta una imagen moderna. La combinación de espacios abiertos y cubiertos permite que las personas se relacionen con el entorno de manera cómoda y natural."
        ]],
        ["Reflexión personal", [
          "Al observar este lugar, me llamó la atención la forma en que la arquitectura se integra con la naturaleza. La presencia de árboles, plantas y materiales como la madera y la piedra crea un ambiente tranquilo y agradable. Me transmite una sensación de frescura y descanso, especialmente por las sombras que generan los árboles. También me parece interesante cómo los espacios cubiertos permiten que las personas se reúnan y compartan sin estar completamente expuestas al sol. Considero que este lugar es especial porque no solo cumple una función arquitectónica, sino que también permite una conexión con la naturaleza dentro de la universidad."
        ]],
        ["Dibujos a mano", [
          { gallery: [1, 2, 3].map(n => [`assets/trabajo-01-genius-loci-dibujo-0${n}.jpg`, `Dibujo ${n}`]) }
        ]],
        ["Fotografías", [
          { gallery: [1, 2, 3].map(n => [`assets/trabajo-01-genius-loci-fotografia-0${n}.jpg`, `Fotografía ${n}`]) }
        ]]
      ]
    },
    {
      id: "trabajo-02",
      number: "02",
      date: "25/11/2026",
      title: "Habitar un Lugar-urbano",
      image: "assets/trabajo-02-4x3.jpg",
      heroImage: "assets/trabajo-02-16x9.jpg",
      excerpt: "Observación directa de tres lugares de Girardot (un parque, una plaza y una calle) para reconocer cómo la arquitectura surge de la relación entre las personas, el espacio, la cultura y el ambiente.",
      sections: [
        ["Objetivo", [
          "Reconocer y analizar cómo la arquitectura surge de la relación entre las personas, el espacio, el contexto cultural y las condiciones ambientales, mediante la observación directa de un lugar."
        ]],
        ["Lugar de estudio", [
          "Cada estudiante deberá realizar una visita en un espacio de la ciudad (puede ser en el barrio):",
          { list: ["Una plaza.", "Un parque.", "Una calle."] }
        ]],
        ["Entregable", [
          { list: [
            "3 dibujos realizados a mano por cada lugar observado.",
            "Maqueta (escala libre, cada lugar).",
            "1 párrafo (100 palabras)."
          ] }
        ]]
      ],
      subprojectsLabel: "Lugares observados",
      subprojects: [
        {
          id: "parque-bolivar",
          number: "1",
          title: "Parque Simón Bolívar de Girardot",
          theme: "Parte 1 · Un parque",
          image: "assets/trabajo-02-parque-dibujo-01.jpg",
          heroImage: "assets/trabajo-02-parque-16x9.jpg",
          excerpt: "Un espacio público que reúne actividades de encuentro, circulación y comercio.",
          sections: [
            ["Lugar de estudio", ["Parque Bolívar, Girardot, Cundinamarca."]],
            ["Observación del lugar", [
          { qa: [
            ["¿Cómo está organizado el espacio?", "El parque cuenta con una plazoleta amplia, una zona central circular, caminos peatonales, espacios abiertos, árboles y un espejo de agua con un pequeño puente. Está rodeado de calles y edificaciones."],
            ["¿Qué actividades realizan las personas?", "Las personas caminan, descansan, conversan, se reúnen y utilizan el parque como lugar de paso. También se observa actividad comercial en sus alrededores, con vendedores y establecimientos."],
            ["¿Cómo se relacionan las personas con el espacio?", "Las personas utilizan los caminos para desplazarse y las zonas abiertas para encontrarse y permanecer. Los árboles ofrecen espacios de sombra y el espejo de agua funciona como elemento de contemplación."],
            ["¿Qué elementos naturales se encuentran?", "Se encuentran árboles de diferentes tamaños, vegetación abundante, zonas de sombra, cielo abierto y un espejo de agua."],
            ["¿Qué elementos construidos predominan?", "Se observan caminos de ladrillo, plazoletas pavimentadas, un puente azul, monumentos, fuentes de agua, luminarias, bancas y edificaciones comerciales e institucionales alrededor."],
            ["¿Qué condiciones ambientales se perciben?", "Es un espacio abierto que recibe bastante iluminación solar. Los árboles proporcionan sombra y ayudan a generar ambientes más frescos. También existe circulación de vehículos en las calles cercanas."],
            ["¿Qué importancia tiene este lugar para la ciudad?", "Es un espacio de encuentro y recreación que permite la interacción de las personas, aporta vegetación al entorno urbano y conserva elementos representativos de la identidad de Girardot."]
          ] }
            ]],
            ["Análisis escrito", ["El Parque Bolívar de Girardot es un espacio público que reúne actividades de encuentro, circulación y comercio. Su organización combina una plazoleta amplia, recorridos peatonales, zonas arboladas y un espejo de agua atravesado por un pequeño puente azul. También se observan monumentos, luminarias y edificaciones alrededor. Las personas caminan, conversan, descansan y transitan cerca de vendedores y vehículos. Los árboles proporcionan sombra, mientras las áreas pavimentadas reciben directamente el sol. La presencia de elementos naturales y construidos crea diferentes ambientes y permite que el parque funcione como lugar de reunión, descanso y conexión con la actividad urbana de la ciudad."]],
            ["Dibujos a mano", [{ gallery: [1, 2, 3].map(n => [`assets/trabajo-02-parque-dibujo-0${n}.jpg`, `Dibujo ${n}`]) }]],
            ["Maqueta", [{ gallery: [1, 2].map(n => [`assets/trabajo-02-parque-maqueta-0${n}.jpg`, `Maqueta ${n}`]) }]],
            ["Fotografías", [{ gallery: [1, 2, 3, 4].map(n => [`assets/trabajo-02-parque-fotografia-0${n}.jpg`, `Fotografía ${n}`]) }]]
          ]
        },
        {
          id: "plaza-de-mercado",
          number: "2",
          title: "Plaza de Mercado de Girardot",
          theme: "Parte 2 · Una plaza",
          image: "assets/trabajo-02-mercado-fotografia-01.jpg",
          heroImage: "assets/trabajo-02-mercado-fotografia-04.jpg",
          excerpt: "Un espacio donde el comercio y la vida cotidiana se encuentran.",
          sections: [
            ["Lugar de estudio", ["Plaza de Mercado de Girardot, Cundinamarca."]],
            ["Preguntas de observación y respuestas", [
          { qa: [
            ["¿Cómo está organizado el espacio?", "La plaza está rodeada de locales comerciales y edificios. En su interior y alrededores se encuentran puestos de venta, zonas de circulación peatonal y vehicular, además de espacios abiertos con árboles."],
            ["¿Qué actividades realizan las personas?", "Las personas realizan actividades de compra y venta de alimentos, transporte de mercancías, atención de negocios, circulación y encuentro entre comerciantes y compradores."],
            ["¿Cómo se relacionan las personas con el espacio?", "Las personas utilizan las calles, andenes y puestos comerciales para desarrollar sus actividades. Los vendedores ocupan espacios específicos para ofrecer sus productos, mientras los compradores recorren la plaza."],
            ["¿Qué elementos naturales se encuentran?", "Se observan árboles de gran tamaño que proporcionan sombra, vegetación y espacios de descanso. También se aprovecha la iluminación y ventilación natural."],
            ["¿Qué elementos construidos predominan?", "Predominan los edificios comerciales, locales, cubiertas, puestos de venta, vías pavimentadas, andenes y construcciones cercanas, como la iglesia."],
            ["¿Qué condiciones ambientales se perciben?", "Es un espacio abierto, con bastante exposición al sol, movimiento constante de personas y vehículos. Los árboles ayudan a generar sombra, mientras que las cubiertas protegen algunos puestos del sol."],
            ["¿Qué importancia tiene este lugar para la ciudad?", "Es un espacio importante para la economía y la vida cotidiana de Girardot, porque permite el comercio de alimentos, genera empleo y funciona como punto de encuentro para habitantes y visitantes."]
          ] }
            ]],
            ["Análisis escrito", ["La Plaza de Mercado de Girardot es un espacio donde el comercio y la vida cotidiana se encuentran. Allí, vendedores y compradores desarrollan actividades que generan movimiento durante parte del día. Los puestos de frutas y verduras, las cubiertas y los edificios que rodean la plaza conforman su paisaje urbano. Las calles permiten el acceso de peatones y vehículos, mientras que los árboles cercanos ofrecen sombra y hacen más agradable el recorrido. Este lugar refleja la identidad comercial de Girardot y demuestra cómo la arquitectura, el espacio público y las actividades humanas se relacionan y dan sentido a la ciudad."]],
            ["Dibujos a mano", [{ gallery: [1, 2, 3].map(n => [`assets/trabajo-02-mercado-dibujo-0${n}.jpg`, `Dibujo ${n}`]) }]],
            ["Maqueta", [{ gallery: [1, 2].map(n => [`assets/trabajo-02-mercado-maqueta-0${n}.jpg`, `Maqueta ${n}`]) }]],
            ["Fotografías", [{ gallery: [1, 2, 3, 4].map(n => [`assets/trabajo-02-mercado-fotografia-0${n}.jpg`, `Fotografía ${n}`]) }]]
          ]
        },
        {
          id: "glorieta-carrera-10",
          number: "3",
          title: "Monumento de la Carrera 10, Girardot",
          theme: "Parte 3 · Una calle",
          image: "assets/trabajo-02-glorieta-4x3.jpg",
          heroImage: "assets/trabajo-02-glorieta-fotografia-01.jpg",
          excerpt: "Una glorieta urbana organizada alrededor de una escultura de formas curvas y alargadas.",
          sections: [
            ["Lugar de estudio", ["Glorieta ubicada en la Carrera 10 con Calle 20, Girardot, Cundinamarca."]],
            ["Preguntas de observación y respuestas", [
          { qa: [
            ["¿Cómo está organizado el espacio?", "El espacio está organizado alrededor de una glorieta circular que contiene una escultura de grandes formas curvas. La zona central está rodeada por vías vehiculares, andenes y establecimientos comerciales."],
            ["¿Qué actividades realizan las personas?", "Las personas transitan por las calles y andenes, utilizan motocicletas y automóviles para desplazarse y realizan actividades comerciales en los establecimientos cercanos."],
            ["¿Cómo se relacionan las personas con el espacio?", "Las personas utilizan el lugar principalmente como punto de circulación y conexión entre diferentes sectores de la ciudad. La glorieta organiza el tránsito y funciona como referencia visual para quienes pasan por allí."],
            ["¿Qué elementos naturales se encuentran?", "Se observan árboles, arbustos, pequeñas zonas verdes y plantas ornamentales ubicadas alrededor y dentro de la glorieta. Estos elementos aportan vegetación y contraste con las superficies construidas."],
            ["¿Qué elementos construidos predominan?", "Predominan la escultura central, las vías pavimentadas, los andenes, los edificios comerciales, las fachadas, las luminarias y los bordillos que delimitan la glorieta."],
            ["¿Qué condiciones ambientales se perciben?", "Es un espacio abierto, con bastante iluminación natural y exposición directa al sol. La circulación constante de vehículos genera movimiento y ruido. La vegetación aporta algunas zonas de sombra."],
            ["¿Qué importancia tiene este lugar para la ciudad?", "La glorieta funciona como un punto de referencia urbano y ayuda a organizar la circulación vehicular. Su escultura le proporciona identidad al sector y permite reconocer este lugar dentro del paisaje de Girardot."]
          ] }
            ]],
            ["Análisis escrito", ["El espacio observado corresponde a una glorieta urbana de Girardot, organizada alrededor de una escultura de formas curvas y alargadas. La isla central contiene vegetación baja y está delimitada por un borde elevado. Las vías permiten el tránsito continuo de carros y motocicletas, mientras los andenes conectan los locales comerciales y edificios cercanos. Se observan personas desplazándose, vehículos circulando y actividad en los establecimientos. La escultura funciona como elemento de identidad y referencia visual. La amplitud del cielo y la exposición solar caracterizan el ambiente, con algunas plantas que aportan color y áreas verdes al conjunto urbano."]],
            ["Dibujos a mano", [{ gallery: [1, 2, 3].map(n => [`assets/trabajo-02-glorieta-dibujo-0${n}.jpg`, `Dibujo ${n}`]) }]],
            ["Maqueta", [{ gallery: [1, 2].map(n => [`assets/trabajo-02-glorieta-maqueta-0${n}.jpg`, `Maqueta ${n}`]) }]],
            ["Fotografías", [{ gallery: [1, 2, 3].map(n => [`assets/trabajo-02-glorieta-fotografia-0${n}.jpg`, `Fotografía ${n}`]) }]]
          ]
        }
      ]
    },
    {
      id: "trabajo-03",
      number: "03",
      date: "25/11/2026",
      title: "Fotografía espacio proyecto de taller",
      image: "assets/trabajo-03-maqueta-taller.jpg",
      heroImage: "assets/trabajo-03-maqueta-taller-16x9.jpg",
      excerpt: "Ejercicio fotográfico para identificar claramente el poder (más especial) del espacio del trabajo del taller.",
      sections: [
        ["Objetivo", [
          "Realizar ejercicio fotográfico donde se identifique claramente el poder (más especial) del ESPACIO del trabajo del taller."
        ]],
        ["Entregables", [
          { list: ["1 fotografía."] }
        ]],
        ["Fotografía", [
          { gallery: [["assets/trabajo-03-maqueta-taller.jpg", "Maqueta del proyecto de taller"]] }
        ]]
      ]
    }
  ]
};

const app = document.querySelector("#app");
const nav = document.querySelector("#main-nav");
const toggle = document.querySelector(".menu-toggle");
const imageViewer = document.querySelector("#image-viewer");
const viewerPhoto = document.querySelector("#image-viewer-photo");
const viewerTitle = document.querySelector("#image-viewer-title");
const viewerDownload = document.querySelector("#image-viewer-download");
let viewerTrigger = null;

// Las imágenes nuevas también reciben el visor automáticamente, excepto en Inicio.
function enableImageViewer(section) {
  if (section === "inicio") return;
  app.querySelectorAll("img").forEach(photo => {
    if (photo.closest("a")) return;
    const caption = photo.closest("figure")?.querySelector("figcaption")?.textContent.trim() || photo.alt || "Imagen";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "image-trigger";
    button.setAttribute("aria-label", `Ver imagen completa: ${caption}`);
    button.setAttribute("aria-haspopup", "dialog");
    button.title = "Ver imagen completa";
    button.dataset.caption = caption;
    photo.before(button);
    button.append(photo);
  });
}

app.addEventListener("click", event => {
  const button = event.target.closest(".image-trigger");
  if (!button || !app.contains(button)) return;
  const photo = button.querySelector("img");
  const source = photo.currentSrc || photo.src;
  viewerTrigger = button;
  viewerPhoto.src = source;
  viewerPhoto.alt = photo.alt || button.dataset.caption;
  viewerTitle.textContent = button.dataset.caption;
  viewerDownload.href = source;
  viewerDownload.download = decodeURIComponent(new URL(source).pathname.split("/").pop());
  imageViewer.showModal();
  document.body.classList.add("image-viewer-open");
});

document.querySelector("#image-viewer-close").addEventListener("click", () => imageViewer.close());

imageViewer.addEventListener("click", event => {
  if (event.target !== imageViewer) return;
  const bounds = imageViewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    imageViewer.close();
  }
});

imageViewer.addEventListener("close", () => {
  document.body.classList.remove("image-viewer-open");
  viewerPhoto.removeAttribute("src");
  viewerDownload.removeAttribute("href");
  if (viewerTrigger?.isConnected) viewerTrigger.focus({ preventScroll: true });
  viewerTrigger = null;
});

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
});

const arrow = `<span aria-hidden="true">→</span>`;
const placeholder = text => `<p class="placeholder">${text}</p>`;

function pageHead(number, title, intro) {
  return `<header class="page-head"><div><span class="index-no">${number}</span><h1 class="page-title">${title}</h1></div><p class="lead">${intro}</p></header>`;
}

function home() {
  return `<article class="page">
    <section class="home-hero">
      <div class="hero-kicker"><span class="eyebrow">Arquitectura · Bitácora de semestre</span><span class="eyebrow">Archivo en construcción</span></div>
      <div class="hero-copy"><h1 class="display">Teoría e historia<br>de la <em>arquitectura</em></h1><p class="subtitle">Bitácora académica</p></div>
      <div class="hero-image"><img src="${ASSETS.hero}" alt="Collage editorial de elementos arquitectónicos, planos y maqueta" /></div>
      <div class="hero-info"><span>Sarita Camargo Prado · Estudiante de Arquitectura</span><span>Universidad Tolima · Grupo 02</span><span>Semestre 1</span></div>
    </section>
    <section class="intro"><div><span class="eyebrow">Sobre esta bitácora</span></div><div><p class="lead">Este sitio reúne mi proceso durante la materia: las lecturas que acompañan cada tema, los ejercicios realizados en clase y los trabajos que sintetizan lo aprendido durante el semestre.</p></div><aside>Un archivo vivo para observar cómo cambia mi manera de leer, hacer y aprender arquitectura.</aside><div></div></section>
    <section class="journey"><div class="journey-grid">
      ${[["01","Lecturas","Lo que leo","lecturas"],["02","Ejercicios","Lo que hago","ejercicios"],["03","Trabajos finales","Lo que aprendo","trabajos"]].map(([n,t,p,r]) => `<a class="journey-card" href="#/${r}"><span class="index-no">${n}</span><div class="shape" aria-hidden="true"></div><div><h3>${t}</h3><p>${p}</p></div></a>`).join("")}
    </div></section>
  </article>`;
}

function readings() {
  return `<article class="page">${pageHead("01 / 04", "Lecturas", "Un archivo de los textos trabajados durante el semestre: sus ideas principales, conceptos y las interpretaciones que construyo a partir de ellos.")}
    <section class="archive"><div class="card-grid">${content.lecturas.map(item => `<article class="entry-card"><div class="entry-image${item.imageFit === "contain" ? " image-frame--complete" : ""}"><img src="${item.image}" alt="Imagen editorial para ${item.title}" /></div><div class="entry-meta"><span>Lectura ${item.number}</span><span>${item.date}</span></div><h2>${item.title}</h2><span class="eyebrow">${item.author}</span><p>${item.excerpt}</p><a class="text-link" href="#/lecturas/${item.id}">Leer más →</a></article>`).join("")}</div></section>
  </article>`;
}

function exercises() {
  return `<article class="page">${pageHead("02 / 04", "Ejercicios de clase", "Una galería del hacer: exploraciones geométricas, composiciones y procesos desarrollados dentro del aula.")}
    <section class="exercise-gallery">${content.ejercicios.map(item => `<article class="exercise-card"><div class="exercise-visual" data-number="${item.number}"><img src="${item.image}" alt="Imagen del ejercicio ${item.title}" /></div><div class="exercise-copy"><div><span class="eyebrow">Ejercicio ${item.number} · ${item.date}</span><h2>${item.title}</h2><p>${item.excerpt}</p></div><a class="arrow-link" href="#/ejercicios/${item.id}">Ver ejercicio ${arrow}</a></div></article>`).join("")}</section>
  </article>`;
}

function finals() {
  return `<article class="page">${pageHead("03 / 04", "Trabajos finales", "Proyectos que reúnen el proceso completo: desde el planteamiento inicial y las decisiones de diseño hasta el resultado y la reflexión final.")}
    <section class="finals">${content.trabajos.map(item => `<article class="project-card"><div class="project-image">${item.image ? `<img src="${item.image}" alt="Imagen principal de ${item.title}" />` : `<div class="project-image-pending">Fotografía pendiente</div>`}</div><div class="project-copy"><div><span class="index-no">Proyecto ${item.number}${item.date ? ` · ${item.date}` : ""}</span><h2>${item.title}</h2>${item.theme ? `<p class="eyebrow">${item.theme}</p>` : ""}</div><div>${item.excerpt ? `<p>${item.excerpt}</p>` : ""}<a class="arrow-link" href="#/trabajos/${item.id}">Abrir proyecto ${arrow}</a></div></div></article>`).join("")}</section>
  </article>`;
}

function about() {
  return `<article class="page about"><div class="about-grid"><div class="portrait"><img src="${ASSETS.portrait}" alt="Retrato de Sarita Camargo Prado" width="896" height="1195" /></div><div class="about-copy"><span class="eyebrow">04 / 04 · Sobre mí</span><h1>Sarita Camargo Prado</h1><p class="lead">Soy estudiante de Arquitectura de primer semestre en la Universidad Tolima. Esta bitácora acompaña mi acercamiento a la teoría y la historia de la disciplina.</p><div class="about-facts"><div><span>Programa</span>Arquitectura</div><div><span>Materia</span>Teoría e Historia de la Arquitectura</div><div><span>Universidad</span>Universidad Tolima</div><div><span>Semestre / Grupo</span>Semestre 1 · Grupo 02</div></div></div></div></article>`;
}

// Un bloque de un apartado puede ser un párrafo (texto), una lista ({ title, list }) o una galería ({ gallery }).
function renderBlock(block) {
  if (typeof block === "string") return `<p>${block}</p>`;
  if (block.list) return `${block.title ? `<h3 class="detail-subtitle">${block.title}</h3>` : ""}<ul class="detail-list">${block.list.map(entry => `<li>${entry}</li>`).join("")}</ul>`;
  if (block.qa) return `<dl class="concept-list">${block.qa.map(([question, answer]) => `<div><dt>${question}</dt><dd>${answer}</dd></div>`).join("")}</dl>`;
  if (block.gallery) return `<div class="process-grid process-grid--gallery">${block.gallery.map(([image, caption]) => `<figure><img src="${image}" alt="${caption}"/><figcaption>${caption}</figcaption></figure>`).join("")}</div>`;
  return "";
}

function detail(kind, id, subId) {
  const collection = content[kind];
  let item = collection?.find(entry => entry.id === id);
  if (!item) return notFound();
  // Un trabajo puede tener subtrabajos: #/trabajos/<trabajo>/<subtrabajo>
  let parent = null;
  if (subId) {
    parent = item;
    item = (parent.subprojects || []).find(sub => sub.id === subId);
    if (!item) return notFound();
  }
  const backLabel = parent ? parent.title : { lecturas: "Lecturas", ejercicios: "Ejercicios de clase", trabajos: "Trabajos finales" }[kind];
  const backHref = parent ? `#/${kind}/${parent.id}` : `#/${kind}`;
  const meta = item.author || item.theme || `${kind === "trabajos" ? "Trabajo final" : "Ejercicio"} ${item.number}`;
  let labels;
  let sections;

  if (kind === "lecturas" && item.information) {
    labels = ["Información de la lectura", "Ideas principales", "Conceptos importantes", "Mi interpretación"];
    sections = [
      `<p>${item.information}</p>`,
      `<${item.ideasNumbered ? "ol" : "ul"} class="detail-list">${item.ideas.map(idea => `<li>${idea}</li>`).join("")}</${item.ideasNumbered ? "ol" : "ul"}>`,
      `<dl class="concept-list">${item.concepts.map(([term, meaning]) => `<div><dt>${term}</dt><dd>${meaning}</dd></div>`).join("")}</dl>`,
      `<div class="detail-copy">${(Array.isArray(item.interpretation) ? item.interpretation : [item.interpretation]).map(paragraph => `<p>${paragraph}</p>`).join("")}</div>`
    ];
    if (item.support) {
      labels.push(item.supportLabel || "Imagen de apoyo");
      sections.push(item.support.map(([image, caption]) => `<figure class="support-figure"><img src="${image}" alt="${caption}"/><figcaption>${caption}</figcaption></figure>`).join(""));
    }
  } else if ((kind === "ejercicios" || kind === "trabajos") && (item.objective || item.sections)) {
    labels = [];
    sections = [];
    if (item.objective) {
      labels.push("Objetivo");
      sections.push(`<p>${item.objective}</p>`);
    }
    if (item.structure) {
      labels.push("Estructura elegida");
      sections.push(`<p>${item.structure}</p>`);
    }
    if (item.explanation) {
      labels.push("Explicación y proceso");
      sections.push(`<p>${item.explanation}</p>`);
    }
    if (item.manuscript) {
      labels.push("Manuscrito");
      sections.push(`<div class="detail-copy">${item.manuscript.map(paragraph => `<p>${paragraph}</p>`).join("")}</div>`);
    }
    if (item.sections) {
      item.sections.forEach(([label, paragraphs]) => {
        labels.push(label);
        sections.push(`<div class="detail-copy">${paragraphs.map(renderBlock).join("")}</div>`);
      });
    }
    if (item.subprojects && !parent) {
      labels.push(item.subprojectsLabel || "Partes del trabajo");
      sections.push(`<div class="sub-grid">${item.subprojects.map(sub => `<a class="sub-card" href="#/${kind}/${item.id}/${sub.id}"><div class="sub-image"><img src="${sub.image}" alt="Imagen de ${sub.title}" /></div><span class="eyebrow">${sub.theme}</span><h3>${sub.title}</h3><p>${sub.excerpt}</p></a>`).join("")}</div>`);
    }
    if (item.video) {
      labels.push(item.videoLabel || "Evidencias");
      sections.push(`<figure class="video-figure"><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${item.video.id}" title="${item.video.title}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>${item.video.title} · ${item.video.source} · <a href="https://youtu.be/${item.video.id}" target="_blank" rel="noopener">Ver en YouTube</a></figcaption></figure>`);
    }
    if (item.gallery) {
      labels.push(item.galleryLabel || "Registro visual");
      sections.push(`<div class="process-grid process-grid--gallery">${item.gallery.map(([image, caption]) => `<figure><img src="${image}" alt="${caption}"/><figcaption>${caption}</figcaption></figure>`).join("")}</div>`);
    }
  } else {
    labels = kind === "trabajos" ? ["Descripción", "Concepto", "Proceso", "Resultado final", "Reflexión"] : ["Objetivo", "Proceso", "Resultado", "Explicación", "Reflexión personal"];
    sections = labels.map(label => `${placeholder(`Completa este apartado con tu contenido de “${label.toLowerCase()}”.`) }${label === "Proceso" ? `<div class="process-grid"><figure><img src="${ASSETS.studio}" alt="Espacio para una imagen del proceso"/><figcaption>[Pie de foto del proceso]</figcaption></figure><figure><div class="empty-card">+ Agrega otra fotografía, dibujo o composición</div><figcaption>[Pie de foto]</figcaption></figure></div>` : ""}`);
  }

  return `<article class="page detail"><a class="back" href="${backHref}">← Volver a ${backLabel}</a><header class="detail-head"><h1 class="detail-title">${item.title}</h1><div class="detail-meta"><span class="eyebrow">${meta}</span>${item.date ? `<p>${item.date}</p>` : ""}</div></header>${(item.heroImage || item.image) ? `<div class="detail-hero${item.imageFit === "contain" ? " image-frame--complete" : ""}"><img src="${item.heroImage || item.image}" alt="Imagen principal de ${item.title}" /></div>` : ""}<div class="detail-body"><nav aria-label="Contenido de esta entrada">${labels.map((label, i) => `<a href="#section-${i}">${String(i+1).padStart(2,"0")} — ${label}</a>`).join("")}</nav><div>${labels.map((label, i) => `<section id="section-${i}" class="detail-section"><h2>${label}</h2>${sections[i]}</section>`).join("")}</div></div></article>`;
}

function notFound() {
  return `<article class="page about"><span class="eyebrow">404</span><h1 class="page-title">Esta página aún no existe.</h1><p class="lead">Vuelve al inicio para continuar recorriendo la bitácora.</p><a class="arrow-link" href="#/inicio">Ir al inicio ${arrow}</a></article>`;
}

function render() {
  if (imageViewer.open) imageViewer.close();
  const route = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const section = route[0] || "inicio";
  const id = route[1];
  const pages = { inicio: home, lecturas: readings, ejercicios: exercises, trabajos: finals, "sobre-mi": about };
  app.innerHTML = id ? detail(section, id, route[2]) : (pages[section] || notFound)();
  enableImageViewer(section);
  document.querySelectorAll(".main-nav a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#/${section}`));
  window.scrollTo({ top: 0, behavior: "instant" });
  app.focus({ preventScroll: true });
}

window.addEventListener("hashchange", render);
render();
