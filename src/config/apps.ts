import { App } from '../types';

/**
 * Recipe Labs Applications Configuration
 *
 * This file contains the configuration for all Recipe Labs applications.
 * It will be populated by Agent 3 - Data Integrator with actual app data.
 *
 * Each app should include:
 * - id: unique identifier
 * - name: display name
 * - description: brief description of the app
 * - icon: emoji or icon identifier
 * - url: launch URL for the application
 * - status: current status (active, development, maintenance, deprecated)
 * - category: categorization (AI Tools, Client Tools, Internal Tools, MCP Servers)
 * - tags: optional search tags
 * - version: optional version string
 * - lastUpdated: optional last update timestamp
 */

export const apps: App[] = [
  // Official Recipe Labs Apps - madebyrecipe.com subdomains only
  {
    id: 'recipe-labs-platform',
    name: 'Recipe Labs Platform',
    description: 'Internal AI-powered toolkit for Recipe Labs team members with 16+ specialized marketing and productivity tools',
    icon: '🧪',
    url: 'https://recipelabs.madebyrecipe.com',
    status: 'active',
    category: 'ai-tools',
    tags: ['ai', 'platform', 'tools', 'marketing'],
    version: '1.0.0',
    lastUpdated: '2024-12-23'
  },
  {
    id: 'lead-generator',
    name: 'Lead Generator',
    description: 'AI-powered lead generation tool for finding and qualifying potential clients',
    icon: '🎯',
    url: 'https://leadgen.madebyrecipe.com',
    status: 'active',
    category: 'ai-tools',
    tags: ['leads', 'sales', 'ai', 'prospecting'],
    version: '1.0.0',
    lastUpdated: '2024-12-23'
  },
  {
    id: 'email-builder',
    name: 'Email Builder',
    description: 'Professional email template builder with AI-assisted copywriting',
    icon: '📧',
    url: 'https://emailbuilder.madebyrecipe.com',
    status: 'active',
    category: 'client-tools',
    tags: ['email', 'templates', 'marketing', 'copywriting'],
    version: '1.0.0',
    lastUpdated: '2024-12-23'
  },
  {
    id: 'media-scraper',
    name: 'Media Scraper',
    description: 'Social media content scraping and analysis tool for research and insights',
    icon: '🔍',
    url: 'https://scraper.madebyrecipe.com',
    status: 'active',
    category: 'ai-tools',
    tags: ['scraping', 'social media', 'research', 'data'],
    version: '1.0.0',
    lastUpdated: '2024-12-23'
  },
  {
    id: 'playbook-generator',
    name: 'Playbook Generator',
    description: 'Create comprehensive strategy playbooks and documentation with AI assistance',
    icon: '📚',
    url: 'https://playbook.madebyrecipe.com',
    status: 'active',
    category: 'client-tools',
    tags: ['playbook', 'strategy', 'documentation', 'ai'],
    version: '1.0.0',
    lastUpdated: '2024-12-23'
  },
  {
    id: 'guide-site',
    name: 'Recipe Labs Guide',
    description: 'Documentation and guides for Recipe Labs tools and services',
    icon: '📖',
    url: 'https://guide.madebyrecipe.com',
    status: 'active',
    category: 'internal',
    tags: ['documentation', 'guides', 'help', 'resources'],
    version: '1.0.0',
    lastUpdated: '2024-12-23'
  }
];

export default apps;
