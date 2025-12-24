import { useState, useCallback, useRef, useEffect } from 'react';
import {
  ChatMessage,
  ChatState,
  SendMessageParams,
  MessageFile,
  getFileType,
} from '../types/chat';
import { ChatMode, generateConversationTitle } from '../types/conversation';
import { geminiService } from '../services/geminiService';
import { useAppStore } from '../store/appStore';


/**
 * Generates a unique ID
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Converts File objects to MessageFile format
 */
async function processFiles(files: File[]): Promise<MessageFile[]> {
  const messageFiles: MessageFile[] = [];

  for (const file of files) {
    const reader = new FileReader();

    const base64 = await new Promise<string>((resolve, reject) => {
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const url = URL.createObjectURL(file);

    messageFiles.push({
      id: generateId(),
      name: file.name,
      type: getFileType(file.type),
      mimeType: file.type,
      url,
      base64,
      size: file.size,
    });
  }

  return messageFiles;
}

export function useChat(conversationId: string | null, mode: ChatMode = 'assistant') {
  const {
    conversations,
    updateConversation,
    createConversation,
    activeConversationId
  } = useAppStore();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Get current conversation
  const conversation = conversations.find(c => c.id === conversationId);
  const messages = conversation?.messages || [];

  /**
   * Adds a message to the chat
   */
  const addMessage = useCallback((message: ChatMessage) => {
    if (!conversationId) return;

    const updatedMessages = [...messages, message];
    updateConversation(conversationId, { messages: updatedMessages });

    // Auto-generate title from first user message
    if (updatedMessages.length === 1 && message.role === 'user') {
      const title = generateConversationTitle(message.content);
      updateConversation(conversationId, { title });
    }
  }, [conversationId, messages, updateConversation]);

  /**
   * Updates a message in the chat
   */
  const updateMessage = useCallback((messageId: string, updates: Partial<ChatMessage>) => {
    if (!conversationId) return;

    const updatedMessages = messages.map(msg =>
      msg.id === messageId ? { ...msg, ...updates } : msg
    );
    updateConversation(conversationId, { messages: updatedMessages });
  }, [conversationId, messages, updateConversation]);

  /**
   * Sends a message to Gemini AI
   */
  const sendMessage = useCallback(
    async ({ text, files = [] }: SendMessageParams) => {
      if (!text.trim() && files.length === 0) {
        return;
      }

      if (!conversationId) {
        console.error('No active conversation');
        return;
      }

      // Create abort controller for this request
      abortControllerRef.current = new AbortController();

      setIsLoading(true);
      setError(null);

      try {
        // Process files
        const messageFiles = await processFiles(files);

        // Create user message
        const userMessage: ChatMessage = {
          id: generateId(),
          role: 'user',
          content: text,
          files: messageFiles.length > 0 ? messageFiles : undefined,
          timestamp: new Date(),
        };

        addMessage(userMessage);

        // Create assistant message placeholder
        const assistantMessageId = generateId();
        const assistantMessage: ChatMessage = {
          id: assistantMessageId,
          role: 'assistant',
          content: '',
          timestamp: new Date(),
          isStreaming: true,
        };

        addMessage(assistantMessage);

        // Send to Gemini with streaming and context
        let fullResponse = '';

        try {
          for await (const chunk of geminiService.sendMessageStreamWithContext({
            text,
            files: messageFiles.length > 0 ? messageFiles : undefined,
            conversationHistory: messages,
            mode
          })) {
            if (chunk.error) {
              updateMessage(assistantMessageId, {
                content: fullResponse || 'Failed to get response from AI.',
                error: chunk.error,
                isStreaming: false,
              });
              setIsLoading(false);
              setError(chunk.error || 'An error occurred');
              return;
            }

            if (chunk.done) {
              updateMessage(assistantMessageId, {
                content: fullResponse || 'No response received.',
                isStreaming: false,
              });
              break;
            }

            fullResponse += chunk.chunk;
            updateMessage(assistantMessageId, {
              content: fullResponse,
            });
          }
        } catch (streamError) {
          // If streaming fails, fall back to non-streaming
          console.warn('Streaming failed, falling back to regular request:', streamError);

          const response = await geminiService.sendMessageWithContext({
            text,
            files: messageFiles.length > 0 ? messageFiles : undefined,
            conversationHistory: messages,
            mode
          });

          if (response.error) {
            updateMessage(assistantMessageId, {
              content: 'Failed to get response from AI.',
              error: response.error,
              isStreaming: false,
            });
            setIsLoading(false);
            setError(response.error || null);
            return;
          }

          updateMessage(assistantMessageId, {
            content: response.text || 'No response received.',
            isStreaming: false,
          });
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error sending message:', error);
        setIsLoading(false);
        setError(error instanceof Error ? error.message : 'Failed to send message');
      }
    },
    [conversationId, messages, mode, addMessage, updateMessage]
  );

  /**
   * Clears all messages in current conversation
   */
  const clearHistory = useCallback(() => {
    if (!conversationId) return;
    updateConversation(conversationId, { messages: [] });
  }, [conversationId, updateConversation]);

  /**
   * Cancels the current request
   */
  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  /**
   * Retries the last message
   */
  const retryLastMessage = useCallback(() => {
    if (!conversationId) return;

    const lastUserMessage = [...messages]
      .reverse()
      .find(msg => msg.role === 'user');

    if (lastUserMessage) {
      // Remove the last assistant message if it exists and has an error
      const updatedMessages = messages.filter(
        msg => !(msg.role === 'assistant' && msg.error)
      );
      updateConversation(conversationId, { messages: updatedMessages });

      // Retry with empty files array (files can't be easily re-sent)
      sendMessage({
        text: lastUserMessage.content,
        files: [],
      });
    }
  }, [conversationId, messages, updateConversation, sendMessage]);

  /**
   * Deletes a specific message
   */
  const deleteMessage = useCallback((messageId: string) => {
    if (!conversationId) return;
    const updatedMessages = messages.filter(msg => msg.id !== messageId);
    updateConversation(conversationId, { messages: updatedMessages });
  }, [conversationId, messages, updateConversation]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearHistory,
    cancelRequest,
    retryLastMessage,
    deleteMessage,
  };
}
