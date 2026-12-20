/* Fiches détaillées des projets sans lien public (ouvertes au clic).
   about : le projet · learn : ce que j'ai appris · world : dans le monde réel */
const DETAILS = {
  fr: {
    labels: { open: "Découvrir le projet", about: "Le projet", learn: "Ce que j'ai appris", world: "Dans le monde réel", close: "Fermer", play: "Télécharger le jeu (Windows)" },
    bingo: {
      about: "Jeu de plateforme 2D réalisé en équipe de deux avec Godot 4. Bingo traverse trois mondes (forêt enchantée, terres volcaniques, montagne glacée), récupère trois clés magiques et affronte le Gardien des glaces pour ouvrir la porte du destin.",
      learn: ["Concevoir un jeu complet : document de conception, plans de niveaux, ennemis et bonus (aimant, booster)", "Programmer en GDScript la physique du personnage, les collisions, les cœurs et les clés", "Travailler en équipe avec Git et livrer une version jouable pour Windows"],
      world: "Godot est un moteur libre utilisé par de nombreux studios indépendants. Les mêmes compétences (boucle de jeu, physique, conception de niveaux) servent aussi en simulation, en formation interactive et en réalité virtuelle.",
    },
    rpg: {
      about: "Jeu de rôle en console conçu pour le cours de patrons de conception. Le joueur explore, combat ou fuit ; le jeu passe d'un état à l'autre (exploration, combat, repos, victoire, défaite), et une IA générative (API Claude) rédige la narration de chaque action.",
      learn: ["Appliquer les patrons État, Commande et Observateur dans un vrai programme", "Séparer les responsabilités : moteur de jeu, commandes du joueur, sons, succès et interface", "Appeler une API d'intelligence artificielle depuis Java (requête HTTP et JSON)"],
      world: "Ces patrons structurent la plupart des logiciels professionnels : le bouton « Annuler » repose souvent sur Commande, et les interfaces réagissent aux événements grâce à Observateur. L'IA générative sert déjà à créer dialogues et histoires dans les jeux vidéo.",
    },
    lora: {
      about: "Deux cartes Heltec WiFi LoRa 32 (ESP32) communiquent sans fil : la première mesure la température et l'envoie par radio LoRa ; la seconde la reçoit, l'affiche sur son écran OLED et la publie sur une page web accessible depuis le réseau Wi-Fi.",
      learn: ["Programmer des microcontrôleurs en C++ avec PlatformIO", "Configurer une liaison radio LoRa : bande de fréquence, envoi et réception de paquets", "Relier l'embarqué au web avec un serveur web asynchrone sur ESP32"],
      world: "LoRa est une technologie clé de l'Internet des objets : elle transmet de petites données sur plusieurs kilomètres en consommant très peu d'énergie. On la retrouve en agriculture intelligente, dans les compteurs d'eau et la surveillance de bâtiments.",
    },
    incidents: {
      about: "Application web pour déclarer et suivre des incidents : création, consultation, modification et suppression, avec validation des formulaires. Je l'ai réalisée deux fois : avec PHP/Laravel et MySQL, puis avec ASP.NET MVC en C#.",
      learn: ["Construire une application CRUD complète côté serveur : routes, contrôleurs et vues", "Accéder à une base de données avec Laravel, puis avec ADO.NET derrière un dépôt (patron Repository)", "Comparer deux grands écosystèmes web pour un même besoin"],
      world: "Le suivi d'incidents est au cœur du soutien informatique, de la sécurité au travail et de la maintenance. Des outils comme ServiceNow ou Jira Service Management reposent sur ce même principe.",
    },
    netflix: {
      about: "Application iPhone inspirée des plateformes de streaming : animation au démarrage, connexion et inscription, accueil avec catalogue de films, recherche et fiche détaillée de chaque film, le tout organisé en onglets.",
      learn: ["Créer des interfaces iOS natives en Swift et SwiftUI avec Xcode", "Gérer la navigation entre plusieurs écrans et onglets", "Organiser les données de l'application dans un modèle dédié"],
      world: "Netflix, Disney+ ou Crave reposent sur les mêmes briques : authentification, catalogue, recherche et pages de détail. Ce sont les bases de toute application mobile grand public.",
    },
    library: {
      about: "Projet d'équipe en science des données : l'analyse de 160 observations de prêts dans quatre succursales d'une bibliothèque sur dix jours. Après validation des données, seule la température ressort comme nettement liée au nombre de prêts (r = 0,67) ; les autres facteurs ont un effet quasi nul.",
      learn: ["Nettoyer et valider un jeu de données : valeurs manquantes, doublons et valeurs aberrantes", "Mesurer une corrélation et l'interpréter avec prudence : une association n'est pas une cause", "Présenter les résultats dans un tableau de bord Power BI"],
      world: "Les organisations s'appuient sur ce type d'analyse pour décider : prévoir la demande, ajuster les horaires ou les stocks. C'est le quotidien des analystes de données dans tous les secteurs.",
    },
    elements: {
      about: "Application Android qui présente les éléments du tableau périodique : une grille à parcourir, puis un écran de détail pour chaque élément.",
      learn: ["Développer une application Android en Kotlin avec Android Studio", "Passer d'un écran à l'autre en transmettant des données (activités et intentions)", "Afficher une collection avec un adaptateur et modéliser les données dans une classe"],
      world: "Les applications éducatives rendent l'apprentissage plus accessible et interactif. Le modèle « liste puis détail » est partout : contacts, boutiques en ligne, messageries.",
    },
    sorting: {
      about: "Programme console en C# qui compare trois algorithmes de tri (à bulles, par sélection et le tri « faire-valoir », ou stooge sort) sur le même tableau aléatoire, en comptant les comparaisons et les échanges de chacun.",
      learn: ["Implémenter des algorithmes de tri classiques, dont un tri récursif", "Mesurer concrètement le coût d'un algorithme en comptant ses opérations", "Comprendre pourquoi certains algorithmes deviennent très lents quand les données grossissent"],
      world: "Le tri est partout : résultats de recherche, classements, bases de données. Choisir le bon algorithme fait gagner énormément de temps de calcul quand les données se comptent en millions.",
    },
  },

  en: {
    labels: { open: "Explore the project", about: "The project", learn: "What I learned", world: "In the real world", close: "Close", play: "Download the game (Windows)" },
    bingo: {
      about: "A 2D platformer built by a team of two with Godot 4. Bingo crosses three worlds (an enchanted forest, volcanic lands and an icy mountain), collects three magic keys and faces the Ice Guardian to open the door of destiny.",
      learn: ["Designing a complete game: design document, level plans, enemies and power-ups (magnet, booster)", "Programming character physics, collisions, hearts and keys in GDScript", "Working as a team with Git and shipping a playable Windows build"],
      world: "Godot is a free engine used by many independent studios. The same skills (game loop, physics, level design) also apply to simulation, interactive training and virtual reality.",
    },
    rpg: {
      about: "A console role-playing game built for my design patterns course. The player explores, fights or flees; the game moves between states (exploration, combat, rest, victory, defeat), and a generative AI (Claude API) writes the narration for each action.",
      learn: ["Applying the State, Command and Observer patterns in a real program", "Separating responsibilities: game engine, player commands, sound, achievements and UI", "Calling an AI API from Java (HTTP request and JSON)"],
      world: "These patterns shape most professional software: the Undo button often relies on Command, and interfaces react to events through Observer. Generative AI is already used to create dialogue and stories in video games.",
    },
    lora: {
      about: "Two Heltec WiFi LoRa 32 (ESP32) boards talk wirelessly: the first measures the temperature and sends it over LoRa radio; the second receives it, shows it on its OLED screen and publishes it on a web page reachable from the Wi-Fi network.",
      learn: ["Programming microcontrollers in C++ with PlatformIO", "Setting up a LoRa radio link: frequency band, sending and receiving packets", "Connecting embedded devices to the web with an asynchronous web server on the ESP32"],
      world: "LoRa is a key Internet of Things technology: it sends small amounts of data over several kilometres while using very little power. It is used in smart farming, water meters and building monitoring.",
    },
    incidents: {
      about: "A web app to report and track incidents: create, view, edit and delete, with form validation. I built it twice: with PHP/Laravel and MySQL, then with ASP.NET MVC in C#.",
      learn: ["Building a full server-side CRUD app: routes, controllers and views", "Accessing a database with Laravel, then with ADO.NET behind a repository (Repository pattern)", "Comparing two major web ecosystems for the same need"],
      world: "Incident tracking is at the heart of IT support, workplace safety and maintenance. Tools like ServiceNow and Jira Service Management are built on the same idea.",
    },
    netflix: {
      about: "An iPhone app inspired by streaming platforms: launch animation, sign-in and sign-up, a home screen with a movie catalogue, search and a detail sheet for each movie, all organised in tabs.",
      learn: ["Building native iOS interfaces in Swift and SwiftUI with Xcode", "Handling navigation across several screens and tabs", "Organising app data in a dedicated model"],
      world: "Netflix, Disney+ and Crave rely on the same building blocks: authentication, catalogue, search and detail pages. They are the foundations of any consumer mobile app.",
    },
    library: {
      about: "A team data science project: analysing 160 loan records from four library branches over ten days. After validating the data, only temperature stands out as clearly linked to the number of loans (r = 0.67); the other factors have almost no effect.",
      learn: ["Cleaning and validating a dataset: missing values, duplicates and outliers", "Measuring a correlation and interpreting it carefully: association is not causation", "Presenting the results in a Power BI dashboard"],
      world: "Organisations rely on this kind of analysis to make decisions: forecasting demand, adjusting opening hours or stock. It is the daily work of data analysts in every industry.",
    },
    elements: {
      about: "An Android app that presents the elements of the periodic table: a grid to browse, then a detail screen for each element.",
      learn: ["Building an Android app in Kotlin with Android Studio", "Moving between screens while passing data (activities and intents)", "Displaying a collection with an adapter and modelling the data in a class"],
      world: "Educational apps make learning more accessible and interactive. The list-then-detail pattern is everywhere: contacts, online stores, messaging apps.",
    },
    sorting: {
      about: "A C# console program that compares three sorting algorithms (bubble sort, selection sort and stooge sort) on the same random array, counting each one's comparisons and swaps.",
      learn: ["Implementing classic sorting algorithms, including a recursive one", "Measuring an algorithm's cost concretely by counting its operations", "Understanding why some algorithms become very slow as data grows"],
      world: "Sorting is everywhere: search results, rankings, databases. Picking the right algorithm saves a huge amount of computing time when data runs into the millions.",
    },
  },

  es: {
    labels: { open: "Descubrir el proyecto", about: "El proyecto", learn: "Lo que aprendí", world: "En el mundo real", close: "Cerrar", play: "Descargar el juego (Windows)" },
    bingo: {
      about: "Juego de plataformas 2D creado en equipo de dos con Godot 4. Bingo recorre tres mundos (bosque encantado, tierras volcánicas y montaña helada), recoge tres llaves mágicas y se enfrenta al Guardián del hielo para abrir la puerta del destino.",
      learn: ["Diseñar un juego completo: documento de diseño, planos de niveles, enemigos y potenciadores (imán, impulso)", "Programar en GDScript la física del personaje, las colisiones, los corazones y las llaves", "Trabajar en equipo con Git y entregar una versión jugable para Windows"],
      world: "Godot es un motor libre usado por muchos estudios independientes. Las mismas habilidades (bucle de juego, física, diseño de niveles) sirven también en simulación, formación interactiva y realidad virtual.",
    },
    rpg: {
      about: "Juego de rol en consola creado para el curso de patrones de diseño. El jugador explora, combate o huye; el juego pasa de un estado a otro (exploración, combate, descanso, victoria, derrota) y una IA generativa (API de Claude) redacta la narración de cada acción.",
      learn: ["Aplicar los patrones Estado, Comando y Observador en un programa real", "Separar responsabilidades: motor del juego, comandos del jugador, sonido, logros e interfaz", "Llamar a una API de inteligencia artificial desde Java (petición HTTP y JSON)"],
      world: "Estos patrones estructuran la mayoría del software profesional: el botón «Deshacer» suele basarse en Comando y las interfaces reaccionan a eventos gracias a Observador. La IA generativa ya se usa para crear diálogos e historias en los videojuegos.",
    },
    lora: {
      about: "Dos placas Heltec WiFi LoRa 32 (ESP32) se comunican sin cables: la primera mide la temperatura y la envía por radio LoRa; la segunda la recibe, la muestra en su pantalla OLED y la publica en una página web accesible desde la red Wi-Fi.",
      learn: ["Programar microcontroladores en C++ con PlatformIO", "Configurar un enlace de radio LoRa: banda de frecuencia, envío y recepción de paquetes", "Conectar lo embebido con la web mediante un servidor web asíncrono en el ESP32"],
      world: "LoRa es una tecnología clave del Internet de las cosas: transmite pocos datos a varios kilómetros consumiendo muy poca energía. Se usa en agricultura inteligente, contadores de agua y supervisión de edificios.",
    },
    incidents: {
      about: "Aplicación web para declarar y seguir incidentes: crear, consultar, modificar y eliminar, con validación de formularios. La desarrollé dos veces: con PHP/Laravel y MySQL, y luego con ASP.NET MVC en C#.",
      learn: ["Construir una aplicación CRUD completa del lado del servidor: rutas, controladores y vistas", "Acceder a una base de datos con Laravel y luego con ADO.NET detrás de un repositorio (patrón Repository)", "Comparar dos grandes ecosistemas web para una misma necesidad"],
      world: "El seguimiento de incidentes es esencial en el soporte informático, la seguridad laboral y el mantenimiento. Herramientas como ServiceNow o Jira Service Management se basan en este mismo principio.",
    },
    netflix: {
      about: "Aplicación para iPhone inspirada en las plataformas de streaming: animación de inicio, inicio de sesión y registro, portada con catálogo de películas, búsqueda y ficha detallada de cada película, todo organizado en pestañas.",
      learn: ["Crear interfaces nativas de iOS en Swift y SwiftUI con Xcode", "Gestionar la navegación entre varias pantallas y pestañas", "Organizar los datos de la aplicación en un modelo dedicado"],
      world: "Netflix, Disney+ o Crave se basan en las mismas piezas: autenticación, catálogo, búsqueda y páginas de detalle. Son la base de cualquier aplicación móvil de consumo.",
    },
    library: {
      about: "Proyecto en equipo de ciencia de datos: análisis de 160 registros de préstamos en cuatro sucursales de una biblioteca durante diez días. Tras validar los datos, solo la temperatura aparece claramente relacionada con el número de préstamos (r = 0,67); los demás factores casi no influyen.",
      learn: ["Limpiar y validar un conjunto de datos: valores faltantes, duplicados y valores atípicos", "Medir una correlación e interpretarla con cautela: asociación no es causalidad", "Presentar los resultados en un panel de Power BI"],
      world: "Las organizaciones se apoyan en este tipo de análisis para decidir: prever la demanda, ajustar horarios o existencias. Es el día a día de los analistas de datos en todos los sectores.",
    },
    elements: {
      about: "Aplicación Android que presenta los elementos de la tabla periódica: una cuadrícula para explorar y una pantalla de detalle para cada elemento.",
      learn: ["Desarrollar una aplicación Android en Kotlin con Android Studio", "Pasar de una pantalla a otra transmitiendo datos (actividades e intents)", "Mostrar una colección con un adaptador y modelar los datos en una clase"],
      world: "Las aplicaciones educativas hacen el aprendizaje más accesible e interactivo. El modelo «lista y detalle» está en todas partes: contactos, tiendas en línea, mensajería.",
    },
    sorting: {
      about: "Programa de consola en C# que compara tres algoritmos de ordenación (burbuja, selección y stooge sort) sobre el mismo arreglo aleatorio, contando las comparaciones e intercambios de cada uno.",
      learn: ["Implementar algoritmos de ordenación clásicos, incluido uno recursivo", "Medir de forma concreta el coste de un algoritmo contando sus operaciones", "Entender por qué algunos algoritmos se vuelven muy lentos cuando crecen los datos"],
      world: "La ordenación está en todas partes: resultados de búsqueda, clasificaciones, bases de datos. Elegir el algoritmo adecuado ahorra muchísimo tiempo de cálculo cuando hay millones de datos.",
    },
  },

  zh: {
    labels: { open: "了解项目", about: "项目简介", learn: "我的收获", world: "现实应用", close: "关闭", play: "下载游戏（Windows）" },
    bingo: {
      about: "两人团队使用 Godot 4 开发的 2D 平台跳跃游戏。Bingo 穿越三个世界（魔法森林、火山之地、冰雪高山），收集三把魔法钥匙，并击败冰之守卫，打开命运之门。",
      learn: ["完整地设计一款游戏：设计文档、关卡规划、敌人与道具（磁铁、加速器）", "用 GDScript 编写角色物理、碰撞、生命值与钥匙系统", "使用 Git 进行团队协作，并发布可在 Windows 上运行的版本"],
      world: "Godot 是许多独立工作室使用的免费引擎。同样的技能（游戏循环、物理、关卡设计）也可用于仿真、互动培训和虚拟现实。",
    },
    rpg: {
      about: "为设计模式课程开发的控制台角色扮演游戏。玩家可以探索、战斗或逃跑；游戏在不同状态之间切换（探索、战斗、休息、胜利、失败），并由生成式 AI（Claude API）为每个动作撰写叙述。",
      learn: ["在真实程序中运用状态、命令和观察者模式", "划分职责：游戏引擎、玩家命令、音效、成就与界面", "从 Java 调用人工智能 API（HTTP 请求与 JSON）"],
      world: "这些模式支撑着大多数专业软件：“撤销”按钮通常基于命令模式，界面则通过观察者模式响应事件。生成式 AI 已被用于在电子游戏中创作对话和故事。",
    },
    lora: {
      about: "两块 Heltec WiFi LoRa 32（ESP32）开发板进行无线通信：第一块测量温度并通过 LoRa 无线电发送；第二块接收数据，显示在 OLED 屏幕上，并发布到可通过 Wi-Fi 网络访问的网页。",
      learn: ["使用 PlatformIO 以 C++ 编程微控制器", "配置 LoRa 无线链路：频段、数据包的发送与接收", "在 ESP32 上运行异步 Web 服务器，把嵌入式设备连接到网络"],
      world: "LoRa 是物联网的关键技术：以极低的功耗将少量数据传输到数公里之外。它广泛用于智慧农业、水表和建筑监测。",
    },
    incidents: {
      about: "用于报告和跟踪事件的 Web 应用：创建、查看、修改和删除，并带有表单验证。我实现了两个版本：先用 PHP/Laravel 和 MySQL，再用 C# 的 ASP.NET MVC。",
      learn: ["构建完整的服务器端 CRUD 应用：路由、控制器和视图", "先用 Laravel、再用 ADO.NET（仓储模式）访问数据库", "针对同一需求比较两大 Web 技术生态"],
      world: "事件跟踪是 IT 支持、职场安全和设备维护的核心。ServiceNow、Jira Service Management 等工具都基于同样的原理。",
    },
    netflix: {
      about: "受流媒体平台启发的 iPhone 应用：启动动画、登录与注册、带电影目录的首页、搜索以及每部电影的详情页，全部以标签页组织。",
      learn: ["使用 Xcode，以 Swift 和 SwiftUI 构建原生 iOS 界面", "管理多个页面与标签页之间的导航", "用专门的数据模型组织应用数据"],
      world: "Netflix、Disney+ 等平台都依赖相同的基础模块：身份验证、内容目录、搜索和详情页。这也是所有大众移动应用的基础。",
    },
    library: {
      about: "数据科学团队项目：分析某图书馆四个分馆十天内的 160 条借阅记录。完成数据验证后发现，只有气温与借阅量存在明显关联（r = 0.67），其他因素几乎没有影响。",
      learn: ["清洗并验证数据集：缺失值、重复值和异常值", "计算相关系数并谨慎解读：相关不等于因果", "用 Power BI 仪表板展示结果"],
      world: "各类机构依靠此类分析做出决策：预测需求、调整开放时间或库存。这正是各行各业数据分析师的日常工作。",
    },
    elements: {
      about: "介绍元素周期表的 Android 应用：先浏览元素网格，再进入每个元素的详情页。",
      learn: ["使用 Android Studio 以 Kotlin 开发 Android 应用", "在页面之间跳转并传递数据（Activity 与 Intent）", "用适配器展示数据集合，并用类对数据建模"],
      world: "教育类应用让学习更易获得、更具互动性。“列表 + 详情”模式随处可见：通讯录、网上商店、即时通讯。",
    },
    sorting: {
      about: "一个 C# 控制台程序，在同一个随机数组上比较三种排序算法（冒泡排序、选择排序和臭皮匠排序），并统计每种算法的比较和交换次数。",
      learn: ["实现经典排序算法，包括一种递归算法", "通过统计操作次数，具体衡量算法的开销", "理解为什么有些算法会随着数据增长而变得非常缓慢"],
      world: "排序无处不在：搜索结果、排行榜、数据库。当数据量达到数百万时，选对算法可以节省大量计算时间。",
    },
  },

  ar: {
    labels: { open: "اكتشف المشروع", about: "المشروع", learn: "ما تعلّمته", world: "في العالم الحقيقي", close: "إغلاق", play: "تنزيل اللعبة (Windows)" },
    bingo: {
      about: "لعبة منصّات ثنائية الأبعاد طوّرناها في فريق من شخصين باستخدام Godot 4. يعبر «بينغو» ثلاثة عوالم (غابة مسحورة، أراضٍ بركانية، جبل جليدي)، ويجمع ثلاثة مفاتيح سحرية ويواجه حارس الجليد لفتح باب القدر.",
      learn: ["تصميم لعبة كاملة: وثيقة التصميم، ومخططات المستويات، والأعداء والمكافآت (المغناطيس والمعزِّز)", "برمجة فيزياء الشخصية والتصادمات والقلوب والمفاتيح بلغة GDScript", "العمل ضمن فريق باستخدام Git وتسليم نسخة قابلة للعب على Windows"],
      world: "Godot محرّك مجاني تستخدمه استوديوهات مستقلة كثيرة. والمهارات نفسها (حلقة اللعب، والفيزياء، وتصميم المستويات) تفيد أيضًا في المحاكاة والتدريب التفاعلي والواقع الافتراضي.",
    },
    rpg: {
      about: "لعبة تقمّص أدوار تعمل في الطرفية، صمّمتها لمقرر أنماط التصميم. يستكشف اللاعب أو يقاتل أو يهرب، وتنتقل اللعبة بين حالات (استكشاف، قتال، راحة، فوز، هزيمة)، ويكتب ذكاء اصطناعي توليدي (واجهة Claude) سرد كل حدث.",
      learn: ["تطبيق أنماط الحالة والأمر والمراقب في برنامج حقيقي", "فصل المسؤوليات: محرّك اللعبة، وأوامر اللاعب، والصوت، والإنجازات، والواجهة", "استدعاء واجهة برمجية للذكاء الاصطناعي من Java (طلب HTTP وJSON)"],
      world: "تقوم معظم البرمجيات الاحترافية على هذه الأنماط: فزر «تراجع» يعتمد غالبًا على نمط الأمر، والواجهات تتفاعل مع الأحداث عبر نمط المراقب. ويُستخدم الذكاء الاصطناعي التوليدي اليوم لكتابة الحوارات والقصص في ألعاب الفيديو.",
    },
    lora: {
      about: "لوحتان من نوع Heltec WiFi LoRa 32 ‏(ESP32) تتواصلان لاسلكيًا: الأولى تقيس درجة الحرارة وترسلها عبر راديو LoRa، والثانية تستقبلها وتعرضها على شاشتها OLED وتنشرها على صفحة ويب متاحة عبر شبكة Wi-Fi.",
      learn: ["برمجة المتحكّمات الدقيقة بلغة C++‎ باستخدام PlatformIO", "إعداد اتصال راديو LoRa: نطاق التردد، وإرسال الحزم واستقبالها", "ربط الأنظمة المدمجة بالويب عبر خادم ويب غير متزامن على ESP32"],
      world: "LoRa تقنية أساسية في إنترنت الأشياء: تنقل كميات صغيرة من البيانات لعدة كيلومترات باستهلاك ضئيل جدًا للطاقة. وتُستخدم في الزراعة الذكية وعدادات المياه ومراقبة المباني.",
    },
    incidents: {
      about: "تطبيق ويب للإبلاغ عن الحوادث ومتابعتها: إنشاء وعرض وتعديل وحذف، مع التحقق من صحة النماذج. أنجزته مرتين: بـ PHP/Laravel وMySQL، ثم بـ ASP.NET MVC بلغة C#‎.",
      learn: ["بناء تطبيق CRUD كامل من جهة الخادم: المسارات والمتحكّمات والواجهات", "الوصول إلى قاعدة بيانات عبر Laravel، ثم عبر ADO.NET خلف مستودع (نمط Repository)", "مقارنة منظومتين رئيسيتين لتطوير الويب لتلبية الحاجة نفسها"],
      world: "متابعة الحوادث في صميم الدعم التقني والسلامة المهنية والصيانة، وتقوم أدوات مثل ServiceNow وJira Service Management على المبدأ نفسه.",
    },
    netflix: {
      about: "تطبيق للآيفون مستوحى من منصّات البث: رسوم متحركة عند الإقلاع، وتسجيل الدخول وإنشاء حساب، وصفحة رئيسية بفهرس للأفلام، وبحث، وبطاقة تفصيلية لكل فيلم، وكل ذلك منظّم في تبويبات.",
      learn: ["إنشاء واجهات iOS أصلية بلغة Swift وSwiftUI باستخدام Xcode", "إدارة التنقّل بين عدة شاشات وتبويبات", "تنظيم بيانات التطبيق في نموذج مخصّص"],
      world: "تعتمد Netflix وDisney+‎ على اللبنات نفسها: المصادقة، والفهرس، والبحث، وصفحات التفاصيل. وهي أساس أي تطبيق جوّال موجّه للجمهور.",
    },
    library: {
      about: "مشروع جماعي في علم البيانات: تحليل 160 سجلّ إعارة في أربعة فروع لمكتبة على مدى عشرة أيام. بعد التحقق من البيانات، تبيّن أن درجة الحرارة وحدها ترتبط بوضوح بعدد الإعارات (r = 0.67)، بينما تأثير العوامل الأخرى شبه معدوم.",
      learn: ["تنظيف مجموعة بيانات والتحقق منها: القيم المفقودة والمكرّرة والشاذة", "قياس الارتباط وتفسيره بحذر: الارتباط لا يعني السببية", "عرض النتائج في لوحة معلومات Power BI"],
      world: "تعتمد المؤسسات على هذا النوع من التحليل لاتخاذ القرارات: توقّع الطلب، وتعديل ساعات العمل أو المخزون. وهذا هو العمل اليومي لمحلّلي البيانات في كل القطاعات.",
    },
    elements: {
      about: "تطبيق أندرويد يعرض عناصر الجدول الدوري: شبكة لتصفّح العناصر، ثم شاشة تفاصيل لكل عنصر.",
      learn: ["تطوير تطبيق أندرويد بلغة Kotlin باستخدام Android Studio", "الانتقال بين الشاشات مع تمرير البيانات (الأنشطة والنوايا)", "عرض مجموعة بيانات عبر محوّل (Adapter) ونمذجة البيانات في صنف"],
      world: "تجعل التطبيقات التعليمية التعلّم أيسر وأكثر تفاعلًا. ونمط «قائمة ثم تفاصيل» موجود في كل مكان: جهات الاتصال، والمتاجر الإلكترونية، وتطبيقات المراسلة.",
    },
    sorting: {
      about: "برنامج طرفية بلغة C#‎ يقارن ثلاث خوارزميات فرز (الفقاعي، والاختيار، وStooge sort) على المصفوفة العشوائية نفسها، ويحصي عدد المقارنات والتبديلات لكل منها.",
      learn: ["تنفيذ خوارزميات فرز كلاسيكية، منها خوارزمية عودية", "قياس تكلفة الخوارزمية عمليًا بعدّ عملياتها", "فهم سبب بطء بعض الخوارزميات الشديد كلما كبرت البيانات"],
      world: "الفرز موجود في كل مكان: نتائج البحث، والتصنيفات، وقواعد البيانات. واختيار الخوارزمية المناسبة يوفّر وقت حساب هائلًا عندما تُعدّ البيانات بالملايين.",
    },
  },
};
