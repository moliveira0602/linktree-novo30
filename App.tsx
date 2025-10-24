import React, { useState, useEffect } from 'react';
import { LinkButton } from './components/LinkButton';
import { NovoLogo } from './components/NovoLogo';
import { Modal } from './components/Modal';
import { AdminPanel } from './components/AdminPanel';

import { InstagramIcon } from './components/icons/InstagramIcon';
import { YoutubeIcon } from './components/icons/YoutubeIcon';
import { WhatsappIcon } from './components/icons/WhatsappIcon';
import { XIcon } from './components/icons/XIcon';
import { InfoIcon } from './components/icons/InfoIcon';
import { ListChecksIcon } from './components/icons/ListChecksIcon';
import { CalendarIcon } from './components/icons/CalendarIcon';
import { GalleryIcon } from './components/icons/GalleryIcon';
import { AdminIcon } from './components/icons/AdminIcon';
import { FacebookIcon } from './components/icons/FacebookIcon';
import { TiktokIcon } from './components/icons/TiktokIcon';
import { TelegramIcon } from './components/icons/TelegramIcon';
import { LinkedInIcon } from './components/icons/LinkedInIcon';

type ModalType = 'propostas' | 'agenda' | 'sobre' | 'gallery' | null;

export interface SocialLink {
  id: string;
  name: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export interface PageData {
  profile: {
    name: string;
    subtitle: string;
    image: string;
  };
  content: {
    sobre: string;
    propostas: string;
    agenda: string;
  };
  gallery: string[];
  socialLinks: SocialLink[];
}

const ALL_ICONS: { [key: string]: React.ComponentType<React.SVGProps<SVGSVGElement>> } = {
  WhatsappIcon, InstagramIcon, YoutubeIcon, XIcon, FacebookIcon, TiktokIcon, TelegramIcon, LinkedInIcon,
};

const DEFAULT_DATA: PageData = {
  profile: {
    name: 'Ivson Filho',
    subtitle: 'Pres. @novojovem.pe 🧡',
    image: `data:image/jpeg;base64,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`,
  },
  content: {
    sobre: 'Paulista-PE | Alvirrubro | Social Liberal | Pai do Arthur | Gestor de Juventude | Pres. @novojovem.pe',
    propostas: 'Defendo a redução de impostos, a desburocratização e o livre mercado como pilares para o desenvolvimento. Luto por uma educação focada no aprendizado, com mais autonomia para as escolas. Trabalho por leis mais duras contra o crime e pelo fortalecimento das polícias.',
    agenda: 'Acompanhe meus próximos eventos e compromissos públicos. Sua participação é muito importante!',
  },
  gallery: Array.from({ length: 9 }).map((_, i) => `https://picsum.photos/800/800?random=${i}`),
  socialLinks: [
    { id: 'whatsapp', name: 'Whatsapp', href: 'https://api.whatsapp.com/send?phone=5551993357599', icon: WhatsappIcon },
    { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/felipecamozzato/', icon: InstagramIcon },
    { id: 'youtube', name: 'Youtube', href: 'https://www.youtube.com/c/FelipeCamozzato', icon: YoutubeIcon },
    { id: 'x', name: 'Twitter / X', href: 'https://twitter.com/felipecamozzato', icon: XIcon },
    { id: 'facebook', name: 'Facebook', href: '', icon: FacebookIcon },
    { id: 'tiktok', name: 'TikTok', href: '', icon: TiktokIcon },
    { id: 'telegram', name: 'Telegram', href: '', icon: TelegramIcon },
    { id: 'linkedin', name: 'LinkedIn', href: '', icon: LinkedInIcon },
  ]
};

const App: React.FC = () => {
  const [data, setData] = useState<PageData>(DEFAULT_DATA);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('pageData');
      if (savedData) {
        setData(JSON.parse(savedData));
      } else {
        setData(DEFAULT_DATA);
      }
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      setData(DEFAULT_DATA);
    }
  }, []);

  const handleSave = (newData: PageData) => {
    setData(newData);
    localStorage.setItem('pageData', JSON.stringify(newData));
    setIsAdminPanelOpen(false);
  };

  const handleAdminClick = () => {
    setIsPasswordModalOpen(true);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'novo30') {
      setIsPasswordModalOpen(false);
      setIsAdminPanelOpen(true);
      setPasswordInput('');
    } else {
      alert("Senha incorreta!");
      setPasswordInput('');
    }
  };
  
  const getModalContent = () => {
    switch (activeModal) {
      case 'gallery':
        return {
          title: 'Galeria de Fotos',
          content: (
            <div className="grid grid-cols-3 gap-2">
              {data.gallery.map((imageUrl, i) => (
                <button key={i} onClick={() => setSelectedImage(imageUrl)} className="focus:outline-none">
                  <img
                    src={imageUrl}
                    alt={`Foto da galeria ${i + 1}`}
                    className="w-full h-full object-cover aspect-square rounded-md border-2 border-black cursor-pointer hover:opacity-80 transition-opacity"
                  />
                </button>
              ))}
            </div>
          )
        };
      case 'propostas':
        return { title: 'Minhas Propostas', content: <div className="whitespace-pre-wrap">{data.content.propostas}</div> };
      case 'agenda':
        return { title: 'Agenda', content: <div className="whitespace-pre-wrap">{data.content.agenda}</div> };
      case 'sobre':
        return { title: 'Sobre Mim', content: <div className="whitespace-pre-wrap">{data.content.sobre}</div> };
      default:
        return { title: '', content: null };
    }
  };

  const modalData = getModalContent();

  const infoButtons = [
    { type: 'propostas', label: 'Propostas', icon: ListChecksIcon, content: data.content.propostas },
    { type: 'agenda', label: 'Agenda', icon: CalendarIcon, content: data.content.agenda },
    { type: 'sobre', label: 'Sobre', icon: InfoIcon, content: data.content.sobre }
  ] as const;


  return (
    <>
      <button 
        onClick={handleAdminClick}
        className="fixed top-4 right-4 z-40 p-3 bg-orange-500 rounded-full border-2 border-black shadow-[2px_2px_0px_#000000] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
        aria-label="Open Admin Panel"
        >
          <AdminIcon className="w-6 h-6 text-black"/>
      </button>

      <div className="bg-orange-100 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
        <div className="w-full max-w-sm mx-auto">
          <header className="text-center mb-6">
            <img
              src={data.profile.image}
              alt="Foto do Candidato"
              className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-black object-cover"
            />
            <h1 className="text-3xl font-extrabold text-black">{data.profile.name}</h1>
            <p className="text-lg text-black font-semibold mt-1">{data.profile.subtitle}</p>
          </header>

          <main className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
               {infoButtons.map(btn => (
                 btn.content && (
                  <button key={btn.type} onClick={() => setActiveModal(btn.type)} className="flex flex-col items-center justify-center p-3 font-extrabold text-black bg-orange-500 rounded-lg border-2 sm:border-4 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-150">
                      <btn.icon className="w-8 h-8 mb-1" />
                      <span>{btn.label}</span>
                  </button>
                 )
               ))}
            </div>
            
            {data.gallery && data.gallery.length > 0 && (
              <button 
                  onClick={() => setActiveModal('gallery')}
                  className="flex items-center w-full px-4 py-3 font-extrabold text-black bg-orange-500 rounded-lg border-2 sm:border-4 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-150"
                >
                  <GalleryIcon className="w-6 h-6 mr-3" />
                  <span className="flex-grow text-center">Galeria de Fotos</span>
              </button>
            )}

            {data.socialLinks.map((link) => (
              link.href && (
                <LinkButton key={link.id} href={link.href} icon={<link.icon />}>
                  {link.name}
                </LinkButton>
              )
            ))}
          </main>
          
          <footer className="mt-8">
            <NovoLogo />
          </footer>
        </div>

        <Modal
          isOpen={activeModal !== null}
          onClose={() => setActiveModal(null)}
          title={modalData.title}
        >
          {modalData.content}
        </Modal>

        {isPasswordModalOpen && (
           <Modal
              isOpen={isPasswordModalOpen}
              onClose={() => setIsPasswordModalOpen(false)}
              title="Acesso Restrito"
            >
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <label className="block">
                  <span className="font-semibold text-black">Senha:</span>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full p-2 mt-1 border-2 border-black rounded bg-white text-black"
                    autoFocus
                  />
                </label>
                <button type="submit" className="w-full px-4 py-3 font-extrabold text-white bg-green-600 rounded-lg border-2 sm:border-4 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all">
                  Confirmar
                </button>
              </form>
            </Modal>
        )}

        {isAdminPanelOpen && (
          <AdminPanel
            initialData={data}
            onSave={handleSave}
            onClose={() => setIsAdminPanelOpen(false)}
          />
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Imagem da galeria ampliada"
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg border-4 border-white"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </>
  );
};

export default App;