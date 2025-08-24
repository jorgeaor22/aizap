import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Agent, Conversation, Message } from '../types';
import { generateMockAgents, generateMockConversations } from '../utils/mockData';

interface DataState {
  agents: Agent[];
  conversations: Conversation[];
  messages: Message[];
  selectedConversation: string | null;
  isLoading: boolean;
}

interface DataContextType extends DataState {
  selectConversation: (conversationId: string) => void;
  sendMessage: (conversationId: string, content: string, type?: 'text' | 'audio', metadata?: any) => void;
  createConversation: (agentId: string) => string;
  markAsRead: (conversationId: string) => void;
  executeAction: (actionId: string, actionData: any) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

type DataAction = 
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_AGENTS'; payload: Agent[] }
  | { type: 'SET_CONVERSATIONS'; payload: Conversation[] }
  | { type: 'SET_MESSAGES'; payload: Message[] }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SELECT_CONVERSATION'; payload: string | null }
  | { type: 'UPDATE_CONVERSATION'; payload: { id: string; updates: Partial<Conversation> } }
  | { type: 'CREATE_CONVERSATION'; payload: Conversation };

const dataReducer = (state: DataState, action: DataAction): DataState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_AGENTS':
      return { ...state, agents: action.payload };
    case 'SET_CONVERSATIONS':
      return { ...state, conversations: action.payload };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SELECT_CONVERSATION':
      return { ...state, selectedConversation: action.payload };
    case 'UPDATE_CONVERSATION':
      return {
        ...state,
        conversations: state.conversations.map(conv =>
          conv.id === action.payload.id 
            ? { ...conv, ...action.payload.updates }
            : conv
        )
      };
    case 'CREATE_CONVERSATION':
      return {
        ...state,
        conversations: [...state.conversations, action.payload]
      };
    default:
      return state;
  }
};

const initialState: DataState = {
  agents: [],
  conversations: [],
  messages: [],
  selectedConversation: null,
  isLoading: true,
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  useEffect(() => {
    // Load initial data
    const loadData = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Load from localStorage or generate mock data
      const storedData = localStorage.getItem('ai-messenger-data');
      if (storedData) {
        try {
          const data = JSON.parse(storedData);
          dispatch({ type: 'SET_AGENTS', payload: data.agents || generateMockAgents() });
          dispatch({ type: 'SET_CONVERSATIONS', payload: data.conversations || [] });
          dispatch({ type: 'SET_MESSAGES', payload: data.messages || [] });
        } catch (error) {
          initializeWithMockData();
        }
      } else {
        initializeWithMockData();
      }
      
      dispatch({ type: 'SET_LOADING', payload: false });
    };

    const initializeWithMockData = () => {
      const agents = generateMockAgents();
      const conversations = generateMockConversations(agents);
      
      dispatch({ type: 'SET_AGENTS', payload: agents });
      dispatch({ type: 'SET_CONVERSATIONS', payload: conversations });
      dispatch({ type: 'SET_MESSAGES', payload: [] });
    };

    loadData();
  }, []);

  // Save data to localStorage when state changes
  useEffect(() => {
    if (!state.isLoading) {
      const dataToSave = {
        agents: state.agents,
        conversations: state.conversations,
        messages: state.messages
      };
      localStorage.setItem('ai-messenger-data', JSON.stringify(dataToSave));
    }
  }, [state.agents, state.conversations, state.messages, state.isLoading]);

  const selectConversation = (conversationId: string) => {
    dispatch({ type: 'SELECT_CONVERSATION', payload: conversationId });
    markAsRead(conversationId);
  };

  const sendMessage = (
    conversationId: string, 
    content: string, 
    type: 'text' | 'audio' = 'text',
    metadata?: any
  ) => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: 'user-1',
      senderType: 'user',
      content,
      type,
      timestamp: new Date(),
      isRead: true,
      metadata
    };

    dispatch({ type: 'ADD_MESSAGE', payload: message });

    // Simulate agent response with more realistic delay
    setTimeout(() => {
      const agent = state.agents.find(a => 
        state.conversations.find(c => c.id === conversationId)?.agentId === a.id
      );
      
      if (agent) {
        const agentResponse = generateAgentResponse(agent, content, type);
        const agentMessage: Message = {
          id: `msg-${Date.now()}-agent`,
          conversationId,
          senderId: agent.id,
          senderType: 'agent',
          content: agentResponse.content,
          type: agentResponse.type,
          timestamp: new Date(),
          isRead: false,
          metadata: agentResponse.metadata
        };

        dispatch({ type: 'ADD_MESSAGE', payload: agentMessage });
        
        // Update conversation's unread count and last activity
        dispatch({ 
          type: 'UPDATE_CONVERSATION', 
          payload: { 
            id: conversationId, 
            updates: { 
              lastActivity: new Date(),
              unreadCount: 1,
              lastMessage: agentMessage
            }
          }
        });
      }
    }, 1500 + Math.random() * 2000); // More realistic response time
  };

  const createConversation = (agentId: string): string => {
    const conversationId = `conv-${Date.now()}`;
    const conversation: Conversation = {
      id: conversationId,
      agentId,
      userId: 'user-1',
      lastActivity: new Date(),
      unreadCount: 0,
      isArchived: false,
      metadata: {
        context: {},
        preferences: {},
        reminders: []
      }
    };

    dispatch({ type: 'CREATE_CONVERSATION', payload: conversation });
    return conversationId;
  };

  const markAsRead = (conversationId: string) => {
    dispatch({ 
      type: 'UPDATE_CONVERSATION', 
      payload: { 
        id: conversationId, 
        updates: { unreadCount: 0 }
      }
    });
  };

  const executeAction = (actionId: string, actionData: any) => {
    // Handle action execution
    console.log('Executing action:', actionId, actionData);
  };

  return (
    <DataContext.Provider value={{
      ...state,
      selectConversation,
      sendMessage,
      createConversation,
      markAsRead,
      executeAction
    }}>
      {children}
    </DataContext.Provider>
  );
};

// Enhanced agent response generation with more realistic conversations
const generateAgentResponse = (agent: Agent, userMessage: string, messageType: 'text' | 'audio' = 'text') => {
  const isAudioMessage = messageType === 'audio';
  
  // Base responses for each agent type
  const baseResponses = {
    secretary: {
      greetings: [
        "Olá! Como posso ajudar você hoje?",
        "Oi! Estou aqui para organizar sua agenda.",
        "Bom dia! Vamos organizar seu dia?"
      ],
      scheduling: [
        "Perfeito! Vou verificar sua agenda. Que horário funciona melhor para você?",
        "Ótima ideia! Tenho algumas opções de horários disponíveis.",
        "Claro! Deixe-me encontrar o melhor horário para essa reunião."
      ],
      reminders: [
        "Anotado! Vou criar um lembrete para você.",
        "Perfeito! Não vou deixar você esquecer disso.",
        "Entendido! Lembrete criado com sucesso."
      ],
      general: [
        "Entendi! Posso ajudar você a organizar isso melhor.",
        "Boa! Vamos manter tudo bem organizado.",
        "Perfeito! Sua produtividade é minha prioridade."
      ]
    },
    accountant: {
      expenses: [
        "Vou registrar essa despesa. Em qual categoria ela se enquadra?",
        "Perfeito! Despesa anotada. Você tem a nota fiscal?",
        "Entendido! Adicionei essa despesa ao seu controle financeiro."
      ],
      reports: [
        "Aqui está um resumo dos seus gastos este mês:",
        "Vou gerar um relatório detalhado para você.",
        "Seus números estão bem organizados! Vamos analisar:"
      ],
      taxes: [
        "Importante! Não esqueça do prazo de declaração.",
        "Vou calcular o impacto tributário para você.",
        "Fique tranquilo, estou acompanhando seus impostos."
      ],
      general: [
        "Vamos manter suas finanças em ordem!",
        "Sua saúde financeira é muito importante.",
        "Estou aqui para facilitar sua vida financeira."
      ]
    },
    trainer: {
      workout: [
        "Vamos treinar! 💪 Qual grupo muscular você quer focar hoje?",
        "Ótimo! Que tal começarmos com um aquecimento?",
        "Perfeito! Seu treino de hoje vai ser incrível!"
      ],
      motivation: [
        "Você consegue! Cada rep te deixa mais forte!",
        "Foco na meta! Você está indo muito bem!",
        "Isso aí! Consistência é a chave do sucesso!"
      ],
      nutrition: [
        "Lembre-se: a alimentação é 70% do resultado!",
        "Que tal aumentar a ingestão de proteína hoje?",
        "Hidratação é fundamental! Já bebeu água suficiente?"
      ],
      general: [
        "Vamos conquistar seus objetivos juntos!",
        "Cada dia é uma oportunidade de melhorar!",
        "Seu bem-estar é minha prioridade!"
      ]
    },
    general: {
      helpful: [
        "Claro! Estou aqui para ajudar no que precisar.",
        "Perfeito! Vamos resolver isso juntos.",
        "Entendi! Como posso te auxiliar melhor?"
      ],
      conversational: [
        "Interessante! Me conte mais sobre isso.",
        "Que legal! Como posso contribuir?",
        "Entendo! Vamos trabalhar nisso."
      ],
      general: [
        "Estou sempre disponível para conversar!",
        "Adorei nossa conversa! O que mais posso fazer?",
        "Fico feliz em poder ajudar você!"
      ]
    }
  };

  // Detect user intent and respond accordingly
  const message = userMessage.toLowerCase();
  let responseCategory = 'general';
  let responses = baseResponses[agent.specialization as keyof typeof baseResponses] || baseResponses.general;

  // Intent detection based on keywords
  if (agent.specialization === 'secretary') {
    if (message.includes('reunião') || message.includes('agendar') || message.includes('marcar')) {
      responseCategory = 'scheduling';
    } else if (message.includes('lembrete') || message.includes('lembrar')) {
      responseCategory = 'reminders';
    } else if (message.includes('olá') || message.includes('oi') || message.includes('bom dia')) {
      responseCategory = 'greetings';
    }
  } else if (agent.specialization === 'accountant') {
    if (message.includes('despesa') || message.includes('gasto') || message.includes('dinheiro')) {
      responseCategory = 'expenses';
    } else if (message.includes('relatório') || message.includes('resumo')) {
      responseCategory = 'reports';
    } else if (message.includes('imposto') || message.includes('declaração')) {
      responseCategory = 'taxes';
    }
  } else if (agent.specialization === 'trainer') {
    if (message.includes('treino') || message.includes('exercício') || message.includes('malhar')) {
      responseCategory = 'workout';
    } else if (message.includes('motivação') || message.includes('desânimo')) {
      responseCategory = 'motivation';
    } else if (message.includes('comida') || message.includes('alimentação') || message.includes('dieta')) {
      responseCategory = 'nutrition';
    }
  } else {
    if (message.includes('ajuda') || message.includes('como')) {
      responseCategory = 'helpful';
    } else if (message.includes('conversar') || message.includes('falar')) {
      responseCategory = 'conversational';
    }
  }

  // Get appropriate responses
  const categoryResponses = (responses as any)[responseCategory] || (responses as any).general;
  const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

  // Add audio acknowledgment if it was an audio message
  const finalResponse = isAudioMessage 
    ? `🎵 Ouvi seu áudio! ${randomResponse}`
    : randomResponse;

  // Sometimes include action cards (30% chance)
  const shouldIncludeAction = Math.random() > 0.7;
  
  if (shouldIncludeAction && !isAudioMessage) {
    return {
      content: finalResponse,
      type: 'action-card' as const,
      metadata: {
        actionCard: {
          id: `action-${Date.now()}`,
          title: getActionTitle(agent.specialization, responseCategory),
          description: getActionDescription(agent.specialization, responseCategory),
          type: getActionType(agent.specialization),
          data: { userMessage },
          buttons: [
            { id: 'confirm', label: 'Sim, faça isso', style: 'primary' as const, action: 'confirm' },
            { id: 'cancel', label: 'Não, obrigado', style: 'secondary' as const, action: 'cancel' }
          ],
          status: 'pending' as const
        }
      }
    };
  }

  return {
    content: finalResponse,
    type: 'text' as const
  };
};

// Helper functions for action cards
const getActionTitle = (specialization: string, category: string) => {
  const titles = {
    secretary: {
      scheduling: 'Agendar Reunião?',
      reminders: 'Criar Lembrete?',
      default: 'Organizar Tarefa?'
    },
    accountant: {
      expenses: 'Registrar Despesa?',
      reports: 'Gerar Relatório?',
      default: 'Ação Financeira?'
    },
    trainer: {
      workout: 'Iniciar Treino?',
      nutrition: 'Plano Alimentar?',
      default: 'Ação de Fitness?'
    }
  };

  const spec = titles[specialization as keyof typeof titles];
  return spec ? (spec[category as keyof typeof spec] || spec.default) : 'Ação Sugerida';
};

const getActionDescription = (specialization: string, category: string) => {
  const descriptions = {
    secretary: {
      scheduling: 'Posso verificar sua agenda e sugerir horários disponíveis.',
      reminders: 'Vou criar um lembrete personalizado para você.',
      default: 'Posso ajudar a organizar essa tarefa.'
    },
    accountant: {
      expenses: 'Vou categorizar e adicionar ao seu controle financeiro.',
      reports: 'Posso compilar um relatório detalhado dos seus gastos.',
      default: 'Posso processar essa informação financeira.'
    },
    trainer: {
      workout: 'Vou criar um treino personalizado para hoje.',
      nutrition: 'Posso sugerir um plano alimentar adequado.',
      default: 'Posso ajudar com seu objetivo fitness.'
    }
  };

  const spec = descriptions[specialization as keyof typeof descriptions];
  return spec ? (spec[category as keyof typeof spec] || spec.default) : 'Gostaria que eu execute esta ação?';
};

const getActionType = (specialization: string) => {
  const types = {
    secretary: 'schedule-meeting',
    accountant: 'expense-record',
    trainer: 'workout-plan',
    general: 'task-confirmation'
  };

  return types[specialization as keyof typeof types] || 'task-confirmation';
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
