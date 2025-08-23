import React, { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Sidebar from './Sidebar';
import ChatArea from '../chat/ChatArea';
import WelcomeScreen from './WelcomeScreen';

const MainLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const { selectedConversation, selectConversation, conversations } = useData();
  const { agentId } = useParams<{ agentId: string }>();

  useEffect(() => {
    if (agentId && conversations.length > 0) {
      // Find conversation with this agent or create one
      const existingConversation = conversations.find(conv => conv.agentId === agentId);
      if (existingConversation) {
        selectConversation(existingConversation.id);
      }
    }
  }, [agentId, conversations, selectConversation]);

  if (isLoading) {
    return (
      <div className="h-screen bg-spotify-black flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="h-screen bg-spotify-black flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 flex-shrink-0 border-r border-gray-800">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <ChatArea />
        ) : (
          <WelcomeScreen />
        )}
      </div>
    </div>
  );
};

export default MainLayout;
