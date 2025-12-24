# Recipe Labs Hub - Quick Start Guide

## Get Up and Running in 3 Steps

### Step 1: Install Dependencies
```bash
cd "/Users/simeonreid/AiSim Virtual Workspace/recipe-labs-hub"
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will automatically open at `http://localhost:3000`

### Step 3: Explore the Hub
- Try the search bar
- Filter by category
- Filter by status
- Click "Launch" to open apps

---

## For Agent 3 - Data Integrator

### Your Mission
Update the apps configuration with real Recipe Labs data.

### File to Edit
```
src/config/apps.ts
```

### What to Replace
Replace the 5 placeholder apps with all actual Recipe Labs applications.

### Example Real App Entry
```typescript
{
  id: 'recipe-labs-platform',
  name: 'Recipe Labs Platform',
  description: 'Comprehensive AI Creative Suite powering Recipe Labs internal operations',
  icon: '🧪',
  url: 'https://recipelabs.madebyrecipe.com',
  status: 'active',
  category: 'ai-tools',
  tags: ['ai', 'creative', 'platform'],
  version: '2.0.0',
  lastUpdated: '2024-01-15'
}
```

### Available Categories
- `'ai-tools'` - AI Tools
- `'client-tools'` - Client Tools
- `'internal'` - Internal Tools
- `'mcp-servers'` - MCP Servers
- `'automation'` - Automation

### Available Statuses
- `'active'` - Fully operational
- `'development'` - In development
- `'maintenance'` - Under maintenance
- `'deprecated'` - No longer supported

### Apps to Include
Based on Recipe Labs ecosystem:
1. Recipe Labs Platform (https://recipelabs.madebyrecipe.com)
2. Playbook Generator (https://playbook.madebyrecipe.com)
3. AI Video Generator
4. Lead Generator (https://leadgen.madebyrecipe.com)
5. Email Builder (https://emailbuilder.madebyrecipe.com)
6. Media Scraper (https://scraper.madebyrecipe.com)
7. Guide Site (https://guide.madebyrecipe.com)
8. n8n Workflow Automation
9. Recipe Labs MCP Server
10. AiSim MCP Server
11. Any other Recipe Labs tools

### After Updating
The hub will automatically reload and display the new apps!

---

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory, ready for deployment.

---

## Need Help?
Check `README.md` for comprehensive documentation or `PROJECT_SUMMARY.md` for technical details.
