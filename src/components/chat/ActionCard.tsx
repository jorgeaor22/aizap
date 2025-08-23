import React from 'react';
import { Calendar, DollarSign, Dumbbell, CheckCircle, XCircle, Clock } from 'lucide-react';
import { ActionCard as ActionCardType, Agent } from '../../types';
import { useData } from '../../contexts/DataContext';

interface ActionCardProps {
  actionCard: ActionCardType;
  agent: Agent;
  timestamp: Date;
}

const ActionCard: React.FC<ActionCardProps> = ({ actionCard, agent, timestamp }) => {
  const { executeAction } = useData();

  const getActionIcon = () => {
    switch (actionCard.type) {
      case 'schedule-meeting':
        return <Calendar className="w-5 h-5" />;
      case 'expense-record':
        return <DollarSign className="w-5 h-5" />;
      case 'workout-plan':
        return <Dumbbell className="w-5 h-5" />;
      case 'reminder':
        return <Clock className="w-5 h-5" />;
      default:
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getActionColor = () => {
    switch (actionCard.type) {
      case 'schedule-meeting':
        return 'from-blue-500 to-blue-600';
      case 'expense-record':
        return 'from-green-500 to-green-600';
      case 'workout-plan':
        return 'from-red-500 to-red-600';
      case 'reminder':
        return 'from-yellow-500 to-yellow-600';
      default:
        return 'from-spotify-green to-green-600';
    }
  };

  const handleButtonClick = (buttonAction: string, buttonData?: any) => {
    executeAction(actionCard.id, { action: buttonAction, data: buttonData });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex justify-start items-end space-x-2">
      {/* Agent Avatar */}
      <div className="w-8 h-8 flex-shrink-0">
        <img
          src={agent.avatar}
          alt={agent.name}
          className="w-8 h-8 rounded-full"
        />
      </div>

      {/* Action Card Content */}
      <div className="max-w-sm">
        <div className={`action-card bg-gradient-to-r ${getActionColor()}`}>
          {/* Header */}
          <div className="flex items-start space-x-3 mb-3">
            <div className="flex-shrink-0 p-2 bg-white bg-opacity-20 rounded-lg">
              {getActionIcon()}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-white text-sm">{actionCard.title}</h4>
              <p className="text-white text-opacity-90 text-xs mt-1">
                {actionCard.description}
              </p>
            </div>
          </div>

          {/* Content based on action type */}
          {actionCard.type === 'schedule-meeting' && (
            <div className="bg-white bg-opacity-10 rounded-lg p-3 mb-3">
              <div className="text-white text-sm">
                <div className="flex justify-between items-center">
                  <span>📅 Reunião de equipe</span>
                  <span>Amanhã, 14:00</span>
                </div>
                <div className="text-xs text-white text-opacity-75 mt-1">
                  Duração: 1 hora
                </div>
              </div>
            </div>
          )}

          {actionCard.type === 'expense-record' && (
            <div className="bg-white bg-opacity-10 rounded-lg p-3 mb-3">
              <div className="text-white text-sm">
                <div className="flex justify-between items-center">
                  <span>💰 Almoço de negócios</span>
                  <span>R$ 85,00</span>
                </div>
                <div className="text-xs text-white text-opacity-75 mt-1">
                  Categoria: Alimentação
                </div>
              </div>
            </div>
          )}

          {actionCard.type === 'workout-plan' && (
            <div className="bg-white bg-opacity-10 rounded-lg p-3 mb-3">
              <div className="text-white text-sm">
                <div className="flex justify-between items-center">
                  <span>💪 Treino de hoje</span>
                  <span>45 min</span>
                </div>
                <div className="text-xs text-white text-opacity-75 mt-1">
                  Foco: Força + Cardio
                </div>
              </div>
            </div>
          )}

          {/* Status indicator */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                actionCard.status === 'pending' ? 'bg-yellow-300' :
                actionCard.status === 'completed' ? 'bg-green-300' :
                'bg-red-300'
              }`}></div>
              <span className="text-white text-xs opacity-75 capitalize">
                {actionCard.status === 'pending' ? 'Aguardando' :
                 actionCard.status === 'completed' ? 'Concluído' :
                 'Cancelado'}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          {actionCard.status === 'pending' && (
            <div className="flex space-x-2">
              {actionCard.buttons.map(button => (
                <button
                  key={button.id}
                  onClick={() => handleButtonClick(button.action, button.data)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    button.style === 'primary'
                      ? 'bg-white text-gray-800 hover:bg-gray-100'
                      : button.style === 'danger'
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
                  }`}
                >
                  {button.label}
                </button>
              ))}
            </div>
          )}

          {/* Completed state */}
          {actionCard.status === 'completed' && (
            <div className="flex items-center space-x-2 text-green-200">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Ação executada com sucesso!</span>
            </div>
          )}

          {/* Cancelled state */}
          {actionCard.status === 'cancelled' && (
            <div className="flex items-center space-x-2 text-red-200">
              <XCircle className="w-4 h-4" />
              <span className="text-sm">Ação cancelada</span>
            </div>
          )}
        </div>

        {/* Timestamp */}
        <div className="text-xs text-spotify-lightgray mt-1">
          {formatTime(timestamp)}
        </div>
      </div>
    </div>
  );
};

export default ActionCard;
