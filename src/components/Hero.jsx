import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../context/LanguageContext'; // Ou useLanguage hook se preferir
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Perfilimg from '../assets/FotoPerfil.jpg';
import { content } from '../data/content';
import OrganizationBadge from './OrganizationBadge';

const Hero = () => {
    const { language } = useContext(LanguageContext);
    const text = content[language].hero;

    return (
        <section id="about" className="min-h-screen flex items-center justify-center bg-dark relative overflow-hidden pt-20">

            {/* Background Glow */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px]" />

            <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* Coluna de Texto */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Saudação */}
                    <h2 className="text-primary font-orbitron text-lg mb-2 tracking-wider">
                        {text.greeting}
                    </h2>

                    {/* Nome */}
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
                        Eduardo <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">
                           Correa
                        </span>
                    </h1>

                    {/* Cargo */}
                    <h3 className="text-gray-300 text-xl font-orbitron mb-6">
                        {text.title}
                    </h3>

                    {/* Bio */}
                    <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
                        {text.description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-10">

                        <div className="flex gap-4">
                            <a
                                href="#projects"
                                className="px-6 py-3 bg-primary text-dark font-bold rounded hover:bg-white hover:shadow-neon transition-all duration-300 text-center"
                            >
                                {text.cta}
                            </a>

                            <a
                                href="#contact"
                                className="px-6 py-3 border border-primary text-primary font-bold rounded hover:bg-primary hover:text-dark hover:shadow-neon transition-all duration-300 text-center"
                            >
                                {text.cta2 || (language === 'pt' ? 'Contato' : 'Contact')}
                            </a>
                        </div>

                        {/* Ícones Sociais */}
                        <div className="flex gap-4 text-gray-400">
                            <a href="https://github.com/Edu136" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                                <FaGithub size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/eduardomarquescorrea/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                                <FaLinkedin size={24} />
                            </a>
                        </div>
                    </div>

                    {/* --- ÁREA DE BADGES (UniBH / DTI) --- */}
                    <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row gap-6">
                        <OrganizationBadge 
                            logo="/logos/UniBH.png" 
                            name="UniBH" 
                            role={language === 'pt' ? 'Ciência da Computação' : 'Computer Science'}
                        />
                        <OrganizationBadge 
                            logo="/logos/Dti.png" 
                            name="dti digital" 
                            role={language === 'pt' ? 'Estagiário Full-Stack' : 'Full-Stack Intern'}
                        />
                    </div>

                </motion.div>

                {/* Coluna da Imagem */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        <div className="absolute inset-0 border-2 border-primary rounded-2xl transform translate-x-4 translate-y-4"></div>
                        <div className="absolute inset-0 border-2 border-gray-700 rounded-2xl bg-dark-lighter overflow-hidden">
                            <img src={Perfilimg} alt={text.name} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;