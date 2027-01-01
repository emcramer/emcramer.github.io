/* ============================================================
   PERSONAL PROJECTS: this is the only file you need to edit.

   TO ADD A PROJECT
   1. Put your photos in the  personal-projects/photos  folder (.jpg or .png;
      iPhone .heic files won't show in most browsers).
   2. Copy this block, paste it at the top of the PROJECTS list,
      and change the words:

  {
    title:     "Name of the project",
    type:      "DIY",                   (a name from CRAFTS, or two: ["DIY", "3D Printing"])
    year:      "2026",
    photos:    ["cover.jpg", "another.jpg"],
    summary:   "One sentence on what it is and who it was for.",
    materials: "What it's made of",
    story:     "How you made it.",
    learned:   "What you learned.",
    files:     "https://...",           (3D model link)
    demo:      "https://...",           (interactive page)
    tools:     "What it's built with",  (software: use instead of materials)
    app:       "https://...",           (software: the live app)
    code:      "https://...",           (software: a public repository)
    buy:       "https://..."            (shop listing, or "soon")
  },

   If a project builds on someone else's design, name them in credit.

   The first project gets the large spot on the page. The first
   three also appear on the home page.

   To caption a photo, write it as { file: "x.jpg", caption: "..." }
   instead of "x.jpg".

   Only title, type and photos are required. Delete any other
   line you don't need and it won't show.
   ============================================================ */

// Set to false to hide everything about the shop, e.g. during interviews.
const SHOW_SHOP = false;

// Your shop's main page. While this is "", the page doesn't link to a shop.
const STORE_URL = "";

// Shown at the top of the "All" tab.
const ALL_INTRO = "Things I design, build and print outside the lab. Select a project to see how it was made.";

// One tab per craft. A craft with no projects stays hidden. The intro is the short text at the top of that tab.
const CRAFTS = [
  { name: "Woodworking", intro: "Furniture and small pieces in wood. Select a project to see how it was made." },
  { name: "3D Printing", intro: "Parts and objects I designed for 3D printing, with model files where I can share them." },
  { name: "DIY",         intro: "Builds and repairs around the house. Select a project to see how it was made." },
  { name: "Software",    intro: "Apps I built to solve a problem or learn something new. Select one to see how it works." }
];

const PROJECTS = [
  {
    title:     "Pens for my dissertation committee",
    type:      "Woodworking",                // must match a name in CRAFTS
    year:      "2026",
    photos:    ["pens-set.jpg", "pens-lathe.jpg", "pens-lathe-close.jpg", "pens-boxed-1.jpg", "pens-boxed-2.jpg"],
    summary:   "Six hand-turned pens, one for each member of my dissertation advisory committee, made when I defended my PhD.",
    materials: "A different hardwood for each pen. Turned on a WEN mini lathe with carbide-tipped chisels, engraved with an ACMER S1 6W diode laser.",
    story:     "I turned each pen from its own hardwood, then laser engraved the committee member's name on the barrel. To keep the round parts from rolling, I 3D printed a jig that holds several of them in place while the laser runs.",
    learned:   "Engraving a curved surface depends on getting the laser's focal distance right. The order of steps matters too: the name has to be engraved before the friction polish goes on."
  },
  {
    title:     "Planet Ride",
    type:      "Software",
    year:      "2026",
    photos:    ["planet-ride.jpg",
                { file: "planet-ride-workout.jpg", caption: "Following a structured workout, with live power, cadence and heart rate." },
                { file: "planet-ride-terrain.jpg", caption: "Mountain roads on a generated planet." },
                { file: "planet-ride-starmap.jpg", caption: "The star map, for choosing where to go next." }],
    summary:   "An indoor training app that turns a workout into a trip across alien planets.",
    tools:     "JavaScript, three.js, Web Bluetooth, Node.js and SQLite",
    story:     "I wanted indoor training to feel like space exploration. Planet Ride connects to a smart trainer, power meter, treadmill or foot pod over Bluetooth, and moves you through a 3D world as you ride or run. Rowing and skiing are in testing. Every planet is generated from a short code that sets its gravity, terrain, roads and life, so sharing the code lets a friend ride the same world. You can follow structured workouts, race, and name the places you discover first.",
    app:       "https://ride.tande.site"
    // code:   "https://github.com/emcramer/planet-ride"   (add this if the repository becomes public)
  },
  {
    title:     "Behind-the-seat bottle mount",
    type:      "3D Printing",
    year:      "2026",
    photos:    ["bottle-mount.jpg", "bottle-mount-part.jpg",
                { file: "bottle-mount-stress.png", caption: "Simulated stress from a 10 g bump. Brighter areas carry more stress, which concentrates around the two saddle screws." },
                "bottle-mount-underside.jpg", "bottle-mount-race.jpg"],
    summary:   "A water bottle mount for my triathlon bike, designed for Ironman California and used on race day.",
    materials: "Black PETG, printed on a Bambu Lab A1. Screws into the underside of a Specialized Sitero saddle.",
    story:     "I wanted to carry a bottle behind my seat to be more aerodynamic, but had no way to attach one. I designed a mount that holds a standard bottle cage, then ran a finite element analysis in Python to simulate the stress from different bottle sizes. Peak stress stayed well below what the material can handle. After a few prototypes it was strong enough to race with. It worked beautifully on race day, and I finished in 10 hours 55 minutes.",
    learned:   "I worried about the weight of the bottle and the heat of California's Central Valley, so I taught myself some finite element analysis and compared the properties of the plastics I could print. I also learned to use infill modifiers, which change the infill pattern and density in different areas of a single part.",
    buy:       "soon"                        // replace with the shop listing link
  },
  {
    title:     "Katha",
    type:      "Software",
    year:      "2026",
    photos:    ["katha.jpg",
                { file: "katha-lessons.jpg", caption: "The journey map at the first station, and a letter exercise." },
                { file: "katha-practice.jpg", caption: "Daily practice, and the quests and rewards that keep it going." },
                { file: "katha-stations.jpg", caption: "Lessons follow the train line from Colombo to Ella, with a practice call at each station." }],
    summary:   "A web and Android app I built to learn Sinhala, my wife's native language.",
    tools:     "TypeScript, Node.js, SQLite and Capacitor for Android, with speech from the open SinhalaVITS voice models",
    story:     "Katha means \"talk\" or \"discussion\" in Sinhala, one of Sri Lanka's official languages. I made it a game to keep myself coming back. Short daily lessons follow a train ride from Colombo to Ella, and each station has its own theme, a story and a scripted video call to practice with. You trace letters, repeat phrases, play word games, and review flashcards timed to return just before you would forget them. Joining is by invitation, but anyone can try a few words on the front page.",
    learned:   "Building Katha made me think about the first steps of learning a language. I had to identify the different ways we use language to decide what the exercises should practice, then work out which pieces build on each other to form words, phrases and more complex ideas. I also learned about Sri Lanka itself, including its food and customs, while working toward a well-founded and culturally informed curriculum.",
    app:       "https://katha.tande.site"
    // code:   "https://github.com/emcramer/katha"   (add this if the repository becomes public)
  },
  {
    title:     "No-bounce dog bag dispenser",
    type:      "3D Printing",
    year:      "2026",
    photos:    ["bag-dispenser.jpg", "bag-dispenser-parts.jpg", "bag-dispenser-clip.jpg"],
    summary:   "A bag dispenser that stays put on a running belt, for runs with my dog.",
    materials: "White PETG body and screw-on cap, with holes for two M3 bolts",
    story:     "Every dispenser I owned or could find online clipped on at a single point in the cap, so it swung, rattled and hit me with every step. I designed my own from scratch, with a clip along the side that holds the belt webbing flat against the body.",
    learned:   "Stopping the swing was only half the problem, because the dispenser could still slide along the belt. After a few prototypes, I added ridges inside the clip to grip the webbing. As a backup, two countersunk M3 holes let bolts act as set screws and lock it in place.",
    buy:       "soon"                        // replace with the shop listing link
  },
  {
    title:     "Oversized drywall access panel",
    type:      ["DIY", "3D Printing"],
    year:      "2026",
    photos:    ["access-panel-open.jpg", "access-panel-closed.jpg"],
    summary:   "A repaired basement wall, and a custom panel that hides a water shut-off valve but keeps it easy to reach.",
    materials: "Drywall, joint compound and a 3D printed panel, about 15 by 12 inches, printed on a Bambu Lab H2D",
    story:     "Our water line broke in 2025 and had to be replaced on Christmas Eve. The plumbers cut away the drywall to add a new shut-off valve, and left the hole. My wife and I patched, mudded and sanded the wall flush. The opening left around the valve spans the space between studs and was bigger than any access panel we could buy, so I designed one with help from Claude. It was too wide for even a large printer, so I printed the frame and door in halves that join together. Spring clips grip the drywall from behind, and the door lifts out by a finger slot.",
    learned:   "Check the fit on screen before printing. I had Claude build an interactive 3D model of the whole assembly, and it led to two changes: more room above the door so it lifts free, and longer spring clips that can grip thicker drywall.",
    demo:      "personal-projects/access-panel/index.html"
  },
  {
    title:     "Goose family pull toy",
    type:      "3D Printing",                // must match a name in CRAFTS
    year:      "2026",
    photos:    ["goose-family.jpg", "goose-family-front.jpg", "goose-family-lineup.jpg"],
    summary:   "A mother goose and three goslings that follow her on a string, made as a gift for a friend's new baby.",
    materials: "PLA in three colors, 36 printed parts",
    story:     "I started from a single goose on wheels and scaled it into a family: a mother about 18 cm tall and three goslings about 9 cm tall. I then added a loop to the front and back of each goose so they can be strung together in a line.",
    learned:   "Scaling a model scales its clearances too. Shrink a goose to gosling size and the gap that lets the axle turn shrinks with it, so moving parts need their fit set again at each size. Order matters as well: the string loops had to be the same size on every goose, so the body has to be scaled first and the loops added afterward.",
    credit:    "Adapted from Set of animals on wheels by J3nda on MakerWorld",
    creditUrl: "https://makerworld.com/en/models/1159095-set-of-animals-on-wheels"
  },
  {
    title:     "Formula 1 track magnets",
    type:      "3D Printing",
    year:      "2023",
    photos:    ["f1-magnets.jpg", "f1-magnets-close.jpg",
                { file: "f1-magnets-printing.jpg", caption: "A finished batch on the print bed. The black tiles print first, then the red." }],
    summary:   "A magnet for every Formula 1 track, made as a Christmas gift for a friend who loves the sport.",
    materials: "Black and red filament, 24 tracks plus the F1 logo",
    tools:     "TinkerCAD and hand-edited G-code, on a Creality Ender printer",
    story:     "I traced maps of each track to get its outline as an SVG file, then turned the outlines into 3D shapes in TinkerCAD and added the names. My printer could only hold one color at a time and had no automatic way to switch. I edited the G-code, the instructions the printer follows, to pause partway through so I could swap the black filament for red by hand.",
    learned:   "The pause was the tricky part. The bed and enclosure had to stay at the right temperature while I changed the filament, so I wrote that into the G-code too. I also learned more CAD, and how to get from a flat image to a printable object."
  },
  {
    title:     "Aero bar risers for a Trek Speed Concept",
    type:      "3D Printing",
    year:      "2023",
    photos:    ["aero-riser-fit.jpg", "aero-riser-hand.jpg"],
    summary:   "Printed spacers that let me find my triathlon bike fit before buying metal parts.",
    materials: "PLA, printed in several heights",
    tools:     "Autodesk Fusion 360 and TinkerCAD",
    story:     "I needed to get my bike fit right for my first Ironman, Ironman Arizona. I ride a used first-generation Trek Speed Concept, and the only way to buy its aero bar risers was a full kit of spacers and screws in every size. I designed my own instead, printed them in different heights, and tested each one until the position was right. The local Trek store then helped me order only the metal parts I needed.",
    learned:   "This was one of my first CAD projects since high school, so I re-learned the basics by teaching myself Fusion 360 and TinkerCAD.",
    files:     "https://www.printables.com/model/641049-trek-speed-concept-aero-bar-riser"
  }
];
