import React, { useEffect, useState } from 'react';
import { useData } from '../../contexts/DataContext';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { generateMockMessages } from '../../utils/mockData';

const ChatArea: React.FC = () => {
  const { selectedConversation, conversations, agents, messages } = useData();
  const [chatMessages, setChatMessages] = useState<any[]>([]);

  const currentConversation = conversations.find(conv => conv.id === selectedConversation);
  const currentAgent = currentConversation ? agents.find(agent => agent.id === currentConversation.agentId) : null;

  useEffect(() => {
    if (selectedConversation) {
      // Get messages for this conversation
      const conversationMessages = messages.filter(msg => msg.conversationId === selectedConversation);
      
      // If no messages exist, generate some mock messages
      if (conversationMessages.length === 0) {
        const mockMessages = generateMockMessages(selectedConversation);
        setChatMessages(mockMessages);
      } else {
        setChatMessages(conversationMessages);
      }
    }
  }, [selectedConversation, messages]);

  if (!currentConversation || !currentAgent) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-900">
        <div className="text-spotify-lightgray">Selecione uma conversa para começar</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-900">
      {/* Chat Header */}
      <ChatHeader agent={currentAgent} />
      
      {/* Messages */}
      <div className="flex-1 overflow-hidden">
        <MessageList 
          messages={chatMessages} 
          agent={currentAgent}
          conversationId={selectedConversation}
        />
      </div>
      
      {/* Message Input */}
      <MessageInput 
        conversationId={selectedConversation}
        agent={currentAgent}
      />
    </div>
  );
};

export default ChatArea;
