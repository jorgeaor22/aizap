import React from 'react';
import { MessageCircle, Zap, Shield, Heart, Brain } from 'lucide-react';

const WelcomeScreen: React.FC = () => {
  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'Agentes Especializados',
      description: 'Converse com IAs especializadas em diferentes áreas'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Respostas Rápidas',
      description: 'Receba ajuda instantânea para suas tarefas diárias'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Privacidade Total',
      description: 'Suas conversas são privadas e seguras'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Personalizável',
      description: 'Cada agente se adapta ao seu estilo de comunicação'
    }
  ];

  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-spotify-black to-gray-900">
      <div className="max-w-2xl mx-auto text-center px-8">
        {/* Logo */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-spotify-green to-green-400 rounded-full mb-8">
          <MessageCircle className="w-10 h-10 text-white" />
        </div>

        {/* Welcome Text */}
        <h1 className="text-4xl font-bold text-white mb-4">
          Bem-vindo ao AI Messenger
        </h1>
        <p className="text-xl text-spotify-lightgray mb-12">
          Seu assistente pessoal com agentes de IA especializados para todas as suas necessidades
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-spotify-green bg-opacity-20 rounded-lg mb-4 mx-auto">
                <div className="text-spotify-green">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-spotify-lightgray text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-spotify-green to-green-400 rounded-lg p-6">
          <h3 className="text-white font-semibold mb-2">Comece agora!</h3>
          <p className="text-white text-opacity-90 mb-4">
            Selecione um agente na barra lateral ou comece uma nova conversa
          </p>
          <div className="text-white text-opacity-75 text-sm">
            👈 Clique em "Agentes" para ver todos os assistentes disponíveis
          </div>
        </div>

        {/* Available Agents Preview */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Sofia', role: 'Secretária', color: '#3B82F6' },
            { name: 'Carlos', role: 'Contador', color: '#10B981' },
            { name: 'Marina', role: 'Personal', color: '#EF4444' },
            { name: 'Alex', role: 'Assistente', color: '#8B5CF6' }
          ].map((agent, index) => (
            <div key={index} className="text-center">
              <div 
                className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: agent.color }}
              >
                {agent.name.charAt(0)}
              </div>
              <div className="text-white text-sm font-medium">{agent.name}</div>
              <div className="text-spotify-lightgray text-xs">{agent.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
