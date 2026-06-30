export interface Project {
  title: string;
  description: string;
  techStack: readonly string[];
  githubUrl: string;
  liveUrl: string;
}

export interface CodingProfileStats {
  [key: string]: string;
}

export interface NavItem {
  id: string;
  label: string;
}
