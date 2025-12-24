import { GeminiResponse, GeminiStreamResponse, MessageFile, ChatMessage } from '../types/chat';
import { ChatMode, CHAT_MODE_CONFIGS, estimateTokens } from '../types/conversation';

// Gemini API configuration
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyDhhzVXv1J2hKPU8aC_mN8H2RIsz9IA6pY';
const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';
const DEFAULT_MODEL = 'gemini-1.5-pro';

// Rate limiting configuration
const RATE_LIMIT_DELAY = 1000; // 1 second between requests
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds

// Response cache configuration
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const responseCache = new Map<string, { response: GeminiResponse; timestamp: number }>();

let lastRequestTime = 0;

interface GeminiPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

interface GeminiContent {
  role: string;
  parts: GeminiPart[];
}

interface GeminiRequest {
  contents: GeminiContent[];
  systemInstruction?: {
    parts: GeminiPart[];
  };
  generationConfig?: {
    temperature?: number;
    topK?: number;
    topP?: number;
    maxOutputTokens?: number;
  };
}

interface SendMessageWithContextParams {
  text: string;
  files?: MessageFile[];
  conversationHistory?: ChatMessage[];
  mode?: ChatMode;
  systemPrompt?: string;
}

/**
 * Delays execution to respect rate limits
 */
async function rateLimit(): Promise<void> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < RATE_LIMIT_DELAY) {
    await new Promise(resolve => setTimeout(resolve, RATE_LIMIT_DELAY - timeSinceLastRequest));
  }

  lastRequestTime = Date.now();
}

/**
 * Converts a File to base64 string
 */
async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Converts MessageFile to base64 string
 */
async function messageFileToBase64(file: MessageFile): Promise<string> {
  if (file.base64) {
    return file.base64;
  }

  // If URL is provided, fetch and convert
  if (file.url.startsWith('data:')) {
    return file.url.split(',')[1];
  }

  try {
    const response = await fetch(file.url);
    const blob = await response.blob();
    const fileObj = new File([blob], file.name, { type: file.mimeType });
    return await fileToBase64(fileObj);
  } catch (error) {
    console.error('Error converting file to base64:', error);
    throw new Error(`Failed to process file: ${file.name}`);
  }
}

/**
 * Makes a request to Gemini API with retry logic
 */
async function makeGeminiRequest(
  request: GeminiRequest,
  stream: boolean = false,
  retryCount: number = 0
): Promise<Response> {
  await rateLimit();

  const endpoint = stream
    ? `${GEMINI_API_BASE_URL}/models/${DEFAULT_MODEL}:streamGenerateContent`
    : `${GEMINI_API_BASE_URL}/models/${DEFAULT_MODEL}:generateContent`;

  try {
    const response = await fetch(`${endpoint}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `API request failed with status ${response.status}`;

      // Retry on server errors
      if (response.status >= 500 && retryCount < MAX_RETRIES) {
        console.warn(`Retrying request (${retryCount + 1}/${MAX_RETRIES})...`);
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
        return makeGeminiRequest(request, stream, retryCount + 1);
      }

      throw new Error(errorMessage);
    }

    return response;
  } catch (error) {
    // Retry on network errors
    if (retryCount < MAX_RETRIES) {
      console.warn(`Retrying request after error (${retryCount + 1}/${MAX_RETRIES})...`);
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
      return makeGeminiRequest(request, stream, retryCount + 1);
    }

    throw error;
  }
}

/**
 * Sends a text-only chat message to Gemini
 */
export async function sendTextMessage(message: string): Promise<GeminiResponse> {
  try {
    const request: GeminiRequest = {
      contents: [
        {
          role: 'user',
          parts: [{ text: message }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    };

    const response = await makeGeminiRequest(request);
    const data = await response.json();

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return { text };
  } catch (error) {
    console.error('Error sending text message:', error);
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to send message',
    };
  }
}

/**
 * Analyzes an image with optional text prompt
 */
export async function analyzeImage(
  imageFile: File,
  prompt: string = 'Describe this image in detail.'
): Promise<GeminiResponse> {
  try {
    const base64Data = await fileToBase64(imageFile);

    const request: GeminiRequest = {
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: imageFile.type,
                data: base64Data,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      },
    };

    const response = await makeGeminiRequest(request);
    const data = await response.json();

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return { text };
  } catch (error) {
    console.error('Error analyzing image:', error);
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to analyze image',
    };
  }
}

/**
 * Analyzes a video with optional text prompt
 */
export async function analyzeVideo(
  videoFile: File,
  prompt: string = 'Describe what happens in this video.'
): Promise<GeminiResponse> {
  try {
    const base64Data = await fileToBase64(videoFile);

    const request: GeminiRequest = {
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: videoFile.type,
                data: base64Data,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    };

    const response = await makeGeminiRequest(request);
    const data = await response.json();

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return { text };
  } catch (error) {
    console.error('Error analyzing video:', error);
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to analyze video',
    };
  }
}

/**
 * Analyzes a document (PDF, text file, etc.)
 */
export async function analyzeDocument(
  documentFile: File,
  prompt: string = 'Summarize the key points from this document.'
): Promise<GeminiResponse> {
  try {
    let content = '';

    // For text files, read as text
    if (documentFile.type === 'text/plain' || documentFile.type === 'text/markdown') {
      content = await documentFile.text();

      const request: GeminiRequest = {
        contents: [
          {
            role: 'user',
            parts: [
              { text: `${prompt}\n\nDocument content:\n${content}` },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
        },
      };

      const response = await makeGeminiRequest(request);
      const data = await response.json();

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return { text };
    }

    // For PDFs and other documents, use base64
    const base64Data = await fileToBase64(documentFile);

    const request: GeminiRequest = {
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: documentFile.type,
                data: base64Data,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    };

    const response = await makeGeminiRequest(request);
    const data = await response.json();

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return { text };
  } catch (error) {
    console.error('Error analyzing document:', error);
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to analyze document',
    };
  }
}

/**
 * Sends a multi-modal message (text + files)
 */
export async function sendMultiModalMessage(
  text: string,
  files: MessageFile[]
): Promise<GeminiResponse> {
  try {
    const parts: GeminiPart[] = [{ text }];

    // Add all files as inline data
    for (const file of files) {
      const base64Data = await messageFileToBase64(file);
      parts.push({
        inlineData: {
          mimeType: file.mimeType,
          data: base64Data,
        },
      });
    }

    const request: GeminiRequest = {
      contents: [
        {
          role: 'user',
          parts,
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    };

    const response = await makeGeminiRequest(request);
    const data = await response.json();

    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return { text: responseText };
  } catch (error) {
    console.error('Error sending multi-modal message:', error);
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to send message',
    };
  }
}

/**
 * Sends a message with streaming response
 */
export async function* sendMessageStream(
  text: string,
  files?: MessageFile[]
): AsyncGenerator<GeminiStreamResponse> {
  try {
    const parts: GeminiPart[] = [{ text }];

    // Add files if provided
    if (files && files.length > 0) {
      for (const file of files) {
        const base64Data = await messageFileToBase64(file);
        parts.push({
          inlineData: {
            mimeType: file.mimeType,
            data: base64Data,
          },
        });
      }
    }

    const request: GeminiRequest = {
      contents: [
        {
          role: 'user',
          parts,
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    };

    const response = await makeGeminiRequest(request, true);

    if (!response.body) {
      yield {
        chunk: '',
        done: true,
        error: 'No response body received',
      };
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        yield { chunk: '', done: true };
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        try {
          const data = JSON.parse(line);
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

          if (text) {
            yield { chunk: text, done: false };
          }
        } catch (e) {
          // Skip invalid JSON lines
          continue;
        }
      }
    }
  } catch (error) {
    console.error('Error in streaming message:', error);
    yield {
      chunk: '',
      done: true,
      error: error instanceof Error ? error.message : 'Streaming failed',
    };
  }
}

/**
 * Validates Gemini API key
 */
export async function validateApiKey(apiKey?: string): Promise<boolean> {
  const keyToTest = apiKey || GEMINI_API_KEY;

  try {
    const response = await fetch(
      `${GEMINI_API_BASE_URL}/models/${DEFAULT_MODEL}?key=${keyToTest}`
    );

    return response.ok;
  } catch (error) {
    console.error('Error validating API key:', error);
    return false;
  }
}

/**
 * Generates a cache key for response caching
 */
function generateCacheKey(text: string, files?: MessageFile[], mode?: ChatMode): string {
  const fileIds = files?.map(f => f.id).join(',') || '';
  return `${mode || 'default'}:${text}:${fileIds}`;
}

/**
 * Checks if a cached response is still valid
 */
function getCachedResponse(cacheKey: string): GeminiResponse | null {
  const cached = responseCache.get(cacheKey);

  if (!cached) return null;

  const isExpired = Date.now() - cached.timestamp > CACHE_DURATION;

  if (isExpired) {
    responseCache.delete(cacheKey);
    return null;
  }

  return cached.response;
}

/**
 * Caches a response
 */
function cacheResponse(cacheKey: string, response: GeminiResponse): void {
  responseCache.set(cacheKey, {
    response,
    timestamp: Date.now()
  });

  // Cleanup old cache entries
  if (responseCache.size > 100) {
    const oldestKey = Array.from(responseCache.keys())[0];
    responseCache.delete(oldestKey);
  }
}

/**
 * Converts conversation history to Gemini format
 */
function convertHistoryToGeminiFormat(messages: ChatMessage[]): GeminiContent[] {
  return messages.map(msg => {
    const parts: GeminiPart[] = [{ text: msg.content }];

    // Add files if present
    if (msg.files && msg.files.length > 0) {
      msg.files.forEach(file => {
        if (file.base64) {
          parts.push({
            inlineData: {
              mimeType: file.mimeType,
              data: file.base64
            }
          });
        }
      });
    }

    return {
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts
    };
  });
}

/**
 * Estimates token count for a conversation
 */
export function estimateConversationTokens(messages: ChatMessage[]): number {
  return messages.reduce((total, msg) => {
    let tokens = estimateTokens(msg.content);

    // Add estimated tokens for files
    if (msg.files && msg.files.length > 0) {
      tokens += msg.files.length * 100;
    }

    return total + tokens;
  }, 0);
}

/**
 * Sends a message with full context support, system prompts, and caching
 */
export async function sendMessageWithContext(
  params: SendMessageWithContextParams
): Promise<GeminiResponse> {
  const { text, files, conversationHistory, mode = 'assistant', systemPrompt } = params;

  // Check cache for repeated queries (only for simple text messages)
  if (!files || files.length === 0) {
    const cacheKey = generateCacheKey(text, files, mode);
    const cached = getCachedResponse(cacheKey);

    if (cached) {
      console.log('Returning cached response');
      return cached;
    }
  }

  try {
    const modeConfig = CHAT_MODE_CONFIGS[mode];
    const effectiveSystemPrompt = systemPrompt || modeConfig.systemPrompt;

    // Build conversation contents
    const contents: GeminiContent[] = [];

    // Add conversation history (last 10 messages for context)
    if (conversationHistory && conversationHistory.length > 0) {
      const recentHistory = conversationHistory.slice(-10);
      contents.push(...convertHistoryToGeminiFormat(recentHistory));
    }

    // Add current message
    const currentParts: GeminiPart[] = [{ text }];

    if (files && files.length > 0) {
      for (const file of files) {
        const base64Data = await messageFileToBase64(file);
        currentParts.push({
          inlineData: {
            mimeType: file.mimeType,
            data: base64Data
          }
        });
      }
    }

    contents.push({
      role: 'user',
      parts: currentParts
    });

    const request: GeminiRequest = {
      contents,
      systemInstruction: {
        parts: [{ text: effectiveSystemPrompt }]
      },
      generationConfig: {
        temperature: modeConfig.temperature,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: modeConfig.maxTokens
      }
    };

    const response = await makeGeminiRequest(request);
    const data = await response.json();

    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const result: GeminiResponse = { text: responseText };

    // Cache the response (only for simple queries)
    if (!files || files.length === 0) {
      const cacheKey = generateCacheKey(text, files, mode);
      cacheResponse(cacheKey, result);
    }

    return result;
  } catch (error) {
    console.error('Error sending message with context:', error);
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to send message'
    };
  }
}

/**
 * Sends a message with streaming and full context support
 */
export async function* sendMessageStreamWithContext(
  params: SendMessageWithContextParams
): AsyncGenerator<GeminiStreamResponse> {
  const { text, files, conversationHistory, mode = 'assistant', systemPrompt } = params;

  try {
    const modeConfig = CHAT_MODE_CONFIGS[mode];
    const effectiveSystemPrompt = systemPrompt || modeConfig.systemPrompt;

    // Build conversation contents
    const contents: GeminiContent[] = [];

    // Add conversation history (last 10 messages for context)
    if (conversationHistory && conversationHistory.length > 0) {
      const recentHistory = conversationHistory.slice(-10);
      contents.push(...convertHistoryToGeminiFormat(recentHistory));
    }

    // Add current message
    const currentParts: GeminiPart[] = [{ text }];

    if (files && files.length > 0) {
      for (const file of files) {
        const base64Data = await messageFileToBase64(file);
        currentParts.push({
          inlineData: {
            mimeType: file.mimeType,
            data: base64Data
          }
        });
      }
    }

    contents.push({
      role: 'user',
      parts: currentParts
    });

    const request: GeminiRequest = {
      contents,
      systemInstruction: {
        parts: [{ text: effectiveSystemPrompt }]
      },
      generationConfig: {
        temperature: modeConfig.temperature,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: modeConfig.maxTokens
      }
    };

    const response = await makeGeminiRequest(request, true);

    if (!response.body) {
      yield {
        chunk: '',
        done: true,
        error: 'No response body received'
      };
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        yield { chunk: '', done: true };
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        try {
          const data = JSON.parse(line);
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

          if (text) {
            yield { chunk: text, done: false };
          }
        } catch (e) {
          // Skip invalid JSON lines
          continue;
        }
      }
    }
  } catch (error) {
    console.error('Error in streaming message with context:', error);
    yield {
      chunk: '',
      done: true,
      error: error instanceof Error ? error.message : 'Streaming failed'
    };
  }
}

/**
 * Clears the response cache
 */
export function clearResponseCache(): void {
  responseCache.clear();
}

export const geminiService = {
  sendTextMessage,
  analyzeImage,
  analyzeVideo,
  analyzeDocument,
  sendMultiModalMessage,
  sendMessageStream,
  sendMessageWithContext,
  sendMessageStreamWithContext,
  estimateConversationTokens,
  clearResponseCache,
  validateApiKey,
};
