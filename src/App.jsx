import { useState, useCallback } from "react";

const MOVIES = [
  // ── Hollywood ──────────────────────────────────────────────────────────
  { id: 1,  title: "Inception",            year: 2010, genre: ["Sci-Fi","Thriller"],        rating: 8.8, director: "Christopher Nolan",  cast: ["Leonardo DiCaprio","Joseph Gordon-Levitt"], desc: "A thief who steals corporate secrets through dream-sharing technology.", poster: "🌀", industry: "Hollywood" },
  { id: 2,  title: "Interstellar",          year: 2014, genre: ["Sci-Fi","Drama"],           rating: 8.6, director: "Christopher Nolan",  cast: ["Matthew McConaughey","Anne Hathaway"],       desc: "Explorers travel through a wormhole in space to find a new home for humanity.", poster: "🚀", industry: "Hollywood" },
  { id: 3,  title: "The Dark Knight",       year: 2008, genre: ["Action","Crime","Drama"],   rating: 9.0, director: "Christopher Nolan",  cast: ["Christian Bale","Heath Ledger"],             desc: "Batman faces the Joker, a criminal mastermind who sows chaos in Gotham.", poster: "🦇", industry: "Hollywood" },
  { id: 4,  title: "Pulp Fiction",          year: 1994, genre: ["Crime","Drama"],            rating: 8.9, director: "Quentin Tarantino", cast: ["John Travolta","Uma Thurman"],               desc: "Intertwining tales of crime in Los Angeles.", poster: "💼", industry: "Hollywood" },
  { id: 5,  title: "The Matrix",            year: 1999, genre: ["Sci-Fi","Action"],          rating: 8.7, director: "Wachowski Sisters",  cast: ["Keanu Reeves","Laurence Fishburne"],         desc: "A hacker discovers reality is a simulation and joins a rebellion.", poster: "💊", industry: "Hollywood" },
  { id: 6,  title: "Forrest Gump",          year: 1994, genre: ["Drama","Romance"],          rating: 8.8, director: "Robert Zemeckis",   cast: ["Tom Hanks","Robin Wright"],                  desc: "Life story of a kind-hearted man with a low IQ who touches many lives.", poster: "🏃", industry: "Hollywood" },
  { id: 7,  title: "The Shawshank Redemption", year: 1994, genre: ["Drama","Crime"],        rating: 9.3, director: "Frank Darabont",    cast: ["Tim Robbins","Morgan Freeman"],              desc: "Two imprisoned men bond over years, finding redemption through acts of kindness.", poster: "🔑", industry: "Hollywood" },
  { id: 8,  title: "Avengers: Endgame",     year: 2019, genre: ["Action","Sci-Fi"],          rating: 8.4, director: "Russo Brothers",    cast: ["Robert Downey Jr.","Chris Evans"],           desc: "The Avengers assemble to reverse Thanos' actions and restore balance.", poster: "⚡", industry: "Hollywood" },
  { id: 9,  title: "Joker",                 year: 2019, genre: ["Crime","Drama","Thriller"], rating: 8.4, director: "Todd Phillips",     cast: ["Joaquin Phoenix","Robert De Niro"],          desc: "Origin story of Batman villain Arthur Fleck becoming the Joker.", poster: "🃏", industry: "Hollywood" },
  { id: 10, title: "Get Out",               year: 2017, genre: ["Horror","Thriller"],        rating: 7.7, director: "Jordan Peele",      cast: ["Daniel Kaluuya","Allison Williams"],         desc: "A young man uncovers dark secrets when visiting his girlfriend's family.", poster: "👁️", industry: "Hollywood" },
  { id: 11, title: "The Silence of the Lambs", year: 1991, genre: ["Thriller","Crime"],     rating: 8.6, director: "Jonathan Demme",    cast: ["Jodie Foster","Anthony Hopkins"],            desc: "A trainee FBI agent seeks help from a cannibal to catch a serial killer.", poster: "🦋", industry: "Hollywood" },
  { id: 12, title: "Fight Club",            year: 1999, genre: ["Drama","Thriller"],         rating: 8.8, director: "David Fincher",     cast: ["Brad Pitt","Edward Norton"],                 desc: "An insomniac and a soap salesman form an underground fight club.", poster: "🥊", industry: "Hollywood" },
  { id: 13, title: "The Godfather",         year: 1972, genre: ["Crime","Drama"],            rating: 9.2, director: "Francis Ford Coppola", cast: ["Marlon Brando","Al Pacino"],             desc: "The patriarch of an organized crime dynasty transfers control to his son.", poster: "🌹", industry: "Hollywood" },
  { id: 14, title: "Goodfellas",            year: 1990, genre: ["Crime","Drama","Biography"],rating: 8.7, director: "Martin Scorsese",   cast: ["Ray Liotta","Robert De Niro"],               desc: "Story of Henry Hill and his life in the mob.", poster: "🔫", industry: "Hollywood" },
  { id: 15, title: "Whiplash",              year: 2014, genre: ["Drama","Music"],            rating: 8.5, director: "Damien Chazelle",   cast: ["Miles Teller","J.K. Simmons"],               desc: "A young drummer pursues perfection under a ruthless instructor.", poster: "🥁", industry: "Hollywood" },
  { id: 16, title: "La La Land",            year: 2016, genre: ["Drama","Music","Romance"],  rating: 8.0, director: "Damien Chazelle",   cast: ["Ryan Gosling","Emma Stone"],                 desc: "A jazz pianist and an actress fall in love in Los Angeles.", poster: "🎷", industry: "Hollywood" },
  { id: 17, title: "Coco",                  year: 2017, genre: ["Animation","Family"],       rating: 8.4, director: "Lee Unkrich",       cast: ["Anthony Gonzalez","Gael Garcia Bernal"],   desc: "A boy journeys to the Land of the Dead to find his great-great-grandfather.", poster: "💀", industry: "Hollywood" },
  { id: 18, title: "Toy Story",             year: 1995, genre: ["Animation","Family","Comedy"], rating: 8.3, director: "John Lasseter", cast: ["Tom Hanks","Tim Allen"],                    desc: "A cowboy doll and an astronaut compete for the affection of their owner.", poster: "🤠", industry: "Hollywood" },
  { id: 19, title: "Knives Out",            year: 2019, genre: ["Mystery","Comedy","Drama"], rating: 7.9, director: "Rian Johnson",     cast: ["Daniel Craig","Chris Evans"],                desc: "A detective investigates the death of a patriarch of an eccentric family.", poster: "🔪", industry: "Hollywood" },
  { id: 20, title: "Gone Girl",             year: 2014, genre: ["Thriller","Drama","Mystery"], rating: 8.1, director: "David Fincher", cast: ["Ben Affleck","Rosamund Pike"],               desc: "A man becomes the prime suspect in the disappearance of his wife.", poster: "📰", industry: "Hollywood" },
  { id: 21, title: "Hereditary",            year: 2018, genre: ["Horror","Thriller","Drama"], rating: 7.3, director: "Ari Aster",      cast: ["Toni Collette","Alex Wolff"],                desc: "A family unravels cryptic and terrifying secrets about their ancestry.", poster: "🪆", industry: "Hollywood" },
  { id: 22, title: "Arrival",               year: 2016, genre: ["Sci-Fi","Drama","Mystery"], rating: 7.9, director: "Denis Villeneuve",cast: ["Amy Adams","Jeremy Renner"],                 desc: "A linguist learns to communicate with extraterrestrials who arrive on Earth.", poster: "🛸", industry: "Hollywood" },
  { id: 23, title: "Dune",                  year: 2021, genre: ["Sci-Fi","Adventure","Drama"], rating: 8.0, director: "Denis Villeneuve", cast: ["Timothée Chalamet","Zendaya"],             desc: "A gifted young man travels to the most dangerous planet in the universe.", poster: "🏜️", industry: "Hollywood" },
  { id: 24, title: "Memento",               year: 2000, genre: ["Mystery","Thriller","Drama"], rating: 8.4, director: "Christopher Nolan", cast: ["Guy Pearce","Carrie-Anne Moss"],           desc: "A man with short-term memory loss tries to solve his wife's murder.", poster: "📸", industry: "Hollywood" },
  { id: 25, title: "1917",                  year: 2019, genre: ["Drama","War","Action"],      rating: 8.3, director: "Sam Mendes",     cast: ["George MacKay","Dean-Charles Chapman"],       desc: "Two British soldiers must cross enemy territory to deliver a message.", poster: "🪖", industry: "Hollywood" },
  { id: 26, title: "Mad Max: Fury Road",    year: 2015, genre: ["Action","Adventure","Sci-Fi"], rating: 8.1, director: "George Miller", cast: ["Tom Hardy","Charlize Theron"],              desc: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler.", poster: "🔥", industry: "Hollywood" },
  { id: 27, title: "John Wick",             year: 2014, genre: ["Action","Thriller","Crime"], rating: 7.4, director: "Chad Stahelski",  cast: ["Keanu Reeves","Michael Nyqvist"],            desc: "An ex-hitman comes out of retirement to track down gangsters who killed his dog.", poster: "🐶", industry: "Hollywood" },
  { id: 28, title: "Schindler's List",      year: 1993, genre: ["Drama","Biography","History"], rating: 9.0, director: "Steven Spielberg", cast: ["Liam Neeson","Ben Kingsley"], desc: "A businessman saves over a thousand Jewish refugees during the Holocaust.", poster: "🕯️", industry: "Hollywood" },
  { id: 29, title: "Jurassic Park",         year: 1993, genre: ["Adventure","Sci-Fi"], rating: 8.2, director: "Steven Spielberg", cast: ["Sam Neill","Laura Dern"], desc: "Scientists clone dinosaurs for a theme park that goes horribly wrong.", poster: "🦖", industry: "Hollywood" },
  { id: 30, title: "Gladiator",             year: 2000, genre: ["Action","Drama"], rating: 8.5, director: "Ridley Scott", cast: ["Russell Crowe","Joaquin Phoenix"], desc: "A betrayed Roman general seeks revenge against the corrupt emperor.", poster: "⚔️", industry: "Hollywood" },
  { id: 31, title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, genre: ["Adventure","Fantasy","Drama"], rating: 8.9, director: "Peter Jackson", cast: ["Elijah Wood","Ian McKellen"], desc: "A hobbit and companions set out to destroy a powerful ring.", poster: "💍", industry: "Hollywood" },
  { id: 32, title: "Harry Potter and the Sorcerer's Stone", year: 2001, genre: ["Family","Fantasy","Adventure"], rating: 7.6, director: "Chris Columbus", cast: ["Daniel Radcliffe","Emma Watson"], desc: "A young boy discovers he is a wizard and attends a magical school.", poster: "⚡", industry: "Hollywood" },
  { id: 33, title: "Spider-Man: Into the Spider-Verse", year: 2018, genre: ["Animation","Action","Sci-Fi"], rating: 8.4, director: "Bob Persichetti", cast: ["Shameik Moore","Jake Johnson"], desc: "A teen becomes Spider-Man and meets others from parallel dimensions.", poster: "🕷️", industry: "Hollywood" },
  { id: 34, title: "Guardians of the Galaxy", year: 2014, genre: ["Action","Adventure","Sci-Fi"], rating: 8.0, director: "James Gunn", cast: ["Chris Pratt","Zoe Saldana"], desc: "A group of misfits band together to save the galaxy.", poster: "🌌", industry: "Hollywood" },
  { id: 35, title: "A Quiet Place",         year: 2018, genre: ["Horror","Thriller","Sci-Fi"], rating: 7.5, director: "John Krasinski", cast: ["Emily Blunt","John Krasinski"], desc: "A family must live in silence to avoid monsters that hunt by sound.", poster: "🤫", industry: "Hollywood" },

  // ── Bollywood ──────────────────────────────────────────────────────────
  { id: 36, title: "Dangal",                year: 2016, genre: ["Drama","Sport","Biography"], rating: 8.4, director: "Nitesh Tiwari", cast: ["Aamir Khan","Fatima Sana Shaikh"], desc: "A former wrestler trains his daughters to become world-class wrestlers.", poster: "🤼", industry: "Bollywood" },
  { id: 37, title: "3 Idiots",              year: 2009, genre: ["Comedy","Drama"], rating: 8.4, director: "Rajkumar Hirani", cast: ["Aamir Khan","R. Madhavan"], desc: "Three engineering students navigate the pressures of education and friendship.", poster: "🎓", industry: "Bollywood" },
  { id: 38, title: "Zindagi Na Milegi Dobara", year: 2011, genre: ["Drama","Comedy","Adventure"], rating: 8.2, director: "Zoya Akhtar", cast: ["Hrithik Roshan","Farhan Akhtar"], desc: "Three friends embark on a road trip across Spain before a wedding.", poster: "🏍️", industry: "Bollywood" },
  { id: 39, title: "Gangs of Wasseypur",    year: 2012, genre: ["Crime","Drama","Action"], rating: 8.2, director: "Anurag Kashyap", cast: ["Manoj Bajpayee","Nawazuddin Siddiqui"], desc: "A family feud and revenge saga set in the coal mafia of Wasseypur.", poster: "🔫", industry: "Bollywood" },
  { id: 40, title: "Queen",                 year: 2014, genre: ["Comedy","Drama"], rating: 8.2, director: "Vikas Bahl", cast: ["Kangana Ranaut","Rajkummar Rao"], desc: "A jilted bride goes on her honeymoon alone and discovers herself.", poster: "👰", industry: "Bollywood" },
  { id: 41, title: "Andhadhun",             year: 2018, genre: ["Thriller","Crime","Comedy"], rating: 8.2, director: "Sriram Raghavan", cast: ["Ayushmann Khurrana","Tabu"], desc: "A blind pianist gets entangled in a murder mystery.", poster: "🎹", industry: "Bollywood" },
  { id: 42, title: "Lagaan",                year: 2001, genre: ["Drama","Sport","Musical"], rating: 8.1, director: "Ashutosh Gowariker", cast: ["Aamir Khan","Gracy Singh"], desc: "Villagers challenge British officers to a cricket match to avoid crushing taxes.", poster: "🏏", industry: "Bollywood" },
  { id: 43, title: "Pink",                  year: 2016, genre: ["Drama","Thriller"], rating: 8.1, director: "Aniruddha Roy Chowdhury", cast: ["Amitabh Bachchan","Taapsee Pannu"], desc: "A lawyer defends three women accused after a confrontation with influential men.", poster: "⚖️", industry: "Bollywood" },
  { id: 44, title: "Gully Boy",             year: 2019, genre: ["Drama","Music"], rating: 7.9, director: "Zoya Akhtar", cast: ["Ranveer Singh","Alia Bhatt"], desc: "A street rapper from Mumbai's slums chases his dream against all odds.", poster: "🎤", industry: "Bollywood" },
  { id: 45, title: "Article 15",            year: 2019, genre: ["Crime","Drama"], rating: 8.1, director: "Anubhav Sinha", cast: ["Ayushmann Khurrana","Isha Talwar"], desc: "A police officer investigates a caste-based crime in rural India.", poster: "📜", industry: "Bollywood" },
  { id: 46, title: "Taare Zameen Par",      year: 2007, genre: ["Drama","Family"], rating: 8.4, director: "Aamir Khan", cast: ["Darsheel Safary","Aamir Khan"], desc: "A teacher helps a dyslexic child discover his artistic talent.", poster: "🎨", industry: "Bollywood" },
  { id: 47, title: "Swades",                year: 2004, genre: ["Drama"], rating: 8.2, director: "Ashutosh Gowariker", cast: ["Shah Rukh Khan","Gayatri Joshi"], desc: "A NASA scientist returns to India and helps electrify a remote village.", poster: "🇮🇳", industry: "Bollywood" },
  { id: 48, title: "Rang De Basanti",       year: 2006, genre: ["Drama"], rating: 8.1, director: "Rakeysh Omprakash Mehra", cast: ["Aamir Khan","Siddharth"], desc: "Young friends are transformed after re-enacting the lives of freedom fighters.", poster: "🪁", industry: "Bollywood" },
  { id: 49, title: "Drishyam",              year: 2015, genre: ["Thriller","Crime","Drama"], rating: 8.2, director: "Nishikant Kamat", cast: ["Ajay Devgn","Tabu"], desc: "A man goes to extreme lengths to protect his family from a crime cover-up.", poster: "🕵️", industry: "Bollywood" },
  { id: 50, title: "Barfi!",                year: 2012, genre: ["Romance","Comedy","Drama"], rating: 8.1, director: "Anurag Basu", cast: ["Ranbir Kapoor","Priyanka Chopra"], desc: "A deaf-mute man falls in love amid a complicated romantic triangle.", poster: "💌", industry: "Bollywood" },
  { id: 51, title: "Bajrangi Bhaijaan",     year: 2015, genre: ["Drama","Comedy"], rating: 8.1, director: "Kabir Khan", cast: ["Salman Khan","Harshaali Malhotra"], desc: "A devout man helps a mute Pakistani girl find her way back home.", poster: "🙏", industry: "Bollywood" },
  { id: 52, title: "Kabhi Khushi Kabhie Gham", year: 2001, genre: ["Drama","Romance","Family"], rating: 7.4, director: "Karan Johar", cast: ["Shah Rukh Khan","Kajol"], desc: "A family is torn apart over inheritance and love, and later reunited.", poster: "👨‍👩‍👧‍👦", industry: "Bollywood" },
  { id: 53, title: "Dilwale Dulhania Le Jayenge", year: 1995, genre: ["Romance","Drama"], rating: 8.0, director: "Aditya Chopra", cast: ["Shah Rukh Khan","Kajol"], desc: "Two young NRIs fall in love during a trip across Europe.", poster: "💕", industry: "Bollywood" },

  // ── South Indian (Telugu / Tamil / Malayalam / Kannada) ────────────────
  { id: 54, title: "Baahubali: The Beginning", year: 2015, genre: ["Action","Drama","Fantasy"], rating: 8.0, director: "S.S. Rajamouli", cast: ["Prabhas","Rana Daggubati"], desc: "A young man uncovers his royal destiny in an epic kingdom saga.", poster: "👑", industry: "South" },
  { id: 55, title: "Baahubali 2: The Conclusion", year: 2017, genre: ["Action","Drama","Fantasy"], rating: 8.2, director: "S.S. Rajamouli", cast: ["Prabhas","Anushka Shetty"], desc: "The epic conclusion reveals why Kattappa killed Baahubali.", poster: "⚔️", industry: "South" },
  { id: 56, title: "RRR",                   year: 2022, genre: ["Action","Drama"], rating: 7.8, director: "S.S. Rajamouli", cast: ["N.T. Rama Rao Jr.","Ram Charan"], desc: "Two revolutionaries join forces against British colonial rule.", poster: "🔥", industry: "South" },
  { id: 57, title: "KGF: Chapter 2",        year: 2022, genre: ["Action","Crime","Drama"], rating: 8.4, director: "Prashanth Neel", cast: ["Yash","Sanjay Dutt"], desc: "A gold mine kingpin rises to defend his empire against new threats.", poster: "⛏️", industry: "South" },
  { id: 58, title: "Pushpa: The Rise",      year: 2021, genre: ["Action","Crime","Drama"], rating: 7.6, director: "Sukumar", cast: ["Allu Arjun","Rashmika Mandanna"], desc: "A laborer rises through the ranks of a red sandalwood smuggling syndicate.", poster: "🌳", industry: "South" },
  { id: 59, title: "Vikram",                year: 2022, genre: ["Action","Thriller","Crime"], rating: 8.4, director: "Lokesh Kanagaraj", cast: ["Kamal Haasan","Vijay Sethupathi"], desc: "A special agent investigates a series of murders linked to a drug syndicate.", poster: "🕵️‍♂️", industry: "South" },
  { id: 60, title: "Master",                year: 2021, genre: ["Action","Thriller"], rating: 7.3, director: "Lokesh Kanagaraj", cast: ["Vijay","Vijay Sethupathi"], desc: "An alcoholic professor clashes with a gangster running a juvenile facility.", poster: "🎓", industry: "South" },
  { id: 61, title: "96",                    year: 2018, genre: ["Romance","Drama"], rating: 8.5, director: "C. Prem Kumar", cast: ["Vijay Sethupathi","Trisha"], desc: "Former classmates reunite after 22 years and rekindle old feelings.", poster: "📷", industry: "South" },
  { id: 62, title: "Drishyam (Malayalam)",  year: 2013, genre: ["Thriller","Crime","Drama"], rating: 8.6, director: "Jeethu Joseph", cast: ["Mohanlal","Meena"], desc: "A man uses his knowledge of films to protect his family from a crime.", poster: "🎬", industry: "South" },
  { id: 63, title: "Premam",                year: 2015, genre: ["Romance","Comedy","Drama"], rating: 8.3, director: "Alphonse Puthren", cast: ["Nivin Pauly","Sai Pallavi"], desc: "A young man's journey through three different phases of love.", poster: "🌸", industry: "South" },
  { id: 64, title: "Kantara",               year: 2022, genre: ["Action","Drama","Thriller"], rating: 8.2, director: "Rishab Shetty", cast: ["Rishab Shetty","Sapthami Gowda"], desc: "A forest guard clashes with a local villager over land and tradition in coastal Karnataka.", poster: "🌲", industry: "South" },
  { id: 65, title: "Arjun Reddy",           year: 2017, genre: ["Romance","Drama"], rating: 8.1, director: "Sandeep Reddy Vanga", cast: ["Vijay Deverakonda","Shalini Pandey"], desc: "A brilliant but self-destructive surgeon spirals after a breakup.", poster: "🩺", industry: "South" },
  { id: 66, title: "Jersey",                year: 2019, genre: ["Drama","Sport"], rating: 8.4, director: "Gowtam Tinnanuri", cast: ["Nani","Shraddha Srinath"], desc: "A failed cricketer makes a comeback to fulfill his son's wish for a jersey.", poster: "🏏", industry: "South" },
  { id: 67, title: "Eega",                  year: 2012, genre: ["Fantasy","Action","Romance"], rating: 7.7, director: "S.S. Rajamouli", cast: ["Nani","Samantha"], desc: "A murdered man is reborn as a housefly and seeks revenge on his killer.", poster: "🪰", industry: "South" },
  { id: 68, title: "Super Deluxe",          year: 2019, genre: ["Drama","Mystery"], rating: 8.4, director: "Thiagarajan Kumararaja", cast: ["Vijay Sethupathi","Fahadh Faasil"], desc: "Four interconnected stories explore morality and chaos in one unusual day.", poster: "🎭", industry: "South" },

  // ── Korean (films + dramas) ─────────────────────────────────────────────
  { id: 69, title: "Parasite",              year: 2019, genre: ["Thriller","Drama"],         rating: 8.6, director: "Bong Joon-ho",      cast: ["Song Kang-ho","Lee Sun-kyun"],               desc: "A poor family schemes to become employed by a wealthy family.", poster: "🪲", industry: "Korean" },
  { id: 70, title: "Oldboy",                year: 2003, genre: ["Mystery","Thriller","Drama"], rating: 8.4, director: "Park Chan-wook", cast: ["Choi Min-sik","Yoo Ji-tae"],                desc: "A man imprisoned for 15 years seeks revenge on his captor.", poster: "🔨", industry: "Korean" },
  { id: 71, title: "Train to Busan",        year: 2016, genre: ["Horror","Action","Thriller"], rating: 7.6, director: "Yeon Sang-ho", cast: ["Gong Yoo","Ma Dong-seok"], desc: "Passengers fight for survival on a train during a zombie outbreak.", poster: "🚄", industry: "Korean" },
  { id: 72, title: "The Handmaiden",        year: 2016, genre: ["Romance","Thriller","Drama"], rating: 8.1, director: "Park Chan-wook", cast: ["Kim Min-hee","Kim Tae-ri"], desc: "A con artist and a pickpocket scheme against a wealthy heiress.", poster: "🌷", industry: "Korean" },
  { id: 73, title: "Burning",               year: 2018, genre: ["Mystery","Drama","Thriller"], rating: 7.5, director: "Lee Chang-dong", cast: ["Yoo Ah-in","Steven Yeun"], desc: "A love triangle takes a dark turn when a wealthy man's secret is revealed.", poster: "🔥", industry: "Korean" },
  { id: 74, title: "Decision to Leave",     year: 2022, genre: ["Romance","Mystery","Thriller"], rating: 7.5, director: "Park Chan-wook", cast: ["Park Hae-il","Tang Wei"], desc: "A detective becomes obsessed with the mysterious widow of a murder victim.", poster: "🏔️", industry: "Korean" },
  { id: 75, title: "I Saw the Devil",       year: 2010, genre: ["Thriller","Horror","Crime"], rating: 7.8, director: "Kim Jee-woon", cast: ["Lee Byung-hun","Choi Min-sik"], desc: "A secret agent hunts down the serial killer who murdered his fiancée.", poster: "😈", industry: "Korean" },
  { id: 76, title: "Memories of Murder",    year: 2003, genre: ["Crime","Drama","Mystery"], rating: 8.1, director: "Bong Joon-ho", cast: ["Song Kang-ho","Kim Sang-kyung"], desc: "Detectives in rural Korea struggle to catch a serial killer in the 1980s.", poster: "🔦", industry: "Korean" },
  { id: 77, title: "A Taxi Driver",         year: 2017, genre: ["Drama","History"], rating: 8.0, director: "Jang Hoon", cast: ["Song Kang-ho","Thomas Kretschmann"], desc: "A taxi driver unwittingly becomes involved in the 1980 Gwangju uprising.", poster: "🚕", industry: "Korean" },
  { id: 78, title: "Squid Game",            year: 2021, genre: ["Thriller","Drama","Action"], rating: 8.0, director: "Hwang Dong-hyuk", cast: ["Lee Jung-jae","Park Hae-soo"], desc: "Desperate contestants compete in deadly children's games for a massive cash prize.", poster: "🦑", industry: "Korean" },
  { id: 79, title: "Crash Landing on You",  year: 2019, genre: ["Romance","Comedy","Drama"], rating: 8.7, director: "Lee Jeong-hyo", cast: ["Hyun Bin","Son Ye-jin"], desc: "A South Korean heiress accidentally paraglides into North Korea and falls in love.", poster: "🪂", industry: "Korean" },
  { id: 80, title: "Reply 1988",            year: 2015, genre: ["Drama","Comedy","Family"], rating: 9.0, director: "Shin Won-ho", cast: ["Hyeri","Park Bo-gum"], desc: "Five childhood friends and their families navigate life in 1980s Seoul.", poster: "📻", industry: "Korean" },
  { id: 81, title: "Goblin",                year: 2016, genre: ["Fantasy","Romance","Drama"], rating: 8.6, director: "Lee Eung-bok", cast: ["Gong Yoo","Kim Go-eun"], desc: "An immortal goblin seeks his human bride to end his cursed life.", poster: "👻", industry: "Korean" },

  // ── Punjabi ────────────────────────────────────────────────────────────
  { id: 82, title: "Qissa",                 year: 2013, genre: ["Drama","Fantasy"], rating: 7.5, director: "Anup Singh", cast: ["Irrfan Khan","Tisca Chopra"], desc: "A Punjabi family is haunted by partition trauma and a father's desperate wish for a son.", poster: "🪕", industry: "Punjabi" },
  { id: 83, title: "Chal Mera Putt",        year: 2019, genre: ["Comedy","Drama"], rating: 7.6, director: "Janjot Singh", cast: ["Amrinder Gill","Simi Chahal"], desc: "Punjabi immigrants in the UK navigate visa troubles and cultural identity with humor.", poster: "🛂", industry: "Punjabi" },
  { id: 84, title: "Punjab 1984",           year: 2014, genre: ["Drama","History"], rating: 8.1, director: "Anurag Singh", cast: ["Diljit Dosanjh","Kirron Kher"], desc: "A mother searches for her militant son during the turbulent Punjab insurgency.", poster: "🕊️", industry: "Punjabi" },
  { id: 85, title: "Manje Bistre",          year: 2017, genre: ["Comedy","Romance"], rating: 6.9, director: "Baljit Singh Deo", cast: ["Gippy Grewal","Sonam Bajwa"], desc: "A young man pretends to be married to avoid family pressure, leading to comic chaos.", poster: "😄", industry: "Punjabi" },
  { id: 86, title: "Nikka Zaildar",         year: 2016, genre: ["Comedy","Romance"], rating: 6.8, director: "Simerjit Singh", cast: ["Ammy Virk","Sonam Bajwa"], desc: "A young village landlord's grandson falls for a city girl amid family expectations.", poster: "🏡", industry: "Punjabi" },
  { id: 87, title: "Sardar Ji",             year: 2015, genre: ["Comedy","Horror"], rating: 6.7, director: "Rohit Jugraj", cast: ["Diljit Dosanjh","Neeru Bajwa"], desc: "A ghost hunter is tasked with capturing a British-era ghost causing chaos.", poster: "👻", industry: "Punjabi" },

  // ── Hindi indie / parallel cinema ───────────────────────────────────────
  { id: 88, title: "Masaan",                year: 2015, genre: ["Drama"], rating: 8.1, director: "Neeraj Ghaywan", cast: ["Vicky Kaushal","Richa Chadha"], desc: "Two lives intersect on the banks of the Ganges amid caste and grief.", poster: "🪔", industry: "Bollywood" },
  { id: 89, title: "The Lunchbox",          year: 2013, genre: ["Drama","Romance"], rating: 7.8, director: "Ritesh Batra", cast: ["Irrfan Khan","Nimrat Kaur"], desc: "A mistaken lunchbox delivery sparks an unlikely connection between two strangers.", poster: "🍱", industry: "Bollywood" },
  { id: 90, title: "Udaan",                 year: 2010, genre: ["Drama"], rating: 8.1, director: "Vikramaditya Motwane", cast: ["Rajat Barmecha","Ronit Roy"], desc: "A teenager rebels against his oppressive father to chase his dream of writing.", poster: "✈️", industry: "Bollywood" },

  // ── More animation/world cinema ─────────────────────────────────────────
  { id: 91, title: "Spirited Away",         year: 2001, genre: ["Animation","Family","Fantasy"], rating: 8.6, director: "Hayao Miyazaki", cast: ["Daveigh Chase","Suzanne Pleshette"], desc: "A girl wanders into a world ruled by gods, witches and spirits.", poster: "🌸", industry: "Hollywood" },
  { id: 92, title: "Your Name",             year: 2016, genre: ["Animation","Romance","Fantasy"], rating: 8.4, director: "Makoto Shinkai", cast: ["Ryunosuke Kamiki","Mone Kamishiraishi"], desc: "Two strangers find themselves linked in a bizarre way.", poster: "⭐", industry: "Hollywood" },
];

const ALL_GENRES = [...new Set(MOVIES.flatMap(m => m.genre))].sort();
const ALL_INDUSTRIES = [...new Set(MOVIES.map(m => m.industry))].sort();

function getMood(movie) {
  const g = movie.genre;
  if (g.includes("Horror")) return "Dark";
  if (g.includes("Comedy") || g.includes("Family") || g.includes("Animation")) return "Feel-good";
  if (g.includes("Thriller") || g.includes("Mystery") || g.includes("Crime")) return "Intense";
  if (g.includes("Romance") || g.includes("Music") || g.includes("Musical")) return "Heartfelt";
  if (g.includes("Sci-Fi") || g.includes("Action") || g.includes("Adventure")) return "Thrilling";
  return "Reflective";
}
const ALL_MOODS = ["Feel-good", "Intense", "Dark", "Heartfelt", "Thrilling", "Reflective"];
const MOOD_COLORS = { "Feel-good": "#46d369", "Intense": "#e4b400", "Dark": "#9b59b6", "Heartfelt": "#e91e63", "Thrilling": "#e50914", "Reflective": "#3498db" };

function computeSimilarity(a, b) {
  const breakdown = { genre: 0, director: 0, cast: 0, rating: 0, era: 0, industry: 0 };
  const genreOverlap = a.genre.filter(g => b.genre.includes(g)).length;
  breakdown.genre = genreOverlap * 3;
  if (a.director === b.director) breakdown.director = 4;
  const castOverlap = a.cast.filter(c => b.cast.includes(c)).length;
  breakdown.cast = castOverlap * 2;
  breakdown.rating = Math.max(0, 2 - Math.abs(a.rating - b.rating));
  breakdown.era = Math.max(0, 2 - Math.abs(a.year - b.year) / 5);
  if (a.industry === b.industry) breakdown.industry = 1.5;
  const total = breakdown.genre + breakdown.director + breakdown.cast + breakdown.rating + breakdown.era + breakdown.industry;
  return { total, breakdown };
}

function generateExplanation(liked, movie) {
  // Find the liked movie that contributed most to this recommendation
  let bestMatch = liked[0];
  let bestScore = -1;
  liked.forEach(l => {
    const { total } = computeSimilarity(l, movie);
    if (total > bestScore) { bestScore = total; bestMatch = l; }
  });

  const reasons = [];
  const sharedGenres = bestMatch.genre.filter(g => movie.genre.includes(g));
  const sameDirector = bestMatch.director === movie.director;
  const sharedCast = bestMatch.cast.filter(c => movie.cast.includes(c));
  const sameIndustry = bestMatch.industry === movie.industry;
  const closeRating = Math.abs(bestMatch.rating - movie.rating) <= 0.5;
  const closeEra = Math.abs(bestMatch.year - movie.year) <= 5;

  if (sameDirector) reasons.push(`directed by ${movie.director}, just like ${bestMatch.title}`);
  if (sharedGenres.length > 0) reasons.push(`shares the ${sharedGenres.slice(0, 2).join(" and ")} genre${sharedGenres.length > 1 ? "s" : ""} with ${bestMatch.title}`);
  if (sharedCast.length > 0) reasons.push(`features ${sharedCast[0]}, who also starred in ${bestMatch.title}`);
  if (sameIndustry && reasons.length < 2) reasons.push(`comes from ${movie.industry} cinema, matching your taste in ${bestMatch.title}`);
  if (closeRating && reasons.length < 2) reasons.push(`has a similarly high rating (${movie.rating}) as ${bestMatch.title} (${bestMatch.rating})`);
  if (closeEra && reasons.length < 2) reasons.push(`comes from a similar era as ${bestMatch.title}`);

  if (reasons.length === 0) {
    return `A solid pick based on your overall taste profile from ${liked.length} selected movies.`;
  }

  const top = reasons.slice(0, 2);
  return `Recommended because it ${top.join(" and ")}.`;
}

function getRecommendations(liked, all, moodFilter) {
  const likedIds = new Set(liked.map(m => m.id));
  let pool = all.filter(m => !likedIds.has(m.id));
  if (moodFilter && moodFilter !== "All") pool = pool.filter(m => getMood(m) === moodFilter);

  return pool
    .map(c => {
      const results = liked.map(l => computeSimilarity(l, c));
      const avgTotal = results.reduce((s, r) => s + r.total, 0) / liked.length;
      const mergedBreakdown = { genre: 0, director: 0, cast: 0, rating: 0, era: 0, industry: 0 };
      results.forEach(r => {
        Object.keys(mergedBreakdown).forEach(k => mergedBreakdown[k] += r.breakdown[k]);
      });
      Object.keys(mergedBreakdown).forEach(k => mergedBreakdown[k] = mergedBreakdown[k] / liked.length);
      return {
        ...c,
        matchScore: Math.min(99, Math.round(50 + avgTotal * 8)),
        breakdown: mergedBreakdown,
        mood: getMood(c)
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 12);
}

const S = {
  app: { background: "#0a0a0a", minHeight: "100vh", color: "#e5e5e5", fontFamily: "'Segoe UI', Arial, sans-serif" },
  container: { maxWidth: "1280px", margin: "0 auto", padding: "0 24px 80px" },
  header: { padding: "22px 0 18px", borderBottom: "1px solid #1f1f1f", marginBottom: "28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" },
  logo: { fontSize: "27px", fontWeight: 900, color: "#e50914", letterSpacing: "-1px" },
  tag: { fontSize: "12px", color: "#666", textTransform: "uppercase", letterSpacing: "1px" },
  h2: { fontSize: "19px", fontWeight: 700, marginBottom: "10px", color: "#fff" },
  pills: { display: "flex", flexWrap: "wrap", gap: "6px", minHeight: "28px", marginBottom: "16px" },
  pill: { background: "#e50914", color: "#fff", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" },
  searchInput: { width: "100%", background: "#1a1a1a", border: "1px solid #2d2d2d", borderRadius: "7px", color: "#e5e5e5", fontSize: "14px", padding: "9px 14px", marginBottom: "12px", outline: "none" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" },
  card: (sel) => ({ background: sel ? "#1a0304" : "#141414", border: `1px solid ${sel ? "#e50914" : "#222"}`, borderRadius: "10px", padding: "15px", cursor: "pointer", position: "relative", display: "flex", gap: "11px", transition: "all 0.15s", boxShadow: sel ? "0 0 0 2px rgba(229,9,20,0.25)" : "none" }),
  poster: { fontSize: "32px", flexShrink: 0, width: "42px", textAlign: "center", marginTop: "2px" },
  cardTitle: { fontSize: "13px", fontWeight: 700, color: "#fff", flex: 1, lineHeight: 1.3 },
  cardYear: { fontSize: "11px", color: "#666" },
  matchBadge: (s) => ({ fontSize: "12px", fontWeight: 700, color: s > 85 ? "#46d369" : s > 70 ? "#e4b400" : "#e50914", display: "block", marginBottom: "5px" }),
  industryTag: { fontSize: "9px", padding: "2px 7px", borderRadius: "8px", background: "#2a1a1a", color: "#e89b9b", border: "1px solid #4a2a2a", fontWeight: 600, marginLeft: "6px" },
  genreTag: { background: "#222", color: "#888", fontSize: "9px", padding: "2px 6px", borderRadius: "8px", border: "1px solid #2d2d2d" },
  stars: { display: "flex", alignItems: "center", gap: "1px", margin: "4px 0" },
  desc: { fontSize: "11px", color: "#777", lineHeight: 1.4, margin: "3px 0", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" },
  director: { fontSize: "10px", color: "#555" },
  check: { position: "absolute", top: "8px", right: "8px", background: "#e50914", color: "#fff", width: "20px", height: "20px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "bold" },
  aiBtn: { marginTop: "7px", background: "transparent", border: "1px solid #444", color: "#999", padding: "4px 8px", borderRadius: "5px", fontSize: "10px", cursor: "pointer", width: "100%" },
  breakdownBox: { marginTop: "6px", background: "#0e0e0e", padding: "6px 8px", borderRadius: "5px", fontSize: "9px", color: "#777" },
  explainBox: { marginTop: "6px", background: "#0e0e0e", padding: "8px 10px", borderRadius: "6px", fontSize: "10px", color: "#bbb", lineHeight: 1.5, borderLeft: "2px solid #e50914", fontStyle: "italic" },
  breakdownItem: { display: "flex", justifyContent: "space-between", marginBottom: "2px" },
  cta: { position: "fixed", bottom: 0, left: 0, right: 0, background: "rgba(10,10,10,0.97)", backdropFilter: "blur(8px)", padding: "12px 20px", borderTop: "1px solid #1f1f1f", display: "flex", justifyContent: "center", zIndex: 100 },
  ctaBtn: { background: "#e50914", color: "#fff", border: "none", padding: "12px 36px", borderRadius: "7px", fontSize: "15px", fontWeight: 700, cursor: "pointer" },
  resultsHdr: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px", flexWrap: "wrap", gap: "10px" },
  basedOn: { fontSize: "12px", color: "#555", marginTop: "4px" },
  backBtn: { background: "#1a1a1a", border: "1px solid #2d2d2d", color: "#ccc", padding: "7px 14px", borderRadius: "7px", cursor: "pointer", fontSize: "12px" },
  footer: { textAlign: "center", padding: "24px 0", color: "#333", fontSize: "11px", borderTop: "1px solid #111", marginTop: "40px" },
  hint: { textAlign: "center", color: "#444", fontSize: "12px", marginBottom: "16px" },
  filterPanel: { background: "#111", border: "1px solid #222", borderRadius: "10px", padding: "14px 16px", marginBottom: "18px" },
  filterRow: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" },
  filterRowSpaced: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #1d1d1d" },
  filterLabel: { fontSize: "11px", color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", width: "60px", flexShrink: 0 },
  filterChips: { display: "flex", flexWrap: "wrap", gap: "6px", flex: 1 },
  genreBtn: (active) => ({ background: active ? "#e50914" : "#1a1a1a", border: `1px solid ${active ? "#e50914" : "#2a2a2a"}`, color: active ? "#fff" : "#888", padding: "4px 11px", borderRadius: "14px", fontSize: "11px", cursor: "pointer", fontWeight: active ? 600 : 400 }),
  sortBtn: (a) => ({ background: a ? "#2a2a2a" : "#141414", border: `1px solid ${a ? "#444" : "#222"}`, color: a ? "#fff" : "#888", padding: "4px 10px", borderRadius: "12px", fontSize: "11px", cursor: "pointer" }),
  moodChip: (active, mood) => ({
    background: active ? `${MOOD_COLORS[mood] || "#e50914"}26` : "#1a1a1a",
    border: `1px solid ${active ? (MOOD_COLORS[mood] || "#e50914") : "#2a2a2a"}`,
    color: active ? (MOOD_COLORS[mood] || "#e50914") : "#888",
    padding: "5px 12px", borderRadius: "14px", fontSize: "11px", cursor: "pointer", fontWeight: active ? 700 : 400
  }),
  chartBox: { background: "#111", border: "1px solid #222", borderRadius: "10px", padding: "16px", marginBottom: "20px" },
  chartTitle: { fontSize: "13px", fontWeight: 700, color: "#ccc", marginBottom: "12px" },
  chartRow: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "7px" },
  chartLabel: { fontSize: "11px", color: "#999", width: "70px", flexShrink: 0 },
  chartBarBg: { flex: 1, height: "8px", background: "#1f1f1f", borderRadius: "4px", overflow: "hidden" },
  chartBarFill: (pct, color) => ({ width: `${pct}%`, height: "100%", background: color || "#e50914", borderRadius: "4px", transition: "width 0.4s" }),
  chartPct: { fontSize: "10px", color: "#666", width: "30px", textAlign: "right" },
};

function MovieCard({ movie, isSelected, onToggle, showMatch, showBreakdown, onToggleBreakdown, explanation, showExplain, onToggleExplain }) {
  return (
    <div style={S.card(isSelected)} onClick={() => onToggle(movie)}>
      <div style={S.poster}>{movie.poster}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px", gap: "6px" }}>
          <span style={S.cardTitle}>{movie.title}</span>
          <span style={S.cardYear}>{movie.year}</span>
        </div>
        {showMatch && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span style={S.matchBadge(movie.matchScore)}>{movie.matchScore}% Match</span>
            {movie.mood && <span style={{ fontSize: "9px", padding: "2px 8px", borderRadius: "10px", background: `${MOOD_COLORS[movie.mood]}22`, color: MOOD_COLORS[movie.mood], border: `1px solid ${MOOD_COLORS[movie.mood]}55`, fontWeight: 600 }}>{movie.mood}</span>}
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "3px", marginBottom: "4px" }}>
          {movie.genre.map(g => <span key={g} style={S.genreTag}>{g}</span>)}
          <span style={S.industryTag}>{movie.industry}</span>
        </div>
        <div style={S.stars}>
          {[...Array(5)].map((_, i) => <span key={i} style={{ color: i < Math.round(movie.rating / 2) ? "#e50914" : "#333", fontSize: "12px" }}>★</span>)}
          <span style={{ color: "#666", fontSize: "10px", marginLeft: "3px" }}>{movie.rating}</span>
        </div>
        <p style={S.desc}>{movie.desc}</p>
        <p style={S.director}>Dir: {movie.director}</p>

        {showMatch && explanation && (
          <div onClick={e => e.stopPropagation()}>
            <button style={S.aiBtn} onClick={() => onToggleExplain(movie.id)}>
              {showExplain ? "Hide reason ▲" : "✨ Why this recommendation? ▼"}
            </button>
            {showExplain && (
              <p style={S.explainBox}>{explanation}</p>
            )}
          </div>
        )}

        {showMatch && movie.breakdown && (
          <div onClick={e => e.stopPropagation()}>
            <button style={S.aiBtn} onClick={() => onToggleBreakdown(movie.id)}>
              {showBreakdown ? "Hide score breakdown ▲" : "How is this scored? ▼"}
            </button>
            {showBreakdown && (
              <div style={S.breakdownBox}>
                {Object.entries(movie.breakdown).filter(([,v]) => v > 0).map(([k, v]) => (
                  <div key={k} style={S.breakdownItem}>
                    <span style={{ textTransform: "capitalize" }}>{k} match</span>
                    <span>{v.toFixed(1)} pts</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      {isSelected && <div style={S.check}>✓</div>}
    </div>
  );
}

function TasteChart({ selected }) {
  if (selected.length === 0) return null;
  const genreCounts = {};
  selected.forEach(m => m.genre.forEach(g => genreCounts[g] = (genreCounts[g] || 0) + 1));
  const total = selected.length;
  const sorted = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = sorted[0]?.[1] || 1;

  return (
    <div style={S.chartBox}>
      <div style={S.chartTitle}>📊 Your Taste Profile (Genre Distribution)</div>
      {sorted.map(([g, count]) => (
        <div key={g} style={S.chartRow}>
          <span style={S.chartLabel}>{g}</span>
          <div style={S.chartBarBg}>
            <div style={S.chartBarFill((count / max) * 100, "#e50914")} />
          </div>
          <span style={S.chartPct}>{count}/{total}</span>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState("pick");
  const [selected, setSelected] = useState([]);
  const [genre, setGenre] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [search, setSearch] = useState("");
  const [recs, setRecs] = useState([]);
  const [sort, setSort] = useState("match");
  const [moodFilter, setMoodFilter] = useState("All");
  const [breakdownOpen, setBreakdownOpen] = useState(null);
  const [explainOpen, setExplainOpen] = useState(null);
  const [watchHistory, setWatchHistory] = useState([]);

  const toggle = useCallback((movie) => {
    if (step !== "pick") return;
    setSelected(prev =>
      prev.find(m => m.id === movie.id)
        ? prev.filter(m => m.id !== movie.id)
        : prev.length < 5 ? [...prev, movie] : prev
    );
  }, [step]);

  const filtered = MOVIES.filter(m =>
    (genre === "All" || m.genre.includes(genre)) &&
    (industry === "All" || m.industry === industry) &&
    (m.title.toLowerCase().includes(search.toLowerCase()) || m.genre.some(g => g.toLowerCase().includes(search.toLowerCase())))
  );

  const showResults = () => {
    setRecs(getRecommendations(selected, MOVIES, "All"));
    setStep("results");
    setWatchHistory(prev => [...new Set([...prev, ...selected.map(m => m.id)])]);
  };

  const moodFiltered = moodFilter === "All" ? recs : recs.filter(m => m.mood === moodFilter);
  const sorted = [...moodFiltered].sort((a, b) =>
    sort === "match" ? b.matchScore - a.matchScore :
    sort === "rating" ? b.rating - a.rating : b.year - a.year
  );

  return (
    <div style={S.app}>
      <div style={S.container}>
        <header style={S.header}>
          <span style={S.logo}>🎬 CineMatch AI</span>
          <span style={S.tag}>Hollywood · Bollywood · South · Korean · Punjabi</span>
        </header>

        {step === "pick" && (
          <>
            <h2 style={S.h2}>Pick movies you love <span style={{ color: "#555", fontWeight: 400, fontSize: "14px" }}>({selected.length}/5)</span></h2>
            <div style={S.pills}>
              {selected.map(m => (
                <span key={m.id} style={S.pill} onClick={() => toggle(m)}>{m.poster} {m.title} ✕</span>
              ))}
            </div>
            {selected.length === 0 && <p style={S.hint}>Select at least 2 movies to get personalized recommendations</p>}
            <TasteChart selected={selected} />

            <input
              style={S.searchInput}
              placeholder="🔍  Search by title or genre..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <div style={S.filterPanel}>
              <div style={S.filterRow}>
                <span style={S.filterLabel}>Industry</span>
                <div style={S.filterChips}>
                  {["All", ...ALL_INDUSTRIES].map(ind => (
                    <button key={ind} style={S.genreBtn(industry === ind)} onClick={() => setIndustry(ind)}>{ind}</button>
                  ))}
                </div>
              </div>
              <div style={S.filterRowSpaced}>
                <span style={S.filterLabel}>Genre</span>
                <div style={S.filterChips}>
                  {["All", ...ALL_GENRES].map(g => (
                    <button key={g} style={S.genreBtn(genre === g)} onClick={() => setGenre(g)}>{g}</button>
                  ))}
                </div>
              </div>
            </div>

            <div style={S.grid}>
              {filtered.map(m => (
                <MovieCard key={m.id} movie={m} isSelected={!!selected.find(s => s.id === m.id)} onToggle={toggle} />
              ))}
            </div>

            {filtered.length === 0 && <p style={S.hint}>No movies match these filters — try a different combination.</p>}

            {selected.length >= 2 && (
              <div style={S.cta}>
                <button style={S.ctaBtn} onClick={showResults}>
                  Get My Recommendations →
                </button>
              </div>
            )}
          </>
        )}

        {step === "results" && (
          <>
            <div style={S.resultsHdr}>
              <div>
                <h2 style={S.h2}>Your Personalized Picks ✨</h2>
                <p style={S.basedOn}>Based on: {selected.map(m => `${m.poster} ${m.title}`).join(" · ")}</p>
              </div>
              <button style={S.backBtn} onClick={() => { setStep("pick"); setRecs([]); }}>← Change Picks</button>
            </div>

            <div style={S.filterPanel}>
              <div style={S.filterRow}>
                <span style={S.filterLabel}>Sort</span>
                <div style={S.filterChips}>
                  {[["match","Best Match"],["rating","Rating"],["year","Newest"]].map(([v,l]) => (
                    <button key={v} style={S.sortBtn(sort === v)} onClick={() => setSort(v)}>{l}</button>
                  ))}
                </div>
              </div>
              <div style={S.filterRowSpaced}>
                <span style={S.filterLabel}>Mood</span>
                <div style={S.filterChips}>
                  {["All", ...ALL_MOODS].map(m => (
                    <button key={m} style={S.moodChip(moodFilter === m, m)} onClick={() => setMoodFilter(m)}>{m}</button>
                  ))}
                </div>
              </div>
            </div>

            <div style={S.grid}>
              {sorted.map(m => (
                <MovieCard
                  key={m.id} movie={m} isSelected={false} onToggle={() => {}}
                  showMatch
                  showBreakdown={breakdownOpen === m.id}
                  onToggleBreakdown={(id) => setBreakdownOpen(prev => prev === id ? null : id)}
                  explanation={generateExplanation(selected, m)}
                  showExplain={explainOpen === m.id}
                  onToggleExplain={(id) => setExplainOpen(prev => prev === id ? null : id)}
                />
              ))}
            </div>

            {sorted.length === 0 && <p style={S.hint}>No movies match this mood filter — try another mood.</p>}
          </>
        )}

        <footer style={S.footer}>
          CineMatch AI · Content-Based Filtering Engine · {MOVIES.length} Movies · Multi-Industry Dataset · 2026
          {watchHistory.length > 0 && ` · ${watchHistory.length} movies in your taste profile`}
        </footer>
      </div>
    </div>
  );
}

