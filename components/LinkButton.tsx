import React from 'react';

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactElement<{ className?: string; }>;
  className?: string;
}

export const LinkButton: React.FC<LinkButtonProps> = ({ href, children, icon, className = '' }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center w-full px-4 py-3 font-extrabold text-black bg-orange-500 rounded-lg border-2 sm:border-4 border-black shadow-[4px_4px_0px_#000000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-150 ${className}`}
    >
      {icon && React.cloneElement(icon, { className: 'w-6 h-6 mr-3' })}
      <span className="flex-grow text-center">{children}</span>
    </a>
  );
};