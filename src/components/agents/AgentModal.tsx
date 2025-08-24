import React from 'react';
import { X, MessageCircle, Share2, Star, Clock, Zap, QrCode } from 'lucide-react';
import { Agent } from '../../types';

interface AgentModalProps {
  agent: Agent;
  onClose: () => void;
  onStartChat: () => void;
}

const AgentModal: React.FC<AgentModalProps> = ({ agent, onClose, onStartChat }) => {
  const getSpecializationDetails = () => {
    switch (agent.specialization) {
      case 'secretary':
        return {
          icon: <Clock className="w-6 h-6" />,
          title: 'Secretária Virtual',
          description: 'Especialista em organização, produtividade e gestão de tempo'
        };
      case 'accountant':
        return {
          icon: <Star className="w-6 h-6" />,
          title: 'Contador Digital',
          description: 'Especialista em finanças pessoais, impostos e controle de gastos'
        };
      case 'trainer':
        return {
          icon: <Zap className="w-6 h-6" />,
          title: 'Personal Trainer',
          description: 'Especialista em fitness, exercícios e bem-estar'
        };
      default:
        return {
          icon: <MessageCircle className="w-6 h-6" />,
          title: 'Assistente Geral',
          description: 'Assistente versátil para diversas tarefas'
        };
    }
  };

  const specializationDetails = getSpecializationDetails();

  const handleShare = () => {
    const shareData = {
      title: `Conheça ${agent.name} - ${agent.role}`,
      text: agent.description,
      url: `${window.location.origin}/agent/${agent.id}`
    };

    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
    }
  };

  const handleStartChat = () => {
    onStartChat();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg max-w-md w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
          <h2 className="text-white text-lg font-semibold">Perfil do Agente</h2>
          <button
            onClick={onClose}
            className="text-spotify-lightgray hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Agent Info */}
          <div className="text-center mb-6">
            <div className="relative inline-block">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-20 h-20 rounded-full mx-auto mb-3"
              />
              {agent.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-spotify-green border-3 border-gray-800 rounded-full"></div>
              )}
            </div>
            <h3 className="text-white text-xl font-bold">{agent.name}</h3>
            <div 
              className="inline-flex items-center space-x-2 mt-2 px-3 py-1 rounded-full text-sm"
              style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
            >
              {specializationDetails.icon}
              <span>{agent.role}</span>
            </div>
            {agent.isOnline && (
              <div className="flex items-center justify-center space-x-1 mt-2">
                <div className="w-2 h-2 bg-spotify-green rounded-full"></div>
                <span className="text-spotify-green text-sm">Online agora</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-white font-semibold mb-2">Sobre</h4>
            <p className="text-spotify-lightgray text-sm leading-relaxed">
              {agent.description}
            </p>
            <p className="text-spotify-lightgray text-sm leading-relaxed mt-2">
              {specializationDetails.description}
            </p>
          </div>

          {/* Capabilities */}
          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3">Principais Habilidades</h4>
            <div className="space-y-2">
              {agent.capabilities.map((capability, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-spotify-green rounded-full"></div>
                  <span className="text-spotify-lightgray text-sm">{capability}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Personality */}
          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3">Personalidade</h4>
            <div className="grid grid-cols-1 gap-3">
              <div className="bg-gray-700 rounded-lg p-3">
                <div className="text-spotify-lightgray text-xs uppercase tracking-wide mb-1">
                  Tom de Voz
                </div>
                <div className="text-white text-sm capitalize">{agent.personality.tone}</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-3">
                <div className="text-spotify-lightgray text-xs uppercase tracking-wide mb-1">
                  Estilo de Resposta
                </div>
                <div className="text-white text-sm capitalize">{agent.personality.responseStyle}</div>
              </div>
              <div className="bg-gray-700 rounded-lg p-3">
                <div className="text-spotify-lightgray text-xs uppercase tracking-wide mb-1">
                  Proatividade
                </div>
                <div className="text-white text-sm capitalize">{agent.personality.proactivity}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleStartChat}
              className="w-full bg-spotify-green hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Iniciar Conversa</span>
            </button>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleShare}
                className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Compartilhar</span>
              </button>
              <button
                className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <QrCode className="w-4 h-4" />
                <span>QR Code</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentModal;
