export const projects = {
pt: [
  {
    id: 1,
    name: 'Simulador de Entregas por Drone - Drone & CIA',
    description: 'Este projeto simula um sistema de gerenciamento de frota de drones para entregas urbanas, com foco em otimização de rotas e simulação de eventos em tempo real.',
    longDescription: 'Este repositório contém uma solução completa para simulação e gerenciamento de entregas por drones em áreas urbanas. O sistema resolve o desafio de alocação de cargas utilizando algoritmos de otimização',
    technologies: ['Java', 'Spring Boot' , 'H2 Database'],
    githubUrl: 'https://github.com/Edu136/dti-teste-pratico-drones',
    liveUrl: '', 
    image: '/projects/DroneECIA.png',
    gif: '',
    featured: true
  },
  
  {
    id: 2,
     name: 'Avaliação de Atendimento - Unisagrado',
     description: 'O projeto “Avaliação de Atendimento” foi desenvolvido para coletar feedbacks sobre o atendimento da Secretaria e do Setor Financeiro da Unisagrado.',
     longDescription: 'O sistema visa melhorar a experiência dos clientes e elevar a competitividade da Unisagrado no mercado de serviços educacionais, centralizando informações e personalizando o atendimento.',
     technologies: ['MySQL', 'C#','ASP.NET','Figma'],
     githubUrl: 'https://github.com/LuanPaD/Avaliacao-de-Atendimento',
     liveUrl: '',
     image: '/projects/AvaliacaoAtendimento.png',
     gif: '',
     featured: true
   },
   {
     id: 3,
     name: 'Zoolingo',
     description: 'Zoolingo é um aplicativo educacional infantil desenvolvido com Flutter, voltado para o zoologico de Bauru para ensino interativo de crianças.',
     longDescription: 'Zoolingo é um aplicativo educacional infantil desenvolvido com Flutter, voltado para o zoologico de Bauru para ensino interativo de crianças. O app conta com animações Lottie, armazenamento local e uma interface lúdica e intuitiva.',
     technologies: ['Flutter', 'Dart'],
     githubUrl: 'https://github.com/LuanPaD/Zoolingo',
     liveUrl: '',
     image: '/projects/Zoolingo.png',
     gif: '',
     featured: true
   },
    {
    id: 4,
     name: 'User Service DynamoDB',
     description: 'Uma API RESTful robusta para gerenciamento e permissionamento de usuários.',
     longDescription: 'Uma API RESTful robusta para gerenciamento e permissionamento de usuários construída com Spring Boot 3.5.6 e AWS DynamoDB, com autenticação baseada em JWT e controle de acesso baseado em papéis (RBAC).',
     technologies: ['Java', 'Spring Boot', 'AWS DynamoDB', 'JWT'],
     githubUrl: 'https://github.com/Edu136/user-service-dynamodb',
     liveUrl: '',
     image: '/projects/userService.png',
     gif: '',
     featured: true
   },
    {
     id: 5,
     name: 'Filme Service - Serviço de Catálogo de Filmes',
     description: 'Este repositório é um microsserviço responsável por gerenciar o catálogo de filmes, gêneros, elenco, reviews e favoritos dos usuários.',
     longDescription: 'Este serviço foi desenvolvido utilizando Java com o framework Spring Boot e a segurança é gerenciada via JWT (JSON Web Tokens), operando de forma totalmente stateless.',
     technologies: ['Java', 'Spring Boot', 'JWT' , 'PostgreSQL'],
     githubUrl: 'https://github.com/Edu136/filme-service',
     liveUrl: '',
     image: '/projects/FilmeService.png',
     gif: '',
     featured: true
   },
     {
     id: 6,
     name: 'Cinelog',
     description: 'Uma aplicação Flutter moderna que consome dois microserviços independentes para gerenciar autenticação de usuários e catálogo de filmes com reviews, avaliações e sistema de favoritos.',
     longDescription: 'Uma aplicação Flutter moderna que consome dois microserviços independentes para gerenciar autenticação de usuários e catálogo de filmes com reviews, avaliações e sistema de favoritos.',
     technologies: ['Flutter', 'Dart'],
     githubUrl: 'https://github.com/anapacifico/cinelog',
     liveUrl: '',
     image: '/projects/cinelog.png',
     gif: '',
     featured: true
   }
],
en: [
{
  id: 1,
  name: 'Drone Delivery Simulator - Drone & CIA',
  description: 'This project simulates a fleet management system for drones for urban deliveries, focusing on route optimization and real-time event simulation.',
  longDescription: 'This repository contains a complete solution for simulating and managing drone deliveries in urban areas. The system solves the cargo allocation challenge using optimization algorithms.',
  technologies: ['Java', 'Spring Boot', 'H2 Database'],
  githubUrl: 'https://github.com/Edu136/dti-teste-pratico-drones',
  liveUrl: '', 
  image: '/projects/DroneECIA.png',
  gif: '',
  featured: true
},

{
  id: 2,
  name: 'Service Evaluation - Unisagrado',
  description: 'The "Service Evaluation" project was developed to collect feedback about the services provided by Unisagrado\'s Secretariat and Financial Department.',
  longDescription: 'The system aims to improve customer experience and increase Unisagrado\'s competitiveness in the educational services market, centralizing information and personalizing service delivery.',
  technologies: ['MySQL', 'C#','ASP.NET','Figma'],
  githubUrl: 'https://github.com/LuanPaD/Avaliacao-de-Atendimento',
  liveUrl: '',
  image: '/projects/AvaliacaoAtendimento.png',
  gif: '',
  featured: true
},

{
  id: 3,
  name: 'Zoolingo',
  description: 'Zoolingo is an educational mobile app developed with Flutter for the Bauru Zoo, designed for interactive children\'s learning.',
  longDescription: 'Zoolingo is an educational mobile app developed with Flutter for the Bauru Zoo, designed for interactive children\'s learning. The app features Lottie animations, local storage, and a playful and intuitive interface.',
  technologies: ['Flutter', 'Dart'],
  githubUrl: 'https://github.com/LuanPaD/Zoolingo',
  liveUrl: '',
  image: '/projects/Zoolingo.png',
  gif: '',
  featured: true
},

{
  id: 4,
  name: 'User Service DynamoDB',
  description: 'A robust RESTful API for user management and authorization.',
  longDescription: 'A robust RESTful API for user management and authorization built with Spring Boot 3.5.6 and AWS DynamoDB, featuring JWT-based authentication and role-based access control (RBAC).',
  technologies: ['Java', 'Spring Boot', 'AWS DynamoDB', 'JWT'],
  githubUrl: 'https://github.com/Edu136/user-service-dynamodb',
  liveUrl: '',
  image: '/projects/userService.png',
  gif: '',
  featured: true
},

{
  id: 5,
  name: 'Film Service - Movie Catalog Service',
  description: 'This repository is a microservice responsible for managing the movie catalog, genres, cast, reviews, and user favorites.',
  longDescription: 'This service was developed using Java with the Spring Boot framework and security is managed via JWT (JSON Web Tokens), operating in a fully stateless manner.',
  technologies: ['Java', 'Spring Boot', 'JWT', 'PostgreSQL'],
  githubUrl: 'https://github.com/Edu136/filme-service',
  liveUrl: '',
  image: '/projects/FilmeService.png',
  gif: '',
  featured: true
},

{
  id: 6,
  name: 'Cinelog',
  description: 'A modern Flutter application that consumes two independent microservices for managing user authentication and a movie catalog with reviews, ratings, and a favorites system.',
  longDescription: 'A modern Flutter application that consumes two independent microservices for managing user authentication and a movie catalog with reviews, ratings, and a favorites system.',
  technologies: ['Flutter', 'Dart'],
  githubUrl: 'https://github.com/anapacifico/cinelog',
  liveUrl: '',
  image: '/projects/cinelog.png',
  gif: '',
  featured: true
}
],
};