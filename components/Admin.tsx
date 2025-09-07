import React, { useState, useCallback, useEffect } from 'react';
import { Prompt } from '../types';
import { FILTER_TAGS } from '../constants';

interface AdminProps {
  onAddPrompt: (prompt: Omit<Prompt, 'id'>) => void;
  onUpdatePrompt: (prompt: Prompt) => void;
  onCancel: () => void;
  promptToEdit: Prompt | null;
}

const BLANK_FORM_DATA = {
  image: '',
  thumbLink: '',
  category: FILTER_TAGS.find(t => t.name !== 'Todos')?.name || '',
  tag: '',
  tagColor: 'bg-brand-teal/80',
  title: '',
  description: '',
  promptText: '',
  isVideo: false,
};

const Admin: React.FC<AdminProps> = ({ onAddPrompt, onUpdatePrompt, onCancel, promptToEdit }) => {
  const isEditMode = !!promptToEdit;
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState(BLANK_FORM_DATA);

  useEffect(() => {
    if (isEditMode && promptToEdit) {
      setFormData({
        image: promptToEdit.image,
        thumbLink: promptToEdit.thumbLink || '',
        category: promptToEdit.category,
        tag: promptToEdit.tag || '',
        tagColor: promptToEdit.tagColor || 'bg-brand-teal/80',
        title: promptToEdit.title,
        description: promptToEdit.description,
        promptText: promptToEdit.promptText,
        isVideo: promptToEdit.isVideo || false,
      });
      if (promptToEdit.image) {
        setImagePreview(promptToEdit.image);
      }
    } else {
      setFormData(BLANK_FORM_DATA);
      setImagePreview(null);
    }
  }, [promptToEdit, isEditMode]);


  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, type } = e.target;

    if (type === 'file') {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setFormData(prev => ({ ...prev, image: base64String }));
                setImagePreview(base64String);
            };
            reader.readAsDataURL(file);
        }
    } else {
        const { value } = e.target;
        const isCheckbox = type === 'checkbox';
        const checked = isCheckbox ? (e.target as HTMLInputElement).checked : undefined;

        setFormData(prev => ({
            ...prev,
            [name]: isCheckbox ? checked : value,
        }));
    }
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) {
      alert('Por favor, carregue uma imagem para a thumb.');
      return;
    }
    
    if (isEditMode && promptToEdit) {
        onUpdatePrompt({ ...formData, id: promptToEdit.id });
    } else {
        onAddPrompt(formData);
    }
  }, [formData, onAddPrompt, onUpdatePrompt, isEditMode, promptToEdit]);

  return (
    <div className="max-w-3xl mx-auto bg-brand-card p-8 rounded-2xl shadow-lg border border-white/10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white">{isEditMode ? 'Editar Prompt' : 'Cadastrar Novo Prompt'}</h2>
        <p className="text-brand-subtext mt-2">{isEditMode ? 'Altere os campos abaixo para atualizar o item.' : 'Preencha os campos abaixo para adicionar um item à biblioteca.'}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-brand-subtext mb-2">Título</label>
                <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-2 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"/>
            </div>

            {/* Category */}
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-brand-subtext mb-2">Categoria</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange} className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-2.5 px-4 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all">
                    {FILTER_TAGS.filter(tag => tag.name !== 'Todos').map(tag => (
                        <option key={tag.name} value={tag.name}>{tag.name}</option>
                    ))}
                </select>
            </div>
        </div>

        {/* Image Upload */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
                 <label htmlFor="image-upload" className="block text-sm font-medium text-brand-subtext mb-2">Carregar Thumb</label>
                 <input type="file" id="image-upload" name="image" onChange={handleChange} accept="image/*" required={!isEditMode} className="w-full text-sm text-brand-subtext file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-teal file:text-white hover:file:bg-brand-teal-hover"/>
            </div>
            {imagePreview && (
                <div className="mt-4 md:mt-0">
                    <img src={imagePreview} alt="Preview" className="w-40 h-auto rounded-lg mx-auto md:mx-0 md:ml-auto" />
                </div>
            )}
        </div>
        
        {/* Thumb Link URL */}
        <div>
            <label htmlFor="thumbLink" className="block text-sm font-medium text-brand-subtext mb-2">URL de Destino da Thumb (Opcional)</label>
            <input type="text" id="thumbLink" name="thumbLink" value={formData.thumbLink} onChange={handleChange} placeholder="https://exemplo.com" className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-2 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"/>
        </div>

        {/* Optional Tag */}
        <div>
            <label htmlFor="tag" className="block text-sm font-medium text-brand-subtext mb-2">Tag Opcional (Ex: Viral)</label>
            <input type="text" id="tag" name="tag" value={formData.tag} onChange={handleChange} className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-2 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"/>
        </div>

        {/* Description */}
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-brand-subtext mb-2">Descrição</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleChange} required rows={2} className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-2 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"></textarea>
        </div>

        {/* Prompt Text */}
        <div>
            <label htmlFor="promptText" className="block text-sm font-medium text-brand-subtext mb-2">Prompt (Código para Copiar)</label>
            <textarea id="promptText" name="promptText" value={formData.promptText} onChange={handleChange} required rows={4} className="w-full bg-[#0B0B12] border border-white/10 rounded-lg py-2 px-4 text-brand-text placeholder-brand-subtext focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"></textarea>
        </div>
        
        {/* Is Video Checkbox */}
        <div className="flex items-center">
            <input id="isVideo" name="isVideo" type="checkbox" checked={formData.isVideo} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-brand-teal focus:ring-brand-teal bg-[#0B0B12]"/>
            <label htmlFor="isVideo" className="ml-2 block text-sm text-brand-subtext">Marcar se for um vídeo (exibe ícone de play)</label>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4 pt-4">
          <button type="button" onClick={onCancel} className="py-2 px-5 rounded-lg font-semibold text-brand-subtext bg-brand-card hover:bg-white/10 transition-colors">
            Cancelar
          </button>
          <button
            type="submit"
            className="py-2 px-5 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out bg-gradient-to-r from-brand-teal to-brand-green hover:from-brand-teal-hover hover:to-brand-green-hover transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-card focus:ring-brand-teal"
          >
            {isEditMode ? 'Salvar Alterações' : 'Cadastrar Item'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Admin;
