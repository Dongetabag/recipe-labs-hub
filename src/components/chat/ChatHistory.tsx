import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  MessageSquare,
  Trash2,
  Pin,
  PinOff,
  Download,
  X,
  Calendar,
  Hash
} from 'lucide-react';
import { Conversation, CHAT_MODE_CONFIGS } from '../../types/conversation';
import { formatDistanceToNow } from 'date-fns';

interface ChatHistoryProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onConversationSelect: (conversationId: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (conversationId: string) => void;
  onTogglePin: (conversationId: string) => void;
  onExportConversation: (conversationId: string) => void;
  onClose?: () => void;
  isMobile?: boolean;
}

export function ChatHistory({
  conversations,
  activeConversationId,
  onConversationSelect,
  onNewConversation,
  onDeleteConversation,
  onTogglePin,
  onExportConversation,
  onClose,
  isMobile = false
}: ChatHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  // Filter and sort conversations
  const filteredConversations = useMemo(() => {
    let filtered = conversations;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(conv =>
        conv.title.toLowerCase().includes(query) ||
        conv.messages.some(msg => msg.content.toLowerCase().includes(query))
      );
    }

    // Sort: pinned first, then by update time
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.updatedAt.getTime() - a.updatedAt.getTime();
    });
  }, [conversations, searchQuery]);

  // Group conversations by date
  const groupedConversations = useMemo(() => {
    const groups: Record<string, Conversation[]> = {
      Today: [],
      Yesterday: [],
      'This Week': [],
      'This Month': [],
      Older: []
    };

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    filteredConversations.forEach(conv => {
      const updatedDate = new Date(conv.updatedAt);
      updatedDate.setHours(0, 0, 0, 0);

      if (updatedDate.getTime() === today.getTime()) {
        groups.Today.push(conv);
      } else if (updatedDate.getTime() === yesterday.getTime()) {
        groups.Yesterday.push(conv);
      } else if (updatedDate >= weekAgo) {
        groups['This Week'].push(conv);
      } else if (updatedDate >= monthAgo) {
        groups['This Month'].push(conv);
      } else {
        groups.Older.push(conv);
      }
    });

    return groups;
  }, [filteredConversations]);

  const handleDelete = (conversationId: string) => {
    onDeleteConversation(conversationId);
    setConfirmDelete(null);
  };

  return (
    <div className={`flex flex-col h-full bg-white ${isMobile ? '' : 'border-r border-gray-200'}`}>
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare size={20} className="text-purple-600" />
            Conversations
          </h2>
          {isMobile && onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* New Conversation Button */}
        <button
          onClick={onNewConversation}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all font-medium"
        >
          <Plus size={18} />
          New Conversation
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <MessageSquare size={48} className="text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium mb-1">
              {searchQuery ? 'No conversations found' : 'No conversations yet'}
            </p>
            <p className="text-sm text-gray-500">
              {searchQuery ? 'Try a different search term' : 'Start a new conversation to begin'}
            </p>
          </div>
        ) : (
          Object.entries(groupedConversations).map(([group, convs]) => {
            if (convs.length === 0) return null;

            return (
              <div key={group} className="mb-4">
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-2">
                  <Calendar size={12} />
                  {group}
                </div>
                <div className="space-y-1 px-2">
                  {convs.map((conv) => {
                    const isActive = conv.id === activeConversationId;
                    const modeConfig = CHAT_MODE_CONFIGS[conv.mode];

                    return (
                      <div key={conv.id} className="relative group">
                        <button
                          onClick={() => {
                            onConversationSelect(conv.id);
                            if (isMobile && onClose) onClose();
                          }}
                          className={`
                            w-full flex items-start gap-3 p-3 rounded-lg text-left
                            transition-colors
                            ${isActive
                              ? 'bg-gradient-to-r ' + modeConfig.color + ' text-white shadow-md'
                              : 'hover:bg-gray-50 text-gray-900'
                            }
                          `}
                        >
                          <div className="flex-shrink-0 text-lg">
                            {modeConfig.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              {conv.isPinned && (
                                <Pin size={12} className={isActive ? 'text-white' : 'text-purple-600'} />
                              )}
                              <h3 className="font-medium text-sm truncate">
                                {conv.title}
                              </h3>
                            </div>
                            <div className={`flex items-center gap-2 text-xs ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                              <Hash size={10} />
                              <span>{conv.messages.length} messages</span>
                              <span>•</span>
                              <span>{formatDistanceToNow(conv.updatedAt, { addSuffix: true })}</span>
                            </div>
                          </div>
                        </button>

                        {/* Actions menu (shown on hover) */}
                        <div className={`
                          absolute right-2 top-2 flex gap-1
                          ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                          transition-opacity
                        `}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onTogglePin(conv.id);
                            }}
                            className={`p-1.5 rounded hover:bg-black/10 transition-colors ${isActive ? 'text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                            title={conv.isPinned ? 'Unpin' : 'Pin'}
                          >
                            {conv.isPinned ? <PinOff size={14} /> : <Pin size={14} />}
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onExportConversation(conv.id);
                            }}
                            className={`p-1.5 rounded hover:bg-black/10 transition-colors ${isActive ? 'text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                            title="Export"
                          >
                            <Download size={14} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDelete(conv.id);
                            }}
                            className={`p-1.5 rounded hover:bg-red-100 transition-colors ${isActive ? 'text-white hover:bg-red-400' : 'text-red-600'}`}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Stats Footer */}
      <div className="flex-shrink-0 p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span>Total Conversations:</span>
            <span className="font-semibold">{conversations.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Messages:</span>
            <span className="font-semibold">
              {conversations.reduce((sum, conv) => sum + conv.messages.length, 0)}
            </span>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 animate-fade-in">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Conversation?</h3>
            <p className="text-sm text-gray-600 mb-6">
              This action cannot be undone. All messages in this conversation will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
