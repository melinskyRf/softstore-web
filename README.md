# SoftStore - E-Commerce Frontend

> **Conteúdo Educativo** - Projeto de estudo sobre desenvolvimento web moderno com React, TypeScript, Zustand e Tailwind CSS.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](#)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](#)

## Sobre o Projeto

**SoftStore** é uma aplicação frontend para uma loja de software, construída com as melhores práticas de desenvolvimento web moderno.

### Objetivo Educativo

- Estudar arquitetura de componentes com React
- Aprender gerenciamento de estado com Zustand
- Praticar tipagem estática com TypeScript
- Implementar design responsivo com Tailwind CSS
- Criar sistemas de tema (dark/light mode)

## Funcionalidades

- Navbar com busca, carrinho e toggle de tema
- Sistema de carrinho de compras (Zustand)
- Tema claro/escuro com persistência
- Layout responsivo para mobile
- Páginas placeholder (em desenvolvimento)

## Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| React | 18+ | UI Library |
| TypeScript | 5.x | Tipagem estática |
| Vite | 5.x | Build tool |
| Zustand | 4.x | Gerenciamento de estado |
| Tailwind CSS | 3.x | Framework CSS |
| React Router | 6.x | Roteamento |

## Estrutura

```
project/
├── src/
│   ├── App.tsx              # App principal com rotas
│   ├── components/
│   │   ├── Navbar.tsx       # Barra de navegação
│   │   └── ThemeProvider.tsx # Provedor de tema
│   ├── store/
│   │   └── useStore.ts      # Store Zustand (carrinho + tema)
│   ├── types/
│   │   └── index.ts         # Definições de tipo
│   └── main.tsx             # Entry point
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Como Rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

## Conceitos Estudados

### React
- Componentes funcionais e hooks
- Context API para temas
- Roteamento com React Router

### Zustand
- Store simples e leve
- Actions e selectors
- Persistência com localStorage

### Tailwind CSS
- Utility-first CSS
- Dark mode com classes
- Design responsivo

## Autor

**Rafael Melinsky** - Desenvolvedor Full Stack

- GitHub: [@melinskyRf](https://github.com/melinskyRf)
- Site: [devmelinsky.site](https://devmelinsky.site)

---

> 📚 **Conteúdo Educativo** - Projeto de aprendizado em desenvolvimento web.
