export const email = "maitimashton@gmail.com";
export const github = "https://github.com/Xavieruu";
export const resume =
  "https://drive.google.com/file/d/1Ssz0JPaH2rk9B28_rAFNHAOTgCNcypxc/view?usp=sharing";
export const projects = [
  {
    slug: "readwell",
    title: "ReadWell",
    type: "Web",
    repo: "readwell",
    demo: "https://readwell-gilt.vercel.app",
    stack: ["JavaScript", "Firebase", "Vercel Functions"],
    summary:
      "Guided reading practice for students, with progress reports for parents.",
    problem:
      "When a student gets a question wrong, a score alone offers little guidance on what to read again.",
    solution:
      "ReadWell pairs short passages with questions and hints. Students can ask for feedback on an answer before moving on, while parents manage accounts and follow progress from a separate dashboard.",
    detail:
      "Firebase handles parent sign-in. A server function keeps the optional AI coaching request separate from the browser interface.",
  },
  {
    slug: "weather",
    title: "WeatherToday",
    type: "Mobile",
    repo: "WeatherToday",
    stack: ["Flutter", "Dart", "Open-Meteo"],
    summary: "Hourly forecasts and rain alerts for the places you visit most.",
    problem:
      "A daily forecast can tell you rain is coming and still leave you wondering whether to bring an umbrella for the commute home.",
    solution:
      "WeatherToday puts hourly conditions, rain alerts and saved cities together in one Android app. You can use your location or look up a city manually.",
    detail:
      "The app charts hourly data from Open-Meteo and caches forecasts so the last available conditions stay accessible when the connection drops.",
  },
  {
    slug: "oypares",
    title: "OyPares",
    type: "Web",
    repo: "oypares_project",
    stack: ["Java", "SQL Server", "JavaScript"],
    summary: "An ordering and sales dashboard for a Filipino eatery.",
    problem:
      "Staff need to take orders quickly during service and review sales after the rush. Each task calls for a different view of the same transactions.",
    solution:
      "The order screen keeps menu items and the current order together. A separate analytics view lets staff review sales without interrupting order entry.",
    detail:
      "Java HTTP handlers connect the browser interface to SQL Server for menu, order and reporting queries.",
  },
  {
    slug: "himaware",
    title: "Himaware",
    type: "Mobile",
    repo: "himaware",
    stack: ["Android", "Java", "SQLite"],
    summary:
      "A collaborative Android project for mood check-ins and quiet breaks.",
    problem:
      "Keeping a journal every day can feel like a commitment. Our team wanted to make it easy to pause and record how the day felt.",
    solution:
      "Himaware offers quick mood entries alongside reflection prompts, quotes and ambient sounds. The bottom navigation keeps these activities within easy reach.",
    detail:
      "The app uses SQLite for local records and manages the signed-in session across screens.",
  },
  {
    slug: "hulog",
    title: "Hulog",
    type: "Mobile",
    stack: ["Flutter", "TypeScript"],
    summary:
      "A peso savings tracker for personal and shared goals. In development.",
    problem:
      "When several people save toward one goal, it can be difficult to keep track of who set money aside and how much is left.",
    solution:
      "The planned app will let people record contributions in Philippine pesos and see progress toward their goal. The money stays with the saver.",
    detail:
      "The prototype focuses on how Flutter and TypeScript exchange data. Shared savings spaces are planned for a later phase.",
  },
  {
    slug: "kiddiepod",
    title: "KiddiePod",
    type: "Web",
    repo: "KiddiePod",
    stack: ["HTML", "CSS", "JavaScript"],
    summary: "A space-themed audio story site for children.",
    problem:
      "How do you make exploring audio stories inviting for young listeners?",
    solution:
      "KiddiePod uses a space theme to tie the story collection together and gives listeners a place to choose and play stories in their browser.",
    detail:
      "HTML provides the page structure and audio elements, with CSS for the illustrated layout and JavaScript for interactions.",
  },
];
export const credentials = [
  [
    "Introduction to Cybersecurity",
    "Cisco Networking Academy",
    "/cybersecurity.pdf",
  ],
  [
    "Python Essentials 1",
    "Cisco Networking Academy",
    "https://drive.google.com/file/d/1TqgvBFqLoy13P10cF3wO0v18n6WBmFtN/view",
  ],
  [
    "Software Engineering",
    "Saylor Academy",
    "https://drive.google.com/file/d/1Kq89QsYDZ0vK1q9LvxJ28cthyWPnn3Ph/view",
  ],
];
