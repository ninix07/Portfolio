export interface TimelineEvent {
  type: 'experience' | 'education';
  title?: string;
  company?: string;
  location?: string;
  period: string;
  description?: string[];
  degree?: string;
  institution?: string;
  details?: string;
  cgpa?: string;
}
