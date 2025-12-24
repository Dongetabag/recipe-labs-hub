import { Search } from 'lucide-react';

interface EmptyStateProps {
  searchTerm?: string;
}

export default function EmptyState({ searchTerm }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="bg-recipe-card rounded-full p-6 mb-4">
        <Search className="w-12 h-12 text-recipe-text-muted" />
      </div>
      <h3 className="text-xl font-semibold text-recipe-text mb-2">No apps found</h3>
      <p className="text-recipe-text-muted text-center max-w-md">
        {searchTerm
          ? `No apps match your search for "${searchTerm}". Try different keywords or filters.`
          : 'No apps match the selected filters. Try adjusting your criteria.'}
      </p>
    </div>
  );
}
