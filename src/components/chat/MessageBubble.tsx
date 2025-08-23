import React from 'react';
import { Agent, Message } from '../../types';
import AudioPlayer from '../audio/AudioPlayer';

interface MessageBubbleProps {
  message: Message;
  agent: Agent;
  showAvatar: boolean;
  showTime: boolean;
  timestamp: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  agent,
  showAvatar,
  showTime,
  timestamp
}) => {
  const isUser = message.senderType === 'user';

  if (message.type === 'audio') {
    return (
      <AudioMessageBubble
        message={message}
        agent={agent}
        showAvatar={showAvatar}
        showTime={showTime}
        timestamp={timestamp}
      />
    );
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end space-x-2`}>
      {/* Avatar for agent messages */}
      {!isUser && (
        <div className="w-8 h-8 flex-shrink-0">
          {showAvatar && (
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-8 h-8 rounded-full"
            />
          )}
        </div>
      )}

      {/* Message content */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-sm`}>
        <div
          className={`chat-bubble ${
            isUser ? 'chat-bubble-sent' : 'chat-bubble-received'
          }`}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
        
        {showTime && (
          <div className={`text-xs text-spotify-lightgray mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {timestamp}
          </div>
        )}
      </div>
    </div>
  );
};

interface AudioMessageBubbleProps {
  message: Message;
  agent: Agent;
  showAvatar: boolean;
  showTime: boolean;
  timestamp: string;
}

const AudioMessageBubble: React.FC<AudioMessageBubbleProps> = ({
  message,
  agent,
  showAvatar,
  showTime,
  timestamp
}) => {
  const isUser = message.senderType === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end space-x-2`}>
      {/* Avatar for agent messages */}
      {!isUser && (
        <div className="w-8 h-8 flex-shrink-0">
          {showAvatar && (
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-8 h-8 rounded-full"
            />
          )}
        </div>
      )}

      {/* Audio message content */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-sm`}>
        <div
          className={`chat-bubble ${
            isUser ? 'chat-bubble-sent' : 'chat-bubble-received'
          } flex flex-col space-y-2`}
        >
          {/* Audio player */}
          <AudioPlayer
            audioUrl={message.metadata?.audioUrl || ''}
            duration={message.metadata?.audioDuration || 0}
            isUser={isUser}
          />
          
          {/* Transcription */}
          {message.content && (
            <div className="text-xs opacity-75 italic border-t border-white border-opacity-20 pt-2">
              "{message.content}"
            </div>
          )}
        </div>
        
        {showTime && (
          <div className={`text-xs text-spotify-lightgray mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
            {timestamp}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
