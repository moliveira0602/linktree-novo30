import React, { useState, useCallback } from 'react';
import { Modal } from './Modal';
import { PageData, SocialLink } from '../App';
import { TrashIcon } from './icons/TrashIcon';

interface AdminPanelProps {
  initialData: PageData;
  onSave: (newData: PageData) => void;
  onClose: () => void;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ initialData, onSave, onClose }) => {
  const [formData, setFormData] = useState<PageData>(initialData);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const [section, field] = name.split('.');
    
    if (section === 'profile' || section === 'content') {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...(prev[section] as any),
                [field]: value
            }
        }));
    }
  };

  const handleLinkChange = (id: string, value: string) => {
    setFormData(prev => ({
        ...prev,
        socialLinks: prev.socialLinks.map(link => 
            link.id === id ? { ...link, href: value } : link
        )
    }));
  };

  const handleProfileImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const base64 = await fileToBase64(e.target.files[0]);
      setFormData(prev => ({
        ...prev,
        profile: { ...prev.profile, image: base64 }
      }));
    }
  };
  
  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const base64Promises = files.map(fileToBase64);
      const base64Images = await Promise.all(base64Promises);
      setFormData(prev => ({
          ...prev,
          gallery: [...prev.gallery, ...base64Images]
      }));
    }
  };

  const handleDeleteGalleryImage = (index: number) => {
    setFormData(prev => ({
        ...prev,
        gallery: prev.gallery.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Painel Administrativo">
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Profile Section */}
            <div className="space-y-2 p-3 border-2 border-dashed border-black rounded-lg">
                <h3 className="font-bold text-lg">Perfil</h3>
                <label className="block">
                    <span className="font-semibold">Nome:</span>
                    <input type="text" name="profile.name" value={formData.profile.name} onChange={handleTextChange} className="w-full p-1 mt-1 border-2 border-black rounded bg-white text-black" />
                </label>
                <label className="block">
                    <span className="font-semibold">Subtítulo:</span>
                    <input type="text" name="profile.subtitle" value={formData.profile.subtitle} onChange={handleTextChange} className="w-full p-1 mt-1 border-2 border-black rounded bg-white text-black" />
                </label>
                <label className="block">
                    <span className="font-semibold">Foto de Perfil:</span>
                    <input type="file" accept="image/*" onChange={handleProfileImageUpload} className="w-full mt-1 text-black" />
                </label>
            </div>
            
            {/* Content Section */}
            <div className="space-y-2 p-3 border-2 border-dashed border-black rounded-lg">
                <h3 className="font-bold text-lg">Conteúdo das Seções</h3>
                <label className="block">
                    <span className="font-semibold">Sobre Mim:</span>
                    <textarea name="content.sobre" value={formData.content.sobre} onChange={handleTextChange} className="w-full p-1 mt-1 border-2 border-black rounded h-24 bg-white text-black" />
                </label>
                <label className="block">
                    <span className="font-semibold">Propostas:</span>
                    <textarea name="content.propostas" value={formData.content.propostas} onChange={handleTextChange} className="w-full p-1 mt-1 border-2 border-black rounded h-24 bg-white text-black" />
                </label>
                <label className="block">
                    <span className="font-semibold">Agenda:</span>
                    <textarea name="content.agenda" value={formData.content.agenda} onChange={handleTextChange} className="w-full p-1 mt-1 border-2 border-black rounded h-24 bg-white text-black" />
                </label>
            </div>

            {/* Gallery Section */}
            <div className="space-y-2 p-3 border-2 border-dashed border-black rounded-lg">
                <h3 className="font-bold text-lg">Galeria de Fotos</h3>
                <div className="grid grid-cols-4 gap-2">
                    {formData.gallery.map((img, index) => (
                        <div key={index} className="relative">
                            <img src={img} className="w-full h-full object-cover aspect-square rounded"/>
                            <button type="button" onClick={() => handleDeleteGalleryImage(index)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1">
                                <TrashIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
                 <label className="block mt-2">
                    <span className="font-semibold">Adicionar Fotos:</span>
                    <input type="file" accept="image/*" multiple onChange={handleGalleryImageUpload} className="w-full mt-1 text-black" />
                </label>
            </div>

            {/* Social Links Section */}
            <div className="space-y-2 p-3 border-2 border-dashed border-black rounded-lg">
                <h3 className="font-bold text-lg">Links das Redes Sociais</h3>
                {formData.socialLinks.map(link => (
                    <label key={link.id} className="block">
                        <span className="font-semibold">{link.name}:</span>
                        <input 
                            type="url" 
                            value={link.href} 
                            onChange={(e) => handleLinkChange(link.id, e.target.value)} 
                            className="w-full p-1 mt-1 border-2 border-black rounded bg-white text-black" 
                            placeholder="https://..."
                        />
                    </label>
                ))}
            </div>

            <button type="submit" className="w-full px-4 py-3 font-extrabold text-white bg-green-600 rounded-lg border-2 sm:border-4 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all">
                Salvar Alterações
            </button>
        </form>
    </Modal>
  );
};