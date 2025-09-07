
import React from 'react';
import { FilterTag } from '../types';

interface FilterTabsProps {
  tags: FilterTag[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FilterTabs: React.FC<FilterTabsProps> = ({ tags, activeFilter, onFilterChange }) => {
  return (
    <div className="flex justify-center">
        <div className="flex space-x-2 overflow-x-auto p-2 scrollbar-hide">
        {tags.map(tag => (
            <button
            key={tag.name}
            onClick={() => onFilterChange(tag.name)}
            className={`flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-all duration-300 ${
                activeFilter === tag.name
                ? 'bg-gradient-to-r from-brand-teal to-brand-green text-white shadow-lg'
                : 'bg-brand-card hover:bg-white/10 text-brand-subtext'
            }`}
            >
            {tag.icon}
            {tag.name}
            </button>
        ))}
        </div>
    </div>
  );
};

export default FilterTabs;