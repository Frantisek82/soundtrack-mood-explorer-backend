// Approved catalogue refresh: 239 selected Spotify recordings.
// Screen associations describe compositions, not necessarily the film audio master.
// Standalone and stage recordings intentionally have an empty movie value.
export type CatalogueEntry = {
  title: string;
  movie: string;
  composer: string;
  moods: string[];
  spotifyTrackId: string;
  artist: string;
  sourceKind: "screen" | "cinematic" | "stage";
  sourceWork?: string;
};

export const soundtrackCatalogue: CatalogueEntry[] = [
  {
    "title": "Cloud Atlas End Title",
    "movie": "Cloud Atlas",
    "composer": "Tom Tykwer, Johnny Klimek and Reinhold Heil",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "1XlDNpwheD8rHtqgtBykbW",
    "artist": "Tom Tykwer, Johnny Klimek, Reinhold Heil, MDR Rundfunkchor, MDR Leipzig Radio Symphony Orchestra, Kristjan Järvi",
    "sourceKind": "screen"
  },
  {
    "title": "John Carter of Mars",
    "movie": "John Carter",
    "composer": "Michael Giacchino",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "7lmH8dpCC1ni8LhyI6iauT",
    "artist": "Michael Giacchino",
    "sourceKind": "screen"
  },
  {
    "title": "Planetarium",
    "movie": "La La Land",
    "composer": "Justin Hurwitz",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "70RecAVg5QudOXfJs64sM5",
    "artist": "Justin Hurwitz",
    "sourceKind": "screen"
  },
  {
    "title": "Women of Ireland (Mná na hÉireann)",
    "movie": "Barry Lyndon",
    "composer": "Seán Ó Riada",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "0SXVUpiDqEojQ5EdPm7kuO",
    "artist": "Claire Hamilton",
    "sourceKind": "screen"
  },
  {
    "title": "River Waltz - From \"The Painted Veil\" Original Soundtrack",
    "movie": "The Painted Veil",
    "composer": "Alexandre Desplat",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "4ymJo2WLb6jikYZHaZDdL9",
    "artist": "Alexandre Desplat, Lang Lang, Prague Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Be Quiet",
    "movie": "",
    "composer": "Alessandro Costantini",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "7jbOt71n1n8Jj9ZLra1Wb5",
    "artist": "Alessandro Costantini",
    "sourceKind": "cinematic"
  },
  {
    "title": "Falls",
    "movie": "The Mission",
    "composer": "Ennio Morricone",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "73DOPGOfWFTdxj8CdW9A6L",
    "artist": "Ennio Morricone",
    "sourceKind": "screen"
  },
  {
    "title": "Escape from New York",
    "movie": "Escape from New York",
    "composer": "John Carpenter",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "7BJbIPIr3y2IaKF24JoNSX",
    "artist": "John Carpenter",
    "sourceKind": "screen"
  },
  {
    "title": "Big Country",
    "movie": "Minari",
    "composer": "Emile Mosseri",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "2FH1R4lNVQQx64VLEPLOhF",
    "artist": "Emile Mosseri",
    "sourceKind": "screen"
  },
  {
    "title": "Over The Pines",
    "movie": "Land",
    "composer": "Ben Sollee and Time for Three",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "2gAIy3MuCMOZUejECGPBUa",
    "artist": "Ben Sollee, Time For Three",
    "sourceKind": "screen"
  },
  {
    "title": "Any Other Name",
    "movie": "American Beauty",
    "composer": "Thomas Newman",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "33B1XmfncHqnfkrYZIcHbD",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Day One (Interstellar Theme)",
    "movie": "Interstellar",
    "composer": "Hans Zimmer",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "4WmB04GBqS4xPMYN9dHgBw",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Agape",
    "movie": "If Beale Street Could Talk",
    "composer": "Nicholas Britell",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "2IvnDjlgH8yy70Nz99UdcJ",
    "artist": "Nicholas Britell",
    "sourceKind": "screen"
  },
  {
    "title": "Invincible Main Theme (From \"Invincible\")",
    "movie": "Invincible",
    "composer": "John Paesano",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "5AsR407vBbMxJJnYiTI3Zo",
    "artist": "Geek Music",
    "sourceKind": "screen"
  },
  {
    "title": "Infinite Love",
    "movie": "Minari",
    "composer": "Emile Mosseri",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "6SIUbcqmVn4zTVDLeY5mMC",
    "artist": "Emile Mosseri",
    "sourceKind": "screen"
  },
  {
    "title": "The John Dunbar Theme (From \"Dance with Wolves\" Soundtrack)",
    "movie": "Dances with Wolves",
    "composer": "John Barry",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "4NzyM0AAmN2ucaBlTXbQQT",
    "artist": "John Barry",
    "sourceKind": "screen"
  },
  {
    "title": "Elisa's Theme - From \"The Shape Of Water\" Soundtrack",
    "movie": "The Shape of Water",
    "composer": "Alexandre Desplat",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "4o20nbbhchM7WQtkNo09Wj",
    "artist": "Alexandre Desplat, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Merry Christmas Mr. Lawrence - Version for Piano Trio",
    "movie": "Merry Christmas, Mr. Lawrence",
    "composer": "Ryuichi Sakamoto",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "5VuwAhMCz9EMg3RHL1KUEr",
    "artist": "Ryuichi Sakamoto, Jaques Morelenbaum, Everton Nelson",
    "sourceKind": "screen"
  },
  {
    "title": "Destination Kerity",
    "movie": "Eleanor's Secret",
    "composer": "Christophe Héral",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "4tvMq760S42NTKcrFM4xHq",
    "artist": "Christophe Héral",
    "sourceKind": "screen"
  },
  {
    "title": "On the Nature of Daylight",
    "movie": "Arrival",
    "composer": "Max Richter",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "56oReVXIfUO9xkX7pHmEU0",
    "artist": "Max Richter, Louisa Fuller, Natalia Bonner, John Metcalfe, Philip Sheppard, Chris Worsey",
    "sourceKind": "screen"
  },
  {
    "title": "Courtyard Apocalypse",
    "movie": "Harry Potter and the Deathly Hallows: Part 2",
    "composer": "Alexandre Desplat",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "5s9J2tSD2NGzr82jW87gw1",
    "artist": "Alexandre Desplat",
    "sourceKind": "screen"
  },
  {
    "title": "Perinbaba / Motiv lásky - Piano",
    "movie": "Perinbaba",
    "composer": "Petr Hapka",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1sbrExbHjLqPqqeuPc8VFb",
    "artist": "Jan Koláček",
    "sourceKind": "screen"
  },
  {
    "title": "V zámku Perinbaby - Varhany",
    "movie": "Perinbaba",
    "composer": "Petr Hapka",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "36wdqSAHElw9XgcsLCYN6h",
    "artist": "Jan Koláček",
    "sourceKind": "screen"
  },
  {
    "title": "Páslo dievča pávy / Perinbaba - Piano",
    "movie": "Perinbaba",
    "composer": "Traditional",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "3EjVbpmDAL9j1kdVPzhNvG",
    "artist": "Jan Koláček",
    "sourceKind": "screen"
  },
  {
    "title": "Komedianti / Perinbaba - Piano",
    "movie": "Perinbaba",
    "composer": "Petr Hapka",
    "moods": [
      "Hopeful"
    ],
    "spotifyTrackId": "2CvBxUH9fg9Uq2T3Mfmpoh",
    "artist": "Jan Koláček",
    "sourceKind": "screen"
  },
  {
    "title": "Přátelé, Chvátám, Chvátám",
    "movie": "Příběhy včelích medvídků",
    "composer": "Petr Skoumal",
    "moods": [
      "Hopeful"
    ],
    "spotifyTrackId": "4jsJ3pE2D6lispcVju1txE",
    "artist": "Josef Dvořák",
    "sourceKind": "screen"
  },
  {
    "title": "Létající Čestmír",
    "movie": "Létající Čestmír",
    "composer": "Karel Svoboda",
    "moods": [
      "Hopeful"
    ],
    "spotifyTrackId": "2w53mGfP0pzHSJCam3Ax3x",
    "artist": "Karel Svoboda, Michal David, Skupina Elektrovox",
    "sourceKind": "screen"
  },
  {
    "title": "Voda, vodenka",
    "movie": "",
    "composer": "Petr Ulrych",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "5ox1hyUs6Hl3JyEZ6jXxi4",
    "artist": "Hana Ulrychova, Sedmihlasek",
    "sourceKind": "cinematic"
  },
  {
    "title": "Rozvíjej Se, Poupátko",
    "movie": "Pyšná princezna",
    "composer": "Dalibor C. Vačkář",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "7b8CDlLHuzEzM7VQBEAxrk",
    "artist": "Felix Slováček, Ladislav Štaidl se svým orchestrem",
    "sourceKind": "screen"
  },
  {
    "title": "Kdepak, Ty Ptáčku, Hnízdo Máš?",
    "movie": "Tři oříšky pro Popelku",
    "composer": "Karel Svoboda",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "2VVd4zJURCerV70L8BPiqf",
    "artist": "Felix Slováček, Ladislav Štaidl se svým orchestrem",
    "sourceKind": "screen"
  },
  {
    "title": "Spolu",
    "movie": "Kolja",
    "composer": "Ondřej Soukup",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "2aQRCOv2xQznJbwBOjWD2H",
    "artist": "Ondřej Soukup",
    "sourceKind": "screen"
  },
  {
    "title": "Znám Jednu Krásnou Zahradu",
    "movie": "Šíleně smutná princezna",
    "composer": "Jan Hammer",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "6iaB6ZpdwqqjvZiO7fReZv",
    "artist": "Václav Neckář",
    "sourceKind": "screen"
  },
  {
    "title": "Discopříběh",
    "movie": "Discopříběh",
    "composer": "Michal David",
    "moods": [
      "Hopeful"
    ],
    "spotifyTrackId": "4gYfbp4Dh0zsG90JuQZqRP",
    "artist": "Michal David, Kroky Frantiska Janecka",
    "sourceKind": "screen"
  },
  {
    "title": "Motiv Panny",
    "movie": "Panna a netvor",
    "composer": "Petr Hapka",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "0ZskFudFrb7VKwUUCp4xSg",
    "artist": "Petr Hapka",
    "sourceKind": "screen"
  },
  {
    "title": "Bella Ciao - Piano Version",
    "movie": "",
    "composer": "Traditional",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "77Sw55h6wC4BGm0yvFOhNv",
    "artist": "Jan Koláček",
    "sourceKind": "cinematic"
  },
  {
    "title": "Merry-Go-Round of Life - from 'Howl's Moving Castle'",
    "movie": "Howl's Moving Castle",
    "composer": "Joe Hisaishi",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "39uLYYZytVUwcjgeYLI409",
    "artist": "Joe Hisaishi",
    "sourceKind": "screen"
  },
  {
    "title": "Winnetou - Melodie",
    "movie": "Winnetou",
    "composer": "Martin Böttcher",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "3pl2b6MC9zyFVSzYGzgyVD",
    "artist": "Martin Böttcher",
    "sourceKind": "screen"
  },
  {
    "title": "Paul's Dream",
    "movie": "Dune",
    "composer": "Hans Zimmer",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "37PudxvY0tp3VeGqudCJfJ",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Can You Hear The Music",
    "movie": "Oppenheimer",
    "composer": "Ludwig Göransson",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "4VnDmjYCZkyeqeb0NIKqdA",
    "artist": "Ludwig Göransson",
    "sourceKind": "screen"
  },
  {
    "title": "Bastian's Happy Flight",
    "movie": "The NeverEnding Story",
    "composer": "Klaus Doldinger",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "21EYjv8ms73J6bUMmiKSk2",
    "artist": "Klaus Doldinger",
    "sourceKind": "screen"
  },
  {
    "title": "Suite - From \"Total Recall\"",
    "movie": "Total Recall",
    "composer": "Jerry Goldsmith",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "7fAi0Zzs1yUv64kjFxcpMl",
    "artist": "The City of Prague Philharmonic Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Once upon a time in America (Deborah's theme)",
    "movie": "Once Upon a Time in America",
    "composer": "Ennio Morricone",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1ECIeUwsAK8ea1KowoPANA",
    "artist": "Ennio Morricone",
    "sourceKind": "screen"
  },
  {
    "title": "Theme (From \"Cocoon\")",
    "movie": "Cocoon",
    "composer": "James Horner",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "3SgAVtuYc0MDV83ijRLHu3",
    "artist": "James Horner, Tina Guo",
    "sourceKind": "screen"
  },
  {
    "title": "The Legend of Ashitaka",
    "movie": "Princess Mononoke",
    "composer": "Joe Hisaishi",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "2WTQgltoGKfnLuUXlEi6Qq",
    "artist": "Joe Hisaishi",
    "sourceKind": "screen"
  },
  {
    "title": "The Burning Bush",
    "movie": "The Prince of Egypt",
    "composer": "Hans Zimmer",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "5tgyHc2LLF0BI2udBTMFJz",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Stargate - Theme From \"Stargate\"",
    "movie": "Stargate",
    "composer": "David Arnold",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "4R06qCGVJBnwCDbMaKDFR9",
    "artist": "Soundtrack Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "The Flying Sequence",
    "movie": "Superman: The Movie",
    "composer": "John Williams",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "5dPcPWdK2V25QKIV7deqfL",
    "artist": "John Williams",
    "sourceKind": "screen"
  },
  {
    "title": "Medal Of Honor (Main Theme)",
    "movie": "Medal of Honor",
    "composer": "Michael Giacchino",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "78Pn4MG4xZ4IcmH0vGZmal",
    "artist": "Michael Giacchino, EA Games Soundtrack",
    "sourceKind": "screen"
  },
  {
    "title": "Bundle of Joy",
    "movie": "Inside Out",
    "composer": "Michael Giacchino",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "3eTgg18rKBD30Hef1gv0wz",
    "artist": "Michael Giacchino",
    "sourceKind": "screen"
  },
  {
    "title": "Suite from Zootopia",
    "movie": "Zootopia",
    "composer": "Michael Giacchino",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "7acQPbXLyUQnTCqhbsgQIV",
    "artist": "Michael Giacchino, Tim Simonec",
    "sourceKind": "screen"
  },
  {
    "title": "Quantum Mechanics",
    "movie": "Oppenheimer",
    "composer": "Ludwig Göransson",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "09I8yYd9egMHOLDRFenYrV",
    "artist": "Ludwig Göransson",
    "sourceKind": "screen"
  },
  {
    "title": "Werewolf By Night: Mane Theme (Piano Arrangement)",
    "movie": "Werewolf by Night",
    "composer": "Michael Giacchino",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "6qNGojfK4ZJBe7H92Hqm5h",
    "artist": "Michael Giacchino",
    "sourceKind": "screen"
  },
  {
    "title": "Theme From Jurassic Park",
    "movie": "Jurassic Park",
    "composer": "John Williams",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "2TZbQZXOuR8osP2AK8yYMN",
    "artist": "John Williams",
    "sourceKind": "screen"
  },
  {
    "title": "Návštěvníci",
    "movie": "Návštěvníci",
    "composer": "Karel Svoboda",
    "moods": [
      "Hopeful"
    ],
    "spotifyTrackId": "1PNXjlTIZjAJTb6hKV0UqZ",
    "artist": "Karel Svoboda, Skupina Elektrovox, Filmový symfonický orchestr",
    "sourceKind": "screen"
  },
  {
    "title": "Alice's Theme - From \"Alice in Wonderland\"/Soundtrack Version",
    "movie": "Alice in Wonderland",
    "composer": "Danny Elfman",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "4p7EYvJ6yWEjZDZuguSti7",
    "artist": "Danny Elfman",
    "sourceKind": "screen"
  },
  {
    "title": "Twilight and Shadow (feat. Renee Fleming)",
    "movie": "The Lord of the Rings: The Return of the King",
    "composer": "Howard Shore",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1eWsXHpKj3BhE9Uw9Q5XKI",
    "artist": "Howard Shore, Renée Fleming",
    "sourceKind": "screen"
  },
  {
    "title": "Test Drive - From How To Train Your Dragon Music From The Motion Picture",
    "movie": "How to Train Your Dragon",
    "composer": "John Powell",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "2QTDuJIGKUjR7E2Q6KupIh",
    "artist": "John Powell",
    "sourceKind": "screen"
  },
  {
    "title": "Dragon Warrior Rises",
    "movie": "Kung Fu Panda",
    "composer": "Hans Zimmer and John Powell",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "0zAPdvU4ahUg52EIFmOpSG",
    "artist": "Hans Zimmer, John Powell",
    "sourceKind": "screen"
  },
  {
    "title": "The Gift Of Mortality (From \"Bicentennial Man\" Soundtrack) - Instrumental",
    "movie": "Bicentennial Man",
    "composer": "James Horner",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "4ZnQXH7WqUCbzffYaeSMRM",
    "artist": "James Horner",
    "sourceKind": "screen"
  },
  {
    "title": "Bram Stoker's Dracula: Mina / Elizabeth",
    "movie": "Bram Stoker's Dracula",
    "composer": "Wojciech Kilar",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "3wgeered09OimEnFowfPnO",
    "artist": "Wojciech Kilar, Cracow Philharmonic Chorus, Polish National Radio Symphony Orchestra, Antoni Wit",
    "sourceKind": "screen"
  },
  {
    "title": "The Armed Man - A Mass For Peace: XII. Benedictus",
    "movie": "",
    "composer": "Karl Jenkins",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "54ujv10if5MAi8z2pPNfRV",
    "artist": "Karl Jenkins, London Philharmonic Orchestra, National Youth Choir Of Great Britain, Mike Brewer, Guy Johnston",
    "sourceKind": "cinematic"
  },
  {
    "title": "Concerning Hobbits",
    "movie": "The Lord of the Rings: The Fellowship of the Ring",
    "composer": "Howard Shore",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "55dZx1az4VdKcrc4TCu7Op",
    "artist": "Ground Zero Academy Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "The Road Goes Ever On..., Pt. 2 / \"In Dreams\" (feat. Edward Ross)",
    "movie": "The Lord of the Rings: The Fellowship of the Ring",
    "composer": "Howard Shore",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "2WFlUh3vI3duc27xe7miox",
    "artist": "Howard Shore, Edward Ross",
    "sourceKind": "screen"
  },
  {
    "title": "Long Ways to Go Yet / \"Gollum's Song\" (feat. Emiliana Torrini)",
    "movie": "The Lord of the Rings: The Two Towers",
    "composer": "Howard Shore",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "7EUF4wSVqPUZfhpbUWWM65",
    "artist": "Howard Shore, Emilíana Torrini",
    "sourceKind": "screen"
  },
  {
    "title": "The Kiss",
    "movie": "The Last of the Mohicans",
    "composer": "Trevor Jones",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "5umoZmJLW98rlImZulfLp5",
    "artist": "Trevor Jones",
    "sourceKind": "screen"
  },
  {
    "title": "End Credits",
    "movie": "Braveheart",
    "composer": "James Horner",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "1bOYJUjIOkxEHeXBMPsEod",
    "artist": "James Horner, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Misty Mountains",
    "movie": "The Hobbit: An Unexpected Journey",
    "composer": "David Donaldson, David Long, Steve Roche and Janet Roddick",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "3AAwJ043uT1wXSKDtGyuxF",
    "artist": "Richard Armitage, The Dwarf Cast",
    "sourceKind": "screen"
  },
  {
    "title": "Merry Christmas Mr Lawrence - From \"Merry Christmas Mr. Lawrence\"",
    "movie": "Merry Christmas, Mr. Lawrence",
    "composer": "Ryuichi Sakamoto",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1czCqjxkex3CSyXBt89kva",
    "artist": "Mark Ayers",
    "sourceKind": "screen"
  },
  {
    "title": "Women Of Ireland (Mna na heireann) - From \"Barry Lyndon\"",
    "movie": "Barry Lyndon",
    "composer": "Seán Ó Riada",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "4Kvt4yyLgr6nLINGOjpE2T",
    "artist": "The City of Prague Philharmonic Orchestra, Paul Bateman",
    "sourceKind": "screen"
  },
  {
    "title": "Love Theme - From \"Cinema Paradiso\"",
    "movie": "Cinema Paradiso",
    "composer": "Andrea Morricone and Ennio Morricone",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "0MkrZdDXIaXB7JPgjlNrmd",
    "artist": "The City of Prague Philharmonic Orchestra, Paul Bateman",
    "sourceKind": "screen"
  },
  {
    "title": "Jill's Theme - From \"Once Upon A Time in the West\"",
    "movie": "Once Upon a Time in the West",
    "composer": "Ennio Morricone",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "6LFEvMtA8Rn1wIwTRHLjl1",
    "artist": "The City of Prague Philharmonic Orchestra, Nic Raine, Jill Washington",
    "sourceKind": "screen"
  },
  {
    "title": "Mountains and Sunsets / The Wedding / You Only Live Twice - From \"You Only Live Twice\"",
    "movie": "You Only Live Twice",
    "composer": "John Barry",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "4aXnqh7qmZg0sp5nvJBvAf",
    "artist": "The City of Prague Philharmonic Orchestra, Nic Raine",
    "sourceKind": "screen"
  },
  {
    "title": "Main Theme - From \"Out Of Africa\"",
    "movie": "Out of Africa",
    "composer": "John Barry",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "6fefey6xpd8lapKQmAqiQM",
    "artist": "The City of Prague Philharmonic Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Brazil",
    "movie": "Brazil",
    "composer": "Ary Barroso",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "1HDLnDrZSxZ2Rb1yq9nZKK",
    "artist": "Geoff & Maria Muldaur",
    "sourceKind": "screen"
  },
  {
    "title": "Can't Take It In",
    "movie": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe",
    "composer": "Imogen Heap and Harry Gregson-Williams",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "6nd0jgRNWjsVSbdCW9I6ux",
    "artist": "Imogen Heap",
    "sourceKind": "screen"
  },
  {
    "title": "I Dreamed A Dream - From \"Les Misérables\"",
    "movie": "Les Misérables",
    "composer": "Claude-Michel Schönberg",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "2rPbBONzBW14kNvVF9Qy7E",
    "artist": "Anne Hathaway",
    "sourceKind": "screen"
  },
  {
    "title": "Superman: The Flying Sequence - Piano Version",
    "movie": "Superman: The Movie",
    "composer": "John Williams",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "3S6Yud2UwXlF053bKnyYyz",
    "artist": "William Haviland",
    "sourceKind": "screen"
  },
  {
    "title": "The Music Of The Night",
    "movie": "",
    "composer": "Andrew Lloyd Webber",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "2jF3AQzvTj9L1Ax9Di5BYu",
    "artist": "Andrew Lloyd Webber, \"The Phantom Of The Opera\" Original London Cast, Michael Crawford",
    "sourceKind": "stage",
    "sourceWork": "The Phantom of the Opera"
  },
  {
    "title": "Lux Aeterna",
    "movie": "Requiem for a Dream",
    "composer": "Clint Mansell",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "62Da3JOu9H9EIgmqV7DoLG",
    "artist": "Clint Mansell, Kronos Quartet",
    "sourceKind": "screen"
  },
  {
    "title": "Prophecies",
    "movie": "Koyaanisqatsi",
    "composer": "Philip Glass",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "1QGQ7wB1KZfpbbWNFCaVGm",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "The Ecstasy Of Gold - 2004 Remaster",
    "movie": "The Good, the Bad and the Ugly",
    "composer": "Ennio Morricone",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "6PrKZUXJPmBiobMN44yR8Y",
    "artist": "Ennio Morricone",
    "sourceKind": "screen"
  },
  {
    "title": "Across the Stars (Love Theme from \"Star Wars: Attack of the Clones\")",
    "movie": "Star Wars: Attack of the Clones",
    "composer": "John Williams",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "5WkzDQWHcLUHEdMb3VMUsN",
    "artist": "John Williams, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Hand Covers Bruise",
    "movie": "The Social Network",
    "composer": "Trent Reznor and Atticus Ross",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "1v0uVPU6BWcbog5BiWLWVa",
    "artist": "Trent Reznor and Atticus Ross",
    "sourceKind": "screen"
  },
  {
    "title": "Adagio for Strings, Op. 11",
    "movie": "Platoon",
    "composer": "Samuel Barber",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "1kFjf2t7doDyI9OnFepWzf",
    "artist": "Samuel Barber, Leonard Bernstein, New York Philharmonic",
    "sourceKind": "screen"
  },
  {
    "title": "The Revenant Main Theme",
    "movie": "The Revenant",
    "composer": "Ryuichi Sakamoto",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "4QrLwgJt0OGkUFBbQKk0fL",
    "artist": "Ryuichi Sakamoto",
    "sourceKind": "screen"
  },
  {
    "title": "A Kaleidoscope Of Mathematics",
    "movie": "A Beautiful Mind",
    "composer": "James Horner",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "2MK1w1IP4XRVML4ytPb6qC",
    "artist": "James Horner",
    "sourceKind": "screen"
  },
  {
    "title": "Tears in the Rain",
    "movie": "Blade Runner 2049",
    "composer": "Hans Zimmer and Benjamin Wallfisch",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "6bHjk4FudnJpUEz1PGs1YS",
    "artist": "Hans Zimmer, Benjamin Wallfisch",
    "sourceKind": "screen"
  },
  {
    "title": "Mr. Moustafa",
    "movie": "The Grand Budapest Hotel",
    "composer": "Alexandre Desplat",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1uNhvxpkPrNHUNfeclo6xD",
    "artist": "Alexandre Desplat",
    "sourceKind": "screen"
  },
  {
    "title": "Anthem, Pt. 2",
    "movie": "Powaqqatsi",
    "composer": "Philip Glass",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "6VG2bmxwMrdGwB4m8Rv2d7",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "Destroyer Of Worlds",
    "movie": "Oppenheimer",
    "composer": "Ludwig Göransson",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "3NQtYTbGk64fHf8ZIppj69",
    "artist": "Ludwig Göransson",
    "sourceKind": "screen"
  },
  {
    "title": "The Landing",
    "movie": "First Man",
    "composer": "Justin Hurwitz",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "5FjY0HhXdLRXRkIEMd5xPQ",
    "artist": "Justin Hurwitz",
    "sourceKind": "screen"
  },
  {
    "title": "Main Titles",
    "movie": "Blade Runner",
    "composer": "Vangelis",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "6baN5nSUIVTsUyugSuAj7U",
    "artist": "Vangelis",
    "sourceKind": "screen"
  },
  {
    "title": "Shawshank Prison - Stoic Theme",
    "movie": "The Shawshank Redemption",
    "composer": "Thomas Newman",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "5zMuzsE5kvd54FwraufeeK",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Light of the Seven",
    "movie": "Game of Thrones",
    "composer": "Ramin Djawadi",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "6iLzFJhs4ATwJn7P1utZIJ",
    "artist": "Ramin Djawadi",
    "sourceKind": "screen"
  },
  {
    "title": "The Imitation Game",
    "movie": "The Imitation Game",
    "composer": "Alexandre Desplat",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "0o9ivTBX7mjTnaUYF4Gk6t",
    "artist": "Alexandre Desplat, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Bathroom Dance",
    "movie": "Joker",
    "composer": "Hildur Guðnadóttir",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "4WiqPbWvLbv317E8fB4SJC",
    "artist": "Hildur Guðnadóttir",
    "sourceKind": "screen"
  },
  {
    "title": "Pruit Igoe",
    "movie": "Koyaanisqatsi",
    "composer": "Philip Glass",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "55R2Ke4RQYEFdbryAnKcW4",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "The Mandalorian",
    "movie": "The Mandalorian",
    "composer": "Ludwig Göransson",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "6tJFtthY0rI1x06qb8NjK0",
    "artist": "Ludwig Göransson",
    "sourceKind": "screen"
  },
  {
    "title": "Storm Rider - The Grand Duel: Parte Prima",
    "movie": "The Grand Duel",
    "composer": "Luis Bacalov",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "0gd8VkAfJcFNt9TucUZwdK",
    "artist": "Luis Bacalov",
    "sourceKind": "screen"
  },
  {
    "title": "Dead Already",
    "movie": "American Beauty",
    "composer": "Thomas Newman",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "5uuZI0l5SMRMAIVzPl1xgU",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "In Motion",
    "movie": "The Social Network",
    "composer": "Trent Reznor and Atticus Ross",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "50CgC2wKmbWm4WLQKY87oP",
    "artist": "Trent Reznor and Atticus Ross",
    "sourceKind": "screen"
  },
  {
    "title": "The Batman Theme",
    "movie": "Batman",
    "composer": "Danny Elfman",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "50csT5Qb2qOF7lHdDQ1Sbx",
    "artist": "Danny Elfman",
    "sourceKind": "screen"
  },
  {
    "title": "The Name's Bond... James Bond (From \"Casino Royale\" Soundtrack)",
    "movie": "Casino Royale",
    "composer": "David Arnold",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "5nZVdhUh4Oz9LMQyneMpD5",
    "artist": "David Arnold",
    "sourceKind": "screen"
  },
  {
    "title": "Duck Shoot",
    "movie": "The Crown",
    "composer": "Rupert Gregson-Williams",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "3FqqhdU8egriKmnpfuXKE0",
    "artist": "Rupert Gregson-Williams",
    "sourceKind": "screen"
  },
  {
    "title": "Koyaanisqatsi",
    "movie": "Koyaanisqatsi",
    "composer": "Philip Glass",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "7kz5wYuP7kULlvZ9xfsI59",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "Invincible",
    "movie": "Invincible",
    "composer": "John Paesano",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "6WQJBaBfM1Ow66RIlc43SK",
    "artist": "John Paesano",
    "sourceKind": "screen"
  },
  {
    "title": "Overture - From \"TRON: Legacy\"/Score",
    "movie": "TRON: Legacy",
    "composer": "Daft Punk",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "3vYg8WcDdRyiHfOpfjqlTa",
    "artist": "Daft Punk",
    "sourceKind": "screen"
  },
  {
    "title": "The Son of Flynn - From \"TRON: Legacy\"/Score",
    "movie": "TRON: Legacy",
    "composer": "Daft Punk",
    "moods": [
      "Hopeful"
    ],
    "spotifyTrackId": "1xPec5BN0Zxv77zrWKq43S",
    "artist": "Daft Punk",
    "sourceKind": "screen"
  },
  {
    "title": "Prophecies",
    "movie": "Koyaanisqatsi",
    "composer": "Philip Glass",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "2CJkP8o9kR2ICp80k27KnO",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "Life (From \"Prometheus\" Soundtrack)",
    "movie": "Prometheus",
    "composer": "Harry Gregson-Williams",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "3Y4l9bwg4IXJPq2WYsXeNB",
    "artist": "Marc Streitenfeld, Ben Foster, Metro Voices, The Bach Choir, Apollo Voices",
    "sourceKind": "screen"
  },
  {
    "title": "Bunsen Burner",
    "movie": "Ex Machina",
    "composer": "CUTS",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "1IKnkAtTKion90wF8yxSgS",
    "artist": "CUTS",
    "sourceKind": "screen"
  },
  {
    "title": "Tick Of The Clock (Film Edit)",
    "movie": "Drive",
    "composer": "Chromatics",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "2JoAbvKBwp2OlkiiANRBc5",
    "artist": "Chromatics",
    "sourceKind": "screen"
  },
  {
    "title": "Lower Your Eyelids To Die With the Sun",
    "movie": "Donkey Punch",
    "composer": "M83",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "5WMnCJcI1CGG33Uhn2tjMc",
    "artist": "M83",
    "sourceKind": "screen"
  },
  {
    "title": "God Moving over the Face of the Waters - Heat Mix",
    "movie": "Heat",
    "composer": "Moby",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "6yTFXpVR0rF4C5GzS6X8Bu",
    "artist": "Moby",
    "sourceKind": "screen"
  },
  {
    "title": "Medulla Oblongata",
    "movie": "Fight Club",
    "composer": "The Dust Brothers",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "6eSXLPj6j65ijz2VWUHiMB",
    "artist": "The Dust Brothers",
    "sourceKind": "screen"
  },
  {
    "title": "Clubbed to Death - from \"The Matrix\"",
    "movie": "The Matrix",
    "composer": "Rob Dougan",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "5r23RSo3x7fK2qdWfMTfFd",
    "artist": "Robert D.",
    "sourceKind": "screen"
  },
  {
    "title": "Duel of the Fates",
    "movie": "Star Wars: The Phantom Menace",
    "composer": "John Williams",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "4K8yiIFLmDABCiSNRqqkP1",
    "artist": "John Williams, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Misirlou",
    "movie": "Pulp Fiction",
    "composer": "Traditional",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "1ZZ45sLJAeOMpmW807hIm8",
    "artist": "Dick Dale",
    "sourceKind": "screen"
  },
  {
    "title": "The Ecstasy of Gold - L'Estasi Dell'oro",
    "movie": "The Good, the Bad and the Ugly",
    "composer": "Ennio Morricone",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "6m4HWTYMRSJkaUuvXTaNmE",
    "artist": "Ennio Morricone, Edda Dell'Orso",
    "sourceKind": "screen"
  },
  {
    "title": "Theme From Schindler's List",
    "movie": "Schindler's List",
    "composer": "John Williams",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "42gZM6AQ9BDMaTyTmMDVlN",
    "artist": "John Williams, Itzhak Perlman, Boston Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Blade Runner Blues",
    "movie": "Blade Runner",
    "composer": "Vangelis",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "575blCgesVtCu0HEYaIcas",
    "artist": "Vangelis",
    "sourceKind": "screen"
  },
  {
    "title": "Promentory",
    "movie": "The Last of the Mohicans",
    "composer": "Trevor Jones",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "0NA8uE9ctlsQYeiyGKN5LO",
    "artist": "Trevor Jones",
    "sourceKind": "screen"
  },
  {
    "title": "Sunshine (Adagio in D Minor)",
    "movie": "Sunshine",
    "composer": "John Murphy",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "50ExtKr8j9cHTY3OEw282G",
    "artist": "John Murphy",
    "sourceKind": "screen"
  },
  {
    "title": "Chevaliers De Sangreal - From The Da Vinci Code Original Motion Picture Soundtrack",
    "movie": "The Da Vinci Code",
    "composer": "Hans Zimmer",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "64q5EfFKR9hYJ1FHqSClxe",
    "artist": "Hans Zimmer, Richard Harvey",
    "sourceKind": "screen"
  },
  {
    "title": "Tears in Rain",
    "movie": "Blade Runner",
    "composer": "Vangelis",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "2LxEIWrZkzfc55c3rk05DH",
    "artist": "Vangelis",
    "sourceKind": "screen"
  },
  {
    "title": "Suite Punta Del Este (From \"12 Monkeys\")",
    "movie": "12 Monkeys",
    "composer": "Astor Piazzolla",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "0OqhU4NnDuRKykUybE2f0a",
    "artist": "L'Orchestre d'Academie",
    "sourceKind": "screen"
  },
  {
    "title": "Dead Souls",
    "movie": "The Crow",
    "composer": "Nine Inch Nails",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "12s8P9IFXjJWwVnX7u26ca",
    "artist": "Nine Inch Nails",
    "sourceKind": "screen"
  },
  {
    "title": "A Dark Knight",
    "movie": "The Dark Knight",
    "composer": "Hans Zimmer and James Newton Howard",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "5QFdOfeQlX8gp7ick31XRG",
    "artist": "Hans Zimmer, James Newton Howard",
    "sourceKind": "screen"
  },
  {
    "title": "Run Forrest Run (From \"Forrest Gump\" Score)",
    "movie": "Forrest Gump",
    "composer": "Alan Silvestri",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "4nRDuNRzKaEgBzHSLLlsG8",
    "artist": "Alan Silvestri",
    "sourceKind": "screen"
  },
  {
    "title": "Your Father Would Be Proud",
    "movie": "Rogue One: A Star Wars Story",
    "composer": "Michael Giacchino",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "7FFvU6Jr6sRdbP36UFBwim",
    "artist": "Michael Giacchino",
    "sourceKind": "screen"
  },
  {
    "title": "The Godfather Waltz (Main Title)",
    "movie": "The Godfather",
    "composer": "Nino Rota",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "7C7VLxXI4bX0JWzWVBRaTH",
    "artist": "Nino Rota, Carlo Savina",
    "sourceKind": "screen"
  },
  {
    "title": "Suite from Forrest Gump",
    "movie": "Forrest Gump",
    "composer": "Alan Silvestri",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "435vx38BVoUIqSG1VfoJOh",
    "artist": "Alan Silvestri",
    "sourceKind": "screen"
  },
  {
    "title": "Stranger Things",
    "movie": "Stranger Things",
    "composer": "Kyle Dixon & Michael Stein",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "0kwuKfWntoGh0EWyYb7Mpf",
    "artist": "Kyle Dixon & Michael Stein",
    "sourceKind": "screen"
  },
  {
    "title": "Who Wants To Live Forever - Stranger Things Remix",
    "movie": "Stranger Things",
    "composer": "Brian May",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "6PX4PvshYDB0ZFtdlnoywI",
    "artist": "Queen",
    "sourceKind": "screen"
  },
  {
    "title": "Where We're Going",
    "movie": "Interstellar",
    "composer": "Hans Zimmer",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "7e41gTSV9fKdsDqOgS47Wg",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Teens",
    "movie": "Stranger Things",
    "composer": "Kyle Dixon & Michael Stein",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "206TnJYAbYb6uFvFoPll0V",
    "artist": "Kyle Dixon & Michael Stein",
    "sourceKind": "screen"
  },
  {
    "title": "Cloud Atlas Finale",
    "movie": "Cloud Atlas",
    "composer": "Tom Tykwer, Johnny Klimek and Reinhold Heil",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "2meHammEXgurFUfuH9eZ4t",
    "artist": "Tom Tykwer, Johnny Klimek, Reinhold Heil, MDR Rundfunkchor, MDR Leipzig Radio Symphony Orchestra, Kristjan Järvi",
    "sourceKind": "screen"
  },
  {
    "title": "Jack Sparrow",
    "movie": "Pirates of the Caribbean: Dead Man's Chest",
    "composer": "Hans Zimmer",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "2PN6TyqjtzffLkLhB4dgEC",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "The Leftovers (Main Title Theme)",
    "movie": "The Leftovers",
    "composer": "Max Richter",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "1uAgKduGLihtZ2cb0mz9lY",
    "artist": "Max Richter",
    "sourceKind": "screen"
  },
  {
    "title": "Molossus",
    "movie": "Batman Begins",
    "composer": "Hans Zimmer and James Newton Howard",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "1N7LRc9YuyMjWKEkrmlogM",
    "artist": "James Newton Howard, Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "All Boundaries Are Conventions",
    "movie": "Cloud Atlas",
    "composer": "Tom Tykwer, Johnny Klimek and Reinhold Heil",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "10PPDm27IWJwcajvuC2ksh",
    "artist": "Tom Tykwer, Johnny Klimek, Reinhold Heil, MDR Rundfunkchor, MDR Leipzig Radio Symphony Orchestra, Kristjan Järvi",
    "sourceKind": "screen"
  },
  {
    "title": "Now We Are Free",
    "movie": "Gladiator",
    "composer": "Hans Zimmer, Klaus Badelt and Lisa Gerrard",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "11IXRdEjiH0KL8nh4G1j7d",
    "artist": "Hans Zimmer, Klaus Badelt, Lisa Gerrard, Gavin Greenaway",
    "sourceKind": "screen"
  },
  {
    "title": "La valse d'Amélie",
    "movie": "Amélie",
    "composer": "Yann Tiersen",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "7MIN37CiVP1lVjqKNmLMWk",
    "artist": "Yann Tiersen",
    "sourceKind": "screen"
  },
  {
    "title": "Fly",
    "movie": "The Intouchables",
    "composer": "Ludovico Einaudi",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "4yLSpYlcO0jPPLTa3nW8zN",
    "artist": "Ludovico Einaudi",
    "sourceKind": "screen"
  },
  {
    "title": "Somewhere In My Memory - from 'Home Alone'",
    "movie": "Home Alone",
    "composer": "John Williams",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "6GHpGH1c670vptD19Mvi7A",
    "artist": "Elliott Jack Sansom",
    "sourceKind": "screen"
  },
  {
    "title": "The Night King",
    "movie": "Game of Thrones",
    "composer": "Ramin Djawadi",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "1aDklx1GaBqHFowCzz63wU",
    "artist": "Ramin Djawadi",
    "sourceKind": "screen"
  },
  {
    "title": "Divenire",
    "movie": "",
    "composer": "Ludovico Einaudi",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "39H9bPCzk6wowylEGgDCNC",
    "artist": "Ludovico Einaudi, Robert Ziegler, Royal Philharmonic Orchestra",
    "sourceKind": "cinematic"
  },
  {
    "title": "Old Souls",
    "movie": "Inception",
    "composer": "Hans Zimmer",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "3maMYEbpgp1ttMONc8Wjyr",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Bride of Deluxe",
    "movie": "Drive",
    "composer": "Cliff Martinez",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "4nWU1T1gABoMTL02V4H1Hu",
    "artist": "Cliff Martinez",
    "sourceKind": "screen"
  },
  {
    "title": "The Avengers",
    "movie": "The Avengers",
    "composer": "Alan Silvestri",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "5SXsXjVJCWeJuf7FHvgBYR",
    "artist": "Alan Silvestri",
    "sourceKind": "screen"
  },
  {
    "title": "The bioluminescence of the night",
    "movie": "Avatar",
    "composer": "James Horner",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "7mJNJKQ1eZFKMmJoaqyw55",
    "artist": "James Horner",
    "sourceKind": "screen"
  },
  {
    "title": "Drink Up Me Hearties Yo Ho",
    "movie": "Pirates of the Caribbean: At World's End",
    "composer": "Hans Zimmer",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "0HewdQ1l9bckQXPfIO3CYH",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Zorro's Theme - Instrumental",
    "movie": "The Mask of Zorro",
    "composer": "James Horner",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "0KKQPz1ZGxT5SIVDPplAB6",
    "artist": "James Horner",
    "sourceKind": "screen"
  },
  {
    "title": "For the World - (From \"Hero\" Soundtrack)",
    "movie": "Hero",
    "composer": "Tan Dun",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "5U2eLcIC0k1gHAnlJCLqai",
    "artist": "Tan Dun, Itzhak Perlman, Ancient Rao Ensemble of Changsha Museum, China Philharmonic Orchestra, China Philharmonic Chorus",
    "sourceKind": "screen"
  },
  {
    "title": "The Poet Acts",
    "movie": "The Hours",
    "composer": "Philip Glass",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "0XiMoe7Dh3CcF5sYNWIwYR",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "Morning Passages",
    "movie": "The Hours",
    "composer": "Philip Glass",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "5U7vahMkL41gueMDNtoLhp",
    "artist": "Philip Glass",
    "sourceKind": "screen"
  },
  {
    "title": "Whisper Of A Thrill",
    "movie": "Meet Joe Black",
    "composer": "Thomas Newman",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "7KGPlP1RyvOaq9Zl9jlBMA",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Epilogue",
    "movie": "La La Land",
    "composer": "Justin Hurwitz",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "762K1h8yVV5IgAVuEMpqfZ",
    "artist": "Justin Hurwitz",
    "sourceKind": "screen"
  },
  {
    "title": "Papa",
    "movie": "Stranger Things",
    "composer": "Kyle Dixon & Michael Stein",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "2Uq1FdVqGD5wJJtHnNPal8",
    "artist": "Kyle Dixon & Michael Stein",
    "sourceKind": "screen"
  },
  {
    "title": "Unbreakable",
    "movie": "Unbreakable",
    "composer": "James Newton Howard",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "0B1a7gUJU5DBNptRszSElA",
    "artist": "James Newton Howard",
    "sourceKind": "screen"
  },
  {
    "title": "Lights Out",
    "movie": "Stranger Things",
    "composer": "Kyle Dixon & Michael Stein",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "6eXtNB8pyW0q7oPLoJHDe6",
    "artist": "Kyle Dixon & Michael Stein",
    "sourceKind": "screen"
  },
  {
    "title": "For The Love Of A Princess",
    "movie": "Braveheart",
    "composer": "James Horner",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "22yxHt6UqZpH7tP6W4PooI",
    "artist": "James Horner, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Wishing",
    "movie": "",
    "composer": "Alexis Ffrench",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "2DCB7vBKleDUerpJErGyr2",
    "artist": "Alexis Ffrench",
    "sourceKind": "cinematic"
  },
  {
    "title": "Reborn - (From \"Hereditary\" Soundtrack)",
    "movie": "Hereditary",
    "composer": "Colin Stetson",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "6pDzUazSIrRhViOqiMMraX",
    "artist": "Colin Stetson",
    "sourceKind": "screen"
  },
  {
    "title": "Bullwinkle, Pt. II",
    "movie": "Pulp Fiction",
    "composer": "Dennis Rose and Ernest Furrow",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "5Hn7uZqDarw5VTNX1XluV3",
    "artist": "The Centurians",
    "sourceKind": "screen"
  },
  {
    "title": "Love On A Real Train - From 'Risky Business' Original Motion Picture Soundtrack",
    "movie": "Risky Business",
    "composer": "Tangerine Dream",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "0DYCw5AZIX3S11QQUiPiqN",
    "artist": "Tangerine Dream",
    "sourceKind": "screen"
  },
  {
    "title": "The Trio - 2004 Remaster",
    "movie": "The Good, the Bad and the Ugly",
    "composer": "Ennio Morricone",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "6tGtkJtXZytZhugipYJTCj",
    "artist": "Ennio Morricone",
    "sourceKind": "screen"
  },
  {
    "title": "A Real Hero",
    "movie": "Drive",
    "composer": "David Grellier, Austin Garrick and Bronwyn Griffin",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "1AP2IcI8jxP07wSjrcWwxJ",
    "artist": "College, Electric Youth",
    "sourceKind": "screen"
  },
  {
    "title": "Ice Dance",
    "movie": "Edward Scissorhands",
    "composer": "Danny Elfman",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "6HH8ZoDIe5qw8EYTTHVZh7",
    "artist": "Danny Elfman",
    "sourceKind": "screen"
  },
  {
    "title": "Dreams Are Dangerous",
    "movie": "Coraline",
    "composer": "Bruno Coulais",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "5719SLFumc4K0qPA9l7xI6",
    "artist": "Bruno Coulais, Hélène Breschand",
    "sourceKind": "screen"
  },
  {
    "title": "HANA-BI",
    "movie": "Hana-bi",
    "composer": "Joe Hisaishi",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "7E5oBRxqis4p2kNxwnKDm3",
    "artist": "Joe Hisaishi",
    "sourceKind": "screen"
  },
  {
    "title": "A Place Like This",
    "movie": "Miss Peregrine's Home for Peculiar Children",
    "composer": "Mike Higham and Matthew Margeson",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "6DtABbca9XjDJBT7DMU0va",
    "artist": "Mike Higham, Matthew Margeson",
    "sourceKind": "screen"
  },
  {
    "title": "Mia & Sebastian’s Theme",
    "movie": "La La Land",
    "composer": "Justin Hurwitz",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1Vk4yRsz0iBzDiZEoFMQyv",
    "artist": "Justin Hurwitz",
    "sourceKind": "screen"
  },
  {
    "title": "A Model of the Universe",
    "movie": "The Theory of Everything",
    "composer": "Jóhann Jóhannsson",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "5ay0cvjtVAbMLOe8gTadFh",
    "artist": "Jóhann Jóhannsson",
    "sourceKind": "screen"
  },
  {
    "title": "To the Stars",
    "movie": "Ad Astra",
    "composer": "Max Richter",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "03BoaviXTqX4f3cTjrXPKb",
    "artist": "Max Richter",
    "sourceKind": "screen"
  },
  {
    "title": "Outlands - From \"TRON: Legacy\"/Score",
    "movie": "TRON: Legacy",
    "composer": "Daft Punk",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "1YCO0AUl7FJyY0UsDIWUVo",
    "artist": "Daft Punk",
    "sourceKind": "screen"
  },
  {
    "title": "O Statečném Kováři",
    "movie": "O statečném kováři",
    "composer": "Petr Ulrych",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "39IHeDSoOBgvzNTBi2bI3v",
    "artist": "Petr Ulrych, Hana Ulrychova",
    "sourceKind": "screen"
  },
  {
    "title": "The Streets of Belgrade",
    "movie": "",
    "composer": "Infinity Ripple",
    "moods": [
      "Calm"
    ],
    "spotifyTrackId": "57zYO8q3f19ksGdHcCFpk9",
    "artist": "Infinity Ripple",
    "sourceKind": "cinematic"
  },
  {
    "title": "Sextant",
    "movie": "First Man",
    "composer": "Justin Hurwitz",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "0zEpypbhNaiQU5tCpS1yY6",
    "artist": "Justin Hurwitz",
    "sourceKind": "screen"
  },
  {
    "title": "Petula",
    "movie": "",
    "composer": "Shida Shahabi",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "2mahnrN0Rg9EvmRYYilPZp",
    "artist": "Shida Shahabi",
    "sourceKind": "cinematic"
  },
  {
    "title": "Prologue",
    "movie": "",
    "composer": "Evgeny Grinko",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1W62KtrNpX64AxTMqo70Bl",
    "artist": "Evgeny Grinko",
    "sourceKind": "cinematic"
  },
  {
    "title": "Unswear Words and Undo Deeds",
    "movie": "",
    "composer": "Samuel Organ",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "7yq1D3jwpbsMsJEwwIDDGB",
    "artist": "Samuel Organ",
    "sourceKind": "cinematic"
  },
  {
    "title": "hope to see you again",
    "movie": "",
    "composer": "Antent",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "3vfYc2JwOEhV8Rr1RxBlGu",
    "artist": "Antent",
    "sourceKind": "cinematic"
  },
  {
    "title": "Reflexion",
    "movie": "",
    "composer": "Sufjan Stevens",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "7bs7ehVQuzsS67jh91KpSn",
    "artist": "Sufjan Stevens, Timo Andres, Conor Hanick",
    "sourceKind": "stage",
    "sourceWork": "Reflections"
  },
  {
    "title": "La Valse d'Amélie",
    "movie": "Amélie",
    "composer": "Yann Tiersen",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "2ORjAwaPylIfd3o5U4bQ8B",
    "artist": "Invadable Harmony",
    "sourceKind": "screen"
  },
  {
    "title": "New Home",
    "movie": "",
    "composer": "Austin Farwell",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "707BRCe5feUySwv7141QeA",
    "artist": "Austin Farwell",
    "sourceKind": "cinematic"
  },
  {
    "title": "Dreamland",
    "movie": "",
    "composer": "Robert Gromotka",
    "moods": [
      "Calm"
    ],
    "spotifyTrackId": "5UreKbsH9dpfxDB2m6D3Ho",
    "artist": "Robert Gromotka",
    "sourceKind": "cinematic"
  },
  {
    "title": "Home",
    "movie": "",
    "composer": "Dustin O'Halloran",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "6kHz1lIZbM38G2F99viwlX",
    "artist": "Dustin O'Halloran",
    "sourceKind": "cinematic"
  },
  {
    "title": "Bluebird",
    "movie": "",
    "composer": "Alexis Ffrench",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "1dWxSS2a93X4XVfs1mSYkB",
    "artist": "Alexis Ffrench",
    "sourceKind": "cinematic"
  },
  {
    "title": "My Love, My Love",
    "movie": "",
    "composer": "Million Eyes",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "3RbYwDYmdh71GfEYUtDzEx",
    "artist": "Million Eyes",
    "sourceKind": "cinematic"
  },
  {
    "title": "Quarantine",
    "movie": "First Man",
    "composer": "Justin Hurwitz",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "3c1nWxMzw76sU66l3VN9rL",
    "artist": "Justin Hurwitz",
    "sourceKind": "screen"
  },
  {
    "title": "rumination",
    "movie": "",
    "composer": "BAANDIT!",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "07ji8gwXu6NRAJvcb500hx",
    "artist": "BAANDIT!",
    "sourceKind": "cinematic"
  },
  {
    "title": "Solar Sailer - From \"TRON: Legacy\"/Score",
    "movie": "TRON: Legacy",
    "composer": "Daft Punk",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "0Jc2SfIHv63JNsUZpunh54",
    "artist": "Daft Punk",
    "sourceKind": "screen"
  },
  {
    "title": "Arrival to Earth",
    "movie": "Transformers",
    "composer": "Steve Jablonsky",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "4u4VElxO7JM4IR4jR4TL1s",
    "artist": "Steve Jablonsky",
    "sourceKind": "screen"
  },
  {
    "title": "Main Title",
    "movie": "Game of Thrones",
    "composer": "Ramin Djawadi",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "2q6fxAvSpqXR4jx9Ne7RGz",
    "artist": "Ramin Djawadi",
    "sourceKind": "screen"
  },
  {
    "title": "Adagio For TRON - From \"TRON: Legacy\"/Score",
    "movie": "TRON: Legacy",
    "composer": "Daft Punk",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "0ghtKRiQjRVAwK0syn43HA",
    "artist": "Daft Punk",
    "sourceKind": "screen"
  },
  {
    "title": "Rock Island, 1931",
    "movie": "Road to Perdition",
    "composer": "Thomas Newman",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "0ahHYr4FL6eJz8ttz1T8PB",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Freedom / The Execution Bannockburn",
    "movie": "Braveheart",
    "composer": "James Horner",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "1IlqCS2hDTOoG0ntlcWxgV",
    "artist": "James Horner, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Gravity",
    "movie": "Gravity",
    "composer": "Steven Price",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "2mFea4DOhY3iShay4BQ0se",
    "artist": "Steven Price",
    "sourceKind": "screen"
  },
  {
    "title": "Science and Religion (From \"Angels & Demons\" Soundtrack)",
    "movie": "Angels & Demons",
    "composer": "Hans Zimmer",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "6vOrkaeqjWjydDirSOJZEn",
    "artist": "Hans Zimmer, Joshua Bell, Nick Glennie-Smith",
    "sourceKind": "screen"
  },
  {
    "title": "Road To Chicago",
    "movie": "Road to Perdition",
    "composer": "Thomas Newman",
    "moods": [
      "Emotional",
      "Hopeful"
    ],
    "spotifyTrackId": "4QtQiocwKbTBFLbKeveLaY",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Defying Gravity - From \"Wicked\" Original Broadway Cast Recording/2003",
    "movie": "",
    "composer": "Stephen Schwartz",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "0yM3VmM8gHEVGViKvAbQkc",
    "artist": "Stephen Schwartz, Kristin Chenoweth, Idina Menzel, Stephen Oremus",
    "sourceKind": "stage",
    "sourceWork": "Wicked"
  },
  {
    "title": "1000mph",
    "movie": "Elemental",
    "composer": "Thomas Newman",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "7CrAG1A81G6LR44nfegQAW",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Vivisteria",
    "movie": "Elemental",
    "composer": "Thomas Newman",
    "moods": [
      "Dark",
      "Emotional"
    ],
    "spotifyTrackId": "0KqkxnPQ2mtIwd8oIPCF6N",
    "artist": "Thomas Newman",
    "sourceKind": "screen"
  },
  {
    "title": "Suite (from \"Clash of the Titans\") - Suite",
    "movie": "Clash of the Titans",
    "composer": "Laurence Rosenthal",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "7nmxapjQNc84ddaIvLuJHo",
    "artist": "Dirk Brossé, Brussels Philharmonic, Laurence Rosenthal",
    "sourceKind": "screen"
  },
  {
    "title": "I'm Forrest... Forrest Gump",
    "movie": "Forrest Gump",
    "composer": "Alan Silvestri",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "1ijrMIqQvZNsnoqGukPzFD",
    "artist": "Alan Silvestri",
    "sourceKind": "screen"
  },
  {
    "title": "He's a Pirate",
    "movie": "Pirates of the Caribbean: The Curse of the Black Pearl",
    "composer": "Hans Zimmer, Klaus Badelt and Geoffrey Zanelli",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "4AD2dterIUjNt1LFNI9Bvi",
    "artist": "Klaus Badelt",
    "sourceKind": "screen"
  },
  {
    "title": "Comptine d'un autre été, l'après-midi",
    "movie": "Amélie",
    "composer": "Yann Tiersen",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "14rZjW3RioG7WesZhYESso",
    "artist": "Yann Tiersen",
    "sourceKind": "screen"
  },
  {
    "title": "A Window to the Past",
    "movie": "Harry Potter and the Prisoner of Azkaban",
    "composer": "John Williams",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1PPTlPJqKuL0fdoTmzwXJy",
    "artist": "John Williams",
    "sourceKind": "screen"
  },
  {
    "title": "The Promise",
    "movie": "The Piano",
    "composer": "Michael Nyman",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "53ann6bENp7BF8uklrzQAp",
    "artist": "Michael Nyman",
    "sourceKind": "screen"
  },
  {
    "title": "Welcome To Jurassic Park",
    "movie": "Jurassic Park",
    "composer": "John Williams",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "7MW1YzseA4CGfrZMBLqQWK",
    "artist": "John Williams",
    "sourceKind": "screen"
  },
  {
    "title": "Tennessee",
    "movie": "Pearl Harbor",
    "composer": "Hans Zimmer",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "2O0UWIMFeMtFR0LJMuIPjJ",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Main Title",
    "movie": "Braveheart",
    "composer": "James Horner",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "4P1sbofnneFeEEASTFMEGl",
    "artist": "James Horner",
    "sourceKind": "screen"
  },
  {
    "title": "Star Trek - The Motion Picture: Main Title",
    "movie": "Star Trek: The Motion Picture",
    "composer": "Jerry Goldsmith",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "43B5NwirruWiXQi5V1LaOd",
    "artist": "Jerry Goldsmith, Boston Pops Orchestra, John Williams",
    "sourceKind": "screen"
  },
  {
    "title": "Herald of the Change",
    "movie": "Dune",
    "composer": "Hans Zimmer",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "4eYtg015W15Ik5dUGzFXje",
    "artist": "Hans Zimmer",
    "sourceKind": "screen"
  },
  {
    "title": "Once upon a time in America (Deborah's Theme) - From \"Once upon a time in America\"",
    "movie": "Once Upon a Time in America",
    "composer": "Ennio Morricone",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "36ibflVOLrLTvFdtdeKbCd",
    "artist": "Ennio Morricone",
    "sourceKind": "screen"
  },
  {
    "title": "Of the undiscovered country - From The Original Motion Picture \"Hamnet\"",
    "movie": "Hamnet",
    "composer": "Max Richter",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "5psjdB5UIHuDvfZqxjRIGb",
    "artist": "Max Richter",
    "sourceKind": "screen"
  },
  {
    "title": "The Heart Asks Pleasure First",
    "movie": "The Piano",
    "composer": "Michael Nyman",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "4RW7EZi7SHSLRwvn1Q8Mqj",
    "artist": "Michael Nyman",
    "sourceKind": "screen"
  },
  {
    "title": "Main Title",
    "movie": "Alien",
    "composer": "Jerry Goldsmith",
    "moods": [
      "Dark"
    ],
    "spotifyTrackId": "4Rhue1CTPr3n1P3Zs0jPwU",
    "artist": "Jerry Goldsmith",
    "sourceKind": "screen"
  },
  {
    "title": "One Summer Day",
    "movie": "Spirited Away",
    "composer": "Joe Hisaishi",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "3gFQOMoUwlR6aUZj81gCzu",
    "artist": "Joe Hisaishi",
    "sourceKind": "screen"
  },
  {
    "title": "De Ushuaia a La Quiaca - 2024 Remaster",
    "movie": "The Motorcycle Diaries",
    "composer": "Gustavo Santaolalla",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "4vSbZNwBpZHYAyokxVme7J",
    "artist": "Gustavo Santaolalla",
    "sourceKind": "screen"
  },
  {
    "title": "The John Dunbar Theme (From \"Dance with Wolves\" Soundtrack)",
    "movie": "Dances with Wolves",
    "composer": "John Barry",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "1ghqlcFUP85h1Gxn4Oa2Kt",
    "artist": "John Barry, Royal Philharmonic Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "The Face Of Pan from \"Hook\"",
    "movie": "Hook",
    "composer": "John Williams",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "6XuS6q2e4J7qSjVjgYqBMt",
    "artist": "John Williams, Boston Pops Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "Toy Planes, Home and Hearth - Chopin Mazurka Opus 17, No. 4",
    "movie": "Empire of the Sun",
    "composer": "Frédéric Chopin and John Williams",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "0Z5xSqZwwmRQKiOaeowECC",
    "artist": "John Williams",
    "sourceKind": "screen"
  },
  {
    "title": "The Dialogue From \"Close Encounters Of The Third Kind\"",
    "movie": "Close Encounters of the Third Kind",
    "composer": "John Williams",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "6EAdJg83kqaIiLhbtwt7J9",
    "artist": "John Williams, Boston Pops Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "This Is the Way",
    "movie": "Star Wars: The Mandalorian and Grogu",
    "composer": "Ludwig Göransson",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "1GhSnqnrFhb5GnSCvjv5Fw",
    "artist": "Ludwig Göransson",
    "sourceKind": "screen"
  },
  {
    "title": "Balcony Scene - From \"Romeo & Juliet\"",
    "movie": "Romeo + Juliet",
    "composer": "Marius de Vries, Paul Hooper, Craig Armstrong, Tim Atack and Desiree Annette Weekes",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "1y3JEsvsON8BL26g834Fbj",
    "artist": "Marius de Vries, Paul Hooper, Craig Armstrong, Tim Atack, Desiree Annette Weekes, Czech National Symphony Orchestra, Paul Bateman",
    "sourceKind": "screen"
  },
  {
    "title": "Through The Window",
    "movie": "Cocoon",
    "composer": "James Horner",
    "moods": [
      "Emotional"
    ],
    "spotifyTrackId": "2lEhX7L7dsw8iHyrJGiEc5",
    "artist": "James Horner",
    "sourceKind": "screen"
  },
  {
    "title": "The Pseudopod",
    "movie": "The Abyss",
    "composer": "Alan Silvestri",
    "moods": [
      "Calm",
      "Hopeful"
    ],
    "spotifyTrackId": "2CPEd241AVjc76sXQzPRy0",
    "artist": "Alan Silvestri",
    "sourceKind": "screen"
  },
  {
    "title": "新・仁義なき戦いのテーマ",
    "movie": "New Battles Without Honor and Humanity",
    "composer": "HOTEI",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "77u21r20AEsThKcf69lsUx",
    "artist": "HOTEI",
    "sourceKind": "screen"
  },
  {
    "title": "The Terminator Theme (Extended Version)",
    "movie": "The Terminator",
    "composer": "Brad Fiedel",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "4YrVtcY2gXTqJzRitYOLwH",
    "artist": "Brad Fiedel",
    "sourceKind": "screen"
  },
  {
    "title": "The Mandalorian and Grogu",
    "movie": "Star Wars: The Mandalorian and Grogu",
    "composer": "Ludwig Göransson",
    "moods": [
      "Epic",
      "Emotional"
    ],
    "spotifyTrackId": "2soMoQzD2HlsVmys7Se3Pq",
    "artist": "Ludwig Göransson",
    "sourceKind": "screen"
  },
  {
    "title": "Love Theme From \"The Godfather\"",
    "movie": "The Godfather",
    "composer": "Nino Rota",
    "moods": [
      "Calm",
      "Emotional"
    ],
    "spotifyTrackId": "39zu6JGd6tvRNsqyK78RLk",
    "artist": "Nino Rota, Carlo Savina",
    "sourceKind": "screen"
  },
  {
    "title": "The Good, The Bad And The Ugly - 2004 Remaster",
    "movie": "The Good, the Bad and the Ugly",
    "composer": "Ennio Morricone",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "1JSIWsJfxOji0FrxFcxdCK",
    "artist": "Ennio Morricone",
    "sourceKind": "screen"
  },
  {
    "title": "Star Trek Main Theme",
    "movie": "Star Trek",
    "composer": "Michael Giacchino",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "6fVX8mF9ZqS1V8G2ZFCbLQ",
    "artist": "Michael Giacchino",
    "sourceKind": "screen"
  },
  {
    "title": "Mission: Impossible Theme",
    "movie": "Mission: Impossible",
    "composer": "Lalo Schifrin",
    "moods": [
      "Epic"
    ],
    "spotifyTrackId": "1FL7eUG80aeUeyMO2N4btN",
    "artist": "Michael Giacchino",
    "sourceKind": "screen"
  },
  {
    "title": "Star Wars (Main Theme)",
    "movie": "Star Wars: A New Hope",
    "composer": "John Williams",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "0XCPLJ6fczJ0QErkAOICy5",
    "artist": "John Williams, London Symphony Orchestra",
    "sourceKind": "screen"
  },
  {
    "title": "The Bridge of Khazad Dum",
    "movie": "The Lord of the Rings: The Fellowship of the Ring",
    "composer": "Howard Shore",
    "moods": [
      "Dark",
      "Epic"
    ],
    "spotifyTrackId": "6HYCOHzY2xR4W2dOokH3ed",
    "artist": "Howard Shore",
    "sourceKind": "screen"
  },
  {
    "title": "Gonna Fly Now - Theme From \"Rocky\"",
    "movie": "Rocky",
    "composer": "Bill Conti",
    "moods": [
      "Epic",
      "Hopeful"
    ],
    "spotifyTrackId": "7iXYRR70wewzVYzWScm99j",
    "artist": "Bill Conti",
    "sourceKind": "screen"
  }
];
