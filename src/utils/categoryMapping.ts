import { AppCategory } from '../types';

export const categoryDisplayNames: Record<AppCategory, string> = {
  'ai-tools': 'AI Tools',
  'client-tools': 'Client Tools',
  'internal': 'Internal Tools',
  'mcp-servers': 'MCP Servers',
  'automation': 'Automation'
};

export const getCategoryDisplayName = (category: AppCategory): string => {
  return categoryDisplayNames[category];
};
