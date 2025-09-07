
import React from 'react';
import { SearchIcon } from '../constants';

interface SearchBarProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon />
        </div>
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Buscar prompts..."
          className="w-full bg-brand-card border border-white/10 rounded-full py-3 pl-12 pr-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default SearchBar;