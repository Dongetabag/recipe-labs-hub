import { useState, useRef, useEffect, ChangeEvent, KeyboardEvent, DragEvent } from 'react';
import { Send, Paperclip, Mic, X, Loader } from 'lucide-react';
import { DEFAULT_FILE_CONFIG, isFileTypeSupported, formatFileSize } from '../../types/chat';
import { FilePreview } from './FilePreview';

interface ChatInputProps {
  onSend: (text: string, files: File[]) => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSend, isLoading = false, disabled = false }: ChatInputProps) {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  }, [text]);

  // Focus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const validateFile = (file: File): string | null => {
    if (file.size > DEFAULT_FILE_CONFIG.maxSize) {
      return `File "${file.name}" is too large. Maximum size is ${formatFileSize(DEFAULT_FILE_CONFIG.maxSize)}.`;
    }

    if (!isFileTypeSupported(file.type)) {
      return `File type "${file.type}" is not supported.`;
    }

    return null;
  };

  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const newFiles: File[] = [];
    const errors: string[] = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      const validationError = validateFile(file);

      if (validationError) {
        errors.push(validationError);
      } else {
        newFiles.push(file);
      }
    }

    if (errors.length > 0) {
      setError(errors.join('\n'));
      setTimeout(() => setError(null), 5000);
    }

    if (newFiles.length > 0) {
      setFiles(prev => [...prev, ...newFiles]);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSend = () => {
    if ((!text.trim() && files.length === 0) || isLoading || disabled) {
      return;
    }

    onSend(text.trim(), files);
    setText('');
    setFiles([]);
    setError(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePaste = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData.items;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) {
          const validationError = validateFile(file);
          if (validationError) {
            setError(validationError);
            setTimeout(() => setError(null), 5000);
          } else {
            setFiles(prev => [...prev, file]);
          }
        }
      }
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    // Only set dragging to false if we're leaving the drop zone entirely
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    handleFileSelect(droppedFiles);
  };

  const handleVoiceInput = () => {
    // Placeholder for voice input functionality
    setError('Voice input is not yet implemented.');
    setTimeout(() => setError(null), 3000);
  };

  const isDisabled = disabled || isLoading;

  return (
    <div className="border-t border-gray-200 bg-white">
      {/* Error message */}
      {error && (
        <div className="px-4 py-2 bg-red-50 border-b border-red-200">
          <p className="text-sm text-red-600 whitespace-pre-line">{error}</p>
        </div>
      )}

      {/* File previews */}
      {files.length > 0 && (
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex flex-wrap gap-2">
            {files.map((file, index) => (
              <FilePreview
                key={`${file.name}-${index}`}
                file={file}
                onRemove={() => handleRemoveFile(index)}
                compact
              />
            ))}
          </div>
        </div>
      )}

      {/* Drag and drop overlay */}
      {isDragging && (
        <div className="absolute inset-0 bg-blue-50 bg-opacity-90 border-2 border-dashed border-blue-400 flex items-center justify-center z-10 rounded-lg">
          <div className="text-center">
            <Paperclip size={48} className="mx-auto text-blue-500 mb-2" />
            <p className="text-lg font-medium text-blue-700">Drop files here</p>
            <p className="text-sm text-blue-600 mt-1">
              Images, videos, and documents supported
            </p>
          </div>
        </div>
      )}

      {/* Input area */}
      <div
        className="relative p-4"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex items-end gap-2">
          {/* File upload button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isDisabled}
            className="flex-shrink-0 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Attach file"
          >
            <Paperclip size={20} />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={[
              ...DEFAULT_FILE_CONFIG.acceptedImageTypes,
              ...DEFAULT_FILE_CONFIG.acceptedVideoTypes,
              ...DEFAULT_FILE_CONFIG.acceptedDocumentTypes,
            ].join(',')}
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
          />

          {/* Text input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              placeholder="Type a message... (Shift+Enter for new line, paste images from clipboard)"
              disabled={isDisabled}
              className="w-full px-4 py-2 pr-12 resize-none rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              rows={1}
              style={{ maxHeight: '200px' }}
            />
          </div>

          {/* Voice input button */}
          <button
            type="button"
            onClick={handleVoiceInput}
            disabled={isDisabled}
            className="flex-shrink-0 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Voice input (coming soon)"
          >
            <Mic size={20} />
          </button>

          {/* Send button */}
          <button
            type="button"
            onClick={handleSend}
            disabled={isDisabled || (!text.trim() && files.length === 0)}
            className="flex-shrink-0 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Send message"
          >
            {isLoading ? (
              <Loader size={20} className="animate-spin" />
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>

        {/* Helper text */}
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <span>
            Supports images (JPG, PNG, GIF, WebP), videos (MP4, WebM), and documents (PDF, TXT, MD)
          </span>
          <span>
            Max {formatFileSize(DEFAULT_FILE_CONFIG.maxSize)} per file
          </span>
        </div>
      </div>
    </div>
  );
}
