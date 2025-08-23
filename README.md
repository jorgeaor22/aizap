<<<<<<< HEAD
# 🤖 AI Messenger - Aplicativo de Mensagens com Agentes de IA

Um aplicativo de mensagens estilo WhatsApp com agentes de IA especializados, desenvolvido com React, TypeScript e Tailwind CSS.

## ✨ Funcionalidades Principais

### 🗣️ Chat em Tempo Real
- Interface de chat moderna estilo WhatsApp/Spotify
- Mensagens de texto e áudio (PTT simulado)
- Histórico completo de conversas
- Indicadores de status online/offline
- Timestamps e organização por data

### 🤖 Agentes de IA Especializados

#### 👩‍💼 Sofia - Secretária Virtual
- **Especialização**: Organização e produtividade
- **Habilidades**: Agendar reuniões, criar lembretes, organizar tarefas
- **Personalidade**: Amigável e proativa
- **Cor**: Azul (#3B82F6)

#### 👨‍💼 Carlos - Contador Digital  
- **Especialização**: Finanças e contabilidade
- **Habilidades**: Registrar despesas, calcular impostos, gerar relatórios
- **Personalidade**: Profissional e detalhista
- **Cor**: Verde (#10B981)

#### 👩‍🏃 Marina - Personal Trainer
- **Especialização**: Fitness e bem-estar
- **Habilidades**: Criar planos de treino, acompanhar progresso, dicas de nutrição
- **Personalidade**: Casual e motivadora
- **Cor**: Vermelho (#EF4444)

#### 🤵 Alex - Assistente Geral
- **Especialização**: Tarefas gerais
- **Habilidades**: Responder perguntas, pesquisar informações, conversar
- **Personalidade**: Amigável e versátil
- **Cor**: Roxo (#8B5CF6)

### 💳 Cards Interativos
- Cards de ação personalizados por especialização
- Botões de confirmação/cancelamento
- Status visual (pendente, concluído, cancelado)
- Exemplos: agendar reunião, registrar despesa, confirmar treino

### 🔗 Sistema de Compartilhamento
- **QR Codes**: Geração automática para cada agente
- **Links diretos**: URLs únicos para compartilhamento
- **Redes sociais**: WhatsApp, Telegram, E-mail
- **Página de landing**: Visualização do agente para novos usuários
- **Expiração**: Links com validade configurável

### 🔐 Autenticação
- Sistema de login/registro simulado
- Persistência de dados no localStorage
- Múltiplos usuários suportados
- Interface responsiva para mobile/web

### 📱 Design Responsivo
- **Desktop**: Layout com sidebar fixa estilo Spotify
- **Mobile**: Layout adaptativo com navegação otimizada
- **Tema**: Dark mode inspirado no Spotify
- **Cores**: Verde Spotify (#1DB954) como cor primária

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 com TypeScript
- **Roteamento**: React Router DOM
- **Estilização**: Tailwind CSS
- **Ícones**: Lucide React
- **QR Codes**: qrcode library
- **Datas**: date-fns com localização PT-BR
- **Build**: Vite
- **Tipagem**: TypeScript completo

## 🏗️ Arquitetura do Projeto

```
src/
├── components/
│   ├── auth/           # Componentes de autenticação
│   ├── agents/         # Lista e cards dos agentes
│   ├── chat/           # Interface de chat
│   ├── conversations/  # Lista de conversas
│   ├── layout/         # Layout principal e sidebar
│   └── sharing/        # Sistema de compartilhamento
├── contexts/           # Contextos React (Auth, Data)
├── types/             # Definições TypeScript
├── utils/             # Utilitários e dados mock
└── index.css         # Estilos globais
```

## 📊 Modelo de Dados

### Agente
```typescript
interface Agent {
  id: string
  name: string
  role: string
  description: string
  avatar: string
  specialization: 'secretary' | 'accountant' | 'trainer' | 'general'
  capabilities: string[]
  personality: AgentPersonality
  color: string
  isOnline: boolean
}
```

### Mensagem
```typescript
interface Message {
  id: string
  conversationId: string
  senderId: string
  senderType: 'user' | 'agent'
  content: string
  type: 'text' | 'audio' | 'action-card'
  timestamp: Date
  isRead: boolean
  metadata?: MessageMetadata
}
```

### Action Card
```typescript
interface ActionCard {
  id: string
  title: string
  description: string
  type: 'schedule-meeting' | 'expense-record' | 'workout-plan' | 'reminder'
  data: any
  buttons: ActionButton[]
  status: 'pending' | 'completed' | 'cancelled'
}
```

## 🚀 Como Usar

### 1. Login/Registro
- Use qualquer e-mail e senha para fazer login (sistema demo)
- Os dados são persistidos no localStorage

### 2. Explorar Agentes
- Navegue para a aba "Agentes" na sidebar
- Visualize perfis detalhados clicando no ícone de informações
- Inicie conversas diretamente dos cards

### 3. Conversar
- Digite mensagens ou use respostas rápidas
- Experimente o botão de gravação de áudio (simulado)
- Interaja com cards de ação quando aparecerem

### 4. Compartilhar Agentes
- Clique no ícone de compartilhamento em qualquer agente
- Gere QR codes ou links diretos
- Compartilhe via WhatsApp, Telegram ou e-mail

### 5. Recursos Avançados
- Busque por agentes ou conversas
- Visualize histórico organizado por data
- Acesse conversas de qualquer dispositivo

## 🎨 Componentes Principais

### `MainLayout`
Layout principal com sidebar e área de chat

### `Sidebar`
Navegação entre agentes e conversas com busca

### `ChatArea`
Interface completa de chat com header, mensagens e input

### `AgentCard`
Card interativo com informações do agente e ações

### `MessageBubble`
Bolhas de mensagem com suporte a texto e áudio

### `ActionCard`
Cards interativos para ações específicas dos agentes

### `SharingModal`
Modal completo para compartilhamento com QR code

## 📱 Responsividade

- **Desktop (1024px+)**: Layout com sidebar fixa
- **Tablet (768px-1023px)**: Layout adaptativo
- **Mobile (<768px)**: Layout otimizado com navegação por abas

## 🔮 Funcionalidades Demonstradas

1. **Autenticação completa** com persistência
2. **Interface moderna** inspirada no Spotify
3. **Chat em tempo real** com múltiplos tipos de mensagem
4. **Agentes especializados** com personalidades únicas
5. **Sistema de ações** com cards interativos
6. **Compartilhamento avançado** com QR codes
7. **Armazenamento local** completo
8. **Design responsivo** para todos os dispositivos

## 🚀 Executar o Projeto

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📝 Notas de Implementação

- Sistema completamente funcional com dados mock
- Pronto para integração com APIs reais
- Arquitetura escalável e modular
- Código bem documentado e tipado
- Seguindo melhores práticas do React

Este aplicativo demonstra uma implementação completa de um sistema de mensagens moderno com IA, incluindo todas as funcionalidades solicitadas e muito mais! 🎉
=======
# aizap

This repository was initialized by Builder.io.

## Getting Started

Welcome to your new repository! You can now start building your project.
>>>>>>> refs/remotes/origin/main
