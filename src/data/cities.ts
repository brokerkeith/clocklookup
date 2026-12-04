import batch1 from "./cities-batch-1.json";
import batch2 from "./cities-batch-2.json";
import batch3 from "./cities-batch-3.json";
import batch4 from "./cities-batch-4.json";
import batch5 from "./cities-batch-5.json";
export interface CityInfo {
  slug: string;
  name: string;
  country: string;
  timeZone: string;
  summary: string;
}

export const majorCities: CityInfo[] = [
  { slug: "new-york", name: "New York", country: "United States", timeZone: "America/New_York", summary: "Eastern Time hub for US finance, media, and East Coast travel." },
  { slug: "los-angeles", name: "Los Angeles", country: "United States", timeZone: "America/Los_Angeles", summary: "Pacific Time hub for entertainment, tech, and West Coast business." },
  { slug: "chicago", name: "Chicago", country: "United States", timeZone: "America/Chicago", summary: "Central Time hub in the American Midwest." },
  { slug: "toronto", name: "Toronto", country: "Canada", timeZone: "America/Toronto", summary: "Eastern Time financial and cultural center of Canada." },
  { slug: "mexico-city", name: "Mexico City", country: "Mexico", timeZone: "America/Mexico_City", summary: "Central Time capital of Mexico." },
  { slug: "sao-paulo", name: "São Paulo", country: "Brazil", timeZone: "America/Sao_Paulo", summary: "Major business and economic hub of South America." },
  { slug: "london", name: "London", country: "United Kingdom", timeZone: "Europe/London", summary: "Global financial center observing Greenwich Mean Time and British Summer Time." },
  { slug: "paris", name: "Paris", country: "France", timeZone: "Europe/Paris", summary: "Central European Time capital of France." },
  { slug: "berlin", name: "Berlin", country: "Germany", timeZone: "Europe/Berlin", summary: "Central European Time capital of Germany." },
  { slug: "madrid", name: "Madrid", country: "Spain", timeZone: "Europe/Madrid", summary: "Central European Time capital of Spain." },
  { slug: "rome", name: "Rome", country: "Italy", timeZone: "Europe/Rome", summary: "Central European Time capital of Italy." },
  { slug: "zurich", name: "Zurich", country: "Switzerland", timeZone: "Europe/Zurich", summary: "Central European Time banking and travel hub." },
  { slug: "cairo", name: "Cairo", country: "Egypt", timeZone: "Africa/Cairo", summary: "Eastern European Time capital of Egypt." },
  { slug: "dubai", name: "Dubai", country: "UAE", timeZone: "Asia/Dubai", summary: "Gulf Standard Time global aviation and trade hub." },
  { slug: "riyadh", name: "Riyadh", country: "Saudi Arabia", timeZone: "Asia/Riyadh", summary: "Arabia Standard Time capital of Saudi Arabia." },
  { slug: "mumbai", name: "Mumbai", country: "India", timeZone: "Asia/Kolkata", summary: "India Standard Time financial and entertainment center." },
  { slug: "bangkok", name: "Bangkok", country: "Thailand", timeZone: "Asia/Bangkok", summary: "Indochina Time capital of Thailand." },
  { slug: "singapore", name: "Singapore", country: "Singapore", timeZone: "Asia/Singapore", summary: "Singapore Standard Time global trade and tech hub." },
  { slug: "hong-kong", name: "Hong Kong", country: "China", timeZone: "Asia/Hong_Kong", summary: "Hong Kong Time international financial center." },
  { slug: "seoul", name: "Seoul", country: "South Korea", timeZone: "Asia/Seoul", summary: "Korea Standard Time capital of South Korea." },
  { slug: "tokyo", name: "Tokyo", country: "Japan", timeZone: "Asia/Tokyo", summary: "Japan Standard Time capital of Japan." },
  { slug: "sydney", name: "Sydney", country: "Australia", timeZone: "Australia/Sydney", summary: "Australian Eastern Time major city in New South Wales." },
  { slug: "auckland", name: "Auckland", country: "New Zealand", timeZone: "Pacific/Auckland", summary: "New Zealand Time major city in the Southern Hemisphere." },
{
    "slug": "johannesburg",
    "name": "Johannesburg",
    "country": "South Africa",
    "timeZone": "Africa/Johannesburg",
    "summary": "South Africa Standard Time hub for business, finance, and southern African travel."
  }
];

export const allCities: CityInfo[] = [
  ...majorCities,
  ...(batch1 as CityInfo[]),
  ...(batch2 as CityInfo[]),
  ...(batch3 as CityInfo[]),
  ...(batch4 as CityInfo[]),
  ...(batch5 as CityInfo[])
];