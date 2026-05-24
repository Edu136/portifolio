import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import OrganizationBadge from './OrganizationBadge';

const Footer = () => {
    const { language } = useLanguage();
    const currentYear = new Date().getFullYear();

    const content = {
        pt: {
            uniBhRole: 'Cientista da Computação',
            dtiRole: 'Desenvolvedor Full Stack',
            copyright: 'Todos os direitos reservados.',
            rights: 'Feito com React & Tailwind.'
        },
        en: {
            uniBhRole: 'Computer Scientist',
            dtiRole: 'Full Stack Developer',
            copyright: 'All rights reserved.',
            rights: 'Built with React & Tailwind.'
        }
    };

    const text = content[language];

    return (
        <footer className="bg-dark pt-10 pb-8 relative z-10 border-t border-white/5">
            <div className="container mx-auto px-6">

                {/* 1. Área das Badges (Centralizadas) */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
                    <OrganizationBadge 
                        logo="/logos/UniBH.png" 
                        name="UniBH" 
                        role={text.uniBhRole}
                    />
                    <OrganizationBadge 
                        logo="/logos/Dti.png" 
                        name="dti digital" 
                        role={text.dtiRole}
                    />
                </div>

                {/* 3. Copyright */}
                <div className="text-center">
                    <p className="text-gray-500 text-sm font-orbitron">
                        &copy; {currentYear} <span className="text-white font-bold">Eduardo Marques Correa</span> · {text.copyright}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;