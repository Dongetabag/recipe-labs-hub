import { ExternalLink, Clock, Tag } from 'lucide-react';
import { AppCardProps, AppStatus } from '../types';

const statusConfig: Record<AppStatus, { label: string; color: string; bgColor: string }> = {
  active: {
    label: 'Active',
    color: 'text-green-400',
    bgColor: 'bg-green-400/10'
  },
  development: {
    label: 'Development',
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10'
  },
  maintenance: {
    label: 'Maintenance',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/10'
  },
  deprecated: {
    label: 'Deprecated',
    color: 'text-red-400',
    bgColor: 'bg-red-400/10'
  }
};

export default function AppCard({ app }: AppCardProps) {
  const statusInfo = statusConfig[app.status];

  const handleLaunch = () => {
    window.open(app.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="group bg-recipe-card border border-recipe-border rounded-xl p-6 hover:border-recipe-accent transition-all duration-300 hover:shadow-lg hover:shadow-recipe-accent/10 animate-fade-in">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">{app.icon}</div>
            <div>
              <h3 className="text-lg font-semibold text-recipe-text group-hover:text-recipe-accent transition-colors duration-200">
                {app.name}
              </h3>
              {app.version && (
                <span className="text-xs text-recipe-text-muted">v{app.version}</span>
              )}
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color} ${statusInfo.bgColor}`}>
            {statusInfo.label}
          </div>
        </div>

        {/* Description */}
        <p className="text-recipe-text-muted text-sm mb-4 flex-grow">
          {app.description}
        </p>

        {/* Tags */}
        {app.tags && app.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {app.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-1 bg-recipe-bg rounded-md text-xs text-recipe-text-muted"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-recipe-border">
          <div className="flex items-center gap-2 text-xs text-recipe-text-muted">
            <Clock className="w-3 h-3" />
            {app.lastUpdated ? new Date(app.lastUpdated).toLocaleDateString() : 'N/A'}
          </div>
          <button
            onClick={handleLaunch}
            className="inline-flex items-center gap-2 px-4 py-2 bg-recipe-accent text-recipe-bg rounded-lg font-medium text-sm hover:bg-recipe-accent/90 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Launch
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
