import React, { useState } from 'react';
import { Search, Settings, LogOut, MessageCircle, User, Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import AgentList from '../agents/AgentList';
import ConversationList from '../conversations/ConversationList';

interface MobileSidebarProps {
  activeTab: 'chats' | 'agents' | 'search' | 'profile';
  isVisible: boolean;
}

const MobileSidebar: React.FC<MobileSidebarProps> = ({ activeTab, isVisible }) => {
  const { user, logout } = useAuth();
  const { agents } = useData();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isVisible) return null;

  const renderContent = () => {
    switch (activeTab) {
      case 'chats':
        return <ConversationList searchQuery={searchQuery} />;
      case 'agents':
        return <AgentList searchQuery={searchQuery} />;
      case 'search':
        return <SearchView searchQuery={searchQuery} setSearchQuery={setSearchQuery} />;
      case 'profile':
        return <ProfileView user={user} onLogout={logout} />;
      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'chats':
        return 'Conversas';
      case 'agents':
        return 'Agentes IA';
      case 'search':
        return 'Buscar';
      case 'profile':
        return 'Perfil';
      default:
        return 'AI Messenger';
    }
  };

  return (
    <div className="h-full bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-spotify-green rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold">{getTitle()}</h1>
              <p className="text-xs text-spotify-lightgray">{user?.name}</p>
            </div>
          </div>
          {activeTab !== 'profile' && (
            <button
              className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              title="Configurações"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search - only show for chats and agents */}
        {(activeTab === 'chats' || activeTab === 'agents') && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-spotify-lightgray w-4 h-4" />
            <input
              type="text"
              placeholder={`Buscar ${activeTab === 'chats' ? 'conversas' : 'agentes'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-spotify-lightgray focus:outline-none focus:border-spotify-green focus:ring-1 focus:ring-spotify-green"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {renderContent()}
      </div>

      {/* Footer - only show for chats and agents */}
      {(activeTab === 'chats' || activeTab === 'agents') && (
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center justify-between text-xs text-spotify-lightgray">
            <span>{agents.length} agentes disponíveis</span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-spotify-green rounded-full"></div>
              <span>Online</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

// Search View Component
const SearchView: React.FC<{ 
  searchQuery: string; 
  setSearchQuery: (query: string) => void;
}> = ({ searchQuery, setSearchQuery }) => {
  const { agents, conversations } = useData();

  const searchResults = React.useMemo(() => {
    if (!searchQuery.trim()) return { agents: [], conversations: [] };

    const query = searchQuery.toLowerCase();
    
    const filteredAgents = agents.filter(agent =>
      agent.name.toLowerCase().includes(query) ||
      agent.role.toLowerCase().includes(query) ||
      agent.description.toLowerCase().includes(query)
    );

    const filteredConversations = conversations.filter(conv => {
      const agent = agents.find(a => a.id === conv.agentId);
      return agent && (
        agent.name.toLowerCase().includes(query) ||
        conv.lastMessage?.content.toLowerCase().includes(query)
      );
    });

    return { agents: filteredAgents, conversations: filteredConversations };
  }, [searchQuery, agents, conversations]);

  return (
    <div className="p-4">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-spotify-lightgray w-4 h-4" />
        <input
          type="text"
          placeholder="Buscar agentes, conversas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-spotify-lightgray focus:outline-none focus:border-spotify-green focus:ring-1 focus:ring-spotify-green"
          autoFocus
        />
      </div>

      {searchQuery.trim() ? (
        <div className="space-y-6">
          {searchResults.agents.length > 0 && (
            <div>
              <h3 className="text-white font-medium mb-3">Agentes ({searchResults.agents.length})</h3>
              <div className="space-y-2">
                {searchResults.agents.slice(0, 3).map(agent => (
                  <div key={agent.id} className="bg-gray-800 rounded-lg p-3">
                    <div className="flex items-center space-x-3">
                      <img src={agent.avatar} alt={agent.name} className="w-10 h-10 rounded-full" />
                      <div className="flex-1">
                        <div className="text-white font-medium">{agent.name}</div>
                        <div className="text-spotify-lightgray text-sm">{agent.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.conversations.length > 0 && (
            <div>
              <h3 className="text-white font-medium mb-3">Conversas ({searchResults.conversations.length})</h3>
              <div className="space-y-2">
                {searchResults.conversations.slice(0, 3).map(conv => {
                  const agent = agents.find(a => a.id === conv.agentId);
                  return (
                    <div key={conv.id} className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center space-x-3">
                        <img src={agent?.avatar} alt={agent?.name} className="w-10 h-10 rounded-full" />
                        <div className="flex-1">
                          <div className="text-white font-medium">{agent?.name}</div>
                          <div className="text-spotify-lightgray text-sm truncate">
                            {conv.lastMessage?.content || 'Sem mensagens'}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {searchResults.agents.length === 0 && searchResults.conversations.length === 0 && (
            <div className="text-center py-8">
              <Search className="w-12 h-12 text-spotify-lightgray mx-auto mb-3" />
              <div className="text-spotify-lightgray">Nenhum resultado encontrado</div>
              <div className="text-spotify-lightgray text-sm">Tente outros termos de busca</div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8">
          <Search className="w-12 h-12 text-spotify-lightgray mx-auto mb-3" />
          <div className="text-spotify-lightgray">Digite algo para buscar</div>
          <div className="text-spotify-lightgray text-sm">Encontre agentes ou conversas</div>
        </div>
      )}
    </div>
  );
};

// Profile View Component
const ProfileView: React.FC<{
  user: any;
  onLogout: () => void;
}> = ({ user, onLogout }) => {
  return (
    <div className="p-4">
      {/* User Info */}
      <div className="text-center mb-6">
        <img
          src={user?.avatar}
          alt={user?.name}
          className="w-20 h-20 rounded-full mx-auto mb-3"
        />
        <h2 className="text-white text-xl font-bold">{user?.name}</h2>
        <p className="text-spotify-lightgray">{user?.email}</p>
      </div>

      {/* Menu Items */}
      <div className="space-y-2">
        <button className="w-full flex items-center space-x-3 p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-spotify-lightgray" />
          <span className="text-white">Notificações</span>
        </button>
        
        <button className="w-full flex items-center space-x-3 p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-spotify-lightgray" />
          <span className="text-white">Configurações</span>
        </button>
        
        <button className="w-full flex items-center space-x-3 p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
          <User className="w-5 h-5 text-spotify-lightgray" />
          <span className="text-white">Editar Perfil</span>
        </button>
      </div>

      {/* Logout */}
      <div className="mt-8 pt-6 border-t border-gray-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 p-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-white font-medium">Sair</span>
        </button>
      </div>
    </div>
  );
};

export default MobileSidebar;
