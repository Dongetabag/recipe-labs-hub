# AI Chat System - Quick Start Guide

## 5-Minute Setup

### Step 1: Verify Environment
The `.env` file has already been created with your Gemini API key:
```
VITE_GEMINI_API_KEY=AIzaSyDhhzVXv1J2hKPU8aC_mN8H2RIsz9IA6pY
```

### Step 2: Add to Your App

Option A - Replace your main App component:
```tsx
// src/App.tsx
import { ChatContainer } from './components/chat';

function App() {
  return <ChatContainer />;
}

export default App;
```

Option B - Add as a new page:
```tsx
// src/App.tsx
import { ChatDemo } from './pages/ChatDemo';

function App() {
  return (
    <div>
      {/* Your existing content */}
      <ChatDemo />
    </div>
  );
}
```

### Step 3: Run the App
```bash
npm run dev
```

That's it! Your AI chat is ready to use.

## Features You Get

### 1. Text Chat
- Type messages and get AI responses
- Streaming responses in real-time
- Markdown formatting
- Code syntax highlighting

### 2. Image Analysis
- **Upload**: Click the paperclip icon
- **Drag & Drop**: Drag images directly into the chat
- **Paste**: Copy an image and paste (Ctrl/Cmd + V) into the text input

### 3. Video Processing
- Upload MP4, WebM, or MOV files
- AI analyzes and describes video content
- Ask specific questions about videos

### 4. Document Analysis
- Upload PDF, TXT, or MD files
- AI extracts and summarizes content
- Ask questions about documents

## Usage Examples

### Example 1: Simple Text Chat
1. Type: "Explain quantum computing in simple terms"
2. Press Enter or click Send
3. Watch the AI response stream in real-time

### Example 2: Image Analysis
1. Click the paperclip icon
2. Select an image file
3. Type: "What's in this image?"
4. Send

Or:
1. Copy any image to clipboard
2. Paste in the chat input (Ctrl/Cmd + V)
3. Type your question
4. Send

### Example 3: Code Help
1. Type: "Write a React component for a todo list"
2. Get formatted code with syntax highlighting
3. Click "Copy" on the code block

### Example 4: Multi-Modal
1. Upload an image of a recipe
2. Type: "Convert this recipe to metric measurements"
3. Get AI-enhanced results

## Keyboard Shortcuts

- **Enter**: Send message
- **Shift + Enter**: New line
- **Ctrl/Cmd + V**: Paste image from clipboard

## Tips & Tricks

### 1. Better Prompts
❌ Bad: "Tell me about this"
✅ Good: "Analyze this image and identify the main objects, colors, and mood"

### 2. File Sizes
- Keep images under 5MB for best performance
- Compress videos before uploading
- PDFs work best under 10MB

### 3. Context
The AI remembers your conversation, so you can ask follow-up questions:
- "What about the other side?"
- "Can you elaborate on that?"
- "What are the alternatives?"

### 4. Clear History
Click "Clear History" in the top-right to start fresh (useful for new topics)

## Troubleshooting

### Problem: No response from AI
**Solution**: Check browser console for errors, verify API key in `.env`

### Problem: File upload not working
**Solution**: Check file type and size (max 20MB)

### Problem: "API key invalid" error
**Solution**: Verify the API key in `.env` is correct

### Problem: Slow responses
**Solution**:
- This is normal for complex requests
- Streaming shows progress in real-time
- Consider shorter prompts for faster responses

## Testing Your Setup

Run this in your browser console:
```javascript
import { runAllValidations, printValidationResults } from './utils/chatValidator';

const results = await runAllValidations();
printValidationResults(results);
```

## What's Under the Hood

### File Structure
```
src/
├── components/chat/
│   ├── ChatContainer.tsx    ← Main UI component
│   ├── ChatMessage.tsx      ← Message display
│   ├── ChatInput.tsx        ← Multi-modal input
│   └── FilePreview.tsx      ← File previews
├── hooks/
│   └── useChat.ts           ← State management
├── services/
│   └── geminiService.ts     ← Gemini API client
└── types/
    └── chat.ts              ← TypeScript types
```

### Key Technologies
- **Google Gemini 1.5 Pro**: Latest multi-modal AI model
- **React Hooks**: Modern state management
- **localStorage**: Persistent chat history
- **Streaming API**: Real-time responses
- **TypeScript**: Full type safety

## Next Steps

1. **Customize Styling**: Edit Tailwind classes in components
2. **Adjust AI Behavior**: Modify `generationConfig` in `geminiService.ts`
3. **Add Features**: Check `CHAT_SYSTEM_README.md` for advanced usage
4. **Integrate**: Add to your existing app workflow

## Support

- Full Documentation: `CHAT_SYSTEM_README.md`
- API Reference: https://ai.google.dev/gemini-api/docs
- Source Code: Check the `/src/components/chat` directory

## Pro Tips

### 1. Image Analysis Examples
- "Identify the brand and model of this device"
- "What recipe is shown in this image?"
- "Analyze this chart and explain the trends"
- "Is this safe to eat?" (with food image)

### 2. Video Analysis Examples
- "Summarize the key points of this presentation"
- "What happens at the 30-second mark?"
- "Describe the setting and atmosphere"

### 3. Document Analysis Examples
- "Summarize this contract in bullet points"
- "Find all mentions of pricing"
- "What are the key takeaways?"

### 4. Code Generation
- "Create a Python function to sort a list"
- "Write SQL to join two tables"
- "Build a CSS grid layout"

Enjoy your new AI-powered chat system!
