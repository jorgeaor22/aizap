import React from 'react';
import { Phone, Video, MoreVertical, ArrowLeft, Share2 } from 'lucide-react';
import { Agent } from '../../types';
import { useNavigate } from 'react-router-dom';

interface ChatHeaderProps {
  agent: Agent;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ agent }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  const handleShare = () => {
    const shareData = {
      title: `Conversa com ${agent.name}`,
      text: `Estou conversando com ${agent.name}, ${agent.role}`,
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
    }
  };

  return (
    <div className="bg-gray-800 border-b border-gray-700 p-4">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handleBack}
            className="lg:hidden text-spotify-lightgray hover:text-white p-1"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="relative">
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-10 h-10 rounded-full"
            />
            {agent.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-spotify-green border-2 border-gray-800 rounded-full"></div>
            )}
          </div>
          
          <div>
            <h2 className="text-white font-semibold">{agent.name}</h2>
            <div className="flex items-center space-x-2">
              <span 
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
              >
                {agent.role}
              </span>
              {agent.isOnline && (
                <span className="text-spotify-green text-xs">Online</span>
              )}
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-2">
          <button
            className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Chamada de voz"
          >
            <Phone className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Chamada de vídeo"
          >
            <Video className="w-5 h-5" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Compartilhar conversa"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Mais opções"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
