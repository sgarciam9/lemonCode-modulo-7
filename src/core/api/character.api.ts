import axios from 'axios';
import { 
  Character, 
  CharacterApiResponse,
  Location,
  LocationApiResponse,
  Episode,
  EpisodeApiResponse
} from '../models/character.model';

// Change this to switch between real API and local server
const USE_LOCAL_SERVER = true;

const RICK_AND_MORTY_API = 'https://rickandmortyapi.com/api';
const LOCAL_API = 'http://localhost:3001/api';

const BASE_URL = USE_LOCAL_SERVER ? LOCAL_API : RICK_AND_MORTY_API;

export interface GetCharactersParams {
  page?: number;
  name?: string;
}

export const characterApi = {
  getCharacters: async (params: GetCharactersParams = {}): Promise<CharacterApiResponse> => {
    const { page = 1, name = '' } = params;
    const queryParams = new URLSearchParams();
    
    if (page) queryParams.append('page', page.toString());
    if (name) queryParams.append('name', name);
    
    const url = `${BASE_URL}/character${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    const response = await axios.get<CharacterApiResponse>(url);
    return response.data;
  },

  getCharacter: async (id: string): Promise<Character> => {
    const response = await axios.get<Character>(`${BASE_URL}/character/${id}`);
    return response.data;
  },

  updateCharacter: async (id: string, character: Partial<Character>): Promise<Character> => {
    if (!USE_LOCAL_SERVER) {
      throw new Error('Update is only available with local server');
    }
    const response = await axios.put<Character>(`${BASE_URL}/character/${id}`, character);
    return response.data;
  },
};

export interface GetLocationsParams {
  page?: number;
  name?: string;
}

export const locationApi = {
  getLocations: async (params: GetLocationsParams = {}): Promise<LocationApiResponse> => {
    const { page = 1, name = '' } = params;
    const queryParams = new URLSearchParams();
    
    if (page) queryParams.append('page', page.toString());
    if (name) queryParams.append('name', name);
    
    const url = `${RICK_AND_MORTY_API}/location${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    const response = await axios.get<LocationApiResponse>(url);
    return response.data;
  },

  getLocation: async (id: string): Promise<Location> => {
    const response = await axios.get<Location>(`${RICK_AND_MORTY_API}/location/${id}`);
    return response.data;
  },
};

export interface GetEpisodesParams {
  page?: number;
  name?: string;
}

export const episodeApi = {
  getEpisodes: async (params: GetEpisodesParams = {}): Promise<EpisodeApiResponse> => {
    const { page = 1, name = '' } = params;
    const queryParams = new URLSearchParams();
    
    if (page) queryParams.append('page', page.toString());
    if (name) queryParams.append('name', name);
    
    const url = `${RICK_AND_MORTY_API}/episode${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    const response = await axios.get<EpisodeApiResponse>(url);
    return response.data;
  },

  getEpisode: async (id: string): Promise<Episode> => {
    const response = await axios.get<Episode>(`${RICK_AND_MORTY_API}/episode/${id}`);
    return response.data;
  },
};
