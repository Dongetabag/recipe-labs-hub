# Recipe Labs Hub

Central integration dashboard for all Recipe Labs applications. A modern, responsive React application that serves as a single point of access to all Recipe Labs tools and services.

## Features

- **Unified Dashboard**: Single-page application providing access to all Recipe Labs apps
- **Smart Search**: Real-time search across app names, descriptions, and tags
- **Advanced Filtering**: Filter by category and status
- **Categorization**: Apps organized into AI Tools, Client Tools, Internal Tools, and MCP Servers
- **Status Indicators**: Visual status badges (Active, Development, Maintenance, Deprecated)
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Theme**: Custom Recipe Labs branding with #0f1410 background and #F5D547 accent
- **Dynamic Content**: Apps loaded from centralized configuration file
- **Modern UI**: Built with React 18, TypeScript, and Tailwind CSS

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Linting**: ESLint

## Project Structure

```
recipe-labs-hub/
├── src/
│   ├── components/
│   │   ├── AppCard.tsx          # Individual app card component
│   │   ├── SearchBar.tsx        # Search input component
│   │   ├── CategoryFilter.tsx   # Category filter component
│   │   ├── StatusFilter.tsx     # Status filter component
│   │   └── EmptyState.tsx       # Empty state component
│   ├── config/
│   │   └── apps.ts              # App configuration (populated by Agent 3)
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration
└── README.md                    # This file
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "/Users/simeonreid/AiSim Virtual Workspace/recipe-labs-hub"
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

### Build

Create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Configuration

### Adding/Updating Apps

Apps are configured in `src/config/apps.ts`. Each app requires:

- `id`: Unique identifier
- `name`: Display name
- `description`: Brief description
- `icon`: Emoji or icon identifier
- `url`: Launch URL
- `status`: Current status (active | development | maintenance | deprecated)
- `category`: Category (AI Tools | Client Tools | Internal Tools | MCP Servers)
- `tags` (optional): Search tags
- `version` (optional): Version string
- `lastUpdated` (optional): Last update date

Example:
```typescript
{
  id: 'my-app',
  name: 'My Recipe App',
  description: 'Does something amazing with recipes',
  icon: '🍕',
  url: 'https://my-app.recipe-labs.com',
  status: 'active',
  category: 'AI Tools',
  tags: ['recipes', 'ai'],
  version: '1.0.0',
  lastUpdated: '2024-01-15'
}
```

### Customizing Theme

Theme colors are defined in `tailwind.config.js`:

- `recipe-bg`: Background color (#0f1410)
- `recipe-accent`: Accent color (#F5D547)
- `recipe-card`: Card background (#1a1f1a)
- `recipe-border`: Border color (#2a2f2a)
- `recipe-text`: Primary text (#e5e5e5)
- `recipe-text-muted`: Muted text (#a0a0a0)

## Features in Detail

### Search Functionality
- Real-time filtering as you type
- Searches across app names, descriptions, and tags
- Clear button to reset search

### Category Filtering
- Dynamic categories based on available apps
- "All" option to view all categories
- Grouped view when "All" is selected

### Status Filtering
- Filter by app status (all, active, development, maintenance, deprecated)
- Color-coded status badges
- Dropdown selector for easy access

### App Cards
- Icon and name display
- Version information
- Status indicator
- Description
- Tags (up to 3 shown)
- Last updated date
- Quick launch button
- Hover effects and animations

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid layouts adapt to screen size
- Touch-friendly interface

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Fast refresh during development
- Optimized production builds
- Lazy loading considerations
- Minimal bundle size

## Accessibility

- Semantic HTML
- ARIA labels where appropriate
- Keyboard navigation support
- Focus visible styles
- Color contrast compliance

## Future Enhancements

Potential features for future versions:
- App usage analytics
- Favorite/bookmark functionality
- Recently accessed apps
- Custom app ordering
- Admin panel for managing apps
- Integration with authentication
- Real-time status updates
- Notifications for updates

## Contributing

This project is part of the Recipe Labs ecosystem. Contact the development team for contribution guidelines.

## License

Proprietary - Recipe Labs

## Support

For support and questions, contact the Recipe Labs development team.

---

Built with care by Agent 2 - Link Hub Designer
