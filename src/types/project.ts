export type Project = {
  id: number;
  title: string;
  category: 'Residential' | 'Commercial' | 'Ongoing';
  location: string;
  image: string;
  description: string;
  client: string;
  completionDate: string;
  size: string;
  gallery?: string[];
};
