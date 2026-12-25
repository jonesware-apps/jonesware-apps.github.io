/* Jonesware Website Content
   Every word, version number and picture name lives in this one file.
   Text goes between the "quote marks". Keep the commas at the end of lines. */
window.JONESWARE = {
  "site": {
    "name": "Jonesware",
    "tagline": "Cool Gadgets. Clever Apps. Fun Games. Built With Purpose.",
    "person": "Kerwin Jones",
    "role": "Founder & Developer",
    "place": "Melbourne, Australia",
    "email": "jonesware.apps@gmail.com",
    "version": "1.1.0",
    "updated": "26 December 2026",
    "startYear": 2026
  },

  "pages": {
    "apps": {
      "title": "Apps",
      "intro": "Fast, tidy desktop software written in Rust. Each one began as something I wanted on my own computer."
    },
    "games": {
      "title": "Games & Creative",
      "intro": "These run right here in your browser. There's nothing to install, no sign up, no ads."
    }
  },

  "projects": [
    {
      "id": "hardwarescope",
      "headline": "PC Hardware Info & Health Checker",
      "name": "HardwareScope",
      "group": "app",
      "tag": "Rust",
      "version": "1.1.1",
      "runsOn": "Windows 10 & 11",
      "icon": "hardwarescope.png",
      "short": "Shows exactly what's inside a PC, from the processor down to the health of each drive.",
      "about": "HardwareScope scans the whole computer when it opens, then lays it all out on clear pages. It suits anyone buying, selling, fixing or upgrading a PC.",
      "features": [
        "Full details for processor, memory, graphics or storage",
        "Health check for drives, temperatures or drivers",
        "Live monitor plus quick speed tests",
        "Saves a full report to share",
        "Six dark colour themes",
        "One file to run, with nothing to install"
      ],
      "why": "I love computer hardware. I wanted every detail about a machine in one place, lined up neatly enough to read at a glance.",
      "shots": ["hardwarescope-1", "hardwarescope-2", "hardwarescope-3"],
      "captions": ["Processor", "Graphics", "Storage"]
    },
    {
      "id": "line-doctor",
      "headline": "Internet Health Monitor For Windows",
      "name": "Line Doctor",
      "group": "app",
      "tag": "Rust",
      "version": "1.0.1",
      "runsOn": "Windows 10 & 11",
      "icon": "line-doctor.png",
      "short": "Watches your internet connection day and night, then tells you what's wrong in plain English.",
      "about": "A speed test only shows one moment. Line Doctor keeps watch all the time, so it can show when the line dropped out, how long it lasted, plus whether the trouble was in your home or further away.",
      "features": [
        "Live health check of your connection",
        "Logs every dropout with its time and length",
        "Works out if the fault is at home or with the provider",
        "Built in speed test with a choice of servers",
        "Compares your speed with the plan you pay for",
        "Runs from the system tray on any Windows PC"
      ],
      "why": "I wanted a real doctor for my internet line, with more useful answers than the tools already out there.",
      "shots": ["line-doctor-1", "line-doctor-2", "line-doctor-3"],
      "captions": ["Overview", "The Doctor's findings", "Dropout log"]
    },
    {
      "id": "joneslink",
      "headline": "Control A Linux PC From Windows",
      "name": "JonesLink",
      "group": "app",
      "tag": "Rust",
      "version": "1.0.5",
      "runsOn": "Windows 11 & Kubuntu Linux",
      "icon": "joneslink.png",
      "short": "Control a Linux PC from a Windows PC, as if you were sitting right in front of it.",
      "about": "JonesLink puts your Kubuntu desktop on your Windows screen. Your mouse, keyboard, clipboard or files go straight across your home network, with nothing passing through anyone else's servers.",
      "features": [
        "Finds the other PC on your network by itself",
        "Full screen control with your own mouse and keyboard",
        "Copy on one PC, then paste on the other",
        "Drag files across, or browse the other PC to fetch them",
        "Encrypted, password protected, home network only",
        "Sits quietly in the system tray until you need it"
      ],
      "why": "I had a Linux PC across the room that I wanted to use from my main desk. I built something smooth enough to forget there are two computers involved.",
      "shots": ["joneslink-1", "joneslink-2", "joneslink-3"],
      "captions": ["Your PC, ready to connect", "Settings", "Built in help"]
    },
    {
      "id": "jonespdf",
      "headline": "PDF Reader, Form Filler & Editor",
      "name": "JonesPDF",
      "group": "app",
      "tag": "Rust",
      "version": "1.0.0",
      "runsOn": "Windows 10 & 11",
      "icon": "jonespdf.png",
      "short": "Read, fill in, sign, create or edit PDF files in one simple app.",
      "about": "JonesPDF covers the everyday PDF jobs without the clutter. Open a form, type in the boxes, add your signature, then save or print it.",
      "features": [
        "Fills in forms, with ticks, dates or a signature",
        "Edits text already on the page",
        "Highlights, draws or leaves sticky notes",
        "Turns, moves, splits or joins pages",
        "Makes new PDFs from typing or pictures",
        "Can be your default PDF app in Windows"
      ],
      "why": "I wanted one PDF app of my own that does the lot, so I stopped looking for it, then built it.",
      "shots": ["jonespdf-1", "jonespdf-2", "jonespdf-3"],
      "captions": ["Filling in a form", "Home page", "Arranging pages"]
    },
    {
      "id": "network-defender",
      "headline": "Network Security Game",
      "name": "Network Defender",
      "group": "game",
      "tag": "HTML",
      "version": "1.0.2",
      "runsOn": "Any Modern Browser",
      "icon": "network-defender.svg",
      "play": "network-defender.html",
      "short": "Something is wrong on the network. Read the logs, find the attacker, then lock them out.",
      "about": "You're the new defender in five missions, from a small bakery to a big data centre. Every network is made up, but the thinking is real.",
      "features": [
        "Five missions that get harder as you go",
        "A working terminal with its own commands",
        "A live map of every machine on the network",
        "Hints when you're stuck, scores when you're not",
        "Everything is simulated, so no real network is touched"
      ],
      "why": "I wanted a game that makes network security feel like detective work, where the good side wins.",
      "shots": ["network-defender-1", "network-defender-2", "network-defender-3"],
      "captions": ["Tracking down a break in", "The final mission", "All five missions"]
    },
    {
      "id": "royal-gambit-chess",
      "headline": "Free Browser Chess With A Coach",
      "name": "Royal Gambit Chess",
      "group": "game",
      "tag": "HTML",
      "version": "1.1.1",
      "runsOn": "Any Modern Browser",
      "icon": "royal-gambit-chess.svg",
      "play": "royal-gambit-chess.html",
      "short": "Chess against the computer, with a coach beside you who explains every good move.",
      "about": "Pick how clever the computer should be, then play. If you're learning, the coach points out the best move with an arrow or tells you why it works.",
      "features": [
        "Four skill levels, from Pushover to Tough",
        "A coach with as much or as little help as you like",
        "Undo a move when it all goes wrong",
        "Full move list plus captured pieces",
        "Saves your game as you play"
      ],
      "why": "Most chess games beat you without teaching you anything. I wanted one that helps you win.",
      "shots": ["royal-gambit-chess-1", "royal-gambit-chess-2", "royal-gambit-chess-3"],
      "captions": ["The coach suggests a move", "Deep into a game", "Setting up a new game"]
    },
    {
      "id": "jade-lantern-mahjong",
      "headline": "Free Mahjong Solitaire",
      "name": "Jade Lantern Mahjong",
      "group": "game",
      "tag": "HTML",
      "version": "1.0.1",
      "runsOn": "Any Modern Browser",
      "icon": "jade-lantern-mahjong.svg",
      "play": "jade-lantern-mahjong.html",
      "short": "Match the tiles on a rainy night, then pick up a little Chinese along the way.",
      "about": "A calm Mahjong Solitaire with a journey to follow, a new puzzle each day, plus a dictionary that explains what every tile means.",
      "features": [
        "Twelve board layouts",
        "A 24 stage journey",
        "A fresh daily puzzle",
        "The meaning of every tile, with its spoken sound",
        "Rain, lanterns, music or silence"
      ],
      "why": "I wanted a game worth coming back to every day, with no ads in the way.",
      "shots": ["jade-lantern-mahjong-1", "jade-lantern-mahjong-2", "jade-lantern-mahjong-3"],
      "captions": ["The Turtle board", "Words you've matched", "The tile dictionary"]
    },
    {
      "id": "swirlcraft-studio",
      "headline": "Gear Drawing Toy For Your Browser",
      "name": "Swirlcraft Studio",
      "group": "game",
      "tag": "HTML",
      "version": "1.1.1",
      "runsOn": "Any Modern Browser",
      "icon": "swirlcraft-studio.svg",
      "play": "swirlcraft-studio.html",
      "short": "Roll one gear around another, then watch a pattern bloom from the tip of the pen.",
      "about": "A modern take on the classic gear drawing toy. Choose a frame, a wheel, a pen, then press Start Drawing.",
      "features": [
        "Eight frame shapes with eighteen wheels",
        "Blue, green or red pens on five papers",
        "Twenty ready made ideas to start from",
        "Surprise Me makes a new design in one click",
        "Save to your gallery or download the picture"
      ],
      "why": "I wanted the classic gear drawing toy on my screen, where no piece ever goes missing.",
      "shots": ["swirlcraft-studio-1", "swirlcraft-studio-2", "swirlcraft-studio-3"],
      "captions": ["Three designs on midnight paper", "Red over blue on white", "Design ideas"]
    }
  ],

  "about": {
    "title": "About Jonesware",
    "story": [
      "Jonesware is my baby. It's where I turn ideas into apps, games and really cool gadgets.",
      "I'm Kerwin Jones, an independent software developer in Melbourne. I build the kind of software I want to use myself: fast, good looking, easy to work out. Some of it solves a real problem, while some of it is just plain fun.",
      "Every project starts the same way, with me thinking \"there has to be a better way to do this.\" Then I build it, test it, pull it apart, then make it better.",
      "I build in partnership with AI: I bring the ideas, the direction and the fussy eye for detail, while it helps me turn them into real software.",
      "Jonesware gives me purpose. I hope it gives you something useful, or at least something cool to play with."
    ],
    "facts": [
      ["Who", "Kerwin Jones, Founder & Developer"],
      ["Where", "Melbourne, Australia"],
      ["Builds With", "Rust, HTML, CSS, JavaScript"],
      ["Builds For", "Windows, Linux, any browser"]
    ],
    "stepsTitle": "How An Idea Becomes An App",
    "steps": [
      ["Think", "What's annoying, missing or just not fun enough yet?"],
      ["Build", "Get a working version running as early as possible."],
      ["Test", "Click every button, then try to break it."],
      ["Improve", "Fix it, tidy it up, then give it a new version number."]
    ]
  },

  "jonesspec": {
    "name": "JonesSpec",
    "tagline": "Melbourne's Own PC Parts Guide",
    "status": "In Planning",
    "intro": "A free app that helps Melbourne people choose the right parts for a new PC, then sends them to a local shop to buy them.",
    "demoNote": "Try the idea below. Every product, price, shop or distance in it is made up.",
    "suppliersTitle": "For Melbourne Computer Suppliers",
    "suppliersIntro": "I'm looking for local shops to be part of JonesSpec from the start.",
    "columns": [
      {
        "title": "What You Get",
        "items": [
          "A free listing for your products",
          "Buy buttons that go straight to your own store",
          "Customers who arrive with their parts already chosen",
          "Your logo, shown the way you want it"
        ]
      },
      {
        "title": "What I Need",
        "items": [
          "Product name, brand and model number",
          "Current price with stock status",
          "A link to each product page",
          "Any format you already have, such as CSV, XML or an API"
        ]
      },
      {
        "title": "My Promise",
        "items": [
          "JonesSpec will never sell parts or build PCs",
          "It won't take orders or handle payments",
          "No shop can pay to be listed first",
          "Ask me to remove your products, then they're gone"
        ]
      }
    ]
  },

  "contact": {
    "title": "Contact",
    "intro": "Suppliers, curious people or anyone with a question are all welcome here.",
    "topics": ["Supplier Enquiry", "A Question About An App", "A Question About A Game", "Something Else"]
  }
};
