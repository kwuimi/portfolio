/* =========================================================
   CONFIGURATION — c'est ICI que tu modifies tes infos.
   (Les textes traduits sont dans js/i18n.js)
   ========================================================= */
const CONFIG = {
  // ⚠️ Remplace par tes vrais liens.
  email: "yannkwuimi@gmail.com",   // vide = bouton caché
  linkedin: "https://www.linkedin.com/in/yannkwuimi/",
  github: "https://github.com/kwuimi",
  phone: "+1 613-879-9170",      // vide = bouton caché
  // Clé Web3Forms (gratuite, sur web3forms.com) : les demandes du formulaire de devis arrivent alors directement par courriel.
  // Vide = le formulaire ouvre le logiciel de courriel du visiteur avec la demande déjà rédigée.
  formKey: "52d10884-facc-4aea-9e28-31cf55bb2a8b",
  defaultLang: "fr",
};

/* Compétences : les noms de technologies ne se traduisent pas. */
const SKILLS = [
  { key: "lang",   items: ["C#", "Java", "Python", "JavaScript", "TypeScript", "PHP", "C++", "SQL", "Swift", "Kotlin", "HTML5", "CSS3"] },
  { key: "fw",     items: ["React", "Next.js", "Django", "Flask", "Laravel", "ASP.NET MVC", "Entity Framework", "Spring Boot", "Node.js"] },
  { key: "data",   items: ["pandas", "scikit-learn", "Jupyter", "Power BI", "SQL Server", "MySQL", "T-SQL"] },
  { key: "mobile", items: ["Android Studio", "Xcode / iOS", "Godot", "GDScript"] },
  { key: "embed",  items: ["PlatformIO", "LoRa", "FPGA / Quartus", "Capteurs & servomoteurs", "Cisco Packet Tracer", "TCP/IP"] },
  { key: "tools",  items: ["Git", "GitHub", "Vercel", "Visual Studio", "VS Code", "IntelliJ", "XAMPP", "Patrons de conception"] },
];

/* Projets : le texte (titre, description) est dans i18n.js sous projects.items.<id>.
   cat : web | ai | embedded | games | mobile | software
   featured : true = grande carte
   link : lien GitHub ou démo (vide = pas de bouton)
   img : capture dans assets/projects/ (invert: true = image claire assombrie)
   art : illustration dessinée si pas d'image (web, mobile, data, bars, embedded, signal, game, dashboard, periodic) */
const PROJECTS = [
  { id: "pricewise",  cat: "ai",       featured: true,  course: "030899", tech: ["Python", "pandas", "scikit-learn", "Random Forest", "Matplotlib"], img: "assets/projects/pricewise.jpg", invert: true, link: "https://github.com/kwuimi/pricewise-ai" },
  { id: "parking",    cat: "embedded", featured: false, course: "030896", tech: ["Python", "Flask", "HC-SR04", "Servo", "Threads"], art: "embedded", link: "https://github.com/kwuimi/smart-parking" },
  { id: "ecommerce",  cat: "web",      featured: false, course: "030622", tech: ["Next.js", "React", "Django", "REST API"], art: "web", link: "https://github.com/kwuimi/ecommerce-microservices" },
  { id: "bingo",      cat: "games",    featured: true,  course: "029982", tech: ["Godot", "GDScript"], img: "assets/projects/bingo.jpg", link: "https://github.com/GladysTonlio/Bingo-KeysofDestiny", play: "https://github.com/GladysTonlio/Bingo-KeysofDestiny/releases/latest" },
  { id: "traffic",    cat: "software", featured: false, course: "025922", tech: ["Java", "Command", "Observer", "Iterator"], img: "assets/projects/traffic.jpg", invert: true, link: "https://github.com/kwuimi/urban-traffic-simulator" },
  { id: "rpg",        cat: "games",    featured: false, course: "025922", tech: ["Java", "State", "Command", "Observer", "Claude API"], art: "game", link: "" },
  { id: "lora",       cat: "embedded", featured: false, course: "030896", tech: ["C++", "PlatformIO", "LoRa", "Web server"], art: "signal", link: "" },
  { id: "incidents",  cat: "web",      featured: false, course: "025917", tech: ["PHP", "Laravel", "MySQL", "C#"], art: "dashboard", link: "" },
  { id: "netflix",    cat: "mobile",   featured: false, course: "025921", tech: ["Swift", "Xcode", "iOS"], art: "mobile", link: "" },
  { id: "library",    cat: "ai",       featured: false, course: "030874", tech: ["Python", "Jupyter", "Power BI"], art: "data", link: "" },
  { id: "elements",   cat: "mobile",   featured: false, course: "025907", tech: ["Android", "Kotlin", "Android Studio"], art: "periodic", link: "" },
  { id: "sorting",    cat: "software", featured: false, course: "030894", tech: ["C#", ".NET", "Algorithms", "Recursion"], art: "bars", link: "" },
];

/* Parcours : sessions (le texte est dans i18n.js sous journey.items) */
const JOURNEY = ["s1", "s2", "s3", "s4", "s5"];
const CURRENT_TERM = "s5";
