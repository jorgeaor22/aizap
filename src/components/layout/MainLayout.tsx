import React, { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import Sidebar from './Sidebar';
import MobileSidebar from './MobileSidebar';
import ChatArea from '../chat/ChatArea';
import WelcomeScreen from './WelcomeScreen';
import BottomNavigation from '../navigation/BottomNavigation';

const MainLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const { selectedConversation, selectConversation, conversations } = useData();
  const { agentId } = useParams<{ agentId: string }>();
  const [activeTab, setActiveTab] = useState<'chats' | 'agents' | 'search' | 'profile'>('chats');
  const [isMobile, setIsMobile] = useState(false);

  // Check if we're on mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  // Mobile Layout
  if (isMobile) {
    return (
      <div className="h-screen bg-spotify-black flex flex-col overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {selectedConversation ? (
            <ChatArea />
          ) : (
            <div className="flex-1 flex flex-col">
              <MobileSidebar 
                activeTab={activeTab} 
                isVisible={true}
              />
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
        />
      </div>
    );
  }

  // Desktop Layout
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
