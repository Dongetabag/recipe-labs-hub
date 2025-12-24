import { X, FileText, Image, Video } from 'lucide-react';
import { MessageFile, formatFileSize } from '../../types/chat';

interface FilePreviewProps {
  file: MessageFile | File;
  onRemove?: () => void;
  compact?: boolean;
}

export function FilePreview({ file, onRemove, compact = false }: FilePreviewProps) {
  const isMessageFile = 'id' in file;

  const getFileInfo = () => {
    if (isMessageFile) {
      return {
        name: file.name,
        type: file.type,
        mimeType: file.mimeType,
        size: file.size,
        url: file.url,
      };
    } else {
      return {
        name: file.name,
        type: file.type.startsWith('image/') ? 'image' :
              file.type.startsWith('video/') ? 'video' : 'document',
        mimeType: file.type,
        size: file.size,
        url: URL.createObjectURL(file),
      };
    }
  };

  const fileInfo = getFileInfo();

  const renderPreview = () => {
    switch (fileInfo.type) {
      case 'image':
        return (
          <div className={`relative ${compact ? 'w-16 h-16' : 'w-full h-32'} rounded-lg overflow-hidden bg-gray-100`}>
            <img
              src={fileInfo.url}
              alt={fileInfo.name}
              className="w-full h-full object-cover"
            />
            {onRemove && (
              <button
                onClick={onRemove}
                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                aria-label="Remove file"
              >
                <X size={12} />
              </button>
            )}
          </div>
        );

      case 'video':
        return (
          <div className={`relative ${compact ? 'w-16 h-16' : 'w-full h-32'} rounded-lg overflow-hidden bg-gray-900`}>
            <video
              src={fileInfo.url}
              className="w-full h-full object-cover"
              controls={!compact}
            />
            {onRemove && (
              <button
                onClick={onRemove}
                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-10"
                aria-label="Remove file"
              >
                <X size={12} />
              </button>
            )}
            {compact && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                <Video size={24} className="text-white" />
              </div>
            )}
          </div>
        );

      case 'document':
      default:
        return (
          <div className={`relative ${compact ? 'w-16 h-16' : 'w-full'} p-3 rounded-lg bg-gray-100 border border-gray-200`}>
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg">
                <FileText size={20} className="text-blue-600" />
              </div>
              {!compact && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {fileInfo.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(fileInfo.size)}
                  </p>
                </div>
              )}
              {onRemove && (
                <button
                  onClick={onRemove}
                  className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                  aria-label="Remove file"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className={compact ? '' : 'w-full'}>
      {renderPreview()}
      {compact && fileInfo.type !== 'document' && (
        <p className="mt-1 text-xs text-gray-500 truncate max-w-[64px]">
          {fileInfo.name}
        </p>
      )}
    </div>
  );
}
