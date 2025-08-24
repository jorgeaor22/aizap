import React from 'react';
import { useData } from '../../contexts/DataContext';
import AgentCard from './AgentCard';

interface AgentListProps {
  searchQuery: string;
}

const AgentList: React.FC<AgentListProps> = ({ searchQuery }) => {
  const { agents } = useData();

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredAgents.length === 0) {
    return (
      <div className="p-4 text-center">
        <div className="text-spotify-lightgray">
          {searchQuery ? 'Nenhum agente encontrado' : 'Nenhum agente disponível'}
        </div>
      </div>
    );
  }

  return (
    <div className="p-2">
      <div className="space-y-2">
        {filteredAgents.map(agent => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
};

export default AgentList;
