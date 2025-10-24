import React from 'react';

export const NovoLogo: React.FC = () => {
    return (
        <a href="https://novo.org.br/" target="_blank" rel="noopener noreferrer">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/NOVO_Logo_2023.png/1200px-NOVO_Logo_2023.png" 
                alt="Logo Partido Novo"
                className="h-10 mx-auto"
            />
        </a>
    );
};