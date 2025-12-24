import { Search, X } from 'lucide-react';
import { SearchBarProps } from '../types';

export default function SearchBar({ value, onChange, placeholder = 'Search apps...' }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-recipe-text-muted w-5 h-5" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-12 py-4 bg-recipe-card border border-recipe-border rounded-xl text-recipe-text placeholder-recipe-text-muted focus:outline-none focus:ring-2 focus:ring-recipe-accent focus:border-transparent transition-all duration-200"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-recipe-text-muted hover:text-recipe-text transition-colors duration-200"
            aria-label="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
