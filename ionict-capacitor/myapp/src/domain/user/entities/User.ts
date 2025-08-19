export interface User {
  id: string;
  name: string;
  title: string;
  description: string;
  avatar: string;
  birthYear: number;
  deathYear?: number;
  nationality: string;
  fieldOfWork: string;
  majorContributions: string[];
  funFact: string;
}
