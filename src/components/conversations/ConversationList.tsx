import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useData } from '../../contexts/DataContext';
import { Agent } from '../../types';

interface ConversationListProps {
  searchQuery: string;
}

const ConversationList: React.FC<ConversationListProps> = ({ searchQuery }) => {
  const { conversations, agents, selectConversation, selectedConversation } = useData();

  // Filter conversations based on search query
  const filteredConversations = conversations.filter(conversation => {
    const agent = agents.find(a => a.id === conversation.agentId);
    if (!agent) return false;

    const query = searchQuery.toLowerCase();
    return (
      agent.name.toLowerCase().includes(query) ||
      agent.role.toLowerCase().includes(query) ||
      (conversation.lastMessage?.content || '').toLowerCase().includes(query)
    );
  });

  // Sort by last activity
  const sortedConversations = [...filteredConversations].sort(
    (a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
  );

  if (sortedConversations.length === 0) {
    return (
      <div className="p-4 text-center">
        <div className="text-spotify-lightgray mb-2">
          {searchQuery ? 'Nenhuma conversa encontrada' : 'Nenhuma conversa ainda'}
        </div>
        {!searchQuery && (
          <div className="text-spotify-lightgray text-sm">
            Vá para a aba "Agentes" para começar uma nova conversa
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-800">
      {sortedConversations.map(conversation => {
        const agent = agents.find(a => a.id === conversation.agentId);
        if (!agent) return null;

        return (
          <ConversationItem
            key={conversation.id}
            conversation={conversation}
            agent={agent}
            isSelected={selectedConversation === conversation.id}
            onClick={() => selectConversation(conversation.id)}
          />
        );
      })}
    </div>
  );
};

interface ConversationItemProps {
  conversation: any;
  agent: Agent;
  isSelected: boolean;
  onClick: () => void;
}

const ConversationItem: React.FC<ConversationItemProps> = ({
  conversation,
  agent,
  isSelected,
  onClick
}) => {
  const formatTime = (date: Date) => {
    return formatDistanceToNow(new Date(date), {
      addSuffix: true,
      locale: ptBR
    });
  };

  const truncateMessage = (message: string, maxLength: number = 50) => {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + '...';
  };

  return (
    <div
      onClick={onClick}
      className={`p-4 cursor-pointer transition-colors hover:bg-gray-800 ${
        isSelected ? 'bg-gray-800 border-r-2 border-spotify-green' : ''
      }`}
    >
      <div className="flex items-start space-x-3">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={agent.avatar}
            alt={agent.name}
            className="w-12 h-12 rounded-full"
          />
          {agent.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-spotify-green border-2 border-gray-900 rounded-full"></div>
          )}
          {conversation.unreadCount > 0 && (
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-medium truncate">{agent.name}</h3>
            <span className="text-spotify-lightgray text-xs flex-shrink-0">
              {formatTime(conversation.lastActivity)}
            </span>
          </div>
          
          <div className="flex items-center space-x-2 mb-2">
            <span 
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
            >
              {agent.role}
            </span>
            {agent.isOnline && (
              <span className="text-xs text-spotify-green">Online</span>
            )}
          </div>

          {conversation.lastMessage && (
            <div className="flex items-center space-x-1">
              {conversation.lastMessage.senderType === 'user' && (
                <span className="text-spotify-lightgray text-sm">Você:</span>
              )}
              <p className="text-spotify-lightgray text-sm truncate">
                {truncateMessage(conversation.lastMessage.content)}
              </p>
            </div>
          )}

          {/* Reminders indicator */}
          {conversation.metadata.reminders.length > 0 && (
            <div className="flex items-center space-x-1 mt-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-yellow-500 text-xs">
                {conversation.metadata.reminders.length} lembrete(s)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationList;
