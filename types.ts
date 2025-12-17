export interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  image: string;
  description: string;
  tags: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  type: 'PDF' | 'DOC';
  size: string;
  date: string;
}

export enum RoutePath {
  HOME = '/',
  ABOUT = '/nosotros',
  PROJECTS = '/proyectos',
  LEGAL = '/legal',
}