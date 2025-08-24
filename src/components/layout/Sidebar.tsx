import React, { useState } from 'react';
import { Search, Settings, LogOut, MessageCircle, Plus, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import AgentList from '../agents/AgentList';
import ConversationList from '../conversations/ConversationList';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { agents } = useData();
  const [activeTab, setActiveTab] = useState<'chats' | 'agents'>('chats');
  const [searchQuery, setSearchQuery] = useState('');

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
              <h1 className="text-white font-semibold">AI Messenger</h1>
              <p className="text-xs text-spotify-lightgray">{user?.name}</p>
            </div>
          </div>
          <div className="flex space-x-1">
            <button
              onClick={logout}
              className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
            <button
              className="p-2 text-spotify-lightgray hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              title="Configurações"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-spotify-lightgray w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar conversas ou agentes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-spotify-lightgray focus:outline-none focus:border-spotify-green focus:ring-1 focus:ring-spotify-green"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('chats')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors relative ${
            activeTab === 'chats'
              ? 'text-spotify-green'
              : 'text-spotify-lightgray hover:text-white'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>Conversas</span>
          </div>
          {activeTab === 'chats' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-spotify-green"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('agents')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors relative ${
            activeTab === 'agents'
              ? 'text-spotify-green'
              : 'text-spotify-lightgray hover:text-white'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Agentes</span>
          </div>
          {activeTab === 'agents' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-spotify-green"></div>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {activeTab === 'chats' ? (
          <ConversationList searchQuery={searchQuery} />
        ) : (
          <AgentList searchQuery={searchQuery} />
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        {/* User Info */}
        <div className="flex items-center space-x-3 mb-3 p-2 bg-gray-800 rounded-lg">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-8 h-8 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">{user?.name}</div>
            <div className="text-spotify-lightgray text-xs truncate">{user?.email}</div>
          </div>
          <button
            className="p-1 text-spotify-lightgray hover:text-white hover:bg-gray-700 rounded"
            title="Editar perfil"
          >
            <User className="w-4 h-4" />
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-spotify-lightgray">
          <span>{agents.length} agentes disponíveis</span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-spotify-green rounded-full"></div>
            <span>Online</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
