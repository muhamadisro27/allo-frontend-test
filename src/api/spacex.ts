export interface Rocket {
  id: string;
  name: string;
  description: string;
  flickr_images: string[];
  cost_per_launch: number;
  country: string;
  first_flight: string;
}

const SPACEX_BASE_URL = 'https://api.spacexdata.com/v4';

export async function fetchRockets(): Promise<Rocket[]> {
  const response = await fetch(`${SPACEX_BASE_URL}/rockets`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch rockets.');
  }

  const data = (await response.json()) as Rocket[];
  return data;
}

