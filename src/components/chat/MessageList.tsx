import React, { useEffect, useRef } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Agent, Message } from '../../types';
import MessageBubble from './MessageBubble';
import ActionCard from './ActionCard';

interface MessageListProps {
  messages: Message[];
  agent: Agent;
  conversationId: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, agent, conversationId }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatMessageTime = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);
    const diffInHours = (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return messageDate.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else {
      return formatDistanceToNow(messageDate, {
        addSuffix: true,
        locale: ptBR
      });
    }
  };

  const groupMessagesByDate = (messages: Message[]) => {
    const groups: { [key: string]: Message[] } = {};
    
    messages.forEach(message => {
      const date = new Date(message.timestamp).toDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });

    return groups;
  };

  const formatDateHeader = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hoje';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Ontem';
    } else {
      return date.toLocaleDateString('pt-BR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    }
  };

  const messageGroups = groupMessagesByDate(messages);

  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-4">
      {Object.entries(messageGroups).map(([dateString, dayMessages]) => (
        <div key={dateString}>
          {/* Date separator */}
          <div className="flex items-center justify-center my-6">
            <div className="bg-gray-700 text-spotify-lightgray text-xs px-3 py-1 rounded-full">
              {formatDateHeader(dateString)}
            </div>
          </div>

          {/* Messages for this date */}
          <div className="space-y-3">
            {dayMessages.map((message, index) => {
              const isLastInGroup = index === dayMessages.length - 1 || 
                dayMessages[index + 1].senderType !== message.senderType;
              
              const showAvatar = message.senderType === 'agent' && isLastInGroup;
              const showTime = isLastInGroup;

              return (
                <div key={message.id} className="fade-in">
                  {message.type === 'action-card' && message.metadata?.actionCard ? (
                    <ActionCard
                      actionCard={message.metadata.actionCard}
                      agent={agent}
                      timestamp={message.timestamp}
                    />
                  ) : (
                    <MessageBubble
                      message={message}
                      agent={agent}
                      showAvatar={showAvatar}
                      showTime={showTime}
                      timestamp={formatMessageTime(message.timestamp)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Typing indicator would go here */}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
