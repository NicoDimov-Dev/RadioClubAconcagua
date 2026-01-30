
export interface Activity {
  id: string;
  title: string;
  date: string;
  category: 'Field Day' | 'Meeting' | 'Drill' | 'Course' | 'Contest';
  description: string;
  imageUrl: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'doc' | 'antenna' | 'software';
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}
