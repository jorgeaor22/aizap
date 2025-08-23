import React from 'react';
import { Play, Pause } from 'lucide-react';
import { Agent, Message } from '../../types';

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
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const duration = message.metadata?.audioDuration || 30; // Default 30 seconds

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    // Here you would implement actual audio playback
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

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
          } flex items-center space-x-3 min-w-48`}
        >
          {/* Play/Pause button */}
          <button
            onClick={togglePlayback}
            className="flex-shrink-0 w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </button>

          {/* Waveform visualization (simplified) */}
          <div className="flex-1 flex items-center space-x-1">
            <div className="flex items-end space-x-0.5 flex-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white bg-opacity-40 rounded-full"
                  style={{
                    width: '2px',
                    height: `${Math.random() * 16 + 4}px`
                  }}
                />
              ))}
            </div>
            
            {/* Duration */}
            <span className="text-xs opacity-75 ml-2">
              {formatDuration(duration)}
            </span>
          </div>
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
