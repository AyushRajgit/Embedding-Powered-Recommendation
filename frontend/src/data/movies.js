const image = (path, size = 'w500') => `https://image.tmdb.org/t/p/${size}${path}`;

export const movies = [
  {
    id: 157336, title: 'Interstellar', year: 2014, rating: 8.7, runtime: '2h 49m',
    releaseDate: 'November 5, 2014', genres: ['Sci-Fi', 'Adventure', 'Drama'],
    poster: image('/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'), backdrop: image('/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg', 'w1280'),
    overview: 'When Earth becomes uninhabitable, a team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.',
    tags: ['space', 'cosmic', 'mind-bending', 'time', 'philosophical', 'emotional', 'humanity', 'black hole', 'dreamlike'],
    matchScore: 98, featured: true,
  },
  {
    id: 693134, title: 'Dune: Part Two', year: 2024, rating: 8.5, runtime: '2h 47m',
    releaseDate: 'March 1, 2024', genres: ['Sci-Fi', 'Adventure'],
    poster: image('/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg'), backdrop: image('/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg', 'w1280'),
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    tags: ['desert', 'space opera', 'epic', 'politics', 'prophecy', 'future', 'war', 'immersive'], matchScore: 95,
  },
  {
    id: 335984, title: 'Blade Runner 2049', year: 2017, rating: 8.0, runtime: '2h 44m',
    releaseDate: 'October 6, 2017', genres: ['Sci-Fi', 'Mystery', 'Drama'],
    poster: image('/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'), backdrop: image('/ilRyazdMJwN05exqhwK4tMKBYZs.jpg', 'w1280'),
    overview: 'A young blade runner uncovers a secret that could plunge what remains of society into chaos, leading him to a long-hidden legend.',
    tags: ['neo noir', 'cyberpunk', 'android', 'identity', 'melancholy', 'philosophical', 'dystopian', 'slow burn', 'rain'], matchScore: 94,
  },
  {
    id: 329865, title: 'Arrival', year: 2016, rating: 7.9, runtime: '1h 56m',
    releaseDate: 'November 11, 2016', genres: ['Sci-Fi', 'Drama', 'Mystery'],
    poster: image('/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg'), backdrop: image('/yIZ1xendyqKvY3FGeeUYUd5X9Mm.jpg', 'w1280'),
    overview: 'A linguist is recruited to communicate with mysterious visitors from space, and discovers language can transform the way we experience time.',
    tags: ['aliens', 'first contact', 'language', 'emotional', 'thoughtful', 'time', 'philosophical', 'quiet', 'mystery'], matchScore: 92,
  },
  {
    id: 264660, title: 'Ex Machina', year: 2015, rating: 7.7, runtime: '1h 48m',
    releaseDate: 'April 10, 2015', genres: ['Sci-Fi', 'Thriller', 'Drama'],
    poster: image('/btbRB7BrD887j5NrvjxceRDmaot.jpg'), backdrop: image('/dXeqrkSBUBYkFW7tgg2jIKBr9kJ.jpg', 'w1280'),
    overview: 'A programmer is invited to administer the Turing test to an intelligent humanoid robot in a secluded research facility.',
    tags: ['artificial intelligence', 'robot', 'contained', 'psychological', 'tense', 'ethics', 'mind game', 'tech', 'dark'], matchScore: 91,
  },
  {
    id: 27205, title: 'Inception', year: 2010, rating: 8.4, runtime: '2h 28m',
    releaseDate: 'July 16, 2010', genres: ['Sci-Fi', 'Action', 'Adventure'],
    poster: image('/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg'), backdrop: image('/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg', 'w1280'),
    overview: 'A skilled thief who steals secrets through dream-sharing technology is offered a chance to have his criminal record erased.',
    tags: ['dream', 'mind-bending', 'heist', 'reality', 'layered', 'action', 'memory', 'puzzle', 'time'], matchScore: 90,
  },
  {
    id: 87101, title: 'Edge of Tomorrow', year: 2014, rating: 7.9, runtime: '1h 53m',
    releaseDate: 'June 6, 2014', genres: ['Action', 'Sci-Fi'],
    poster: image('/uUHvlkLavotfGsNtosDy8ShsIYF.jpg'), backdrop: image('/7mgKeg18Qml5nJQa2nO5e3Vf4zE.jpg', 'w1280'),
    overview: 'Caught in a time loop during a war with an alien race, a reluctant soldier keeps reliving the same day—and learning how to win.',
    tags: ['time loop', 'aliens', 'war', 'action', 'replay', 'future', 'fast paced', 'invasion'], matchScore: 88,
  },
  {
    id: 419430, title: 'Get Out', year: 2017, rating: 7.6, runtime: '1h 44m',
    releaseDate: 'February 24, 2017', genres: ['Horror', 'Mystery', 'Thriller'],
    poster: image('/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg'), backdrop: image('/9X7YweCJw3q8Mcf6GadxReFEksM.jpg', 'w1280'),
    overview: 'A weekend visit to meet his girlfriend’s family turns unsettling for a young photographer, who discovers the real reason for the invitation.',
    tags: ['social thriller', 'satire', 'unsettling', 'mystery', 'psychological', 'dark humor', 'twist', 'tense'], matchScore: 87,
  },
  {
    id: 603, title: 'The Matrix', year: 1999, rating: 8.2, runtime: '2h 16m',
    releaseDate: 'March 31, 1999', genres: ['Sci-Fi', 'Action'],
    poster: image('/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg'), backdrop: image('/icmmSD4vTTDKOq2vvdulafOGw93.jpg', 'w1280'),
    overview: 'A computer hacker discovers reality is a simulation and joins a rebellion against the machines that built it.',
    tags: ['simulation', 'reality', 'cyberpunk', 'philosophical', 'action', 'future', 'mind-bending', 'chosen one'], matchScore: 89,
  },
  {
    id: 550, title: 'Fight Club', year: 1999, rating: 8.4, runtime: '2h 19m',
    releaseDate: 'October 15, 1999', genres: ['Drama', 'Thriller'],
    poster: image('/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg'), backdrop: image('/52AfXWuXCHn3UjD17rBruA9f5qb.jpg', 'w1280'),
    overview: 'An insomniac office worker and a charismatic soap maker form an underground club that becomes something far more dangerous.',
    tags: ['identity', 'psychological', 'twist', 'dark', 'unreliable narrator', 'intense', 'cult classic', 'mind-bending'], matchScore: 89,
  },
  {
    id: 77, title: 'Memento', year: 2000, rating: 8.2, runtime: '1h 53m',
    releaseDate: 'October 11, 2000', genres: ['Mystery', 'Thriller'],
    poster: image('/fQMSaP88cf1nz4qwuNEEFtazuDM.jpg'), backdrop: image('/x4biAVdPVCghBlsVIzB6NmbghIz.jpg', 'w1280'),
    overview: 'A man with short-term memory loss uses notes and tattoos to hunt for the person he believes murdered his wife.',
    tags: ['memory', 'nonlinear', 'mystery', 'mind-bending', 'thriller', 'twist', 'psychological', 'puzzle'], matchScore: 88,
  },
  {
    id: 1124, title: 'The Prestige', year: 2006, rating: 8.2, runtime: '2h 10m',
    releaseDate: 'October 20, 2006', genres: ['Drama', 'Mystery', 'Thriller'],
    poster: image('/tRNlZbgNCNOpLpbPEz5L8G8A0JN.jpg'), backdrop: image('/yCnJT53HMXAK87xzPAdjdYhZ3JE.jpg', 'w1280'),
    overview: 'Two rival magicians in Victorian London push their craft to the edge in an escalating contest of obsession and sacrifice.',
    tags: ['rivalry', 'magic', 'twist', 'obsession', 'mystery', 'dark', 'period', 'mind game'], matchScore: 90,
  },
  {
    id: 13, title: 'Forrest Gump', year: 1994, rating: 8.5, runtime: '2h 22m',
    releaseDate: 'July 6, 1994', genres: ['Drama', 'Romance'],
    poster: image('/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg'), backdrop: image('/8x8iF9G0Y1v3JZ6lcm9pWQStv3G.jpg', 'w1280'),
    overview: 'Through decades of change, a gentle-hearted man finds himself at the center of remarkable moments in American history.',
    tags: ['heartwarming', 'emotional', 'love', 'life story', 'uplifting', 'friendship', 'classic', 'nostalgia'], matchScore: 86,
  },
  {
    id: 38, title: 'Eternal Sunshine of the Spotless Mind', year: 2004, rating: 8.1, runtime: '1h 48m',
    releaseDate: 'March 19, 2004', genres: ['Sci-Fi', 'Romance', 'Drama'],
    poster: image('/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg'), backdrop: image('/7U2m2dMSIfHx2gWXKq78Xj1weuH.jpg', 'w1280'),
    overview: 'After a painful breakup, a couple undergoes a procedure to erase each other from their memories, only to find their way back through them.',
    tags: ['memory', 'love', 'romance', 'emotional', 'dreamlike', 'bittersweet', 'mind-bending', 'indie'], matchScore: 91,
  },
  {
    id: 106, title: 'Predestination', year: 2014, rating: 7.4, runtime: '1h 37m',
    releaseDate: 'August 28, 2014', genres: ['Sci-Fi', 'Thriller'],
    poster: image('/bU0Oq2vXkJAVLFUX9R1k8Qk4G3n.jpg'), backdrop: image('/8kSerJrhrJWKLk1LViesGcnrUPE.jpg', 'w1280'),
    overview: 'A temporal agent travels through time to stop a devastating criminal plot in a mystery that keeps folding back on itself.',
    tags: ['time travel', 'paradox', 'identity', 'mind-bending', 'mystery', 'philosophical', 'twist', 'time loop'], matchScore: 87,
  },
  {
    id: 419704, title: 'Ad Astra', year: 2019, rating: 6.5, runtime: '2h 3m',
    releaseDate: 'September 20, 2019', genres: ['Sci-Fi', 'Adventure', 'Drama'],
    poster: image('/xBHvZcjRiWyobQ9kxBhO6B2dtRI.jpg'), backdrop: image('/5BwqwxMEjeFtdknRV792Svo0K1v.jpg', 'w1280'),
    overview: 'An astronaut journeys to the outer edges of the solar system to find his missing father and answer questions that threaten Earth.',
    tags: ['space', 'loneliness', 'father son', 'philosophical', 'emotional', 'slow burn', 'cosmic', 'reflective'], matchScore: 82,
  },
  {
    id: 530385, title: 'Midsommar', year: 2019, rating: 7.1, runtime: '2h 28m',
    releaseDate: 'July 3, 2019', genres: ['Horror', 'Drama', 'Mystery'],
    poster: image('/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg'), backdrop: image('/3rwszCm4XyBtI2Qz91MTEKtX25s.jpg', 'w1280'),
    overview: 'A grieving student joins her boyfriend on a trip to a rural Swedish festival that slowly reveals its unsettling traditions.',
    tags: ['folk horror', 'unsettling', 'psychological', 'cult', 'bright horror', 'eerie', 'slow burn', 'grief'], matchScore: 85,
  },
  {
    id: 64688, title: '21 Jump Street', year: 2012, rating: 7.2, runtime: '1h 49m',
    releaseDate: 'March 16, 2012', genres: ['Comedy', 'Action'],
    poster: image('/8v6DLb8T8S5tGId1qZ0a6w8oWf8.jpg'), backdrop: image('/tGI6W7sYB75vT7rGZEJ4pU4s6kY.jpg', 'w1280'),
    overview: 'Two rookie cops go undercover as high school students and discover that returning to teenage life is its own kind of chaos.',
    tags: ['comedy', 'funny', 'buddy cop', 'action', 'lighthearted', 'school', 'fast paced'], matchScore: 80,
  },
];

export const movieById = (id) => movies.find((movie) => String(movie.id) === String(id));

export const collections = [
  { title: 'Trending Now', eyebrow: 'THE MOMENT', ids: [693134, 157336, 335984, 329865, 419430, 27205] },
  { title: 'Popular Movies', eyebrow: 'CROWD FAVORITES', ids: [27205, 603, 157336, 550, 335984, 13] },
  { title: 'Sci-Fi Universe', eyebrow: 'BEYOND THE KNOWN', ids: [157336, 693134, 329865, 335984, 264660, 603, 87101] },
  { title: 'Psychological Thrillers', eyebrow: 'INTO THE MIND', ids: [77, 550, 419430, 1124, 264660, 530385] },
  { title: 'Hidden Gems', eyebrow: 'WORTH THE DISCOVERY', ids: [106, 38, 264660, 329865, 419704] },
  { title: 'Recommended For You', eyebrow: 'PICKED FOR YOUR NEXT NIGHT IN', ids: [329865, 27205, 38, 1124, 157336, 77] },
].map((collection) => ({ ...collection, movies: collection.ids.map(movieById).filter(Boolean) }));

export const suggestions = [
  'Mind-bending sci-fi with a dark philosophical storyline',
  'A tense psychological thriller with a twist ending',
  'Something emotional about love, memory, and second chances',
  'An atmospheric space adventure that feels totally immersive',
];

export const genres = ['Sci-Fi', 'Thriller', 'Drama', 'Adventure', 'Mystery', 'Horror', 'Romance', 'Comedy'];
