import React from 'react';
import { MessageCircle, Users, Settings, Search, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface BottomNavigationProps {
  activeTab: 'chats' | 'agents' | 'search' | 'profile';
  onTabChange: (tab: 'chats' | 'agents' | 'search' | 'profile') => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    {
      id: 'chats' as const,
      label: 'Conversas',
      icon: MessageCircle,
      badge: 3 // Example unread count
    },
    {
      id: 'agents' as const,
      label: 'Agentes',
      icon: Users,
      badge: null
    },
    {
      id: 'search' as const,
      label: 'Buscar',
      icon: Search,
      badge: null
    },
    {
      id: 'profile' as const,
      label: 'Perfil',
      icon: User,
      badge: null
    }
  ];

  const handleTabClick = (tabId: 'chats' | 'agents' | 'search' | 'profile') => {
    onTabChange(tabId);
    
    // Navigate to home if not already there
    if (location.pathname.startsWith('/chat/')) {
      navigate('/');
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 px-2 py-1 z-50 lg:hidden">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors relative ${
                isActive
                  ? 'text-spotify-green'
                  : 'text-spotify-lightgray hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className="w-6 h-6" />
                {tab.badge && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {tab.badge > 9 ? '9+' : tab.badge}
                  </div>
                )}
              </div>
              <span className={`text-xs mt-1 ${isActive ? 'font-medium' : ''}`}>
                {tab.label}
              </span>
              
              {/* Active indicator */}
              {isActive && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-spotify-green rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;
