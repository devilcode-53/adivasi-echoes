import statesDataRaw from './states_local.json';

export interface TribeInfo {
  name: string;
  history: string;
  language: string;
  food: string;
  clothing: string;
  ornaments: string;
  festivals: string;
  foodImages: string[];
  clothingImages: string[];
  ornamentsImages: string[];
  festivalsImages: string[];
}

export interface StateInfo {
  name: string;
  mapUrl: string;
  tribes: TribeInfo[];
}

export const statesData: StateInfo[] = statesDataRaw;
