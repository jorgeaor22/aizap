import { Agent, Conversation, Message } from '../types';

export const generateMockAgents = (): Agent[] => {
  return [
    {
      id: 'agent-secretary',
      name: 'Sofia',
      role: 'Secretária Virtual',
      description: 'Especialista em organização, agendamentos e lembretes. Sempre pronta para ajudar com sua agenda.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia&backgroundColor=b6e3f4',
      specialization: 'secretary',
      capabilities: [
        'Agendar reuniões',
        'Criar lembretes',
        'Organizar tarefas',
        'Enviar notificações',
        'Gerenciar contatos'
      ],
      personality: {
        tone: 'friendly',
        responseStyle: 'conversational',
        proactivity: 'high'
      },
      color: '#3B82F6',
      isOnline: true
    },
    {
      id: 'agent-accountant',
      name: 'Carlos',
      role: 'Contador Digital',
      description: 'Especialista em finanças, despesas e impostos. Mantém suas contas sempre organizadas.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos&backgroundColor=c6f6d5',
      specialization: 'accountant',
      capabilities: [
        'Registrar despesas',
        'Calcular impostos',
        'Gerar relatórios',
        'Controlar orçamento',
        'Lembretes fiscais'
      ],
      personality: {
        tone: 'professional',
        responseStyle: 'detailed',
        proactivity: 'medium'
      },
      color: '#10B981',
      isOnline: true
    },
    {
      id: 'agent-trainer',
      name: 'Marina',
      role: 'Personal Trainer',
      description: 'Especialista em fitness e bem-estar. Criará o treino perfeito para seus objetivos.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marina&backgroundColor=fecaca',
      specialization: 'trainer',
      capabilities: [
        'Criar planos de treino',
        'Acompanhar progresso',
        'Sugerir exercícios',
        'Motivar e incentivar',
        'Dicas de nutrição'
      ],
      personality: {
        tone: 'casual',
        responseStyle: 'brief',
        proactivity: 'high'
      },
      color: '#EF4444',
      isOnline: true
    },
    {
      id: 'agent-assistant',
      name: 'Alex',
      role: 'Assistente Geral',
      description: 'Assistente multiuso para qualquer tipo de pergunta ou tarefa. Sempre disponível para ajudar.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex&backgroundColor=e0e7ff',
      specialization: 'general',
      capabilities: [
        'Responder perguntas',
        'Pesquisar informações',
        'Dar sugestões',
        'Resolver problemas',
        'Conversar'
      ],
      personality: {
        tone: 'friendly',
        responseStyle: 'conversational',
        proactivity: 'medium'
      },
      color: '#8B5CF6',
      isOnline: true
    }
  ];
};

export const generateMockConversations = (agents: Agent[]): Conversation[] => {
  const now = new Date();
  
  return [
    {
      id: 'conv-secretary',
      agentId: 'agent-secretary',
      userId: 'user-1',
      lastActivity: new Date(now.getTime() - 3600000), // 1 hour ago
      unreadCount: 2,
      isArchived: false,
      lastMessage: {
        id: 'msg-last-1',
        conversationId: 'conv-secretary',
        senderId: 'agent-secretary',
        senderType: 'agent',
        content: 'Lembrete: Você tem uma reunião às 15h hoje!',
        type: 'text',
        timestamp: new Date(now.getTime() - 3600000),
        isRead: false
      },
      metadata: {
        context: { hasUpcomingMeetings: true },
        preferences: { reminderTime: 30 },
        reminders: [
          {
            id: 'reminder-1',
            title: 'Reunião de equipe',
            description: 'Reunião semanal com a equipe de desenvolvimento',
            dueDate: new Date(now.getTime() + 3600000),
            isCompleted: false,
            agentId: 'agent-secretary'
          }
        ]
      }
    },
    {
      id: 'conv-accountant',
      agentId: 'agent-accountant',
      userId: 'user-1',
      lastActivity: new Date(now.getTime() - 7200000), // 2 hours ago
      unreadCount: 0,
      isArchived: false,
      lastMessage: {
        id: 'msg-last-2',
        conversationId: 'conv-accountant',
        senderId: 'user-1',
        senderType: 'user',
        content: 'Registrei a despesa com almoço',
        type: 'text',
        timestamp: new Date(now.getTime() - 7200000),
        isRead: true
      },
      metadata: {
        context: { monthlyExpenses: 1250.50 },
        preferences: { currency: 'BRL' },
        reminders: []
      }
    },
    {
      id: 'conv-trainer',
      agentId: 'agent-trainer',
      userId: 'user-1',
      lastActivity: new Date(now.getTime() - 86400000), // 1 day ago
      unreadCount: 1,
      isArchived: false,
      lastMessage: {
        id: 'msg-last-3',
        conversationId: 'conv-trainer',
        senderId: 'agent-trainer',
        senderType: 'agent',
        content: 'Pronto para o treino de hoje? 💪',
        type: 'text',
        timestamp: new Date(now.getTime() - 86400000),
        isRead: false
      },
      metadata: {
        context: { workoutStreak: 5 },
        preferences: { workoutTime: 'morning' },
        reminders: []
      }
    }
  ];
};

export const generateMockMessages = (conversationId: string): Message[] => {
  const now = new Date();
  
  const messageTemplates = {
    'conv-secretary': [
      { 
        content: 'Olá! Sou a Sofia, sua secretária virtual. Como posso ajudar você hoje?', 
        senderType: 'agent' as const,
        timestamp: new Date(now.getTime() - 172800000) // 2 days ago
      },
      { 
        content: 'Oi Sofia! Preciso organizar minha agenda desta semana.', 
        senderType: 'user' as const,
        timestamp: new Date(now.getTime() - 172800000 + 300000) // 5 min later
      },
      { 
        content: 'Perfeito! Vou criar um resumo da sua semana. Você tem alguma reunião importante que precisa agendar?', 
        senderType: 'agent' as const,
        timestamp: new Date(now.getTime() - 172800000 + 600000) // 10 min later
      }
    ],
    'conv-accountant': [
      { 
        content: 'Olá! Sou o Carlos, seu contador digital. Estou aqui para ajudar com suas finanças!', 
        senderType: 'agent' as const,
        timestamp: new Date(now.getTime() - 259200000) // 3 days ago
      },
      { 
        content: 'Oi Carlos! Quero começar a controlar melhor meus gastos.', 
        senderType: 'user' as const,
        timestamp: new Date(now.getTime() - 259200000 + 600000)
      }
    ],
    'conv-trainer': [
      { 
        content: 'E aí! Sou a Marina, sua personal trainer! Vamos ficar em forma juntos? 💪', 
        senderType: 'agent' as const,
        timestamp: new Date(now.getTime() - 345600000) // 4 days ago
      },
      { 
        content: 'Oi Marina! Estou motivado para começar a malhar!', 
        senderType: 'user' as const,
        timestamp: new Date(now.getTime() - 345600000 + 300000)
      }
    ]
  };

  const templates = messageTemplates[conversationId as keyof typeof messageTemplates] || [];
  
  return templates.map((template, index) => ({
    id: `msg-${conversationId}-${index}`,
    conversationId,
    senderId: template.senderType === 'user' ? 'user-1' : conversationId.split('-')[1],
    senderType: template.senderType,
    content: template.content,
    type: 'text' as const,
    timestamp: template.timestamp,
    isRead: true
  }));
};
