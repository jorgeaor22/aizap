import React, { useState, useRef } from 'react';
import { Send, Mic, Smile, Paperclip, Square } from 'lucide-react';
import { Agent } from '../../types';
import { useData } from '../../contexts/DataContext';

interface MessageInputProps {
  conversationId: string;
  agent: Agent;
}

const MessageInput: React.FC<MessageInputProps> = ({ conversationId, agent }) => {
  const { sendMessage } = useData();
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout>();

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

  const startRecording = async () => {
    try {
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start recording timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Here you would implement actual audio recording
      // For demo purposes, we'll just simulate it
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Não foi possível acessar o microfone. Verifique as permissões.');
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    setRecordingTime(0);
    
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }

    // Here you would process the recorded audio and send it
    // For demo, we'll send a text message indicating an audio was sent
    sendMessage(conversationId, '🎵 Mensagem de áudio enviada', 'audio');
  };

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
    <div className="bg-gray-800 border-t border-gray-700 p-4">
      {/* Quick Replies */}
      <div className="flex space-x-2 mb-3 overflow-x-auto scrollbar-hide">
        {quickReplies.map((reply, index) => (
          <button
            key={index}
            onClick={() => setMessage(reply)}
            className="flex-shrink-0 bg-gray-700 hover:bg-gray-600 text-spotify-lightgray hover:text-white text-sm px-3 py-1.5 rounded-full transition-colors"
          >
            {reply}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="flex items-end space-x-3">
        {/* Attachment button */}
        <button className="flex-shrink-0 p-2 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Text input or recording indicator */}
        <div className="flex-1 relative">
          {isRecording ? (
            /* Recording Indicator */
            <div className="bg-red-600 rounded-lg p-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="text-white font-medium">Gravando...</span>
                <span className="text-white text-sm">{formatRecordingTime(recordingTime)}</span>
              </div>
              <button
                onClick={stopRecording}
                className="p-1 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                <Square className="w-5 h-5 text-white" />
              </button>
            </div>
          ) : (
            /* Text Input */
            <div className="bg-gray-700 rounded-lg flex items-end">
              <button className="flex-shrink-0 p-3 text-spotify-lightgray hover:text-white transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleTextChange}
                onKeyPress={handleKeyPress}
                placeholder={`Mensagem para ${agent.name}...`}
                className="flex-1 bg-transparent text-white placeholder-spotify-lightgray py-3 px-1 resize-none focus:outline-none max-h-32"
                rows={1}
              />
            </div>
          )}
        </div>

        {/* Send/Record button */}
        {message.trim() ? (
          <button
            onClick={handleSendMessage}
            className="flex-shrink-0 p-3 bg-spotify-green hover:bg-green-600 text-white rounded-lg transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        ) : (
          <button
            onMouseDown={startRecording}
            onMouseUp={stopRecording}
            onMouseLeave={stopRecording}
            onTouchStart={startRecording}
            onTouchEnd={stopRecording}
            className={`flex-shrink-0 p-3 text-white rounded-lg transition-colors ${
              isRecording ? 'bg-red-600' : 'bg-spotify-green hover:bg-green-600'
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Typing indicator for agent */}
      <div className="mt-2 text-xs text-spotify-lightgray">
        {agent.name} está online
      </div>
    </div>
  );
};

export default MessageInput;
