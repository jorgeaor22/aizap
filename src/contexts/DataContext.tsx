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
  sendMessage: (conversationId: string, content: string, type?: 'text' | 'audio') => void;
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

  const sendMessage = (conversationId: string, content: string, type: 'text' | 'audio' = 'text') => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: 'user-1',
      senderType: 'user',
      content,
      type,
      timestamp: new Date(),
      isRead: true
    };

    dispatch({ type: 'ADD_MESSAGE', payload: message });

    // Simulate agent response
    setTimeout(() => {
      const agent = state.agents.find(a => 
        state.conversations.find(c => c.id === conversationId)?.agentId === a.id
      );
      
      if (agent) {
        const agentResponse = generateAgentResponse(agent, content);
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
    }, 1000 + Math.random() * 2000);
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

// Helper function to generate agent responses
const generateAgentResponse = (agent: Agent, userMessage: string) => {
  const responses = {
    secretary: [
      "Entendi! Posso ajudar você a organizar isso. Gostaria que eu criasse um lembrete?",
      "Perfeito! Vou anotar essa informação e te avisar quando necessário.",
      "Ótima ideia! Que tal agendarmos para amanhã às 14h?"
    ],
    accountant: [
      "Vou registrar essa despesa. Você tem a nota fiscal?",
      "Entendido! Essa despesa se encaixa na categoria de negócios ou pessoal?",
      "Importante! Lembre-se que o prazo para declarar é no final do mês."
    ],
    trainer: [
      "Excelente! Hoje é dia de treino de força. Está pronto?",
      "Que bom saber! Lembre-se de se hidratar bem antes do treino.",
      "Perfeito! Vou criar um plano personalizado para você."
    ]
  };

  const agentResponses = responses[agent.specialization as keyof typeof responses] || [
    "Entendi! Como posso te ajudar com isso?",
    "Interessante! Me conte mais detalhes.",
    "Perfeito! Vamos trabalhar nisso juntos."
  ];

  const randomResponse = agentResponses[Math.floor(Math.random() * agentResponses.length)];
  
  // Sometimes include action cards
  const shouldIncludeAction = Math.random() > 0.7;
  
  if (shouldIncludeAction) {
    return {
      content: randomResponse,
      type: 'action-card' as const,
      metadata: {
        actionCard: {
          id: `action-${Date.now()}`,
          title: "Ação Sugerida",
          description: "Gostaria que eu execute esta ação para você?",
          type: 'task-confirmation' as const,
          data: { userMessage },
          buttons: [
            { id: 'confirm', label: 'Sim, execute', style: 'primary' as const, action: 'confirm' },
            { id: 'cancel', label: 'Não, obrigado', style: 'secondary' as const, action: 'cancel' }
          ],
          status: 'pending' as const
        }
      }
    };
  }

  return {
    content: randomResponse,
    type: 'text' as const
  };
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
