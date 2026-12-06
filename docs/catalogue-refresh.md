# Catalogue refresh — 239 selected recordings

This refresh supersedes the old 100-track target. All mood assignments were approved in the catalogue review. The exact Spotify recording ID is the matching key.

## Application behavior

- Explore returns only selected Spotify IDs, in the supplied playlist order, with its existing mood filter and CORS behavior.
- The detail route is unchanged; retired recordings remain available to existing Favorites and playlists.
- Seeding updates exact Spotify matches without replacing MongoDB IDs. Legacy title/movie/composer matching applies only when no Spotify ID is stored.
- Different nonempty Spotify IDs are never merged just because their titles match.
- Ambiguous matches return 409 before any seed writes. Other database errors may leave partial progress; rerunning reconciles it. Run one seed request at a time.
- Seeding remains blocked in production. This development migration route has no added authentication.
- Composer and recording artist are separate fields. Empty movie values are intentional for standalone music and stage-only works.
- Source kinds are screen, cinematic and stage. A screen association does not establish that a Spotify master is the exact audio used in the film.

## Verification

Eight standalone Node tests passed for selection integrity, approved mood spot checks, idempotence, reference preservation, legacy matching, alternate recordings and conflicts. The full Next.js/Mongoose/Vitest suite and TypeScript/lint checks must run in the real repository; its dependencies and test setup were not supplied here.

The old duration totals do not apply to this selection. Duration coverage has not been recalculated. The refreshed selection uses Epic, Calm, Dark, Emotional and Hopeful; no track was assigned Romantic in the approved review. An existing Romantic filter will consequently return no selected tracks.

## Recording notes

- Women of Ireland (Mná na hÉireann) (`0SXVUpiDqEojQ5EdPm7kuO`): Alternate performance of a composition associated with Barry Lyndon; not asserted to be the film recording.
- Invincible Main Theme (From "Invincible") (`5AsR407vBbMxJJnYiTI3Zo`): Geek Music performance; John Paesano is the composer, not the credited recording artist.
- On the Nature of Daylight (`56oReVXIfUO9xkX7pHmEU0`): Pre-existing composition used in Arrival; the exact film master is not established.
- The Armed Man - A Mass For Peace: XII. Benedictus (`54ujv10if5MAi8z2pPNfRV`): Concert work from The Armed Man: A Mass for Peace; no screen association assigned.
- End Credits (`1bOYJUjIOkxEHeXBMPsEod`): End Credits from Braveheart; composer/album confirmed by Universal Music and Apple Music Classical.
- Love Theme - From "Cinema Paradiso" (`0MkrZdDXIaXB7JPgjlNrmd`): Composition credit distinguishes Andrea and Ennio Morricone from the orchestra performing it.
- Adagio for Strings, Op. 11 (`1kFjf2t7doDyI9OnFepWzf`): Bernstein/New York Philharmonic performance of Barber; composition associated with Platoon, not the film performance.
- Life (From "Prometheus" Soundtrack) (`3Y4l9bwg4IXJPq2WYsXeNB`): Harry Gregson-Williams is the track composer; Spotify lists Marc Streitenfeld and ensemble/conductor credits as artists.
- Lower Your Eyelids To Die With the Sun (`5WMnCJcI1CGG33Uhn2tjMc`): Appears on Donkey Punch soundtrack; not described as an original score.
- Clubbed to Death - from "The Matrix" (`5r23RSo3x7fK2qdWfMTfFd`): Selected Robert D. recording retained; not labelled as the Rob Dougan soundtrack master.
- Misirlou (`1ZZ45sLJAeOMpmW807hIm8`): Traditional melody; Dick Dale is the selected recording artist.
- Suite Punta Del Este (From "12 Monkeys") (`0OqhU4NnDuRKykUybE2f0a`): Selected L'Orchestre d'Academie performance retained; not labelled as the original soundtrack master.
- Who Wants To Live Forever - Stranger Things Remix (`6PX4PvshYDB0ZFtdlnoywI`): Stranger Things remix; not an original Kyle Dixon/Michael Stein score cue.
- Somewhere In My Memory - from 'Home Alone' (`6GHpGH1c670vptD19Mvi7A`): Piano performance by Elliott Jack Sansom; John Williams is composer.
- Divenire (`39H9bPCzk6wowylEGgDCNC`): No verified screen association assigned to this selected recording.
- A Real Hero (`1AP2IcI8jxP07wSjrcWwxJ`): Drive production notes credit David Grellier, Austin Garrick and Bronwyn Griffin as writers.
- To the Stars (`03BoaviXTqX4f3cTjrXPKb`): To the Stars is on the Ad Astra soundtrack, confirmed by Deutsche Grammophon.
- hope to see you again (`3vfYc2JwOEhV8Rr1RxBlGu`): Standalone cinematic classification retained; a filmmaker page also credits its use in Un paseo nocturno.
- Reflexion (`7bs7ehVQuzsS67jh91KpSn`): Ballet score from Reflections, commissioned for Houston Ballet; not a film score.
- La Valse d'Amélie (`2ORjAwaPylIfd3o5U4bQ8B`): Invadable Harmony performance explicitly retained alongside Yann Tiersen version.
- Home (`6kHz1lIZbM38G2F99viwlX`): Standalone cinematic classification; Home is not assumed to be A New Home from Lion.
- Defying Gravity - From "Wicked" Original Broadway Cast Recording/2003 (`0yM3VmM8gHEVGViKvAbQkc`): 2003 original Broadway cast recording, not the Wicked film recording.
- Suite (from "Clash of the Titans") - Suite (`7nmxapjQNc84ddaIvLuJHo`): Orchestral performance credited to Dirk Brossé, Brussels Philharmonic and Laurence Rosenthal.
- Star Trek - The Motion Picture: Main Title (`43B5NwirruWiXQi5V1LaOd`): Boston Pops/John Williams recording, not the original film recording.
- De Ushuaia a La Quiaca - 2024 Remaster (`4vSbZNwBpZHYAyokxVme7J`): 2024 remaster retained, distinct from old catalogue Spotify ID.
- 新・仁義なき戦いのテーマ (`77u21r20AEsThKcf69lsUx`): HOTEI recording; New Battles Without Honor and Humanity association describes the composition.

## Evidence and limits

Titles and recording artists were retrieved from the selected Spotify URLs, except seven unavailable links identified by user screenshots. Composer/work relationships use the supplied old curation records where matched, plus track/album and composition references. Do not treat all new composer fields as independently verified publisher credits. Standalone tracks have no fabricated film association.

Additional references:

- https://music.apple.com/us/song/lower-your-eyelids-to-die-with-the-sun/285691735
- https://sufjanstevens.bandcamp.com/album/reflections
- https://cliffmartinez.bandcamp.com/track/bride-of-deluxe
- https://www.deutschegrammophon.com/en/catalogue/products/ad-astra-soundtrack-m-richter-11617
- https://www.universalmusic.it/popular-music/album/braveheart-original-motion-picture-soundtrack_20012537738/
- https://www.youtube.com/watch?v=OYBC-r3Nj0U
- https://www.fabermusic.com/shop/misty-mountains-from-the-hobbit-an-unexpected-journey-d61652
- https://www.paulkell.com/Production_Notes.pdf
- https://www.focusfeatures.com/video/land-music-video_over-the-pines

## Approved catalogue

| Position | Title | Association / category | Composer | Moods | Spotify ID |
| --- | --- | --- | --- | --- | --- |
| 1 | Cloud Atlas End Title | Cloud Atlas | Tom Tykwer, Johnny Klimek and Reinhold Heil | Epic, Emotional | 1XlDNpwheD8rHtqgtBykbW |
| 2 | John Carter of Mars | John Carter | Michael Giacchino | Epic, Hopeful | 7lmH8dpCC1ni8LhyI6iauT |
| 3 | Planetarium | La La Land | Justin Hurwitz | Emotional, Hopeful | 70RecAVg5QudOXfJs64sM5 |
| 4 | Women of Ireland (Mná na hÉireann) | Barry Lyndon | Seán Ó Riada | Calm, Emotional | 0SXVUpiDqEojQ5EdPm7kuO |
| 5 | River Waltz - From "The Painted Veil" Original Soundtrack | The Painted Veil | Alexandre Desplat | Calm, Emotional | 4ymJo2WLb6jikYZHaZDdL9 |
| 6 | Be Quiet | Standalone cinematic music | Alessandro Costantini | Calm, Emotional | 7jbOt71n1n8Jj9ZLra1Wb5 |
| 7 | Falls | The Mission | Ennio Morricone | Epic, Hopeful | 73DOPGOfWFTdxj8CdW9A6L |
| 8 | Escape from New York | Escape from New York | John Carpenter | Dark | 7BJbIPIr3y2IaKF24JoNSX |
| 9 | Big Country | Minari | Emile Mosseri | Calm, Hopeful | 2FH1R4lNVQQx64VLEPLOhF |
| 10 | Over The Pines | Land | Ben Sollee and Time for Three | Calm, Hopeful | 2gAIy3MuCMOZUejECGPBUa |
| 11 | Any Other Name | American Beauty | Thomas Newman | Calm, Emotional | 33B1XmfncHqnfkrYZIcHbD |
| 12 | Day One (Interstellar Theme) | Interstellar | Hans Zimmer | Emotional, Hopeful | 4WmB04GBqS4xPMYN9dHgBw |
| 13 | Agape | If Beale Street Could Talk | Nicholas Britell | Emotional, Hopeful | 2IvnDjlgH8yy70Nz99UdcJ |
| 14 | Invincible Main Theme (From "Invincible") | Invincible | John Paesano | Epic, Hopeful | 5AsR407vBbMxJJnYiTI3Zo |
| 15 | Infinite Love | Minari | Emile Mosseri | Calm, Emotional | 6SIUbcqmVn4zTVDLeY5mMC |
| 16 | The John Dunbar Theme (From "Dance with Wolves" Soundtrack) | Dances with Wolves | John Barry | Calm, Hopeful | 4NzyM0AAmN2ucaBlTXbQQT |
| 17 | Elisa's Theme - From "The Shape Of Water" Soundtrack | The Shape of Water | Alexandre Desplat | Calm, Emotional | 4o20nbbhchM7WQtkNo09Wj |
| 18 | Merry Christmas Mr. Lawrence - Version for Piano Trio | Merry Christmas, Mr. Lawrence | Ryuichi Sakamoto | Calm, Emotional | 5VuwAhMCz9EMg3RHL1KUEr |
| 19 | Destination Kerity | Eleanor's Secret | Christophe Héral | Calm, Hopeful | 4tvMq760S42NTKcrFM4xHq |
| 20 | On the Nature of Daylight | Arrival | Max Richter | Calm, Emotional | 56oReVXIfUO9xkX7pHmEU0 |
| 21 | Courtyard Apocalypse | Harry Potter and the Deathly Hallows: Part 2 | Alexandre Desplat | Dark, Epic | 5s9J2tSD2NGzr82jW87gw1 |
| 22 | Perinbaba / Motiv lásky - Piano | Perinbaba | Petr Hapka | Calm, Emotional | 1sbrExbHjLqPqqeuPc8VFb |
| 23 | V zámku Perinbaby - Varhany | Perinbaba | Petr Hapka | Dark | 36wdqSAHElw9XgcsLCYN6h |
| 24 | Páslo dievča pávy / Perinbaba - Piano | Perinbaba | Traditional | Calm, Hopeful | 3EjVbpmDAL9j1kdVPzhNvG |
| 25 | Komedianti / Perinbaba - Piano | Perinbaba | Petr Hapka | Hopeful | 2CvBxUH9fg9Uq2T3Mfmpoh |
| 26 | Přátelé, Chvátám, Chvátám | Příběhy včelích medvídků | Petr Skoumal | Hopeful | 4jsJ3pE2D6lispcVju1txE |
| 27 | Létající Čestmír | Létající Čestmír | Karel Svoboda | Hopeful | 2w53mGfP0pzHSJCam3Ax3x |
| 28 | Voda, vodenka | Standalone cinematic music | Petr Ulrych | Calm, Hopeful | 5ox1hyUs6Hl3JyEZ6jXxi4 |
| 29 | Rozvíjej Se, Poupátko | Pyšná princezna | Dalibor C. Vačkář | Calm, Hopeful | 7b8CDlLHuzEzM7VQBEAxrk |
| 30 | Kdepak, Ty Ptáčku, Hnízdo Máš? | Tři oříšky pro Popelku | Karel Svoboda | Calm, Emotional | 2VVd4zJURCerV70L8BPiqf |
| 31 | Spolu | Kolja | Ondřej Soukup | Emotional | 2aQRCOv2xQznJbwBOjWD2H |
| 32 | Znám Jednu Krásnou Zahradu | Šíleně smutná princezna | Jan Hammer | Calm, Hopeful | 6iaB6ZpdwqqjvZiO7fReZv |
| 33 | Discopříběh | Discopříběh | Michal David | Hopeful | 4gYfbp4Dh0zsG90JuQZqRP |
| 34 | Motiv Panny | Panna a netvor | Petr Hapka | Dark, Emotional | 0ZskFudFrb7VKwUUCp4xSg |
| 35 | Bella Ciao - Piano Version | Standalone cinematic music | Traditional | Emotional | 77Sw55h6wC4BGm0yvFOhNv |
| 36 | Merry-Go-Round of Life - from 'Howl's Moving Castle' | Howl's Moving Castle | Joe Hisaishi | Emotional, Hopeful | 39uLYYZytVUwcjgeYLI409 |
| 37 | Winnetou - Melodie | Winnetou | Martin Böttcher | Emotional, Hopeful | 3pl2b6MC9zyFVSzYGzgyVD |
| 38 | Paul's Dream | Dune | Hans Zimmer | Dark, Epic | 37PudxvY0tp3VeGqudCJfJ |
| 39 | Can You Hear The Music | Oppenheimer | Ludwig Göransson | Epic, Emotional | 4VnDmjYCZkyeqeb0NIKqdA |
| 40 | Bastian's Happy Flight | The NeverEnding Story | Klaus Doldinger | Epic, Hopeful | 21EYjv8ms73J6bUMmiKSk2 |
| 41 | Suite - From "Total Recall" | Total Recall | Jerry Goldsmith | Dark, Epic | 7fAi0Zzs1yUv64kjFxcpMl |
| 42 | Once upon a time in America (Deborah's theme) | Once Upon a Time in America | Ennio Morricone | Calm, Emotional | 1ECIeUwsAK8ea1KowoPANA |
| 43 | Theme (From "Cocoon") | Cocoon | James Horner | Calm, Emotional | 3SgAVtuYc0MDV83ijRLHu3 |
| 44 | The Legend of Ashitaka | Princess Mononoke | Joe Hisaishi | Epic, Emotional | 2WTQgltoGKfnLuUXlEi6Qq |
| 45 | The Burning Bush | The Prince of Egypt | Hans Zimmer | Epic, Hopeful | 5tgyHc2LLF0BI2udBTMFJz |
| 46 | Stargate - Theme From "Stargate" | Stargate | David Arnold | Epic, Hopeful | 4R06qCGVJBnwCDbMaKDFR9 |
| 47 | The Flying Sequence | Superman: The Movie | John Williams | Epic, Hopeful | 5dPcPWdK2V25QKIV7deqfL |
| 48 | Medal Of Honor (Main Theme) | Medal of Honor | Michael Giacchino | Epic, Emotional | 78Pn4MG4xZ4IcmH0vGZmal |
| 49 | Bundle of Joy | Inside Out | Michael Giacchino | Calm, Hopeful | 3eTgg18rKBD30Hef1gv0wz |
| 50 | Suite from Zootopia | Zootopia | Michael Giacchino | Epic, Hopeful | 7acQPbXLyUQnTCqhbsgQIV |
| 51 | Quantum Mechanics | Oppenheimer | Ludwig Göransson | Dark | 09I8yYd9egMHOLDRFenYrV |
| 52 | Werewolf By Night: Mane Theme (Piano Arrangement) | Werewolf by Night | Michael Giacchino | Dark, Emotional | 6qNGojfK4ZJBe7H92Hqm5h |
| 53 | Theme From Jurassic Park | Jurassic Park | John Williams | Epic, Hopeful | 2TZbQZXOuR8osP2AK8yYMN |
| 54 | Návštěvníci | Návštěvníci | Karel Svoboda | Hopeful | 1PNXjlTIZjAJTb6hKV0UqZ |
| 55 | Alice's Theme - From "Alice in Wonderland"/Soundtrack Version | Alice in Wonderland | Danny Elfman | Dark, Epic | 4p7EYvJ6yWEjZDZuguSti7 |
| 56 | Twilight and Shadow (feat. Renee Fleming) | The Lord of the Rings: The Return of the King | Howard Shore | Calm, Emotional | 1eWsXHpKj3BhE9Uw9Q5XKI |
| 57 | Test Drive - From How To Train Your Dragon Music From The Motion Picture | How to Train Your Dragon | John Powell | Epic, Hopeful | 2QTDuJIGKUjR7E2Q6KupIh |
| 58 | Dragon Warrior Rises | Kung Fu Panda | Hans Zimmer and John Powell | Epic, Hopeful | 0zAPdvU4ahUg52EIFmOpSG |
| 59 | The Gift Of Mortality (From "Bicentennial Man" Soundtrack) - Instrumental | Bicentennial Man | James Horner | Calm, Emotional | 4ZnQXH7WqUCbzffYaeSMRM |
| 60 | Bram Stoker's Dracula: Mina / Elizabeth | Bram Stoker's Dracula | Wojciech Kilar | Dark, Emotional | 3wgeered09OimEnFowfPnO |
| 61 | The Armed Man - A Mass For Peace: XII. Benedictus | Standalone cinematic music | Karl Jenkins | Calm, Emotional | 54ujv10if5MAi8z2pPNfRV |
| 62 | Concerning Hobbits | The Lord of the Rings: The Fellowship of the Ring | Howard Shore | Calm, Hopeful | 55dZx1az4VdKcrc4TCu7Op |
| 63 | The Road Goes Ever On..., Pt. 2 / "In Dreams" (feat. Edward Ross) | The Lord of the Rings: The Fellowship of the Ring | Howard Shore | Calm, Hopeful | 2WFlUh3vI3duc27xe7miox |
| 64 | Long Ways to Go Yet / "Gollum's Song" (feat. Emiliana Torrini) | The Lord of the Rings: The Two Towers | Howard Shore | Dark, Emotional | 7EUF4wSVqPUZfhpbUWWM65 |
| 65 | The Kiss | The Last of the Mohicans | Trevor Jones | Epic, Emotional | 5umoZmJLW98rlImZulfLp5 |
| 66 | End Credits | Braveheart | James Horner | Epic, Emotional | 1bOYJUjIOkxEHeXBMPsEod |
| 67 | Misty Mountains | The Hobbit: An Unexpected Journey | David Donaldson, David Long, Steve Roche and Janet Roddick | Dark, Emotional | 3AAwJ043uT1wXSKDtGyuxF |
| 68 | Merry Christmas Mr Lawrence - From "Merry Christmas Mr. Lawrence" | Merry Christmas, Mr. Lawrence | Ryuichi Sakamoto | Calm, Emotional | 1czCqjxkex3CSyXBt89kva |
| 69 | Women Of Ireland (Mna na heireann) - From "Barry Lyndon" | Barry Lyndon | Seán Ó Riada | Calm, Emotional | 4Kvt4yyLgr6nLINGOjpE2T |
| 70 | Love Theme - From "Cinema Paradiso" | Cinema Paradiso | Andrea Morricone and Ennio Morricone | Calm, Emotional | 0MkrZdDXIaXB7JPgjlNrmd |
| 71 | Jill's Theme - From "Once Upon A Time in the West" | Once Upon a Time in the West | Ennio Morricone | Emotional | 6LFEvMtA8Rn1wIwTRHLjl1 |
| 72 | Mountains and Sunsets / The Wedding / You Only Live Twice - From "You Only Live Twice" | You Only Live Twice | John Barry | Calm, Emotional | 4aXnqh7qmZg0sp5nvJBvAf |
| 73 | Main Theme - From "Out Of Africa" | Out of Africa | John Barry | Calm, Emotional | 6fefey6xpd8lapKQmAqiQM |
| 74 | Brazil | Brazil | Ary Barroso | Calm, Hopeful | 1HDLnDrZSxZ2Rb1yq9nZKK |
| 75 | Can't Take It In | The Chronicles of Narnia: The Lion, the Witch and the Wardrobe | Imogen Heap and Harry Gregson-Williams | Emotional, Hopeful | 6nd0jgRNWjsVSbdCW9I6ux |
| 76 | I Dreamed A Dream - From "Les Misérables" | Les Misérables | Claude-Michel Schönberg | Emotional | 2rPbBONzBW14kNvVF9Qy7E |
| 77 | Superman: The Flying Sequence - Piano Version | Superman: The Movie | John Williams | Emotional, Hopeful | 3S6Yud2UwXlF053bKnyYyz |
| 78 | The Music Of The Night | The Phantom of the Opera | Andrew Lloyd Webber | Calm, Emotional | 2jF3AQzvTj9L1Ax9Di5BYu |
| 79 | Lux Aeterna | Requiem for a Dream | Clint Mansell | Dark, Epic | 62Da3JOu9H9EIgmqV7DoLG |
| 80 | Prophecies | Koyaanisqatsi | Philip Glass | Dark, Epic | 1QGQ7wB1KZfpbbWNFCaVGm |
| 81 | The Ecstasy Of Gold - 2004 Remaster | The Good, the Bad and the Ugly | Ennio Morricone | Epic, Emotional | 6PrKZUXJPmBiobMN44yR8Y |
| 82 | Across the Stars (Love Theme from "Star Wars: Attack of the Clones") | Star Wars: Attack of the Clones | John Williams | Calm, Emotional | 5WkzDQWHcLUHEdMb3VMUsN |
| 83 | Hand Covers Bruise | The Social Network | Trent Reznor and Atticus Ross | Dark, Emotional | 1v0uVPU6BWcbog5BiWLWVa |
| 84 | Adagio for Strings, Op. 11 | Platoon | Samuel Barber | Emotional | 1kFjf2t7doDyI9OnFepWzf |
| 85 | The Revenant Main Theme | The Revenant | Ryuichi Sakamoto | Dark, Emotional | 4QrLwgJt0OGkUFBbQKk0fL |
| 86 | A Kaleidoscope Of Mathematics | A Beautiful Mind | James Horner | Calm, Hopeful | 2MK1w1IP4XRVML4ytPb6qC |
| 87 | Tears in the Rain | Blade Runner 2049 | Hans Zimmer and Benjamin Wallfisch | Dark, Emotional | 6bHjk4FudnJpUEz1PGs1YS |
| 88 | Mr. Moustafa | The Grand Budapest Hotel | Alexandre Desplat | Calm, Emotional | 1uNhvxpkPrNHUNfeclo6xD |
| 89 | Anthem, Pt. 2 | Powaqqatsi | Philip Glass | Epic, Hopeful | 6VG2bmxwMrdGwB4m8Rv2d7 |
| 90 | Destroyer Of Worlds | Oppenheimer | Ludwig Göransson | Dark, Epic | 3NQtYTbGk64fHf8ZIppj69 |
| 91 | The Landing | First Man | Justin Hurwitz | Epic, Emotional | 5FjY0HhXdLRXRkIEMd5xPQ |
| 92 | Main Titles | Blade Runner | Vangelis | Dark, Epic | 6baN5nSUIVTsUyugSuAj7U |
| 93 | Shawshank Prison - Stoic Theme | The Shawshank Redemption | Thomas Newman | Dark, Emotional | 5zMuzsE5kvd54FwraufeeK |
| 94 | Light of the Seven | Game of Thrones | Ramin Djawadi | Dark, Epic | 6iLzFJhs4ATwJn7P1utZIJ |
| 95 | The Imitation Game | The Imitation Game | Alexandre Desplat | Emotional, Hopeful | 0o9ivTBX7mjTnaUYF4Gk6t |
| 96 | Bathroom Dance | Joker | Hildur Guðnadóttir | Dark, Emotional | 4WiqPbWvLbv317E8fB4SJC |
| 97 | Pruit Igoe | Koyaanisqatsi | Philip Glass | Dark, Epic | 55R2Ke4RQYEFdbryAnKcW4 |
| 98 | The Mandalorian | The Mandalorian | Ludwig Göransson | Epic | 6tJFtthY0rI1x06qb8NjK0 |
| 99 | Storm Rider - The Grand Duel: Parte Prima | The Grand Duel | Luis Bacalov | Epic, Emotional | 0gd8VkAfJcFNt9TucUZwdK |
| 100 | Dead Already | American Beauty | Thomas Newman | Dark | 5uuZI0l5SMRMAIVzPl1xgU |
| 101 | In Motion | The Social Network | Trent Reznor and Atticus Ross | Dark | 50CgC2wKmbWm4WLQKY87oP |
| 102 | The Batman Theme | Batman | Danny Elfman | Dark, Epic | 50csT5Qb2qOF7lHdDQ1Sbx |
| 103 | The Name's Bond... James Bond (From "Casino Royale" Soundtrack) | Casino Royale | David Arnold | Epic | 5nZVdhUh4Oz9LMQyneMpD5 |
| 104 | Duck Shoot | The Crown | Rupert Gregson-Williams | Dark, Emotional | 3FqqhdU8egriKmnpfuXKE0 |
| 105 | Koyaanisqatsi | Koyaanisqatsi | Philip Glass | Dark | 7kz5wYuP7kULlvZ9xfsI59 |
| 106 | Invincible | Invincible | John Paesano | Epic, Hopeful | 6WQJBaBfM1Ow66RIlc43SK |
| 107 | Overture - From "TRON: Legacy"/Score | TRON: Legacy | Daft Punk | Dark, Epic | 3vYg8WcDdRyiHfOpfjqlTa |
| 108 | The Son of Flynn - From "TRON: Legacy"/Score | TRON: Legacy | Daft Punk | Hopeful | 1xPec5BN0Zxv77zrWKq43S |
| 109 | Prophecies | Koyaanisqatsi | Philip Glass | Dark, Epic | 2CJkP8o9kR2ICp80k27KnO |
| 110 | Life (From "Prometheus" Soundtrack) | Prometheus | Harry Gregson-Williams | Epic, Hopeful | 3Y4l9bwg4IXJPq2WYsXeNB |
| 111 | Bunsen Burner | Ex Machina | CUTS | Dark | 1IKnkAtTKion90wF8yxSgS |
| 112 | Tick Of The Clock (Film Edit) | Drive | Chromatics | Dark | 2JoAbvKBwp2OlkiiANRBc5 |
| 113 | Lower Your Eyelids To Die With the Sun | Donkey Punch | M83 | Epic, Emotional | 5WMnCJcI1CGG33Uhn2tjMc |
| 114 | God Moving over the Face of the Waters - Heat Mix | Heat | Moby | Epic, Emotional | 6yTFXpVR0rF4C5GzS6X8Bu |
| 115 | Medulla Oblongata | Fight Club | The Dust Brothers | Dark | 6eSXLPj6j65ijz2VWUHiMB |
| 116 | Clubbed to Death - from "The Matrix" | The Matrix | Rob Dougan | Dark, Epic | 5r23RSo3x7fK2qdWfMTfFd |
| 117 | Duel of the Fates | Star Wars: The Phantom Menace | John Williams | Dark, Epic | 4K8yiIFLmDABCiSNRqqkP1 |
| 118 | Misirlou | Pulp Fiction | Traditional | Epic | 1ZZ45sLJAeOMpmW807hIm8 |
| 119 | The Ecstasy of Gold - L'Estasi Dell'oro | The Good, the Bad and the Ugly | Ennio Morricone | Epic, Emotional | 6m4HWTYMRSJkaUuvXTaNmE |
| 120 | Theme From Schindler's List | Schindler's List | John Williams | Emotional | 42gZM6AQ9BDMaTyTmMDVlN |
| 121 | Blade Runner Blues | Blade Runner | Vangelis | Calm, Emotional | 575blCgesVtCu0HEYaIcas |
| 122 | Promentory | The Last of the Mohicans | Trevor Jones | Epic, Emotional | 0NA8uE9ctlsQYeiyGKN5LO |
| 123 | Sunshine (Adagio in D Minor) | Sunshine | John Murphy | Epic, Emotional | 50ExtKr8j9cHTY3OEw282G |
| 124 | Chevaliers De Sangreal - From The Da Vinci Code Original Motion Picture Soundtrack | The Da Vinci Code | Hans Zimmer | Epic, Hopeful | 64q5EfFKR9hYJ1FHqSClxe |
| 125 | Tears in Rain | Blade Runner | Vangelis | Calm, Emotional | 2LxEIWrZkzfc55c3rk05DH |
| 126 | Suite Punta Del Este (From "12 Monkeys") | 12 Monkeys | Astor Piazzolla | Dark | 0OqhU4NnDuRKykUybE2f0a |
| 127 | Dead Souls | The Crow | Nine Inch Nails | Dark | 12s8P9IFXjJWwVnX7u26ca |
| 128 | A Dark Knight | The Dark Knight | Hans Zimmer and James Newton Howard | Dark, Epic | 5QFdOfeQlX8gp7ick31XRG |
| 129 | Run Forrest Run (From "Forrest Gump" Score) | Forrest Gump | Alan Silvestri | Epic, Hopeful | 4nRDuNRzKaEgBzHSLLlsG8 |
| 130 | Your Father Would Be Proud | Rogue One: A Star Wars Story | Michael Giacchino | Epic, Emotional | 7FFvU6Jr6sRdbP36UFBwim |
| 131 | The Godfather Waltz (Main Title) | The Godfather | Nino Rota | Dark, Emotional | 7C7VLxXI4bX0JWzWVBRaTH |
| 132 | Suite from Forrest Gump | Forrest Gump | Alan Silvestri | Emotional, Hopeful | 435vx38BVoUIqSG1VfoJOh |
| 133 | Stranger Things | Stranger Things | Kyle Dixon & Michael Stein | Dark | 0kwuKfWntoGh0EWyYb7Mpf |
| 134 | Who Wants To Live Forever - Stranger Things Remix | Stranger Things | Brian May | Epic, Emotional | 6PX4PvshYDB0ZFtdlnoywI |
| 135 | Where We're Going | Interstellar | Hans Zimmer | Emotional, Hopeful | 7e41gTSV9fKdsDqOgS47Wg |
| 136 | Teens | Stranger Things | Kyle Dixon & Michael Stein | Calm, Hopeful | 206TnJYAbYb6uFvFoPll0V |
| 137 | Cloud Atlas Finale | Cloud Atlas | Tom Tykwer, Johnny Klimek and Reinhold Heil | Epic, Emotional | 2meHammEXgurFUfuH9eZ4t |
| 138 | Jack Sparrow | Pirates of the Caribbean: Dead Man's Chest | Hans Zimmer | Epic | 2PN6TyqjtzffLkLhB4dgEC |
| 139 | The Leftovers (Main Title Theme) | The Leftovers | Max Richter | Emotional | 1uAgKduGLihtZ2cb0mz9lY |
| 140 | Molossus | Batman Begins | Hans Zimmer and James Newton Howard | Dark, Epic | 1N7LRc9YuyMjWKEkrmlogM |
| 141 | All Boundaries Are Conventions | Cloud Atlas | Tom Tykwer, Johnny Klimek and Reinhold Heil | Emotional, Hopeful | 10PPDm27IWJwcajvuC2ksh |
| 142 | Now We Are Free | Gladiator | Hans Zimmer, Klaus Badelt and Lisa Gerrard | Emotional, Hopeful | 11IXRdEjiH0KL8nh4G1j7d |
| 143 | La valse d'Amélie | Amélie | Yann Tiersen | Calm, Emotional | 7MIN37CiVP1lVjqKNmLMWk |
| 144 | Fly | The Intouchables | Ludovico Einaudi | Emotional, Hopeful | 4yLSpYlcO0jPPLTa3nW8zN |
| 145 | Somewhere In My Memory - from 'Home Alone' | Home Alone | John Williams | Calm, Emotional | 6GHpGH1c670vptD19Mvi7A |
| 146 | The Night King | Game of Thrones | Ramin Djawadi | Dark, Epic | 1aDklx1GaBqHFowCzz63wU |
| 147 | Divenire | Standalone cinematic music | Ludovico Einaudi | Emotional, Hopeful | 39H9bPCzk6wowylEGgDCNC |
| 148 | Old Souls | Inception | Hans Zimmer | Dark, Emotional | 3maMYEbpgp1ttMONc8Wjyr |
| 149 | Bride of Deluxe | Drive | Cliff Martinez | Dark, Emotional | 4nWU1T1gABoMTL02V4H1Hu |
| 150 | The Avengers | The Avengers | Alan Silvestri | Epic, Hopeful | 5SXsXjVJCWeJuf7FHvgBYR |
| 151 | The bioluminescence of the night | Avatar | James Horner | Calm, Hopeful | 7mJNJKQ1eZFKMmJoaqyw55 |
| 152 | Drink Up Me Hearties Yo Ho | Pirates of the Caribbean: At World's End | Hans Zimmer | Epic, Hopeful | 0HewdQ1l9bckQXPfIO3CYH |
| 153 | Zorro's Theme - Instrumental | The Mask of Zorro | James Horner | Epic, Hopeful | 0KKQPz1ZGxT5SIVDPplAB6 |
| 154 | For the World - (From "Hero" Soundtrack) | Hero | Tan Dun | Emotional | 5U2eLcIC0k1gHAnlJCLqai |
| 155 | The Poet Acts | The Hours | Philip Glass | Dark, Emotional | 0XiMoe7Dh3CcF5sYNWIwYR |
| 156 | Morning Passages | The Hours | Philip Glass | Emotional | 5U7vahMkL41gueMDNtoLhp |
| 157 | Whisper Of A Thrill | Meet Joe Black | Thomas Newman | Calm, Emotional | 7KGPlP1RyvOaq9Zl9jlBMA |
| 158 | Epilogue | La La Land | Justin Hurwitz | Emotional, Hopeful | 762K1h8yVV5IgAVuEMpqfZ |
| 159 | Papa | Stranger Things | Kyle Dixon & Michael Stein | Dark, Emotional | 2Uq1FdVqGD5wJJtHnNPal8 |
| 160 | Unbreakable | Unbreakable | James Newton Howard | Epic, Emotional | 0B1a7gUJU5DBNptRszSElA |
| 161 | Lights Out | Stranger Things | Kyle Dixon & Michael Stein | Dark | 6eXtNB8pyW0q7oPLoJHDe6 |
| 162 | For The Love Of A Princess | Braveheart | James Horner | Emotional, Hopeful | 22yxHt6UqZpH7tP6W4PooI |
| 163 | Wishing | Standalone cinematic music | Alexis Ffrench | Calm, Hopeful | 2DCB7vBKleDUerpJErGyr2 |
| 164 | Reborn - (From "Hereditary" Soundtrack) | Hereditary | Colin Stetson | Dark, Epic | 6pDzUazSIrRhViOqiMMraX |
| 165 | Bullwinkle, Pt. II | Pulp Fiction | Dennis Rose and Ernest Furrow | Epic | 5Hn7uZqDarw5VTNX1XluV3 |
| 166 | Love On A Real Train - From 'Risky Business' Original Motion Picture Soundtrack | Risky Business | Tangerine Dream | Calm, Hopeful | 0DYCw5AZIX3S11QQUiPiqN |
| 167 | The Trio - 2004 Remaster | The Good, the Bad and the Ugly | Ennio Morricone | Dark, Epic | 6tGtkJtXZytZhugipYJTCj |
| 168 | A Real Hero | Drive | David Grellier, Austin Garrick and Bronwyn Griffin | Calm, Hopeful | 1AP2IcI8jxP07wSjrcWwxJ |
| 169 | Ice Dance | Edward Scissorhands | Danny Elfman | Calm, Emotional | 6HH8ZoDIe5qw8EYTTHVZh7 |
| 170 | Dreams Are Dangerous | Coraline | Bruno Coulais | Dark | 5719SLFumc4K0qPA9l7xI6 |
| 171 | HANA-BI | Hana-bi | Joe Hisaishi | Emotional | 7E5oBRxqis4p2kNxwnKDm3 |
| 172 | A Place Like This | Miss Peregrine's Home for Peculiar Children | Mike Higham and Matthew Margeson | Calm, Hopeful | 6DtABbca9XjDJBT7DMU0va |
| 173 | Mia & Sebastian’s Theme | La La Land | Justin Hurwitz | Calm, Emotional | 1Vk4yRsz0iBzDiZEoFMQyv |
| 174 | A Model of the Universe | The Theory of Everything | Jóhann Jóhannsson | Emotional, Hopeful | 5ay0cvjtVAbMLOe8gTadFh |
| 175 | To the Stars | Ad Astra | Max Richter | Calm, Emotional | 03BoaviXTqX4f3cTjrXPKb |
| 176 | Outlands - From "TRON: Legacy"/Score | TRON: Legacy | Daft Punk | Dark, Epic | 1YCO0AUl7FJyY0UsDIWUVo |
| 177 | O Statečném Kováři | O statečném kováři | Petr Ulrych | Emotional, Hopeful | 39IHeDSoOBgvzNTBi2bI3v |
| 178 | The Streets of Belgrade | Standalone cinematic music | Infinity Ripple | Calm | 57zYO8q3f19ksGdHcCFpk9 |
| 179 | Sextant | First Man | Justin Hurwitz | Calm, Emotional | 0zEpypbhNaiQU5tCpS1yY6 |
| 180 | Petula | Standalone cinematic music | Shida Shahabi | Calm, Emotional | 2mahnrN0Rg9EvmRYYilPZp |
| 181 | Prologue | Standalone cinematic music | Evgeny Grinko | Calm, Emotional | 1W62KtrNpX64AxTMqo70Bl |
| 182 | Unswear Words and Undo Deeds | Standalone cinematic music | Samuel Organ | Calm, Emotional | 7yq1D3jwpbsMsJEwwIDDGB |
| 183 | hope to see you again | Standalone cinematic music | Antent | Calm, Emotional | 3vfYc2JwOEhV8Rr1RxBlGu |
| 184 | Reflexion | Reflections | Sufjan Stevens | Calm, Emotional | 7bs7ehVQuzsS67jh91KpSn |
| 185 | La Valse d'Amélie | Amélie | Yann Tiersen | Calm, Emotional | 2ORjAwaPylIfd3o5U4bQ8B |
| 186 | New Home | Standalone cinematic music | Austin Farwell | Calm, Hopeful | 707BRCe5feUySwv7141QeA |
| 187 | Dreamland | Standalone cinematic music | Robert Gromotka | Calm | 5UreKbsH9dpfxDB2m6D3Ho |
| 188 | Home | Standalone cinematic music | Dustin O'Halloran | Calm, Emotional | 6kHz1lIZbM38G2F99viwlX |
| 189 | Bluebird | Standalone cinematic music | Alexis Ffrench | Calm, Hopeful | 1dWxSS2a93X4XVfs1mSYkB |
| 190 | My Love, My Love | Standalone cinematic music | Million Eyes | Calm, Emotional | 3RbYwDYmdh71GfEYUtDzEx |
| 191 | Quarantine | First Man | Justin Hurwitz | Calm, Emotional | 3c1nWxMzw76sU66l3VN9rL |
| 192 | rumination | Standalone cinematic music | BAANDIT! | Calm, Emotional | 07ji8gwXu6NRAJvcb500hx |
| 193 | Solar Sailer - From "TRON: Legacy"/Score | TRON: Legacy | Daft Punk | Calm, Emotional | 0Jc2SfIHv63JNsUZpunh54 |
| 194 | Arrival to Earth | Transformers | Steve Jablonsky | Epic, Hopeful | 4u4VElxO7JM4IR4jR4TL1s |
| 195 | Main Title | Game of Thrones | Ramin Djawadi | Dark, Epic | 2q6fxAvSpqXR4jx9Ne7RGz |
| 196 | Adagio For TRON - From "TRON: Legacy"/Score | TRON: Legacy | Daft Punk | Dark, Emotional | 0ghtKRiQjRVAwK0syn43HA |
| 197 | Rock Island, 1931 | Road to Perdition | Thomas Newman | Dark, Emotional | 0ahHYr4FL6eJz8ttz1T8PB |
| 198 | Freedom / The Execution Bannockburn | Braveheart | James Horner | Epic, Emotional | 1IlqCS2hDTOoG0ntlcWxgV |
| 199 | Gravity | Gravity | Steven Price | Epic, Hopeful | 2mFea4DOhY3iShay4BQ0se |
| 200 | Science and Religion (From "Angels & Demons" Soundtrack) | Angels & Demons | Hans Zimmer | Epic, Emotional | 6vOrkaeqjWjydDirSOJZEn |
| 201 | Road To Chicago | Road to Perdition | Thomas Newman | Emotional, Hopeful | 4QtQiocwKbTBFLbKeveLaY |
| 202 | Defying Gravity - From "Wicked" Original Broadway Cast Recording/2003 | Wicked | Stephen Schwartz | Epic, Hopeful | 0yM3VmM8gHEVGViKvAbQkc |
| 203 | 1000mph | Elemental | Thomas Newman | Dark | 7CrAG1A81G6LR44nfegQAW |
| 204 | Vivisteria | Elemental | Thomas Newman | Dark, Emotional | 0KqkxnPQ2mtIwd8oIPCF6N |
| 205 | Suite (from "Clash of the Titans") - Suite | Clash of the Titans | Laurence Rosenthal | Epic, Emotional | 7nmxapjQNc84ddaIvLuJHo |
| 206 | I'm Forrest... Forrest Gump | Forrest Gump | Alan Silvestri | Calm, Hopeful | 1ijrMIqQvZNsnoqGukPzFD |
| 207 | He's a Pirate | Pirates of the Caribbean: The Curse of the Black Pearl | Hans Zimmer, Klaus Badelt and Geoffrey Zanelli | Epic, Hopeful | 4AD2dterIUjNt1LFNI9Bvi |
| 208 | Comptine d'un autre été, l'après-midi | Amélie | Yann Tiersen | Calm, Emotional | 14rZjW3RioG7WesZhYESso |
| 209 | A Window to the Past | Harry Potter and the Prisoner of Azkaban | John Williams | Calm, Emotional | 1PPTlPJqKuL0fdoTmzwXJy |
| 210 | The Promise | The Piano | Michael Nyman | Emotional | 53ann6bENp7BF8uklrzQAp |
| 211 | Welcome To Jurassic Park | Jurassic Park | John Williams | Epic, Hopeful | 7MW1YzseA4CGfrZMBLqQWK |
| 212 | Tennessee | Pearl Harbor | Hans Zimmer | Calm, Emotional | 2O0UWIMFeMtFR0LJMuIPjJ |
| 213 | Main Title | Braveheart | James Horner | Calm, Emotional | 4P1sbofnneFeEEASTFMEGl |
| 214 | Star Trek - The Motion Picture: Main Title | Star Trek: The Motion Picture | Jerry Goldsmith | Epic, Hopeful | 43B5NwirruWiXQi5V1LaOd |
| 215 | Herald of the Change | Dune | Hans Zimmer | Dark, Epic | 4eYtg015W15Ik5dUGzFXje |
| 216 | Once upon a time in America (Deborah's Theme) - From "Once upon a time in America" | Once Upon a Time in America | Ennio Morricone | Calm, Emotional | 36ibflVOLrLTvFdtdeKbCd |
| 217 | Of the undiscovered country - From The Original Motion Picture "Hamnet" | Hamnet | Max Richter | Emotional | 5psjdB5UIHuDvfZqxjRIGb |
| 218 | The Heart Asks Pleasure First | The Piano | Michael Nyman | Emotional | 4RW7EZi7SHSLRwvn1Q8Mqj |
| 219 | Main Title | Alien | Jerry Goldsmith | Dark | 4Rhue1CTPr3n1P3Zs0jPwU |
| 220 | One Summer Day | Spirited Away | Joe Hisaishi | Calm, Emotional | 3gFQOMoUwlR6aUZj81gCzu |
| 221 | De Ushuaia a La Quiaca - 2024 Remaster | The Motorcycle Diaries | Gustavo Santaolalla | Calm, Hopeful | 4vSbZNwBpZHYAyokxVme7J |
| 222 | The John Dunbar Theme (From "Dance with Wolves" Soundtrack) | Dances with Wolves | John Barry | Calm, Hopeful | 1ghqlcFUP85h1Gxn4Oa2Kt |
| 223 | The Face Of Pan from "Hook" | Hook | John Williams | Calm, Emotional | 6XuS6q2e4J7qSjVjgYqBMt |
| 224 | Toy Planes, Home and Hearth - Chopin Mazurka Opus 17, No. 4 | Empire of the Sun | Frédéric Chopin and John Williams | Calm, Emotional | 0Z5xSqZwwmRQKiOaeowECC |
| 225 | The Dialogue From "Close Encounters Of The Third Kind" | Close Encounters of the Third Kind | John Williams | Dark, Epic | 6EAdJg83kqaIiLhbtwt7J9 |
| 226 | This Is the Way | Star Wars: The Mandalorian and Grogu | Ludwig Göransson | Epic, Hopeful | 1GhSnqnrFhb5GnSCvjv5Fw |
| 227 | Balcony Scene - From "Romeo & Juliet" | Romeo + Juliet | Marius de Vries, Paul Hooper, Craig Armstrong, Tim Atack and Desiree Annette Weekes | Calm, Emotional | 1y3JEsvsON8BL26g834Fbj |
| 228 | Through The Window | Cocoon | James Horner | Emotional | 2lEhX7L7dsw8iHyrJGiEc5 |
| 229 | The Pseudopod | The Abyss | Alan Silvestri | Calm, Hopeful | 2CPEd241AVjc76sXQzPRy0 |
| 230 | 新・仁義なき戦いのテーマ | New Battles Without Honor and Humanity | HOTEI | Dark, Epic | 77u21r20AEsThKcf69lsUx |
| 231 | The Terminator Theme (Extended Version) | The Terminator | Brad Fiedel | Dark, Epic | 4YrVtcY2gXTqJzRitYOLwH |
| 232 | The Mandalorian and Grogu | Star Wars: The Mandalorian and Grogu | Ludwig Göransson | Epic, Emotional | 2soMoQzD2HlsVmys7Se3Pq |
| 233 | Love Theme From "The Godfather" | The Godfather | Nino Rota | Calm, Emotional | 39zu6JGd6tvRNsqyK78RLk |
| 234 | The Good, The Bad And The Ugly - 2004 Remaster | The Good, the Bad and the Ugly | Ennio Morricone | Epic | 1JSIWsJfxOji0FrxFcxdCK |
| 235 | Star Trek Main Theme | Star Trek | Michael Giacchino | Epic, Hopeful | 6fVX8mF9ZqS1V8G2ZFCbLQ |
| 236 | Mission: Impossible Theme | Mission: Impossible | Lalo Schifrin | Epic | 1FL7eUG80aeUeyMO2N4btN |
| 237 | Star Wars (Main Theme) | Star Wars: A New Hope | John Williams | Epic, Hopeful | 0XCPLJ6fczJ0QErkAOICy5 |
| 238 | The Bridge of Khazad Dum | The Lord of the Rings: The Fellowship of the Ring | Howard Shore | Dark, Epic | 6HYCOHzY2xR4W2dOokH3ed |
| 239 | Gonna Fly Now - Theme From "Rocky" | Rocky | Bill Conti | Epic, Hopeful | 7iXYRR70wewzVYzWScm99j |

## Production-backup rehearsal — 7 December 2026

The 4 December backup passed gzip integrity and SHA-256 checks and was
restored into an isolated temporary MongoDB instance bound to 127.0.0.1.

The current catalogue, Mongoose schema and synchronization helper were tested:
- 239 selected recordings verified.
- 199 recordings inserted; 40 existing recordings updated.
- 299 total soundtrack records retained.
- Existing IDs, creation dates and retired records preserved.
- Users, Favorites, Playlists and both Spotify collections unchanged.
- A second synchronization performed no writes.
- Temporary database files were removed.

The Soundtrack model import was adjusted for direct Node/Mongoose compatibility.
Eight seed tests, ESLint, TypeScript and whitespace checks passed after the fix.

This rehearsal used the backup, not live Production. It does not establish
a point-in-time backup or authorize restoring account data over newer changes.
No Production migration or application deployment was performed.

## Production release verification — 7 December 2026

Released through backend PR #55 and frontend PR #53.

Production deployments:
- Backend: ea603b6, Vercel Ready.
- Frontend: fda8c19, Vercel Ready.

The guarded Production transaction inserted 199 recordings and updated
40 existing recordings, with no deletions. Transaction checks verified
239 selected recordings, 299 retained soundtrack documents, preservation
of existing IDs and retired records, and unchanged Users, Favorites,
Playlists and Spotify collections.

The public API returned 239 tracks with 239 unique Spotify IDs.
The maintainer confirmed deployed search, mood filtering, login/logout,
existing Favorites and playlists. Romantic was hidden, and standalone
track metadata displayed without a leading separator.

The private backup passed integrity checks. An isolated restore and
catalogue rehearsal passed before the Production operation.
No account-data restore was performed.

The temporary catalogue-release database account was deleted after
verification. Private backups remain outside Git.

This records the catalogue release only. It does not claim completion
of the broader visual redesign, mobile/accessibility validation, remaining
metadata research, or paused Spotify OAuth work. No release tag was created.
