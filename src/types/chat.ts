export type MessageRole = 'user' | 'assistant' | 'system';

export type FileType = 'image' | 'video' | 'document';

export interface MessageFile {
  id: string;
  name: string;
  type: FileType;
  mimeType: string;
  url: string;
  base64?: string;
  size: number;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  files?: MessageFile[];
  timestamp: Date;
  isStreaming?: boolean;
  error?: string;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
}

export interface SendMessageParams {
  text: string;
  files?: File[];
}

export interface GeminiResponse {
  text: string;
  error?: string;
}

export interface GeminiStreamResponse {
  chunk: string;
  done: boolean;
  error?: string;
}

export interface FileUploadConfig {
  maxSize: number; // in bytes
  acceptedImageTypes: string[];
  acceptedVideoTypes: string[];
  acceptedDocumentTypes: string[];
}

export const DEFAULT_FILE_CONFIG: FileUploadConfig = {
  maxSize: 20 * 1024 * 1024, // 20MB
  acceptedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  acceptedVideoTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
  acceptedDocumentTypes: ['application/pdf', 'text/plain', 'text/markdown'],
};

export function getFileType(mimeType: string): FileType {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType.startsWith('video/')) return 'video';
  return 'document';
}

export function isFileTypeSupported(mimeType: string, config: FileUploadConfig = DEFAULT_FILE_CONFIG): boolean {
  return [
    ...config.acceptedImageTypes,
    ...config.acceptedVideoTypes,
    ...config.acceptedDocumentTypes,
  ].includes(mimeType);
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
