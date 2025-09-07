import React, { useState, useCallback } from 'react';
import { Prompt } from '../types';
import { CopyIcon, CheckIcon, EditIcon, DeleteIcon } from '../constants';

interface PromptCardProps {
  prompt: Prompt;
  isAdmin: boolean;
  onEdit: (prompt: Prompt) => void;
  onDelete: (promptId: number) => void;
}

const PlayIcon: React.FC = () => (
    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-white/30 backdrop-blur-sm rounded-full h-16 w-16 flex items-center justify-center">
            <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
            </svg>
        </div>
    </div>
);

const PromptCard: React.FC<PromptCardProps> = ({ prompt, isAdmin, onEdit, onDelete }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(prompt.promptText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [prompt.promptText]);

  const ImageContainer = (
    <>
      <img src={prompt.image} alt={prompt.title} className="w-full h-48 object-cover" />
      {prompt.isVideo && <PlayIcon />}
      {prompt.tag && (
        <span className={`absolute top-3 left-3 text-xs font-bold text-white px-2 py-1 rounded-full ${prompt.tagColor || 'bg-brand-teal/80'} backdrop-blur-sm z-10`}>
          {prompt.tag}
        </span>
      )}
    </>
  );

  return (
    <div className="bg-brand-card rounded-2xl overflow-hidden border border-white/10 shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex flex-col relative">
      {isAdmin && (
        <div className="absolute top-3 right-3 z-20 flex space-x-2">
          <button onClick={() => onEdit(prompt)} className="p-2 bg-blue-500/80 hover:bg-blue-600 rounded-full text-white transition-colors duration-200 backdrop-blur-sm shadow-lg">
            <EditIcon />
          </button>
          <button onClick={() => onDelete(prompt.id)} className="p-2 bg-red-500/80 hover:bg-red-600 rounded-full text-white transition-colors duration-200 backdrop-blur-sm shadow-lg">
            <DeleteIcon />
          </button>
        </div>
      )}
      {prompt.thumbLink ? (
        <a href={prompt.thumbLink} target="_blank" rel="noopener noreferrer" className="relative group block">
          {ImageContainer}
        </a>
      ) : (
        <div className="relative group">
          {ImageContainer}
        </div>
      )}
      <div className="p-5 flex-grow flex flex-col">
        <p className="text-xs font-semibold text-teal-400 mb-1">{prompt.category}</p>
        <h3 className="text-xl font-bold text-brand-text mb-2">{prompt.title}</h3>
        <p className="text-sm text-brand-subtext flex-grow">{prompt.description}</p>
        <button
          onClick={handleCopy}
          className={`mt-4 w-full flex items-center justify-center py-3 px-4 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out
            ${isCopied 
                ? 'bg-green-500' 
                : 'bg-gradient-to-r from-brand-teal to-brand-green hover:from-brand-teal-hover hover:to-brand-green-hover transform hover:scale-105'
            }`}
        >
          {isCopied ? <CheckIcon /> : <CopyIcon />}
          {isCopied ? 'Copiado!' : 'Copiar Prompt'}
        </button>
      </div>
    </div>
  );
};

export default PromptCard;
