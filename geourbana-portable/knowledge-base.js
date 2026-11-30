/**
 * Base de conocimiento académica y motor de respuesta/evaluación offline para GeoUrbana Portable.
 * Generado automáticamente desde knowledge_base.py.
 */
(function (global) {
  "use strict";

  const CURRICULUM_UNITS = [
  {
    "id": "tema-1",
    "code": "TEMA 1",
    "title": "Tema 1: Visión General de la Geografía Urbana",
    "short_title": "Visión General",
    "description": "Objeto de estudio, dicotomía urbano/rural, conceptos básicos y enfoque geográfico.",
    "starter_prompt": "Desarrolla el Tema 1: visión panorámica de la Geografía Urbana, el concepto de lo urbano frente a lo rural y la visión geográfica del fenómeno urbano.",
    "keywords": [
      "tema 1",
      "vision general",
      "urbano rural",
      "dicotomia",
      "continuo urbano rural",
      "concepto de lo urbano",
      "fenomeno urbano",
      "sitio",
      "situacion",
      "posicion",
      "ciudad",
      "aglomeracion",
      "tasa de urbanizacion",
      "geografia urbana",
      "capel",
      "wirth"
    ],
    "subtopics": [
      {
        "id": "t1-vision-panoramica",
        "title": "Visión panorámica de la Geografía Urbana",
        "prompt": "Explica la visión panorámica de la Geografía Urbana: su objeto de estudio, evolución de enfoques y preguntas centrales.",
        "keywords": [
          "vision panoramica",
          "evolucion",
          "objeto de estudio",
          "enfoques",
          "historia geografia urbana"
        ],
        "content": "#### Visión panorámica de la Geografía Urbana\nLa **Geografía Urbana** es la rama de la geografía humana dedicada al estudio espacial de las ciudades, tanto en su **organización interna** (morfología, usos del suelo, segregación, estructura social) como en su **articulación externa** (redes y sistemas de ciudades). A lo largo del siglo XX y XXI transitó desde enfoques descriptivos del sitio y el plano, pasando por la ecología urbana (Escuela de Chicago) y el neopositivismo cuantitativo (modelos espaciales), hacia la geografía radical/crítica (economía política del espacio) y los estudios contemporáneos sobre sostenibilidad, percepción y tecnologías geoespaciales."
      },
      {
        "id": "t1-concepto-urbano",
        "title": "El concepto de lo urbano (urbano/rural)",
        "prompt": "Analiza el concepto de lo urbano y los criterios para diferenciar lo urbano de lo rural.",
        "keywords": [
          "urbano rural",
          "concepto de lo urbano",
          "criterios",
          "densidad",
          "continuo",
          "rururbano",
          "louis wirth"
        ],
        "content": "#### El concepto de lo urbano (urbano/rural)\nDefinir lo **urbano** frente a lo **rural** no responde a un umbral universal único, sino a la combinación de criterios:\n- **Criterios estadístico-demográficos:** Volumen mínimo de población y densidad (varía según cada país; en Venezuela el INE suele considerar centros poblados urbanos a partir de 2.500 habitantes con funciones no agrícolas, aunque con matices censales).\n- **Criterios morfológicos y de infraestructura:** Continuidad edificada, trazado viario y dotación de servicios.\n- **Criterios funcionales y socioeconómicos:** Predominio de actividades secundarias, terciarias y cuaternarias frente al sector primario.\n- **Criterio sociológico (Louis Wirth, 1938):** El urbanismo como modo de vida caracterizado por tamaño, densidad y heterogeneidad social. Hoy la frontera rígida cede paso a la noción de **continuo urbano-rural** y espacios **rururbanos o periurbanos**."
      },
      {
        "id": "t1-conceptos-basicos",
        "title": "Conceptos básicos asociados al fenómeno urbano",
        "prompt": "Define los conceptos básicos asociados al fenómeno urbano: ciudad, urbanización, tasa de urbanización, sitio y posición.",
        "keywords": [
          "conceptos basicos",
          "sitio",
          "posicion",
          "emplazamiento",
          "tasa de urbanizacion",
          "aglomeracion"
        ],
        "content": "#### Conceptos básicos asociados al fenómeno urbano\n- **Emplazamiento o sitio:** Características físicas concretas sobre las que se asienta la ciudad (relieve, valle, terraza fluvial, bahía, pendiente).\n- **Situación o posición geográfica:** Localización relativa respecto a rutas comerciales, recursos, fronteras y otros centros poblados; explica el potencial histórico de crecimiento.\n- **Urbanización y tasa de urbanización:** Proceso de concentración creciente de población en ciudades y porcentaje de población urbana respecto al total nacional.\n- **Aglomeración urbana y área urbana:** Mancha construida continua que puede rebasar el límite político-administrativo original."
      },
      {
        "id": "t1-vision-geografica",
        "title": "Visión geográfica del fenómeno urbano",
        "prompt": "¿Qué aporta específicamente la visión geográfica al estudio del fenómeno urbano frente a otras disciplinas?",
        "keywords": [
          "vision geografica",
          "espacio",
          "escala",
          "territorio",
          "multiescalar",
          "interdisciplinar"
        ],
        "content": "#### Visión geográfica del fenómeno urbano\nMientras la sociología estudia la interacción social o la arquitectura el diseño edilicio, la **mirada geográfica** aporta cuatro pilares:\n1. **Espacialidad y localización:** Explica el *dónde* y el *por qué allí* de los fenómenos urbanos.\n2. **Análisis multiescalar:** Conecta la escala micro (calle, barrio), meso (ciudad, área metropolitana) y macro (sistema nacional y red global).\n3. **Relación sociedad–naturaleza:** Evalúa cómo el medio físico condiciona la expansión y cómo la ciudad transforma el soporte natural.\n4. **Síntesis territorial y cartográfica:** Representa y modela patrones espaciales para fundamentar la ordenación territorial."
      }
    ],
    "case_study": "**Ejemplo aplicado — Sitio y situación en Caracas vs. Maracaibo:**\nEl **sitio** de Caracas (valle tectónico estrecho rodeado por el Ávila) impuso restricciones topográficas severas que incentivaron densificación vertical y ocupación de laderas, mientras su **situación** estratégica centro-norte costera consolidó su primacía político-administrativa. En contraste, **Maracaibo** aprovechó una situación portuaria lacustre clave para el circuito petrolero del occidente venezolano.",
    "critical_question": "**Pregunta de análisis crítico:** ¿Por qué los umbrales puramente numéricos (como 2.500 habitantes) resultan insuficientes para delimitar lo urbano frente a lo rural en regiones metropolitanas contemporáneas?"
  },
  {
    "id": "tema-2",
    "code": "TEMA 2",
    "title": "Tema 2: El Sistema Urbano",
    "short_title": "El Sistema Urbano",
    "description": "Crecimiento urbano, estructura interna, morfología urbana y tipologías del plano urbano.",
    "starter_prompt": "Desarrolla el Tema 2: crecimiento urbano, estructura urbana, morfología y tipos de plano urbano.",
    "keywords": [
      "tema 2",
      "sistema urbano",
      "crecimiento urbano",
      "estructura urbana",
      "morfologia urbana",
      "plano urbano",
      "damero",
      "ortogonal",
      "radiocentrico",
      "irregular",
      "lineal",
      "burgess",
      "hoyt",
      "harris",
      "ullman",
      "parcelario",
      "trama",
      "edificacion",
      "usos del suelo"
    ],
    "subtopics": [
      {
        "id": "t2-crecimiento-urbano",
        "title": "El crecimiento urbano",
        "prompt": "Explica el crecimiento urbano: factores demográficos, expansión física, crecimiento natural y migración.",
        "keywords": [
          "crecimiento urbano",
          "expansion",
          "crecimiento natural",
          "migracion",
          "rural urbano"
        ],
        "content": "#### El crecimiento urbano\nEl crecimiento urbano combina dos dimensiones complementarias:\n- **Crecimiento demográfico urbano:** Resultado del saldo vegetativo (natalidad menos mortalidad) y del saldo migratorio (migración campo-ciudad, interurbana e internacional).\n- **Crecimiento físico-espacial:** Expansión de la superficie edificada mediante extensión periférica continua, relleno de vacíos intersticiales, crecimiento en salto (*leapfrog*) o densificación en altura."
      },
      {
        "id": "t2-estructura-urbana",
        "title": "Estructura urbana",
        "prompt": "Explica qué es la estructura urbana y los principales modelos de organización interna (Burgess, Hoyt, Harris-Ullman y latinoamericano).",
        "keywords": [
          "estructura urbana",
          "usos del suelo",
          "burgess",
          "hoyt",
          "harris",
          "ullman",
          "cbd",
          "modelo latinoamericano"
        ],
        "content": "#### Estructura urbana\nRefiere a la **organización funcional e interna** de la ciudad y la distribución de sus usos del suelo (residencial, comercial, industrial, institucional, recreativo). Sus principales interpretaciones teóricas son:\n- **Anillos concéntricos (Burgess, 1925):** Gradiente desde el CBD hacia zonas de transición y coronas residenciales según capacidad de pago.\n- **Sectores (Hoyt, 1939):** Cuñas de desarrollo guiadas por ejes de transporte y amenidades ambientales.\n- **Núcleos múltiples (Harris y Ullman, 1945):** Varios subcentros especializados por economías de aglomeración.\n- **Ciudad latinoamericana (Griffin-Ford / Bähr-Mertins / Borsdorf):** Combina un centro histórico-comercial, una espina dorsal de altos ingresos y periferias heterogéneas."
      },
      {
        "id": "t2-morfologia-urbana",
        "title": "Morfología urbana",
        "prompt": "Define la morfología urbana y analiza sus elementos constitutivos: trama, parcelario y edificación.",
        "keywords": [
          "morfologia urbana",
          "trama",
          "parcelario",
          "edificacion",
          "tejido urbano",
          "compacidad",
          "densidad"
        ],
        "content": "#### Morfología urbana\nEstudia la **forma física y el paisaje construido** de la ciudad como resultado histórico acumulado. Siguiendo la escuela morfogenética (M.R.G. Conzen / Horacio Capel), se analiza mediante tres componentes:\n1. **El plano o trama viaria:** Red de calles, plazas y manzanas.\n2. **El parcelario:** División catastral de la propiedad del suelo (tamaño, forma y frente de lotes).\n3. **La edificación y usos:** Tipologías constructivas (manzana cerrada, bloque aislado, vivienda unifamiliar, autoconstrucción), alturas y densidad edificatoria."
      },
      {
        "id": "t2-plano-urbano",
        "title": "El plano urbano",
        "prompt": "Describe las tipologías principales del plano urbano (ortogonal o en damero, radiocéntrico, irregular, lineal y mixto) con ejemplos.",
        "keywords": [
          "plano urbano",
          "ortogonal",
          "damero",
          "cuadricula",
          "radiocentrico",
          "irregular",
          "lineal",
          "leyes de indias"
        ],
        "content": "#### El plano urbano\nEl plano sintetiza la geometría del trazado viario y refleja la historia y planificación de la ciudad:\n- **Plano ortogonal, en cuadrícula o damero:** Calles que se cortan en ángulo recto formando manzanas regulares. Característico de ciudades fundacionales hispanoamericanas (*Leyes de Indias*: Caracas, Bogotá, Lima, Mérida) y ensanches modernos.\n- **Plano radiocéntrico:** Vías radiales que convergen en un núcleo central combinadas con anillos concéntricos (ej. París, Moscú, Vitoria).\n- **Plano irregular:** Callejuelas sinuosas, sin geometría previa, típico de cascos medievales y de muchos barrios de crecimiento espontáneo o en laderas abruptas.\n- **Plano lineal:** Estructurado a lo largo de un eje dominante (río, vía férrea, carretera o línea costera).\n- **Plano mixto o compuesto:** Yuxtaposición histórica de un núcleo en damero o irregular, ensanches planificados y periferias modernas."
      }
    ],
    "case_study": "**Ejemplo aplicado — Evolución morfológica del plano compuesto:**\nEn ciudades andinas e hispanoamericanas como **Mérida** o **Caracas**, el núcleo fundacional conserva el **plano en damero** en torno a la Plaza Mayor (hoy Plaza Bolívar), sobre el cual se añadieron urbanizaciones jardín con trazado sinuoso en el siglo XX y sectores populares de **trama irregular** adaptados a quebradas y pendientes.",
    "critical_question": "**Pregunta de análisis crítico:** ¿De qué manera la topografía local y el régimen de propiedad del suelo transforman un plano originalmente ortogonal al expandirse hacia las periferias?"
  },
  {
    "id": "tema-3",
    "code": "TEMA 3",
    "title": "Tema 3: La Función Urbana",
    "short_title": "La Función Urbana",
    "description": "Concepto, clasificación, determinación cuantitativa, situación geográfica y representación.",
    "starter_prompt": "Desarrolla el Tema 3: concepto de función urbana, clasificación, métodos de determinación, relación con la situación geográfica y representación cartográfica.",
    "keywords": [
      "tema 3",
      "funcion urbana",
      "funciones urbanas",
      "clasificacion",
      "determinacion",
      "base economica",
      "nelson",
      "alexandersson",
      "indice de especializacion",
      "pea",
      "situacion geografica",
      "representacion",
      "diagrama triangular",
      "industrial",
      "comercial",
      "administrativa"
    ],
    "subtopics": [
      {
        "id": "t3-concepto-funcion",
        "title": "Concepto de función urbana",
        "prompt": "Define el concepto de función urbana y su diferencia respecto a la morfología urbana.",
        "keywords": [
          "concepto de funcion urbana",
          "rol economico",
          "actividad dominante",
          "funcion"
        ],
        "content": "#### Concepto de función urbana\nLa **función urbana** expresa la actividad principal o el conjunto de actividades económicas, sociales, políticas y culturales que una ciudad desempeña respecto a su población y, especialmente, hacia su área de influencia exterior. Mientras la morfología alude a la forma física visible, la función responde al **para qué sirve** y **cómo se inserta económicamente** la ciudad en el territorio."
      },
      {
        "id": "t3-clasificacion",
        "title": "Clasificación de las funciones urbanas",
        "prompt": "Presenta la clasificación de las funciones urbanas con ejemplos concretos de cada tipo.",
        "keywords": [
          "clasificacion",
          "comercial",
          "industrial",
          "administrativa",
          "turistica",
          "universitaria",
          "portuaria",
          "residencial"
        ],
        "content": "#### Clasificación de las funciones urbanas\nAunque las grandes metrópolis son **multifuncionales**, suelen identificarse funciones predominantes o especializadas:\n- **Función político-administrativa:** Capitales y sedes de gobierno y servicios públicos (ej. Caracas, Brasilia, Washington D.C.).\n- **Función comercial y financiera:** Nodos de intercambio, banca y servicios avanzados (ej. Nueva York, Panamá, Maracaibo históricamente como plaza comercial).\n- **Función industrial y minero-energética:** Manufactura, siderurgia, refinación o petroquímica (ej. Ciudad Guayana, Valencia, Monterrey, Ruhr).\n- **Función portuaria y de transporte:** Terminales marítimos, fluviales o ferroviarios (ej. Puerto Cabello, La Guaira, Róterdam).\n- **Función cultural, universitaria y religiosa:** Centros de educación superior o peregrinación (ej. Mérida, Salamanca, Oxford).\n- **Función turística y residencial (ciudades dormitorio):** Turismo de sol y playa, patrimonial o recreativo (ej. Porlamar, Cancún, Benidorm)."
      },
      {
        "id": "t3-determinacion",
        "title": "Determinación de la función urbana",
        "prompt": "¿Cómo se determina cuantitativamente la función urbana? Explica la teoría de la base económica y los índices de especialización.",
        "keywords": [
          "determinacion",
          "base economica",
          "basico",
          "no basico",
          "nelson",
          "alexandersson",
          "cociente de localizacion",
          "pea"
        ],
        "content": "#### Determinación de la función urbana\nPara identificar objetivamente la especialización funcional se emplean métodos estadísticos sobre la **Población Económicamente Activa (PEA)** por ramas de actividad:\n1. **Teoría de la Base Económica Urbana:** Distingue entre *actividades básicas* (exportadoras, generan ingresos externos y explican la razón de ser regional de la ciudad) y *actividades no básicas* (orientadas al consumo interno de los residentes).\n2. **Cociente de Localización ($CL$) e Índice de Especialización:** Compara el porcentaje de empleo en un sector $i$ dentro de la ciudad respecto al promedio del sistema nacional de ciudades; valores $CL > 1$ revelan especialización.\n3. **Método de H. Nelson (1955) y G. Alexandersson:** Utilizan desviaciones estándar sobre la media nacional o requisitos mínimos por rama para clasificar ciudades mono o multifuncionales."
      },
      {
        "id": "t3-funcion-situacion",
        "title": "Función urbana y situación geográfica",
        "prompt": "Explica la relación entre la función urbana y la situación geográfica de la ciudad.",
        "keywords": [
          "funcion urbana y situacion",
          "situacion geografica",
          "encrucijada",
          "puerto",
          "frontera"
        ],
        "content": "#### Función urbana y situación geográfica\nLa **situación geográfica** condiciona fuertemente la especialización funcional: las ciudades situadas en **encrucijadas de vías**, pasos de montaña o estuarios tienden a desarrollar funciones comerciales y logísticas; las ubicadas en costas o desembocaduras asumen funciones portuarias; las próximas a yacimientos minerales o hidrocarburos desarrollan funciones extractivas e industriales; y las localizadas en fronteras desarrollan funciones aduaneras y binacionales (ej. San Cristóbal / Cúcuta)."
      },
      {
        "id": "t3-representacion",
        "title": "Representación de las funciones urbanas",
        "prompt": "¿Cómo se representan gráfica y cartográficamente las funciones urbanas?",
        "keywords": [
          "representacion",
          "diagrama triangular",
          "ternario",
          "cartografia tematica",
          "simbolos proporcionales"
        ],
        "content": "#### Representación de las funciones urbanas\nLas funciones se comunican mediante herramientas estadísticas y cartográficas:\n- **Gráfico o diagrama triangular (ternario):** Ubica cada ciudad según la proporción de empleo en los sectores primario, secundario y terciario.\n- **Mapas de símbolos proporcionales y diagramas sectoriales (tortas):** Muestran tamaño poblacional junto con la estructura interna del empleo por ciudad en un sistema regional.\n- **Cartografía intraurbana de usos del suelo:** Zonas funcionales diferenciadas cromáticamente (residencial, industrial, comercial, equipamiento) para mostrar la distribución interna."
      }
    ],
    "case_study": "**Ejemplo aplicado — Especialización funcional en Venezuela:**\nAl aplicar el cociente de localización sobre la PEA urbana, **Ciudad Guayana** sobresale históricamente por su función **industrial-siderúrgica y energética** ligada a su situación en la confluencia del Orinoco y el Caroní; **Mérida** destaca en función **universitaria-servicios**; mientras **Porlamar** evidencia especialización **comercial-turística**.",
    "critical_question": "**Pregunta de análisis crítico:** ¿Qué limitaciones tiene medir la función urbana únicamente a partir de la PEA formal en ciudades latinoamericanas con alta proporción de economía informal?"
  },
  {
    "id": "tema-4",
    "code": "TEMA 4",
    "title": "Tema 4: Sistema de Ciudades",
    "short_title": "Sistema de Ciudades",
    "description": "Teoría General de Sistemas, jerarquía urbana, elementos del sistema y planificación urbano-regional.",
    "starter_prompt": "Desarrolla el Tema 4: Teoría General de Sistemas aplicada a la Geografía Urbana, el sistema de ciudades, sus elementos y la planificación urbano-regional.",
    "keywords": [
      "tema 4",
      "sistema de ciudades",
      "teoria general de sistemas",
      "tgs",
      "bertalanffy",
      "elementos",
      "nodos",
      "flujos",
      "hinterland",
      "christaller",
      "lugar central",
      "zipf",
      "rango tamano",
      "primacia",
      "macrocefalia",
      "planificacion urbana regional"
    ],
    "subtopics": [
      {
        "id": "t4-tgs",
        "title": "Teoría General de Sistemas y Geografía Urbana",
        "prompt": "¿Cómo se aplica la Teoría General de Sistemas (TGS) a la Geografía Urbana?",
        "keywords": [
          "teoria general de sistemas",
          "tgs",
          "bertalanffy",
          "sistema abierto",
          "entradas",
          "salidas",
          "retroalimentacion"
        ],
        "content": "#### Teoría General de Sistemas y Geografía Urbana\nDerivada de Ludwig von Bertalanffy y adoptada por la geografía cuantitativa (Brian Berry, Peter Haggett), la **Teoría General de Sistemas (TGS)** concibe tanto a la ciudad individual como al conjunto de ciudades como un **sistema abierto y dinámico** integrado por elementos interdependientes.\nPosee **entradas** (población, capital, energía, alimentos, información), **procesos de transformación interna**, **salidas** (bienes, servicios, innovaciones, residuos) y mecanismos de **retroalimentación** (*feedback*) que explican cómo el cambio en un nodo altera al conjunto de la red."
      },
      {
        "id": "t4-sistema-ciudades",
        "title": "Sistema de ciudades",
        "prompt": "Explica qué es un sistema de ciudades, la teoría de Christaller, la ley rango-tamaño y la primacía urbana.",
        "keywords": [
          "sistema de ciudades",
          "christaller",
          "zipf",
          "rango tamano",
          "primacia",
          "jerarquia",
          "umbral",
          "rango"
        ],
        "content": "#### Sistema de ciudades\nUn **sistema de ciudades** es una red de núcleos urbanos interconectados e interdependientes en un territorio nacional o regional, organizados jerárquicamente:\n- **Teoría del Lugar Central (Walter Christaller, 1933):** Explica la jerarquía de centros de servicios mediante *umbral* (demanda mínima) y *rango* (distancia máxima de desplazamiento), generando redes hexagonales ($K=3$ mercado, $K=4$ transporte, $K=7$ administración).\n- **Ley Rango-Tamaño (George Zipf):** En sistemas equilibrados, la población de la ciudad de rango $r$ tiende a $P_1 / r$.\n- **Primacía urbana o macrocefalia:** Ocurre cuando la ciudad principal duplica o multiplica con creces a la segunda ciudad (típico de varios países latinoamericanos), concentrando población, empleo e inversión."
      },
      {
        "id": "t4-elementos",
        "title": "Elementos de los sistemas urbanos",
        "prompt": "¿Cuáles son los elementos estructurales de los sistemas urbanos (nodos, flujos, canales y áreas de influencia)?",
        "keywords": [
          "elementos",
          "nodos",
          "flujos",
          "ejes",
          "redes",
          "hinterland",
          "area de influencia"
        ],
        "content": "#### Elementos de los sistemas urbanos\nTodo sistema urbano regional se analiza a partir de cuatro componentes básicos:\n1. **Nodos o asentamientos:** Ciudades jerarquizadas (metrópolis nacionales, centros regionales, ciudades intermedias, centros locales).\n2. **Canales o ejes de conexión:** Infraestructura vial, ferroviaria, portuaria, aérea y redes digitales.\n3. **Flujos o interacciones:** Desplazamientos de personas (*commuting*, migraciones), mercancías, capitales e información.\n4. **Áreas de influencia (*hinterland* o áreas tributarias):** Territorios rurales y centros menores dependientes de los bienes y servicios de cada nodo."
      },
      {
        "id": "t4-planificacion-regional",
        "title": "La planificación urbana regional",
        "prompt": "Explica el papel de la planificación urbana regional para equilibrar sistemas de ciudades y corregir la macrocefalia.",
        "keywords": [
          "planificacion urbana regional",
          "polos de desarrollo",
          "perroux",
          "ciudades intermedias",
          "equilibrio territorial"
        ],
        "content": "#### La planificación urbana regional\nBusca articular el desarrollo económico con el equilibrio territorial del sistema de ciudades para evitar la hiperconcentración metropolitana. Incluye estrategias como:\n- Impulso a **polos de desarrollo** (François Perroux / Jacques Boudeville) y ejes de desconcentración.\n- Fortalecimiento de **ciudades intermedias** como nodos prestadores de servicios agroindustriales, universitarios y sanitarios.\n- Mejora de la conectividad interurbana para integrar regiones rezagadas sin generar enclaves aislados."
      }
    ],
    "case_study": "**Ejemplo aplicado — Desconcentración y polos en Venezuela:**\nEl proyecto de **Ciudad Guayana** en la década de 1960 representó una estrategia clásica de planificación urbano-regional basada en la teoría de **polos de desarrollo**, buscando crear un contrapeso industrial al eje centro-norte costero (Caracas–Valencia–Maracay) aprovechando hierro y energía hidroeléctrica.",
    "critical_question": "**Pregunta de análisis crítico:** ¿Por qué las políticas de polos de desarrollo industrial a menudo lograron concentrar población, pero no siempre difundieron bienestar homogéneo hacia su *hinterland* rural?"
  },
  {
    "id": "tema-5",
    "code": "TEMA 5",
    "title": "Tema 5: Tecnologías Geoespaciales en Geografía Urbana",
    "short_title": "Tecnologías y SIG",
    "description": "SIG urbanos, bases de datos, cartografía digital, teledetección y herramientas de gestión.",
    "starter_prompt": "Desarrolla el Tema 5: aplicación de SIG, bases de datos, cartografía digital, teledetección y herramientas informáticas en Geografía Urbana.",
    "keywords": [
      "tema 5",
      "tecnologias geoespaciales",
      "sig",
      "gis",
      "qgis",
      "arcgis",
      "postgis",
      "bases de datos",
      "cartografia digital",
      "teledeteccion",
      "satelite",
      "landsat",
      "sentinel",
      "ndvi",
      "ndbi",
      "lst",
      "lidar",
      "isocronas",
      "catastro digital",
      "gestion urbana"
    ],
    "subtopics": [
      {
        "id": "t5-sig-urbano",
        "title": "SIG y su aplicación en estudios urbanos",
        "prompt": "¿Cómo se aplican los Sistemas de Información Geográfica (SIG) en el análisis y los estudios urbanos?",
        "keywords": [
          "sig",
          "gis",
          "estudios urbanos",
          "accesibilidad",
          "isocronas",
          "analisis espacial",
          "autocorrelacion"
        ],
        "content": "#### Sistemas de Información Geográfica (SIG) en estudios urbanos\nLos **SIG** integran hardware, software, datos georreferenciados y métodos de análisis para modelar la ciudad en capas temáticas. En estudios urbanos permiten:\n- **Análisis de accesibilidad y redes:** Cálculo de áreas de servicio e **isocronas** (tiempo a pie o en transporte público hasta hospitales, escuelas o parques).\n- **Superposición multicriterio:** Identificación de aptitud del suelo para expansión urbana evitando zonas de riesgo.\n- **Estadística espacial censal:** Mapeo de densidad, déficit de servicios e indicadores como el **Índice de Moran (LISA)** para detectar clústeres de segregación."
      },
      {
        "id": "t5-bd-teledeteccion",
        "title": "Bases de datos, cartografía digital y teledetección",
        "prompt": "Explica el papel de las bases de datos espaciales, la cartografía digital y la teledetección (NDVI, NDBI, LST) en el estudio de las ciudades.",
        "keywords": [
          "bases de datos",
          "cartografia digital",
          "teledeteccion",
          "ndvi",
          "ndbi",
          "lst",
          "vectorial",
          "raster"
        ],
        "content": "#### Bases de datos, cartografía digital y teledetección\n- **Bases de datos espaciales:** Estructuras relacionales con geometría (PostGIS, GeoPackage) que enlazan atributos censales o catastrales con manzanas, parcelas y redes de servicios (modelos **vectorial** y **ráster**).\n- **Cartografía digital y webmapping:** Geoportales interactivos y estándares interoperables (WMS, WFS, GeoJSON) para consulta ciudadana y gestión técnica.\n- **Teledetección urbana (Landsat, Sentinel-2, drones/VANT y LiDAR):** Permite monitorear la expansión multitemporal de la mancha urbana e índices espectrales clave: **NDVI** (vegetación urbana), **NDBI** (superficie construida) y **LST** (temperatura superficial para islas de calor)."
      },
      {
        "id": "t5-herramientas",
        "title": "Herramientas informáticas para gestión y planificación",
        "prompt": "¿Qué herramientas informáticas y de código abierto o propietario se utilizan en la gestión y planificación urbana?",
        "keywords": [
          "herramientas informaticas",
          "qgis",
          "arcgis",
          "google earth engine",
          "openstreetmap",
          "catastro",
          "planificacion"
        ],
        "content": "#### Herramientas informáticas para gestión y planificación urbana\n- **SIG de escritorio y servidores:** **QGIS** (software libre ampliamente usado en universidades y municipios), **ArcGIS Pro**, **PostGIS** y **GeoServer**.\n- **Procesamiento satelital en la nube:** **Google Earth Engine (GEE)** para series históricas de crecimiento urbano y clima.\n- **Datos colaborativos y movilidad:** **OpenStreetMap (OSM)**, paquetes de análisis de redes (r5r, OSMnx) y gemelos digitales urbanos (*CityGML* / 3D)."
      },
      {
        "id": "t5-casos-sig",
        "title": "Ejemplos prácticos y estudios de caso geoespaciales",
        "prompt": "Dame ejemplos prácticos y estudios de caso donde los SIG y la teledetección resuelven problemas de geografía urbana.",
        "keywords": [
          "ejemplos practicos",
          "estudios de caso",
          "aplicacion practica",
          "mancha urbana",
          "riesgo"
        ],
        "content": "#### Ejemplos prácticos y estudios de caso\n1. **Detección multitemporal de crecimiento urbano (1990–2025):** Clasificación supervisada de imágenes Landsat/Sentinel para cuantificar expansión sobre suelos agrícolas periurbanos.\n2. **Mapeo de susceptibilidad a inundaciones y deslizamientos:** Cruce de Modelo Digital de Elevaciones (MDE), pendientes, red de drenaje y densidad de población informal.\n3. **Actualización de catastro multifinalitario:** Uso de ortofotos con drones para delimitar parcelas, alturas constructivas y cobertura real de redes de agua."
      }
    ],
    "case_study": "**Ejemplo aplicado — Monitoreo de expansión e isla de calor con Sentinel/Landsat:**\nMediante **QGIS** y **Google Earth Engine**, un equipo de geografía urbana puede calcular la variación del índice **NDBI** entre 2000 y 2025 en ciudades de rápido crecimiento (como **Valencia–Maracay** o **Barquisimeto**) y cruzarla con **LST** y **NDVI** para priorizar sectores con déficit de arbolado y alta exposición térmica.",
    "critical_question": "**Pregunta de análisis crítico:** ¿Por qué la cartografía digital y las imágenes satelitales por sí solas no sustituyen el trabajo de campo y el conocimiento social del territorio en barrios informales?"
  },
  {
    "id": "tema-6",
    "code": "TEMA 6",
    "title": "Tema 6: Procesos Urbanos, Dinámicas y Servicios",
    "short_title": "Dinámicas y Servicios",
    "description": "Ritmos de urbanización, centro/ensanches/periferias, metropolización, riesgos y servicios públicos.",
    "starter_prompt": "Desarrolla el Tema 6: procesos y ritmos de urbanización, expresión espacial (centro histórico, ensanches, periferias), metropolización, riesgos y servicios urbanos.",
    "keywords": [
      "tema 6",
      "procesos urbanos",
      "dinamicas espaciales",
      "servicios publicos",
      "servicios urbanos",
      "centro historico",
      "ensanches",
      "periferias",
      "industrial",
      "metropolizacion",
      "riesgos naturales",
      "riesgos antropogenicos",
      "agua",
      "energia",
      "residuos",
      "catastro",
      "gentrificacion"
    ],
    "subtopics": [
      {
        "id": "t6-procesos-ritmos",
        "title": "Procesos de urbanización: crecimiento, expansión y ritmos",
        "prompt": "Analiza los procesos de urbanización: crecimiento, expansión y diferencias en los ritmos urbanos entre países centrales y América Latina.",
        "keywords": [
          "procesos de urbanizacion",
          "ritmos urbanos",
          "transicion urbana",
          "america latina"
        ],
        "content": "#### Procesos de urbanización: crecimiento, expansión y ritmos\nMientras Europa y Norteamérica experimentaron una urbanización más gradual ligada a la industrialización del siglo XIX, **América Latina y Venezuela** vivieron en el siglo XX una **urbanización acelerada** (pasando de sociedades mayoritariamente rurales a superar el 80% de población urbana en pocas décadas), produciendo déficits acumulados de vivienda e infraestructura."
      },
      {
        "id": "t6-expresion-espacial",
        "title": "Expresión espacial: centro histórico, ensanches, periferias",
        "prompt": "Explica la expresión espacial de la ciudad: centro histórico, ensanches y periferias (formales e informales).",
        "keywords": [
          "expresion espacial",
          "centro historico",
          "ensanches",
          "periferias",
          "gentrificacion",
          "barrios"
        ],
        "content": "#### Expresión espacial: centro histórico, ensanches y periferias\n- **Centro histórico:** Núcleo fundacional con valor patrimonial e institucional; suele enfrentar tensiones entre deterioro, terciarización informal, **gentrificación** o turistificación.\n- **Ensanches y áreas intermedias:** Expansiones planificadas (como los ensanches europeos del XIX o urbanizaciones modernas latinoamericanas) con densidades medias y dotación consolidada.\n- **Periferias:** Espacios heterogéneos donde coexisten urbanizaciones cerradas de clases medias-altas, polígonos de vivienda estatal y **asentamientos informales / barrios populares** autoconstruidos con vulnerabilidad jurídica y física."
      },
      {
        "id": "t6-industria-metropolizacion",
        "title": "Actividad industrial y metropolización",
        "prompt": "¿Cómo se relacionan la actividad industrial, la deslocalización productiva y el proceso de metropolización?",
        "keywords": [
          "actividad industrial",
          "metropolizacion",
          "conurbacion",
          "parques industriales",
          "area metropolitana"
        ],
        "content": "#### Actividad industrial y metropolización\nLa industria fue motor de atracción demográfica y expansión periférica. Posteriormente, los costos del suelo y la congestión impulsaron la **deslocalización industrial** hacia corredores periurbanos y parques industriales fuera del núcleo central, acelerando la **conurbación** de municipios vecinos y consolidando **áreas metropolitanas** funcionales."
      },
      {
        "id": "t6-riesgos",
        "title": "Riesgos naturales y antropogénicos en la ciudad",
        "prompt": "Analiza los riesgos naturales y antropogénicos en la ciudad y su relación con la vulnerabilidad socioespacial.",
        "keywords": [
          "riesgos naturales",
          "riesgos antropogenicos",
          "inundaciones",
          "deslizamientos",
          "sismos",
          "vulnerabilidad"
        ],
        "content": "#### Riesgos naturales y antropogénicos en la ciudad\nEl riesgo urbano resulta de la interacción entre **amenaza** y **vulnerabilidad**:\n- **Riesgos de origen natural (socio-naturales):** Inundaciones por ocupación de planicies aluviales y embaulamiento de quebradas, movimientos en masa (deslizamientos) en laderas ocupadas sin drenaje, y amenaza sísmica.\n- **Riesgos antropogénicos:** Contaminación atmosférica e hídrica, accidentes industriales o de transporte de sustancias peligrosas, islas de calor e incendios urbanos."
      },
      {
        "id": "t6-servicios-catastro",
        "title": "Servicios urbanos: agua, energía, residuos y catastro",
        "prompt": "Explica la importancia geográfica y de gestión de los servicios urbanos: agua, energía, residuos sólidos y catastro.",
        "keywords": [
          "servicios urbanos",
          "agua",
          "energia",
          "residuos",
          "catastro",
          "infraestructura"
        ],
        "content": "#### Servicios urbanos: agua, energía, residuos y catastro\nLas redes técnicas sostienen el metabolismo cotidiano y revelan desigualdades socioespaciales:\n- **Agua potable y saneamiento:** Captación, aducción, distribución y tratamiento de aguas servidas; las periferias en cotas altas suelen sufrir racionamiento o menor presión.\n- **Energía eléctrica y telecomunicaciones:** Redes de suministro continuo y vulnerabilidad ante fallas.\n- **Gestión de residuos sólidos:** Recolección, transferencia, reciclaje y disposición final en rellenos sanitarios.\n- **Catastro urbano:** Inventario físico, jurídico y fiscal de los bienes inmuebles. Un **catastro multipropósito** actualizado es la base técnica indispensable para cobrar tributos justos, planificar servicios y regularizar la tenencia."
      }
    ],
    "case_study": "**Ejemplo aplicado — Riesgo y servicios en áreas metropolitanas venezolanas:**\nLa **Gran Caracas** muestra cómo la expansión sobre laderas de fuerte pendiente y quebradas (eje Petare, Antimano, El Valle) multiplica el riesgo de deslizamientos e inundaciones en época de lluvias, a la vez que exige sistemas complejos de bombeo de agua por cotas altitudinales y coordinación metropolitana de residuos (La Bonanza).",
    "critical_question": "**Pregunta de análisis crítico:** ¿Por qué la ausencia de un catastro urbano actualizado dificulta simultáneamente la justicia fiscal municipal, la mitigación de riesgos y la dotación de agua potable?"
  },
  {
    "id": "tema-7",
    "code": "TEMA 7",
    "title": "Tema 7: Ordenación Territorial y Políticas Públicas",
    "short_title": "Ordenación y Políticas",
    "description": "Evolución de la ordenación territorial, marco legal venezolano (LOOT, LOOU) e instrumentos (POU, PDUL).",
    "starter_prompt": "Desarrolla el Tema 7: ordenación del territorio, políticas públicas en Venezuela, marco legal (LOOT y LOOU) e instrumentos POU, PDUL y esquemas de ordenamiento.",
    "keywords": [
      "tema 7",
      "ordenacion del territorio",
      "ordenamiento territorial",
      "politicas publicas",
      "venezuela",
      "marco legal",
      "loot",
      "loou",
      "ley organica",
      "pou",
      "pdul",
      "esquemas de ordenamiento",
      "ordenanzas",
      "zonificacion",
      "poder publico municipal"
    ],
    "subtopics": [
      {
        "id": "t7-concepto-evolucion",
        "title": "Conceptos y evolución de la ordenación del territorio",
        "prompt": "Explica el concepto y la evolución de la ordenación del territorio desde el enfoque físico hasta la gobernanza integral.",
        "keywords": [
          "evolucion",
          "ordenacion del territorio",
          "concepto",
          "carta europea",
          "planificacion territorial"
        ],
        "content": "#### Conceptos y evolución de la ordenación del territorio\nLa **ordenación del territorio** es la expresión espacial de las políticas económicas, sociales, culturales y ecológicas de una sociedad (Carta Europea, 1983). Evolucionó desde un urbanismo higienista y físico-espacial de zonificación rígida hacia una **planificación estratégica, ambiental y participativa** que busca equilibrar usos del suelo, proteger áreas vulnerables y mejorar la calidad de vida."
      },
      {
        "id": "t7-sistemas-integracion",
        "title": "Sistemas urbanos e integración en ordenación territorial",
        "prompt": "¿Cómo se integran los sistemas de ciudades dentro de los planes nacionales y regionales de ordenación del territorio?",
        "keywords": [
          "integracion",
          "sistemas urbanos",
          "planes regionales",
          "escala nacional",
          "escala local"
        ],
        "content": "#### Sistemas urbanos y su integración en la ordenación territorial\nEl sistema de ciudades actúa como la **armazón articuladora** de la ordenación territorial: permite jerarquizar inversiones en infraestructura, coordinar ámbitos supramunicipales (planes regionales y estadales) y enlazar la planificación macro-territorial con la regulación intraurbana a escala local."
      },
      {
        "id": "t7-politicas-venezuela",
        "title": "Políticas públicas y planificación urbana en Venezuela",
        "prompt": "Analiza la evolución de las políticas públicas y la planificación urbana en Venezuela.",
        "keywords": [
          "politicas publicas",
          "venezuela",
          "desconcentracion",
          "vivienda",
          "centralismo",
          "descentralizacion"
        ],
        "content": "#### Políticas públicas y planificación urbana en Venezuela\nA partir de la expansión petrolera del siglo XX, el Estado venezolano impulsó la modernización vial, la vivienda pública (Banco Obrero / INAVI), planes de desconcentración industrial y programas de habilitación de barrios. Desde finales de los años 80 y 90, la **descentralización** transfirió mayor peso de la gestión urbana cotidiana a gobernaciones y alcaldías, enfrentando retos persistentes de coordinación metropolitana, financiamiento local y ocupación informal del suelo."
      },
      {
        "id": "t7-marco-legal",
        "title": "Marco legal: Leyes orgánicas de ordenación territorial y urbanística",
        "prompt": "Explica el marco legal venezolano de ordenación territorial y urbanística: LOOT (1983), LOOU (1987) y competencias municipales.",
        "keywords": [
          "marco legal",
          "loot",
          "loou",
          "ley organica",
          "1983",
          "1987",
          "competencias",
          "municipio",
          "loppm"
        ],
        "content": "#### Marco legal en Venezuela: LOOT, LOOU y competencias\n- **Ley Orgánica para la Ordenación del Territorio (LOOT, 1983):** Establece la estructura jerárquica de planes nacionales, regionales, estadales y de Áreas Bajo Régimen de Administración Especial (**ABRAE**), definiendo la política global de ocupación del espacio.\n- **Ley Orgánica de Ordenación Urbanística (LOOU, 1987):** Regula específicamente la planificación y desarrollo dentro del ámbito urbano, distribuyendo competencias entre el Poder Nacional (políticas globales y POU) y el Poder Municipal (elaboración y control del PDUL y variables urbanas fundamentales).\n- **Constitución (1999) y Ley Orgánica del Poder Público Municipal (LOPPM):** Ratifican la autonomía y competencia del municipio en ordenación territorial y urbanística local, catastro, servicios públicos y control de edificaciones."
      },
      {
        "id": "t7-instrumentos",
        "title": "Instrumentos: POU, PDUL y esquemas de ordenamiento",
        "prompt": "Detalla los instrumentos de planificación urbana en Venezuela: POU, PDUL, esquemas de ordenamiento sumario y ordenanzas.",
        "keywords": [
          "instrumentos",
          "pou",
          "pdul",
          "esquemas de ordenamiento",
          "ordenanza",
          "zonificacion",
          "plan especial"
        ],
        "content": "#### Instrumentos de planificación urbana (POU, PDUL y otros)\n1. **POU (Plan de Ordenación Urbanística):** Instrumento formulado por el Ejecutivo Nacional (en coordinación con estados y municipios) para grandes áreas urbanas o metropolitanas; define la poligonal urbana, grandes usos del suelo, vialidad arterial, densidades globales y reservas para equipamiento.\n2. **PDUL (Plan de Desarrollo Urbano Local):** Competencia municipal que desarrolla en detalle las directrices del POU a escala de parroquia/sector; establece la **zonificación**, vialidad local, parcelas mínimas, retiros, alturas y **Variables Urbanas Fundamentales**, y se aprueba mediante **Ordenanza Municipal**.\n3. **Esquemas de Ordenamiento Sumario:** Instrumentos simplificados aplicables a centros poblados menores o de rápido crecimiento donde no se justifica aún un POU/PDUL complejo.\n4. **Planes Especiales:** Enfocados en áreas específicas como centros históricos, zonas de riesgo o rehabilitación de barrios."
      }
    ],
    "case_study": "**Ejemplo aplicado — Jerarquía POU → PDUL en municipios venezolanos:**\nCuando un municipio metropolitano (como Chacao, Baruta o Libertador en el Área Metropolitana de Caracas, o municipios de Valencia y Mérida) actualiza su **PDUL**, debe respetar los lineamientos macro del **POU** (poligonal urbana, áreas protectoras y vialidad estructural) y traducirlos en una ordenanza de zonificación exigible para permisos de construcción.",
    "critical_question": "**Pregunta de análisis crítico:** ¿Qué ocurre en la práctica urbana cuando la actualización de los POU y PDUL queda rezagada décadas frente a la dinámica real del mercado inmobiliario y la autoconstrucción?"
  },
  {
    "id": "tema-8",
    "code": "TEMA 8",
    "title": "Tema 8: Sostenibilidad, Percepción y Nuevas Perspectivas",
    "short_title": "Sostenibilidad y Percepción",
    "description": "Ecología y metabolismo urbano, indicadores ODS 11, ciudad compacta vs. dispersa y geografía de la percepción.",
    "starter_prompt": "Desarrolla el Tema 8: ecología y metabolismo urbano, indicadores de sostenibilidad, ciudad compacta vs. ciudad dispersa y geografía de la percepción.",
    "keywords": [
      "tema 8",
      "sostenibilidad",
      "ecologia urbana",
      "metabolismo urbano",
      "wolman",
      "indicadores ambientales",
      "ods 11",
      "ciudad compacta",
      "ciudad dispersa",
      "sprawl",
      "geografia de la percepcion",
      "kevin lynch",
      "imagen de la ciudad",
      "mapas mentales",
      "dimension social",
      "derecho a la ciudad",
      "lefebvre",
      "espacio vivido"
    ],
    "subtopics": [
      {
        "id": "t8-ecologia-metabolismo",
        "title": "Ecología urbana y metabolismo urbano",
        "prompt": "Explica la ecología urbana y el concepto de metabolismo urbano (linear vs. circular) de Abel Wolman.",
        "keywords": [
          "ecologia urbana",
          "metabolismo urbano",
          "wolman",
          "flujos",
          "metabolismo circular"
        ],
        "content": "#### Ecología urbana y metabolismo urbano\n- **Ecología urbana:** Analiza la ciudad como un socioecosistema donde interactúan componentes bióticos (arbolado, fauna, corredores ecológicos), abióticos (suelo, microclima, hidrología) y sociales.\n- **Metabolismo urbano (Abel Wolman, 1965):** Cuantifica los flujos de entrada (agua, energía, alimentos, materiales) y de salida (residuos, aguas residuales, emisiones GEI). La sostenibilidad busca pasar de un **metabolismo lineal** (extractivo y contaminante) a un **metabolismo circular** (reutilización, eficiencia hídrica y energética)."
      },
      {
        "id": "t8-indicadores",
        "title": "Indicadores ambientales y sostenibilidad urbana",
        "prompt": "¿Qué indicadores ambientales y de sostenibilidad urbana se utilizan (ODS 11, huella ecológica, áreas verdes por habitante)?",
        "keywords": [
          "indicadores ambientales",
          "sostenibilidad urbana",
          "ods 11",
          "huella ecologica",
          "areas verdes"
        ],
        "content": "#### Indicadores ambientales y sostenibilidad urbana\nPara evaluar el desempeño ambiental urbano y el cumplimiento del **ODS 11** (*Ciudades y comunidades sostenibles*), se utilizan indicadores como:\n- **Área verde efectiva por habitante** (referencia OMS/ONU-Hábitat y su distribución equitativa).\n- **Calidad del aire** ($PM_{2.5}$, $PM_{10}$, $NO_2$) y consumo energético/hídrico per cápita.\n- **Tasa de reciclaje**, cobertura de saneamiento y porcentaje de viajes en transporte público o modos activos.\n- **Huella ecológica urbana:** Superficie bioproductiva requerida para sostener los consumos de la ciudad."
      },
      {
        "id": "t8-compacta-vs-dispersa",
        "title": "Ciudad compacta versus ciudad dispersa",
        "prompt": "Realiza un análisis comparativo entre el modelo de ciudad compacta y el modelo de ciudad dispersa (urban sprawl).",
        "keywords": [
          "ciudad compacta",
          "ciudad dispersa",
          "sprawl",
          "analisis comparativo",
          "densidad",
          "mixtura de usos"
        ],
        "content": "#### Ciudad compacta vs. ciudad dispersa: análisis comparativo\n- **Ciudad compacta (alta densidad + mixtura de usos):** Reduce la ocupación de suelo agrícola/natural, acorta distancias cotidianas, hace viable el transporte público y reduce costos por habitante en redes de agua y electricidad; sin embargo, sin buena planificación puede agravar la congestión, el hacinamiento y la isla de calor.\n- **Ciudad dispersa (*Urban Sprawl*):** Baja densidad, zonificación monofuncional y alta dependencia del automóvil privado. Incrementa las emisiones de transporte, fragmenta ecosistemas y encarece la extensión de servicios públicos."
      },
      {
        "id": "t8-percepcion-social",
        "title": "Geografía de la percepción y dimensión social",
        "prompt": "Explica la geografía de la percepción (Kevin Lynch, mapas mentales) y las nuevas perspectivas sociales en Geografía Urbana.",
        "keywords": [
          "geografia de la percepcion",
          "kevin lynch",
          "imagen de la ciudad",
          "mapas mentales",
          "sendas",
          "bordes",
          "nodos",
          "hitos",
          "dimension social",
          "genero"
        ],
        "content": "#### Geografía de la percepción y dimensión social\n- **Geografía de la percepción y el comportamiento:** Sostiene que las personas actúan según la imagen subjetiva que construyen del espacio urbano (*mapas mentales*). **Kevin Lynch** (*La imagen de la ciudad*, 1960) identificó cinco elementos de legibilidad urbana: **sendas** (recorridos), **bordes** (barreras), **barrios** (secciones reconocibles), **nodos** (puntos estratégicos de encuentro) e **hitos** (referentes visuales).\n- **Dimensión social y nuevas perspectivas:** Incorpora el **derecho a la ciudad** (Henri Lefebvre), el análisis crítico de la segregación y gentrificación, la **ciudad de los 15 minutos** (Carlos Moreno), el **urbanismo feminista y de los cuidados** (seguridad percibida, movilidad cotidiana) y la participación comunitaria en el diseño urbano."
      }
    ],
    "case_study": "**Ejemplo aplicado — Legibilidad urbana y sostenibilidad cotidiana:**\nEn ejercicios de **mapas mentales** con estudiantes universitarios sobre su ciudad, suelen aparecer como **hitos** edificios emblemáticos o montañas (como el Ávila en Caracas o la Sierra Nevada en Mérida), como **nodos** estaciones de metro o plazas centrales, y como **bordes** autopistas o ríos canalizados que fracturan la continuidad peatonal entre barrios.",
    "critical_question": "**Pregunta de análisis crítico:** ¿Cómo puede conciliarse la densidad propia de la *ciudad compacta* con la necesidad de áreas verdes amplias y confort térmico frente al cambio climático?"
  }
];
  const GLOSSARY_TERMS = [
  {
    "term": "Emplazamiento (Sitio) y Situación",
    "author": "Tema 1 · Geografía Urbana clásica",
    "definition": "El sitio es el soporte físico inmediato donde se asienta la ciudad (valle, ladera, bahía); la situación es su posición relativa respecto a rutas, recursos y otros centros urbanos."
  },
  {
    "term": "Continuo urbano-rural",
    "author": "Tema 1 · Geografía contemporánea",
    "definition": "Perspectiva que supera la dicotomía rígida campo-ciudad para describir transiciones graduales e híbridas en las franjas rururbanas y periurbanas."
  },
  {
    "term": "Morfología urbana",
    "author": "Tema 2 · M.R.G. Conzen / H. Capel",
    "definition": "Estudio de la forma física de la ciudad a través de tres elementos: plano (trama viaria), parcelario (división de lotes) y edificación."
  },
  {
    "term": "Plano en damero (ortogonal)",
    "author": "Tema 2 · Ordenanzas de Indias",
    "definition": "Trazado de calles rectas que se cruzan perpendicularmente formando manzanas cuadradas o rectangulares, característico de la ciudad colonial hispanoamericana."
  },
  {
    "term": "Función urbana",
    "author": "Tema 3 · Análisis funcional",
    "definition": "Actividad económica, política, cultural o logística dominante que ejerce una ciudad respecto a su propia población y hacia su área de influencia exterior."
  },
  {
    "term": "Base económica urbana",
    "author": "Tema 3 · Actividades básicas y no básicas",
    "definition": "Modelo analítico que distingue las actividades exportadoras que atraen ingresos externos a la ciudad (básicas) de las orientadas al consumo interno (no básicas)."
  },
  {
    "term": "Lugar Central (Umbral y Rango)",
    "author": "Tema 4 · Walter Christaller (1933)",
    "definition": "Teoría sobre la jerarquía espacial de centros proveedores de servicios según la demanda mínima rentable (umbral) y la distancia máxima de desplazamiento (rango)."
  },
  {
    "term": "Primacía urbana (Macrocefalia)",
    "author": "Tema 4 · Mark Jefferson",
    "definition": "Concentración desproporcionada de población, economía y poder político en la ciudad principal de un país respecto al resto de su sistema urbano."
  },
  {
    "term": "Índices NDVI, NDBI y LST",
    "author": "Tema 5 · Teledetección urbana",
    "definition": "Índices satelitales usados en SIG urbanos para medir vigor vegetal (NDVI), área edificada/impermeable (NDBI) y temperatura superficial terrestre (LST)."
  },
  {
    "term": "Catastro multipropósito",
    "author": "Tema 5 y 6 · Gestión urbana",
    "definition": "Inventario georreferenciado físico, jurídico y fiscal de las parcelas urbanas que sirve de soporte para tributación, servicios públicos y ordenamiento."
  },
  {
    "term": "Metropolización y Conurbación",
    "author": "Tema 6 · Patrick Geddes / Dinámicas urbanas",
    "definition": "Integración física (conurbación) y funcional (metropolización) de varios municipios en una gran unidad urbana articulada por flujos cotidianos."
  },
  {
    "term": "LOOT y LOOU (Venezuela)",
    "author": "Tema 7 · Marco legal venezolano (1983 / 1987)",
    "definition": "Leyes orgánicas que establecen la jerarquía de planificación territorial nacional/regional (LOOT) y el sistema de ordenación urbanística nacional y municipal (LOOU)."
  },
  {
    "term": "POU y PDUL",
    "author": "Tema 7 · Instrumentos de planificación",
    "definition": "El Plan de Ordenación Urbanística (POU, nacional) fija directrices urbanas generales; el Plan de Desarrollo Urbano Local (PDUL, municipal) detalla zonificación y variables urbanas mediante ordenanza."
  },
  {
    "term": "Metabolismo urbano",
    "author": "Tema 8 · Abel Wolman (1965)",
    "definition": "Contabilidad y análisis de los flujos de entrada (agua, energía, materiales) y salidas (residuos, emisiones) que sostienen la vida urbana."
  },
  {
    "term": "Ciudad compacta vs. ciudad dispersa",
    "author": "Tema 8 · Sostenibilidad urbana",
    "definition": "Contraste entre urbes densas con usos mixtos y proximidad peatonal frente a expansiones de baja densidad dependientes del automóvil (urban sprawl)."
  },
  {
    "term": "Imagen de la ciudad (5 elementos)",
    "author": "Tema 8 · Kevin Lynch (1960)",
    "definition": "Modelo de geografía de la percepción que explica la legibilidad urbana mediante sendas, bordes, barrios, nodos e hitos en los mapas mentales ciudadanos."
  }
];
  const QUIZ_BANK = [
  {
    "id": "q-t1-1",
    "topic_id": "tema-1",
    "topic": "Tema 1: Visión General de la Geografía Urbana",
    "question": "En Geografía Urbana, la diferencia fundamental entre 'sitio' (emplazamiento) y 'situación' (posición) radica en que:",
    "options": [
      "El sitio se refiere únicamente a las ordenanzas municipales y la situación al plano vial.",
      "El sitio alude a las características físicas locales del terreno donde se asienta la ciudad, mientras la situación expresa su localización relativa respecto a rutas y territorios.",
      "El sitio cambia cada año según el censo y la situación permanece idéntica.",
      "Ambos conceptos significan exactamente lo mismo en el análisis geográfico."
    ],
    "correct_index": 1,
    "explanation": "El sitio o emplazamiento describe el soporte topográfico e hidrográfico inmediato (valle, bahía, terraza), mientras que la situación evalúa la conectividad y posición relativa a escala regional o nacional.",
    "author_ref": "Tema 1 · Conceptos básicos del fenómeno urbano"
  },
  {
    "id": "q-t1-2",
    "topic_id": "tema-1",
    "topic": "Tema 1: Visión General de la Geografía Urbana",
    "question": "¿Por qué la geografía contemporánea prefiere hablar de un 'continuo urbano-rural' en lugar de una frontera rígida?",
    "options": [
      "Porque las áreas rurales ya no producen alimentos.",
      "Porque la expansión de servicios, movilidad y usos mixtos genera franjas rururbanas con rasgos intermedios entre lo urbano y lo rural.",
      "Porque todos los países usan exactamente el mismo umbral de 50.000 habitantes.",
      "Porque el plano ortogonal desapareció de las ciudades actuales."
    ],
    "correct_index": 1,
    "explanation": "La difusión de infraestructuras, la movilidad cotidiana y la periurbanización difuminan el límite estricto entre ciudad y campo.",
    "author_ref": "Tema 1 · El concepto de lo urbano (urbano/rural)"
  },
  {
    "id": "q-t2-1",
    "topic_id": "tema-2",
    "topic": "Tema 2: El Sistema Urbano",
    "question": "¿Cuáles son los tres componentes físicos clásicos que integran el análisis de la morfología urbana?",
    "options": [
      "Clima, latitud y altitud.",
      "Plano (trama viaria), parcelario y edificación.",
      "Sector primario, secundario y terciario.",
      "POU, PDUL y ordenanzas fiscales."
    ],
    "correct_index": 1,
    "explanation": "Siguiendo a Conzen y Capel, la morfología urbana analiza la articulación histórica entre el trazado de calles (plano), la división del suelo (parcelario) y las tipologías edificatorias.",
    "author_ref": "Tema 2 · Morfología urbana"
  },
  {
    "id": "q-t2-2",
    "topic_id": "tema-2",
    "topic": "Tema 2: El Sistema Urbano",
    "question": "¿Cuál es la principal diferencia del modelo sectorial de Homer Hoyt (1939) frente al modelo de anillos concéntricos de Burgess (1925)?",
    "options": [
      "Hoyt propone que las áreas residenciales de altos ingresos se expanden en cuñas a lo largo de ejes de transporte y amenidades ambientales.",
      "Hoyt elimina por completo el Distrito Central de Negocios (CBD).",
      "Burgess solo estudió ciudades medievales europeas.",
      "Hoyt plantea que todas las ciudades deben tener plano radiocéntrico."
    ],
    "correct_index": 0,
    "explanation": "Hoyt introdujo el peso direccional de los corredores de transporte y las preferencias ambientales, generando sectores radiales en lugar de anillos uniformes.",
    "author_ref": "Tema 2 · Estructura urbana (Hoyt, 1939)"
  },
  {
    "id": "q-t3-1",
    "topic_id": "tema-3",
    "topic": "Tema 3: La Función Urbana",
    "question": "Según la Teoría de la Base Económica Urbana utilizada para determinar funciones urbanas, ¿qué caracteriza a las 'actividades básicas'?",
    "options": [
      "Son únicamente los servicios de recolección de basura municipal.",
      "Son actividades que producen bienes o servicios exportados fuera de la ciudad, atrayendo ingresos externos.",
      "Son actividades destinadas exclusivamente al autoconsumo familiar sin intercambio monetario.",
      "Representan solo la construcción de viviendas unifamiliares."
    ],
    "correct_index": 1,
    "explanation": "Las actividades básicas generan flujos de ingreso desde el exterior hacia la ciudad (industria exportadora, turismo, servicios regionales), impulsando el empleo no básico local.",
    "author_ref": "Tema 3 · Determinación de la función urbana"
  },
  {
    "id": "q-t3-2",
    "topic_id": "tema-3",
    "topic": "Tema 3: La Función Urbana",
    "question": "¿Qué gráfico estadístico es clásico para representar y comparar simultáneamente el peso del empleo primario, secundario y terciario de distintas ciudades?",
    "options": [
      "Un perfil topográfico longitudinal.",
      "Un diagrama triangular (ternario).",
      "Una curva de oferta y demanda simple.",
      "Un histograma de precipitaciones mensuales."
    ],
    "correct_index": 1,
    "explanation": "El diagrama triangular permite proyectar cada ciudad en función de tres porcentajes que suman 100% (sectores I, II y III), visualizando tipologías funcionales.",
    "author_ref": "Tema 3 · Representación de las funciones urbanas"
  },
  {
    "id": "q-t4-1",
    "topic_id": "tema-4",
    "topic": "Tema 4: Sistema de Ciudades",
    "question": "En la Teoría del Lugar Central de Walter Christaller, ¿qué representa el 'umbral' de un servicio?",
    "options": [
      "La altura máxima permitida para edificios comerciales.",
      "La distancia máxima que un consumidor está dispuesto a viajar.",
      "La población o demanda mínima necesaria para que el servicio sea económicamente rentable.",
      "El número de autopistas que conectan dos metrópolis."
    ],
    "correct_index": 2,
    "explanation": "El umbral es el mínimo de población/demanda requerido para sostener una oferta, mientras que el rango es la distancia máxima de atracción del consumidor.",
    "author_ref": "Tema 4 · Walter Christaller (1933)"
  },
  {
    "id": "q-t4-2",
    "topic_id": "tema-4",
    "topic": "Tema 4: Sistema de Ciudades",
    "question": "Desde la Teoría General de Sistemas aplicada a la Geografía Urbana, un sistema de ciudades se caracteriza por ser:",
    "options": [
      "Un sistema cerrado y estático sin intercambio con su entorno.",
      "Un sistema abierto integrado por nodos, ejes, flujos e interacciones con entradas, procesos, salidas y retroalimentación.",
      "Un listado aislado de censos sin relación entre localidades.",
      "Un modelo aplicable exclusivamente a islas oceánicas."
    ],
    "correct_index": 1,
    "explanation": "Los sistemas urbanos intercambian población, energía, bienes e información con su entorno y entre sus nodos, ajustándose mediante retroalimentación.",
    "author_ref": "Tema 4 · Teoría General de Sistemas y Geografía Urbana"
  },
  {
    "id": "q-t5-1",
    "topic_id": "tema-5",
    "topic": "Tema 5: Tecnologías Geoespaciales",
    "question": "Si deseas mapear mediante teledetección satelital (Landsat/Sentinel) la expansión de áreas edificadas y su contraste con la cobertura vegetal en una ciudad, ¿qué par de índices espectrales resulta más pertinente?",
    "options": [
      "NDBI (área edificada) y NDVI (vegetación).",
      "Índice de Gini y tasa de natalidad.",
      "Curva hipsométrica y rosa de los vientos.",
      "Cociente de localización y diagrama ternario."
    ],
    "correct_index": 0,
    "explanation": "El NDBI resalta superficies impermeables/construidas y el NDVI cuantifica el vigor de la vegetación urbana, complementándose con LST para temperatura superficial.",
    "author_ref": "Tema 5 · Teledetección aplicada a estudios urbanos"
  },
  {
    "id": "q-t5-2",
    "topic_id": "tema-5",
    "topic": "Tema 5: Tecnologías Geoespaciales",
    "question": "¿Cuál es la principal utilidad del análisis de isocronas en un SIG aplicado a la planificación urbana?",
    "options": [
      "Medir el espesor geológico del subsuelo profundo.",
      "Delimitar áreas alcanzables en un tiempo determinado desde un equipamiento (hospital, escuela, estación) a través de la red vial o peatonal.",
      "Redactar el texto jurídico de las ordenanzas municipales.",
      "Sustituir las entrevistas cualitativas en etnografía."
    ],
    "correct_index": 1,
    "explanation": "Las isocronas sobre redes viales permiten detectar brechas territoriales de accesibilidad real a servicios urbanos esenciales.",
    "author_ref": "Tema 5 · SIG y análisis de redes urbanas"
  },
  {
    "id": "q-t6-1",
    "topic_id": "tema-6",
    "topic": "Tema 6: Procesos Urbanos y Servicios",
    "question": "¿Qué función cumple un catastro urbano multipropósito actualizado en la gestión municipal?",
    "options": [
      "Únicamente contar la cantidad de parques nacionales del país.",
      "Integrar información física, jurídica y fiscal de los inmuebles para respaldar la tributación, la dotación de servicios y el control urbanístico.",
      "Controlar exclusivamente las rutas aéreas internacionales.",
      "Impedir la actualización de los planos digitales de la ciudad."
    ],
    "correct_index": 1,
    "explanation": "El catastro multipropósito vincula geometría parcelaria, titularidad, valor fiscal y variables constructivas, siendo clave para la gestión de servicios y finanzas locales.",
    "author_ref": "Tema 6 · Servicios urbanos y catastro"
  },
  {
    "id": "q-t6-2",
    "topic_id": "tema-6",
    "topic": "Tema 6: Procesos Urbanos y Servicios",
    "question": "¿Por qué los riesgos naturales en la ciudad (como inundaciones o deslizamientos) suelen considerarse riesgos socio-naturales?",
    "options": [
      "Porque solo ocurren en zonas deshabitadas.",
      "Porque su impacto depende tanto de la amenaza física como de la vulnerabilidad producida por la ocupación desigual del suelo y el déficit de drenajes.",
      "Porque no tienen ninguna relación con la actividad humana.",
      "Porque afectan únicamente a edificaciones con plano ortogonal."
    ],
    "correct_index": 1,
    "explanation": "La impermeabilización, el embaulamiento de quebradas y el asentamiento en laderas inestables por falta de acceso al suelo seguro transforman amenazas naturales en desastres urbanos.",
    "author_ref": "Tema 6 · Riesgos naturales y antropogénicos"
  },
  {
    "id": "q-t7-1",
    "topic_id": "tema-7",
    "topic": "Tema 7: Ordenación Territorial y Políticas Públicas",
    "question": "Dentro del marco legal urbanístico venezolano (LOOU), ¿qué diferencia jerárquica existe entre el POU y el PDUL?",
    "options": [
      "El POU es elaborado por los consejos comunales y el PDUL por la ONU.",
      "El POU fija las directrices generales y poligonal urbana a nivel nacional/metropolitano, mientras el PDUL detalla a escala municipal la zonificación y variables urbanas mediante ordenanza.",
      "Ambos documentos son idénticos y no requieren aprobación legal.",
      "El PDUL solo regula áreas agrícolas rurales fuera de la ciudad."
    ],
    "correct_index": 1,
    "explanation": "Conforme a la LOOU (1987), el Plan de Ordenación Urbanística (POU) establece el marco estructural general y el Plan de Desarrollo Urbano Local (PDUL) lo desarrolla en detalle a nivel municipal.",
    "author_ref": "Tema 7 · LOOU / Instrumentos POU y PDUL"
  },
  {
    "id": "q-t7-2",
    "topic_id": "tema-7",
    "topic": "Tema 7: Ordenación Territorial y Políticas Públicas",
    "question": "¿Qué instrumento de planificación se contempla en la legislación urbanística venezolana para orientar el crecimiento de centros poblados pequeños o de menor complejidad antes de contar con un PDUL completo?",
    "options": [
      "Esquemas de Ordenamiento Sumario.",
      "Tratados Internacionales de Comercio.",
      "Índice de Disimilitud de Duncan.",
      "Diagramas ternarios de Nelson."
    ],
    "correct_index": 0,
    "explanation": "Los Esquemas de Ordenamiento Sumario sirven como instrumento ágil para regular usos básicos y vías en localidades pequeñas o de crecimiento inicial.",
    "author_ref": "Tema 7 · Instrumentos de planificación urbana"
  },
  {
    "id": "q-t8-1",
    "topic_id": "tema-8",
    "topic": "Tema 8: Sostenibilidad, Percepción y Nuevas Perspectivas",
    "question": "En el libro 'La imagen de la ciudad' (1960), referente de la Geografía de la Percepción, ¿qué cinco elementos identificó Kevin Lynch en los mapas mentales urbanos?",
    "options": [
      "Anillos, sectores, núcleos, umbrales y rangos.",
      "Sendas, bordes, barrios, nodos e hitos.",
      "NDVI, NDBI, LST, SIG y SQL.",
      "POU, PDUL, LOOT, LOOU y ABRAE."
    ],
    "correct_index": 1,
    "explanation": "Kevin Lynch demostró que los ciudadanos estructuran mentalmente la legibilidad de la ciudad a través de sendas, bordes, barrios, nodos e hitos.",
    "author_ref": "Tema 8 · Kevin Lynch (1960)"
  },
  {
    "id": "q-t8-2",
    "type": "multiple_choice",
    "topic_id": "tema-8",
    "topic": "Tema 8: Sostenibilidad, Percepción y Nuevas Perspectivas",
    "question": "En el debate comparativo entre ciudad compacta y ciudad dispersa, ¿cuál es una ventaja ambiental clave del modelo de ciudad compacta con mixtura de usos?",
    "options": [
      "Maximiza la distancia obligatoria en automóvil privado.",
      "Reduce el consumo de suelo per cápita, optimiza redes de servicios y favorece la movilidad peatonal y el transporte público.",
      "Elimina la necesidad de áreas verdes en toda la ciudad.",
      "Impide la existencia de comercio en planta baja."
    ],
    "correct_index": 1,
    "hint": "Piensa en cómo la densidad y la mezcla de usos afectan la longitud de los viajes diarios y la extensión de tuberías o cables.",
    "explanation": "La compacidad con mezcla de usos reduce desplazamientos motorizados y consumo de suelo periurbano, aunque debe acompañarse de infraestructura verde para evitar estrés térmico.",
    "author_ref": "Tema 8 · Ciudad compacta vs. ciudad dispersa"
  },
  {
    "id": "q-tf-1",
    "type": "true_false",
    "topic_id": "tema-1",
    "topic": "Tema 1: Visión General de la Geografía Urbana",
    "question": "El 'emplazamiento' (sitio) de una ciudad se refiere a su posición relativa respecto a rutas comerciales internacionales y otros centros poblados.",
    "correct_bool": false,
    "hint": "Distingue entre el soporte físico inmediato bajo los edificios y la ubicación relativa en una red regional.",
    "explanation": "Falso. Esa definición corresponde a la 'situación' o posición geográfica. El 'sitio' o emplazamiento designa las características físicas locales del terreno (valle, pendiente, bahía, terraza fluvial).",
    "author_ref": "Tema 1 · Sitio y situación geográfica"
  },
  {
    "id": "q-tf-2",
    "type": "true_false",
    "topic_id": "tema-2",
    "topic": "Tema 2: El Sistema Urbano",
    "question": "El plano ortogonal o en damero fue el trazado predominante en las ciudades fundacionales hispanoamericanas siguiendo las Leyes de Indias.",
    "correct_bool": true,
    "hint": "Recuerda la estructura de manzanas regulares alrededor de la Plaza Mayor en ciudades como Caracas, Mérida, Bogotá o Lima.",
    "explanation": "Verdadero. Las Ordenanzas de Indias sistematizaron la cuadrícula regular con plaza central como modelo urbano colonial en América Latina.",
    "author_ref": "Tema 2 · El plano urbano"
  },
  {
    "id": "q-tf-3",
    "type": "true_false",
    "topic_id": "tema-3",
    "topic": "Tema 3: La Función Urbana",
    "question": "En un cociente de localización (CL) para determinar especialización funcional urbana, un valor menor a 1 indica que la ciudad está fuertemente especializada en ese sector.",
    "correct_bool": false,
    "hint": "El cociente compara el peso del sector en la ciudad (numerador) frente al promedio del sistema nacional (denominador).",
    "explanation": "Falso. Un cociente de localización CL > 1 indica una concentración relativa superior al promedio del sistema de ciudades (especialización); valores < 1 muestran subrepresentación.",
    "author_ref": "Tema 3 · Determinación de la función urbana"
  },
  {
    "id": "q-tf-4",
    "type": "true_false",
    "topic_id": "tema-4",
    "topic": "Tema 4: Sistema de Ciudades",
    "question": "La macrocefalia o primacía urbana ocurre cuando la ciudad principal concentra una proporción muy superior de población y funciones respecto a la segunda ciudad del país.",
    "correct_bool": true,
    "hint": "Compara la ley rango-tamaño de Zipf con el patrón histórico de varias capitales latinoamericanas.",
    "explanation": "Verdadero. A diferencia de una distribución rango-tamaño equilibrada, la primacía urbana concentra demografía, inversión y poder político en una metrópoli dominante.",
    "author_ref": "Tema 4 · Sistema de ciudades y primacía urbana"
  },
  {
    "id": "q-tf-5",
    "type": "true_false",
    "topic_id": "tema-5",
    "topic": "Tema 5: Tecnologías Geoespaciales",
    "question": "En teledetección urbana, el índice LST (Land Surface Temperature) permite estimar la temperatura superficial para analizar islas de calor urbanas.",
    "correct_bool": true,
    "hint": "Relaciona las bandas térmicas de Landsat con el estudio microclimático urbano.",
    "explanation": "Verdadero. El LST derivado de bandas térmicas satelitales se combina con NDVI y NDBI para identificar focos de isla de calor urbana.",
    "author_ref": "Tema 5 · Teledetección aplicada a estudios urbanos"
  },
  {
    "id": "q-tf-6",
    "type": "true_false",
    "topic_id": "tema-6",
    "topic": "Tema 6: Procesos Urbanos y Servicios",
    "question": "La deslocalización industrial hacia parques periféricos suele frenar por completo el crecimiento metropolitano y la conurbación entre municipios.",
    "correct_bool": false,
    "hint": "Piensa en cómo los corredores industriales atraen vialidad, vivienda obrera y servicios hacia los bordes.",
    "explanation": "Falso. Al desplazarse industrias hacia ejes periurbanos, se intensifican los flujos diarios y la expansión edificada sobre municipios vecinos, reforzando la conurbación y metropolización.",
    "author_ref": "Tema 6 · Actividad industrial y metropolización"
  },
  {
    "id": "q-tf-7",
    "type": "true_false",
    "topic_id": "tema-7",
    "topic": "Tema 7: Ordenación Territorial y Políticas Públicas",
    "question": "En Venezuela, el Plan de Desarrollo Urbano Local (PDUL) se aprueba mediante Ordenanza Municipal y detalla la zonificación y variables urbanas fundamentales.",
    "correct_bool": true,
    "hint": "Recuerda la distribución de competencias entre el nivel nacional (POU) y el nivel municipal (PDUL) en la LOOU.",
    "explanation": "Verdadero. Conforme a la LOOU y la LOPPM, el municipio elabora y aprueba el PDUL mediante ordenanza para regular usos, alturas, retiros y densidades locales.",
    "author_ref": "Tema 7 · Instrumentos: POU y PDUL"
  },
  {
    "id": "q-tf-8",
    "type": "true_false",
    "topic_id": "tema-8",
    "topic": "Tema 8: Sostenibilidad, Percepción y Nuevas Perspectivas",
    "question": "Un metabolismo urbano circular busca incrementar la extracción de materias primas vírgenes y el vertido directo sin tratamiento.",
    "correct_bool": false,
    "hint": "Contrasta el modelo lineal tradicional con el enfoque ecológico circular.",
    "explanation": "Falso. Eso describe el metabolismo lineal. El metabolismo circular prioriza eficiencia, reutilización de aguas, reciclaje de materiales y reducción de emisiones.",
    "author_ref": "Tema 8 · Ecología y metabolismo urbano"
  },
  {
    "id": "q-match-1",
    "type": "matching",
    "topic_id": "tema-2",
    "topic": "Tema 2: El Sistema Urbano",
    "question": "Relaciona cada modelo clásico de estructura urbana con su rasgo principal:",
    "pairs": [
      {
        "left": "Ernest Burgess (1925)",
        "right": "Anillos concéntricos desde el CBD"
      },
      {
        "left": "Homer Hoyt (1939)",
        "right": "Sectores radiales por ejes de transporte"
      },
      {
        "left": "Harris y Ullman (1945)",
        "right": "Núcleos múltiples especializados"
      }
    ],
    "hint": "Asocia Burgess = círculos, Hoyt = cuñas/sectores, Harris-Ullman = varios subcentros.",
    "explanation": "Los tres modelos clásicos de la Escuela de Chicago pasaron de una gradiente concéntrica única (Burgess) a sectores direccionales (Hoyt) y policentrismo funcional (Harris-Ullman).",
    "author_ref": "Tema 2 · Estructura urbana"
  },
  {
    "id": "q-match-2",
    "type": "matching",
    "topic_id": "tema-4",
    "topic": "Tema 4: Sistema de Ciudades",
    "question": "Empareja cada concepto de redes y sistemas urbanos con su definición:",
    "pairs": [
      {
        "left": "Umbral (Christaller)",
        "right": "Demanda mínima para sostener un servicio"
      },
      {
        "left": "Rango (Christaller)",
        "right": "Distancia máxima que recorre el usuario"
      },
      {
        "left": "Hinterland",
        "right": "Área de influencia tributaria de una ciudad"
      }
    ],
    "hint": "Umbral = mínimo económico; Rango = alcance espacial; Hinterland = territorio atendido.",
    "explanation": "Christaller articuló umbral y rango para explicar la jerarquía de lugares centrales y sus áreas de influencia o hinterland.",
    "author_ref": "Tema 4 · Sistema de ciudades y elementos"
  },
  {
    "id": "q-match-3",
    "type": "matching",
    "topic_id": "tema-5",
    "topic": "Tema 5: Tecnologías Geoespaciales",
    "question": "Relaciona cada índice o técnica geoespacial con lo que mide en estudios urbanos:",
    "pairs": [
      {
        "left": "NDVI",
        "right": "Cobertura y vigor de vegetación urbana"
      },
      {
        "left": "NDBI",
        "right": "Superficie edificada e impermeabilizada"
      },
      {
        "left": "Isocronas SIG",
        "right": "Áreas alcanzables en un tiempo de viaje"
      }
    ],
    "hint": "V = Vegetation, B = Built-up, Iso-crona = igual tiempo.",
    "explanation": "La combinación de índices espectrales (NDVI, NDBI) y análisis de redes (isocronas) permite diagnosticar déficit verde, expansión física y accesibilidad.",
    "author_ref": "Tema 5 · SIG y teledetección urbana"
  },
  {
    "id": "q-match-4",
    "type": "matching",
    "topic_id": "tema-7",
    "topic": "Tema 7: Ordenación Territorial y Políticas Públicas",
    "question": "Empareja cada ley o instrumento venezolano con su alcance:",
    "pairs": [
      {
        "left": "LOOT (1983)",
        "right": "Ordenación global del territorio y ABRAE"
      },
      {
        "left": "POU",
        "right": "Directrices generales y poligonal urbana nacional"
      },
      {
        "left": "PDUL",
        "right": "Zonificación local aprobada por ordenanza municipal"
      }
    ],
    "hint": "Ordena de mayor a menor escala: territorio nacional (LOOT) → ciudad macro (POU) → escala local municipal (PDUL).",
    "explanation": "El sistema legal venezolano articula la escala territorial macro (LOOT) con los planes urbanísticos estructurales (POU) y el detalle normativo municipal (PDUL).",
    "author_ref": "Tema 7 · Marco legal e instrumentos en Venezuela"
  },
  {
    "id": "q-match-5",
    "type": "matching",
    "topic_id": "tema-8",
    "topic": "Tema 8: Sostenibilidad, Percepción y Nuevas Perspectivas",
    "question": "Relaciona estos elementos de 'La imagen de la ciudad' (Kevin Lynch) con su significado:",
    "pairs": [
      {
        "left": "Sendas",
        "right": "Rutas y calles por donde circula el observador"
      },
      {
        "left": "Bordes",
        "right": "Límites lineales que separan o rompen continuidad"
      },
      {
        "left": "Hitos",
        "right": "Referencias visuales puntuales reconocibles desde lejos"
      }
    ],
    "hint": "Piensa en cómo navegas mentalmente una ciudad: por dónde caminas (sendas), qué te frena (bordes) y qué punto ves a distancia (hito).",
    "explanation": "Kevin Lynch (1960) mostró que los ciudadanos construyen mapas mentales combinando sendas, bordes, barrios, nodos e hitos.",
    "author_ref": "Tema 8 · Geografía de la percepción (Lynch, 1960)"
  }
];

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ");
  }

  function scoreTextMatch(queryNorm, keywords, extraText) {
    let score = 0;
    for (const kw of keywords || []) {
      const kwNorm = normalizeText(kw).trim();
      if (kwNorm && queryNorm.includes(kwNorm)) {
        score += 4 + kwNorm.split(/\s+/).length * 2;
      }
    }
    const extraNorm = normalizeText(extraText || "");
    for (const token of queryNorm.split(/\s+/)) {
      if (token.length >= 4 && extraNorm.includes(token)) {
        score += 2;
      }
    }
    return score;
  }

  function findMatchingGlossary(queryNorm) {
    const matches = [];
    for (const item of GLOSSARY_TERMS) {
      const termNorm = normalizeText(item.term);
      const authorNorm = normalizeText(item.author);
      const termWords = termNorm.split(/\s+/).filter((w) => w.length >= 5);
      const authorWords = authorNorm.split(/\s+/).filter((w) => w.length >= 5);
      if (
        queryNorm.includes(termNorm.trim()) ||
        termWords.some((w) => queryNorm.includes(w)) ||
        authorWords.some((w) => queryNorm.includes(w))
      ) {
        matches.push(item);
      }
    }
    return matches;
  }

  function formatFullUnit(unit, includeCase = true) {
    const sections = [`### ${unit.title}\n`];
    for (const sub of unit.subtopics) {
      sections.push(sub.content);
    }
    if (includeCase) {
      sections.push(unit.case_study);
    }
    sections.push(unit.critical_question);
    return sections.join("\n\n");
  }

  function generateOfflineReply(message, lastUnitId = null, unitHint = null) {
    const queryNorm = normalizeText(message);
    const tokens = new Set(queryNorm.split(/\s+/).filter(Boolean));

    if (
      tokens.size <= 4 &&
      ["hola", "buenas", "hey", "saludos", "ayuda", "temario"].some((g) => tokens.has(g))
    ) {
      const listado = CURRICULUM_UNITS.map((u) => `- **${u.title}:** ${u.description}`).join("\n");
      const reply =
        "¡Hola! Soy **GeoUrbana**, tu tutor universitario portable de **Geografía Urbana**.\n\n" +
        "Estos son los 8 temas que podemos desarrollar paso a paso:\n\n" +
        `${listado}\n\n` +
        "Selecciona un tema o subtema en la barra lateral, o escríbeme tu duda para comenzar.";
      return {
        reply,
        unitId: unitHint || lastUnitId,
        suggestions: [
          "Desarrolla el Tema 1 completo",
          "Explica los tipos de plano urbano (Tema 2)",
          "¿Qué son el POU y el PDUL en Venezuela? (Tema 7)",
        ],
      };
    }

    const temaMatch = queryNorm.match(/\btema\s*([1-8])\b/);
    const explicitUnitId = temaMatch ? `tema-${temaMatch[1]}` : unitHint;

    const wantsCase = ["caso de estudio", "ejemplo real", "ejemplo aplicado", "ejemplo"].some((w) =>
      queryNorm.includes(w)
    );
    const wantsFullTema = [
      "desarrolla el tema",
      "tema completo",
      "resumen completo",
      "todo el tema",
    ].some((w) => queryNorm.includes(w));

    let bestUnit = null;
    let bestUnitScore = 0;
    let bestSub = null;
    let bestSubUnit = null;
    let bestSubScore = 0;

    for (const unit of CURRICULUM_UNITS) {
      let uScore = scoreTextMatch(queryNorm, unit.keywords, `${unit.title} ${unit.description}`);
      if (explicitUnitId === unit.id) uScore += 20;
      if (uScore > bestUnitScore) {
        bestUnitScore = uScore;
        bestUnit = unit;
      }

      for (const sub of unit.subtopics) {
        let sScore = scoreTextMatch(queryNorm, sub.keywords, sub.title);
        if (explicitUnitId === unit.id) sScore += 3;
        if (sScore > bestSubScore) {
          bestSubScore = sScore;
          bestSub = sub;
          bestSubUnit = unit;
        }
      }
    }

    const activeId = explicitUnitId || lastUnitId;
    if (bestUnitScore === 0 && bestSubScore === 0 && activeId) {
      const matchedUnit = CURRICULUM_UNITS.find((u) => u.id === activeId);
      if (matchedUnit) {
        if (wantsCase) {
          return {
            reply: `### Caso de estudio — ${matchedUnit.title}\n\n${matchedUnit.case_study}\n\n${matchedUnit.critical_question}`,
            unitId: matchedUnit.id,
            suggestions: [`Desarrollar todo el ${matchedUnit.code}`, "Hacer mini-test de este tema"],
          };
        }
        if (
          ["profundiza", "autores", "critica", "mas detalle", "ampliar"].some((w) =>
            queryNorm.includes(w)
          )
        ) {
          return {
            reply: formatFullUnit(matchedUnit),
            unitId: matchedUnit.id,
            suggestions: ["Hacer mini-test de este tema", "Consultar términos en el glosario"],
          };
        }
      }
    }

    if (bestUnit && (wantsFullTema || (explicitUnitId === bestUnit.id && bestSubScore < 8))) {
      const firstSub = bestUnit.subtopics[0];
      return {
        reply: formatFullUnit(bestUnit),
        unitId: bestUnit.id,
        suggestions: [`Profundizar en: ${firstSub.title}`, "Hacer mini-test de este tema"],
      };
    }

    if (bestSub && bestSubUnit && bestSubScore >= 5) {
      const otherSubs = bestSubUnit.subtopics
        .filter((s) => s.id !== bestSub.id)
        .slice(0, 2)
        .map((s) => s.title);
      const parts = [`### ${bestSubUnit.title}`, bestSub.content];
      if (wantsCase || bestSubScore >= 7) {
        parts.push(bestSubUnit.case_study);
      }
      parts.push(bestSubUnit.critical_question);
      const suggestions = otherSubs.map((t) => `Explicar: ${t}`);
      suggestions.push("Hacer mini-test de este tema");
      return {
        reply: parts.join("\n\n"),
        unitId: bestSubUnit.id,
        suggestions,
      };
    }

    if (bestUnit && bestUnitScore > 0) {
      return {
        reply: formatFullUnit(bestUnit),
        unitId: bestUnit.id,
        suggestions: [`Caso aplicado del ${bestUnit.code}`, "Hacer mini-test de este tema"],
      };
    }

    const glossaryHits = findMatchingGlossary(queryNorm);
    if (glossaryHits.length > 0) {
      const lines = ["### Conceptos del Glosario de Geografía Urbana\n"];
      for (const g of glossaryHits.slice(0, 3)) {
        lines.push(`- **${g.term}** (*${g.author}*): ${g.definition}`);
      }
      return {
        reply: lines.join("\n\n"),
        unitId: lastUnitId,
        suggestions: ["Desarrollar el Tema relacionado", "Hacer un mini-test"],
      };
    }

    const listado = CURRICULUM_UNITS.map((u) => `- **${u.title}**`).join("\n");
    return {
      reply:
        "Estoy en **Modo Académico Offline Portable**. Puedes elegir cualquiera de los 8 temas en el menú o preguntar por conceptos clave del programa:\n\n" +
        `${listado}\n\n` +
        "*Tip:* Si tienes internet y una clave API de Gemini, puedes activarla en **Configurar Gemini / Modo**.",
      unitId: lastUnitId,
      suggestions: [
        "Desarrollar el Tema 1",
        "Explicar POU y PDUL (Tema 7)",
        "Hacer mini-test",
      ],
    };
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuizItem(rawItem) {
    const item = JSON.parse(JSON.stringify(rawItem));
    item.type = item.type || "multiple_choice";
    item.hint = item.hint || "Relaciona la pregunta con los autores y conceptos clave del tema.";
    if (item.type === "matching") {
      const pairs = item.pairs || [];
      const rights = pairs.map((p) => p.right);
      let shuffled = shuffleArray(rights);
      if (shuffled.length > 1) {
        for (let k = 0; k < 5; k++) {
          if (shuffled.some((val, idx) => val !== rights[idx])) break;
          shuffled = shuffleArray(rights);
        }
      }
      item.right_options = shuffled;
    }
    return item;
  }

  function selectVariedFromPool(pool, count) {
    const byType = {};
    for (const q of pool) {
      const qType = q.type || "multiple_choice";
      if (!byType[qType]) byType[qType] = [];
      byType[qType].push(q);
    }
    for (const key of Object.keys(byType)) {
      byType[key] = shuffleArray(byType[key]);
    }

    const selected = [];
    const typeOrder = ["multiple_choice", "true_false", "matching"];
    const target = Math.min(count, pool.length);
    while (selected.length < target) {
      let progressed = false;
      for (const t of typeOrder) {
        const bucket = byType[t] || [];
        if (bucket.length > 0 && selected.length < target) {
          selected.push(prepareQuizItem(bucket.shift()));
          progressed = true;
        }
      }
      if (!progressed) break;
    }
    return selected;
  }

  function getQuizQuestion(topicId = null, excludeIds = new Set()) {
    let candidates = QUIZ_BANK;
    if (topicId) {
      const filtered = QUIZ_BANK.filter((q) => q.topic_id === topicId);
      if (filtered.length > 0) candidates = filtered;
    }
    let available = candidates.filter((q) => !excludeIds.has(q.id));
    if (available.length === 0) available = candidates;
    const chosen = available[Math.floor(Math.random() * available.length)];
    return prepareQuizItem(chosen);
  }

  function getInteractiveQuizSet({
    topicId = null,
    count = 5,
    excludeIds = new Set(),
    onlyMultipleChoice = false,
  } = {}) {
    const basePool = QUIZ_BANK.filter(
      (q) => !onlyMultipleChoice || (q.type || "multiple_choice") === "multiple_choice"
    );

    if (topicId) {
      const topicPool = basePool.filter((q) => q.topic_id === topicId);
      const freshTopic = topicPool.filter((q) => !excludeIds.has(q.id));
      if (freshTopic.length < count) {
        const restTopic = shuffleArray(topicPool.filter((q) => !freshTopic.includes(q)));
        freshTopic.push(...restTopic);
      }
      const selected = selectVariedFromPool(freshTopic, count);
      if (selected.length < count) {
        const selectedIds = new Set(selected.map((q) => q.id));
        const extraPool = basePool.filter(
          (q) => q.topic_id !== topicId && !selectedIds.has(q.id)
        );
        selected.push(...selectVariedFromPool(extraPool, count - selected.length));
      }
      return selected;
    }

    const fresh = basePool.filter((q) => !excludeIds.has(q.id));
    if (fresh.length < count) {
      const rest = shuffleArray(basePool.filter((q) => !fresh.includes(q)));
      fresh.push(...rest);
    }
    return selectVariedFromPool(fresh, count);
  }

  global.GeoUrbanaKB = {
    CURRICULUM_UNITS,
    GLOSSARY_TERMS,
    QUIZ_BANK,
    generateOfflineReply,
    getQuizQuestion,
    getInteractiveQuizSet,
  };
})(window);
