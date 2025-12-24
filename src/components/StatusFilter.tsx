import { AppStatus } from '../types';

interface StatusFilterProps {
  statuses: (AppStatus | 'all')[];
  selected: AppStatus | 'all';
  onChange: (status: AppStatus | 'all') => void;
}

const statusLabels: Record<AppStatus | 'all', string> = {
  all: 'All Status',
  active: 'Active',
  development: 'Development',
  maintenance: 'Maintenance',
  deprecated: 'Deprecated'
};

export default function StatusFilter({ statuses, selected, onChange }: StatusFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-recipe-text-muted font-medium">Status:</span>
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value as AppStatus | 'all')}
        className="px-4 py-2 bg-recipe-card text-recipe-text border border-recipe-border rounded-lg focus:outline-none focus:ring-2 focus:ring-recipe-accent focus:border-transparent transition-all duration-200 cursor-pointer"
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {statusLabels[status]}
          </option>
        ))}
      </select>
    </div>
  );
}
