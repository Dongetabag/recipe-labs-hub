export type AppStatus = 'active' | 'development' | 'maintenance' | 'deprecated';

export type AppCategory = 'ai-tools' | 'client-tools' | 'internal' | 'mcp-servers' | 'automation';

export interface App {
  id: string;
  name: string;
  description: string;
  icon: string;
  url: string;
  status: AppStatus;
  category: AppCategory;
  tags?: string[];
  version?: string;
  lastUpdated?: string;
}

export interface AppCardProps {
  app: App;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export interface FilterOptions {
  category: AppCategory | 'All';
  status: AppStatus | 'all';
  searchTerm: string;
}
