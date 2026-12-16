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
    stack: [
      "JavaScript",
      "Firebase",
      "Vercel Functions",
      "HTML",
      "CSS",
      "Gemini API",
      "Web Storage",
    ],
    images: [
      ["student-dashboard", "A student’s home screen with a suggested story"],
      ["reading", "The story library grouped by reading level"],
      ["accessibility", "Presets for spacing, contrast and reading comfort"],
    ],
    caption: "Student screens with a sample profile",
    features: [
      "Choose from 19 stories across three levels and answer 94 comprehension questions.",
      "Listen to a passage, highlight text, take notes or request up to three hints per question.",
      "Compare the first attempt with a practice attempt and review each answer with an explanation.",
    ],
    summary:
      "Guided reading practice for students, with progress reports for parents.",
    problem:
      "When a student gets a question wrong, a score alone offers little guidance on what to read again.",
    solution:
      "ReadWell pairs short passages with questions and hints. Students can ask for feedback on an answer before moving on, while parents manage accounts and follow progress from a separate dashboard.",
    detail:
      "Firebase Authentication handles parent sign-in. Browser storage keeps reading history and preferences on the device. Vercel Functions call Gemini for optional coaching, while the browser’s speech synthesis reads stories aloud.",
  },
  {
    slug: "weather",
    title: "WeatherToday",
    type: "Mobile",
    repo: "WeatherToday",
    stack: [
      "Flutter",
      "Dart",
      "Open-Meteo",
      "Riverpod",
      "Dio",
      "fl_chart",
      "Geolocator",
      "SharedPreferences",
    ],
    images: [
      ["forecast", "Manila temperatures, rain warning and hourly chart"],
      ["week", "Seven days of highs, lows and rain chances"],
      ["details", "Wind, UV index, air quality and daylight hours"],
      ["places", "City search with location and bookmark controls"],
    ],
    caption: "Captured from a Flutter web build of the Android app",
    features: [
      "Search for a city, save it for later or use the device location.",
      "Check the next 24 hours and see a warning when rain probability reaches 50% in the next four hours.",
      "Read the last saved forecast offline and switch between Celsius and Fahrenheit.",
    ],
    summary: "Hourly forecasts and rain alerts for the places you visit most.",
    problem:
      "A daily forecast can tell you rain is coming and still leave you wondering whether to bring an umbrella for the commute home.",
    solution:
      "WeatherToday puts hourly conditions, rain alerts and saved cities together in one Android app. You can use your location or look up a city manually.",
    detail:
      "Riverpod manages the selected city and forecast state. Dio fetches Open-Meteo data, fl_chart draws the temperature curve and Geolocator supplies coordinates. SharedPreferences keeps the last city and display settings across launches.",
  },
  {
    slug: "oypares",
    title: "OyPares",
    type: "Web",
    repo: "oypares_project",
    stack: ["Java", "SQL Server", "JavaScript", "JDBC", "HTML", "CSS"],
    images: [
      ["order", "A two-item order with quantities and a running total"],
      ["menu", "The menu grouped by category alongside an empty order"],
      ["sales", "Sales records and revenue summaries by reporting period"],
    ],
    caption: "Dashboard screens with sample orders",
    features: [
      "Filter the menu by category and add items to an order.",
      "Change quantities and check line totals before submitting the order.",
      "Switch between daily, weekly and monthly reports to review gross revenue and individual transactions.",
    ],
    summary: "An ordering and sales dashboard for a Filipino eatery.",
    problem:
      "Staff need to take orders quickly during service and review sales after the rush. Each task calls for a different view of the same transactions.",
    solution:
      "The order screen keeps menu items and the current order together. A separate analytics view lets staff review sales without interrupting order entry.",
    detail:
      "The JavaScript interface updates the cart in the browser and sends orders to Java HTTP handlers. JDBC connects those handlers to SQL Server for menu lookups, order records and sales summaries.",
  },
  {
    slug: "himaware",
    title: "Himaware",
    type: "Mobile",
    repo: "himaware",
    stack: [
      "Java",
      "Android",
      "SQLite",
      "Android Studio",
      "Material Design",
      "SoundPool",
    ],
    images: [
      ["mood", "Five illustrated moods for a daily check-in"],
      ["bubbles", "Bubble Bloom artwork and the 48-bubble board"],
      ["sounds", "Rain, forest and airflow artwork from the sound library"],
    ],
    caption: "Visual studies using the app’s original artwork",
    features: [
      "Pick one of five moods to see a quote suited to that feeling.",
      "Choose from ten ambient sounds, including rain, campfire and river audio.",
      "Take a short break with Bubble Bloom, which counts each of the 48 bubbles popped.",
    ],
    summary:
      "A collaborative Android project for mood check-ins and quiet breaks.",
    problem:
      "Keeping a journal every day can feel like a commitment. Our team wanted to make it easy to pause and record how the day felt.",
    solution:
      "Himaware offers quick mood entries alongside mood-based quotes and ambient sounds. The bottom navigation keeps these activities within easy reach.",
    detail:
      "The team built the Android screens with Java and XML layouts using Material components. SQLite stores local account data. SoundPool plays a short effect when a bubble pops.",
  },
  {
    slug: "hulog",
    title: "Hulog",
    type: "Mobile",
    stack: ["Flutter", "TypeScript", "Dart", "Sodium", "SharedPreferences"],
    images: [
      ["goal", "A personal savings goal with the remaining amount"],
      ["contribution", "Recording a ₱500 contribution toward a laptop"],
      ["shared", "A family trip goal with three contributors"],
    ],
    caption: "Design concepts for planned screens with sample amounts",
    features: [
      "The prototype checks that Dart and TypeScript interpret the same encrypted contribution records.",
      "It adds deposits in sequence and waits for missing records before updating the balance.",
      "Planned screens will show progress in pesos and a breakdown of each person’s contributions.",
    ],
    summary:
      "A peso savings tracker for personal and shared goals. In development.",
    problem:
      "When several people save toward one goal, it can be difficult to keep track of who set money aside and how much is left.",
    solution:
      "The planned app will let people record contributions in Philippine pesos and see progress toward their goal. The money stays with the saver.",
    detail:
      "The Flutter prototype uses Dart alongside a TypeScript implementation of the savings logic. Sodium supports encryption. Both implementations use integer amounts in centavos to avoid rounding errors.",
  },
  {
    slug: "kiddiepod",
    title: "KiddiePod",
    type: "Web",
    repo: "KiddiePod",
    stack: ["HTML", "CSS", "JavaScript", "HTML Audio", "Web Storage"],
    images: [
      ["launch", "The welcome screen for the audiobook collection"],
      ["companions", "The companion selection screen"],
      ["library", "Illustrated story covers and reading levels"],
    ],
    caption: "Screens from the browser app",
    features: [
      "Pick a science companion to guide the listening session.",
      "Browse illustrated story covers and choose a space adventure.",
      "Play or pause narration and follow elapsed time in the audio player.",
    ],
    summary: "A space-themed audio story site for children.",
    problem:
      "How do you make exploring audio stories inviting for young listeners?",
    solution:
      "KiddiePod uses a space theme to tie the story collection together and gives listeners a place to choose and play stories in their browser.",
    detail:
      "The HTML audio element plays narration. JavaScript connects it to the player controls and uses sessionStorage to remember the selected companion and book across pages. CSS animates the star field.",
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
