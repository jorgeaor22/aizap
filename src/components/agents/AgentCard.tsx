import React, { useState } from 'react';
import { MessageCircle, Share2, Star, Zap, Clock, Info } from 'lucide-react';
import { Agent } from '../../types';
import { useData } from '../../contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import AgentModal from './AgentModal';
import SharingModal from '../sharing/SharingModal';

interface AgentCardProps {
  agent: Agent;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const { conversations, createConversation, selectConversation } = useData();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showSharingModal, setShowSharingModal] = useState(false);

  const existingConversation = conversations.find(conv => conv.agentId === agent.id);

  const handleStartChat = () => {
    if (existingConversation) {
      selectConversation(existingConversation.id);
    } else {
      const conversationId = createConversation(agent.id);
      selectConversation(conversationId);
    }
    navigate(`/chat/${agent.id}`);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowSharingModal(true);
  };

  const getSpecializationIcon = () => {
    switch (agent.specialization) {
      case 'secretary':
        return <Clock className="w-4 h-4" />;
      case 'accountant':
        return <Star className="w-4 h-4" />;
      case 'trainer':
        return <Zap className="w-4 h-4" />;
      default:
        return <MessageCircle className="w-4 h-4" />;
    }
  };

  return (
    <>
      <div className="agent-card group">
        <div className="flex items-start space-x-3">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-12 h-12 rounded-full"
            />
            {agent.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-spotify-green border-2 border-gray-800 rounded-full"></div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-white font-semibold truncate">{agent.name}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <div 
                    className="flex items-center space-x-1 text-xs px-2 py-1 rounded-full"
                    style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
                  >
                    {getSpecializationIcon()}
                    <span>{agent.role}</span>
                  </div>
                  {agent.isOnline && (
                    <span className="text-xs text-spotify-green">Online</span>
                  )}
                </div>
                <p className="text-spotify-lightgray text-sm mt-2 line-clamp-2">
                  {agent.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-1 ml-2">
                <button
                  onClick={() => setShowModal(true)}
                  className="p-1.5 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  title="Ver detalhes"
                >
                  <Info className="w-4 h-4" />
                </button>
                <button
                  onClick={handleShare}
                  className="p-1.5 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  title="Compartilhar agente"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Capabilities Preview */}
            <div className="flex flex-wrap gap-1 mt-3">
              {agent.capabilities.slice(0, 3).map((capability, index) => (
                <span
                  key={index}
                  className="text-xs bg-gray-700 text-spotify-lightgray px-2 py-1 rounded-full"
                >
                  {capability}
                </span>
              ))}
              {agent.capabilities.length > 3 && (
                <span className="text-xs text-spotify-lightgray">
                  +{agent.capabilities.length - 3} mais
                </span>
              )}
            </div>

            {/* Action Button */}
            <div className="flex space-x-2 mt-4">
              <button
                onClick={handleStartChat}
                className="flex-1 bg-spotify-green hover:bg-green-600 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{existingConversation ? 'Continuar conversa' : 'Iniciar conversa'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Modal */}
      {showModal && (
        <AgentModal
          agent={agent}
          onClose={() => setShowModal(false)}
          onStartChat={handleStartChat}
        />
      )}

      {/* Sharing Modal */}
      {showSharingModal && (
        <SharingModal
          agent={agent}
          onClose={() => setShowSharingModal(false)}
        />
      )}
    </>
  );
};

export default AgentCard;
