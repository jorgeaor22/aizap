import React, { useState, useRef } from 'react';
import { Send, Mic, Smile, Paperclip } from 'lucide-react';
import { Agent } from '../../types';
import { useData } from '../../contexts/DataContext';
import { useAudioRecording } from '../../hooks/useAudioRecording';
import RecordingVisualizer from '../audio/RecordingVisualizer';

interface MessageInputProps {
  conversationId: string;
  agent: Agent;
}

const MessageInput: React.FC<MessageInputProps> = ({ conversationId, agent }) => {
  const { sendMessage } = useData();
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const {
    isRecording,
    recordingTime,
    startRecording,
    stopRecording,
    cancelRecording,
    isSupported,
    error
  } = useAudioRecording();

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(conversationId, message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  const handleStartRecording = async () => {
    if (!isSupported) {
      alert('Gravação de áudio não suportada neste navegador.');
      return;
    }
    
    await startRecording();
  };

  const handleStopRecording = async () => {
    const recording = await stopRecording();
    if (recording) {
      // Simulate transcription for demo
      const transcription = simulateTranscription();
      
      // Send audio message with transcription
      sendMessage(conversationId, transcription, 'audio', {
        audioUrl: recording.url,
        audioDuration: recording.duration
      });
    }
  };

  const handleCancelRecording = () => {
    cancelRecording();
  };

  // Handle touch events for mobile
  const handleMicTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    handleStartRecording();
  };

  const handleMicTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault();
    handleStopRecording();
  };

  // Handle mouse events for desktop
  const handleMicMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStartRecording();
  };

  const handleMicMouseUp = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStopRecording();
  };

  // Handle mouse leave to stop recording if user drags away
  const handleMicMouseLeave = (e: React.MouseEvent) => {
    if (isRecording) {
      handleStopRecording();
    }
  };

  // Simulate speech-to-text transcription
  const simulateTranscription = () => {
    const samples = [
      "Olá! Como você está?",
      "Preciso de ajuda com uma tarefa",
      "Pode me explicar isso melhor?",
      "Muito obrigado pela ajuda!",
      "Vamos marcar uma reunião?",
      "Qual é a agenda para hoje?",
      "Registre essa despesa, por favor",
      "Como está meu progresso no treino?",
      "Que exercícios você recomenda?",
      "Preciso de um relatório financeiro"
    ];
    
    return samples[Math.floor(Math.random() * samples.length)];
  };

  // Quick reply suggestions based on agent type
  const getQuickReplies = () => {
    switch (agent.specialization) {
      case 'secretary':
        return ['Agendar reunião', 'Ver agenda', 'Criar lembrete', 'Cancelar compromisso'];
      case 'accountant':
        return ['Registrar despesa', 'Ver relatório', 'Calcular impostos', 'Orçamento mensal'];
      case 'trainer':
        return ['Começar treino', 'Ver progresso', 'Dicas de nutrição', 'Agendar treino'];
      default:
        return ['Como posso ajudar?', 'Preciso de ajuda', 'Obrigado', 'Entendi'];
    }
  };

  const quickReplies = getQuickReplies();

  return (
    <div className="bg-gray-800 border-t border-gray-700 p-4 mobile-message-input">
      {/* Error display */}
      {error && (
        <div className="bg-red-600 text-white text-sm p-2 rounded-lg mb-3">
          {error}
        </div>
      )}

      {/* Quick Replies */}
      {!isRecording && (
        <div className="flex space-x-2 mb-3 overflow-x-auto scrollbar-hide">
          {quickReplies.map((reply, index) => (
            <button
              key={index}
              onClick={() => setMessage(reply)}
              className="flex-shrink-0 bg-gray-700 hover:bg-gray-600 text-spotify-lightgray hover:text-white text-sm px-3 py-1.5 rounded-full transition-colors touch-button"
            >
              {reply}
            </button>
          ))}
        </div>
      )}

      {/* Input Area or Recording Visualizer */}
      <div className="flex items-end space-x-3">
        {/* Attachment button */}
        {!isRecording && (
          <button className="flex-shrink-0 p-2 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors touch-button">
            <Paperclip className="w-5 h-5" />
          </button>
        )}

        {/* Text input or recording indicator */}
        <div className="flex-1 relative">
          {isRecording ? (
            <RecordingVisualizer
              isRecording={isRecording}
              recordingTime={recordingTime}
              onStop={handleStopRecording}
              onCancel={handleCancelRecording}
            />
          ) : (
            /* Text Input */
            <div className="bg-gray-700 rounded-lg flex items-end">
              <button className="flex-shrink-0 p-3 text-spotify-lightgray hover:text-white transition-colors touch-button">
                <Smile className="w-5 h-5" />
              </button>
              
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleTextChange}
                onKeyPress={handleKeyPress}
                placeholder={`Mensagem para ${agent.name}...`}
                className="flex-1 bg-transparent text-white placeholder-spotify-lightgray py-3 px-1 resize-none focus:outline-none max-h-32 touch-input"
                rows={1}
              />
            </div>
          )}
        </div>

        {/* Send/Record button */}
        {!isRecording && (
          <>
            {message.trim() ? (
              <button
                onClick={handleSendMessage}
                className="flex-shrink-0 p-3 bg-spotify-green hover:bg-green-600 text-white rounded-lg transition-colors touch-button"
              >
                <Send className="w-5 h-5" />
              </button>
            ) : (
              <button
                onMouseDown={handleMicMouseDown}
                onMouseUp={handleMicMouseUp}
                onMouseLeave={handleMicMouseLeave}
                onTouchStart={handleMicTouchStart}
                onTouchEnd={handleMicTouchEnd}
                disabled={!isSupported}
                className={`flex-shrink-0 p-3 text-white rounded-lg transition-colors touch-button ${
                  isSupported 
                    ? 'bg-spotify-green hover:bg-green-600 ripple' 
                    : 'bg-gray-600 cursor-not-allowed'
                }`}
                title={isSupported ? 'Pressione e segure para gravar' : 'Gravação não suportada'}
              >
                <Mic className="w-5 h-5" />
              </button>
            )}
          </>
        )}
      </div>

      {/* Agent status */}
      <div className="mt-2 text-xs text-spotify-lightgray flex items-center justify-between">
        <span>{agent.name} está online</span>
        {isSupported && !isRecording && (
          <span className="hidden sm:block">Pressione e segure 🎤 para gravar áudio</span>
        )}
      </div>
    </div>
  );
};

export default MessageInput;
