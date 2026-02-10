import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data - First 5 characters from Rick & Morty API
let characters = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: {
      name: 'Earth (C-137)',
      url: 'https://rickandmortyapi.com/api/location/1',
    },
    location: {
      name: 'Citadel of Ricks',
      url: 'https://rickandmortyapi.com/api/location/3',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/1',
      'https://rickandmortyapi.com/api/episode/2',
    ],
    url: 'https://rickandmortyapi.com/api/character/1',
    created: '2017-11-04T18:48:46.250Z',
    bestSentence: 'Wubba Lubba Dub Dub!',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: {
      name: 'unknown',
      url: '',
    },
    location: {
      name: 'Citadel of Ricks',
      url: 'https://rickandmortyapi.com/api/location/3',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/1',
      'https://rickandmortyapi.com/api/episode/2',
    ],
    url: 'https://rickandmortyapi.com/api/character/2',
    created: '2017-11-04T18:50:21.651Z',
    bestSentence: 'Aw geez, Rick!',
  },
  {
    id: 3,
    name: 'Summer Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Female',
    origin: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    location: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/6',
      'https://rickandmortyapi.com/api/episode/7',
    ],
    url: 'https://rickandmortyapi.com/api/character/3',
    created: '2017-11-04T19:09:56.428Z',
    bestSentence: '',
  },
  {
    id: 4,
    name: 'Beth Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Female',
    origin: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    location: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/6',
      'https://rickandmortyapi.com/api/episode/7',
    ],
    url: 'https://rickandmortyapi.com/api/character/4',
    created: '2017-11-04T19:22:43.665Z',
    bestSentence: '',
  },
  {
    id: 5,
    name: 'Jerry Smith',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    location: {
      name: 'Earth (Replacement Dimension)',
      url: 'https://rickandmortyapi.com/api/location/20',
    },
    image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
    episode: [
      'https://rickandmortyapi.com/api/episode/6',
      'https://rickandmortyapi.com/api/episode/7',
    ],
    url: 'https://rickandmortyapi.com/api/character/5',
    created: '2017-11-04T19:26:56.301Z',
    bestSentence: '',
  },
];

// GET - List all characters with pagination and search
app.get('/api/character', (req, res) => {
  const { page = 1, name = '' } = req.query;
  const pageNum = parseInt(page);
  
  console.log(`📝 GET /api/character - page: ${page}, name: "${name}"`);
  
  // Filter by name if provided
  let filteredCharacters = characters;
  if (name && name.trim() !== '') {
    const searchTerm = name.trim().toLowerCase();
    filteredCharacters = characters.filter((c) =>
      c.name.toLowerCase().includes(searchTerm)
    );
    console.log(`🔍 Filtering by "${searchTerm}" - Found ${filteredCharacters.length} characters`);
  } else {
    console.log(`📋 No filter applied - Returning all ${characters.length} characters`);
  }
  
  // For simplicity, return all results in one page for local server
  // You could implement real pagination if needed
  res.json({
    info: {
      count: filteredCharacters.length,
      pages: 1,
      next: null,
      prev: null,
    },
    results: filteredCharacters,
  });
});

// GET - Get a single character by ID
app.get('/api/character/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const character = characters.find((c) => c.id === id);

  if (character) {
    res.json(character);
  } else {
    res.status(404).json({ error: 'Character not found' });
  }
});

// PUT - Update a character
app.put('/api/character/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const characterIndex = characters.findIndex((c) => c.id === id);

  if (characterIndex !== -1) {
    // Update the character with the new data
    characters[characterIndex] = {
      ...characters[characterIndex],
      ...req.body,
    };
    res.json(characters[characterIndex]);
  } else {
    res.status(404).json({ error: 'Character not found' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API available at http://localhost:${PORT}/api/character`);
});
