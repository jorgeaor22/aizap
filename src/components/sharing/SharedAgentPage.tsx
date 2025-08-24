import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MessageCircle, ExternalLink, Download } from 'lucide-react';
import { Agent } from '../../types';
import { getSharedAgent, ShareableLink } from '../../utils/sharing';

const SharedAgentPage: React.FC = () => {
  const { shareId } = useParams<{ shareId: string }>();
  const navigate = useNavigate();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [shareLink, setShareLink] = useState<ShareableLink | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!shareId) {
      setError('Link inválido');
      setLoading(false);
      return;
    }

    const sharedData = getSharedAgent(shareId);
    if (!sharedData) {
      setError('Agente não encontrado ou link expirado');
      setLoading(false);
      return;
    }

    setAgent(sharedData.agent);
    setShareLink(sharedData.shareLink);
    setLoading(false);
  }, [shareId]);

  const handleStartChat = () => {
    // For demo purposes, navigate to main app
    // In a real app, you might want to handle guest users differently
    navigate(`/chat/${agent?.id}`);
  };

  const handleDownloadApp = () => {
    // Simulate app download
    window.open('/', '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-spotify-black flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }

  if (error || !agent) {
    return (
      <div className="min-h-screen bg-spotify-black flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-red-400 text-xl mb-4">😔</div>
          <h2 className="text-white text-xl font-bold mb-2">Ops!</h2>
          <p className="text-spotify-lightgray mb-6">
            {error || 'Não foi possível encontrar este agente.'}
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-spotify-green hover:bg-green-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Ir para o app
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-spotify-black via-gray-900 to-spotify-black">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-spotify-green rounded-full mb-4">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">AI Messenger</h1>
          <p className="text-spotify-lightgray">
            Você foi convidado para conversar com um agente de IA!
          </p>
        </div>

        {/* Agent Card */}
        <div className="max-w-md mx-auto bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          {/* Agent Header */}
          <div className="relative">
            <div 
              className="h-32 bg-gradient-to-r"
              style={{ 
                background: `linear-gradient(135deg, ${agent.color}40, ${agent.color}60)` 
              }}
            ></div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-16 h-16 rounded-full border-4 border-gray-800"
              />
            </div>
          </div>

          {/* Agent Info */}
          <div className="pt-12 p-6 text-center">
            <h2 className="text-white text-xl font-bold">{agent.name}</h2>
            <div 
              className="inline-flex items-center space-x-2 mt-2 px-3 py-1 rounded-full text-sm"
              style={{ backgroundColor: `${agent.color}20`, color: agent.color }}
            >
              <span>{agent.role}</span>
              {agent.isOnline && (
                <>
                  <span>•</span>
                  <span>Online</span>
                </>
              )}
            </div>
            
            <p className="text-spotify-lightgray mt-4 leading-relaxed">
              {agent.description}
            </p>

            {/* Capabilities */}
            <div className="mt-6">
              <h3 className="text-white font-semibold mb-3 text-sm">Principais habilidades:</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {agent.capabilities.slice(0, 4).map((capability, index) => (
                  <span
                    key={index}
                    className="bg-gray-700 text-spotify-lightgray text-xs px-3 py-1 rounded-full"
                  >
                    {capability}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 space-y-3">
              <button
                onClick={handleStartChat}
                className="w-full bg-spotify-green hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Começar conversa</span>
              </button>
              
              <button
                onClick={handleDownloadApp}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Baixar AI Messenger</span>
              </button>
            </div>

            {/* Share Info */}
            {shareLink && (
              <div className="mt-6 pt-4 border-t border-gray-700">
                <div className="text-spotify-lightgray text-xs">
                  <div>Compartilhado em {shareLink.createdAt.toLocaleDateString('pt-BR')}</div>
                  {shareLink.expiresAt && (
                    <div>Válido até {shareLink.expiresAt.toLocaleDateString('pt-BR')}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Preview */}
        <div className="max-w-md mx-auto mt-8 grid grid-cols-2 gap-4">
          {[
            { icon: '🤖', title: 'IA Avançada', desc: 'Conversas naturais' },
            { icon: '🎯', title: 'Especializado', desc: 'Focado na sua área' },
            { icon: '⚡', title: 'Rápido', desc: 'Respostas instantâneas' },
            { icon: '🔒', title: 'Seguro', desc: 'Dados protegidos' }
          ].map((feature, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">{feature.icon}</div>
              <div className="text-white text-sm font-medium">{feature.title}</div>
              <div className="text-spotify-lightgray text-xs">{feature.desc}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-spotify-lightgray text-sm">
            Powered by <span className="text-spotify-green font-medium">AI Messenger</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SharedAgentPage;
