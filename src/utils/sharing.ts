import QRCode from 'qrcode';
import { Agent } from '../types';

export interface ShareableLink {
  id: string;
  agentId: string;
  url: string;
  qrCode: string;
  expiresAt?: Date;
  createdAt: Date;
}

export const generateShareableLink = async (agent: Agent): Promise<ShareableLink> => {
  const shareId = `${agent.id}-${Date.now()}`;
  const baseUrl = window.location.origin;
  const shareUrl = `${baseUrl}/shared-agent/${shareId}`;
  
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(shareUrl, {
      color: {
        dark: '#1DB954', // Spotify green
        light: '#FFFFFF'
      },
      margin: 2,
      width: 200
    });

    const shareableLink: ShareableLink = {
      id: shareId,
      agentId: agent.id,
      url: shareUrl,
      qrCode: qrCodeDataUrl,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      createdAt: new Date()
    };

    // Store in localStorage for demo purposes
    const existingLinks = JSON.parse(localStorage.getItem('shared-agents') || '[]');
    existingLinks.push(shareableLink);
    localStorage.setItem('shared-agents', JSON.stringify(existingLinks));

    return shareableLink;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw new Error('Falha ao gerar código QR');
  }
};

export const getSharedAgent = (shareId: string): { agent: Agent; shareLink: ShareableLink } | null => {
  try {
    const sharedLinks: ShareableLink[] = JSON.parse(localStorage.getItem('shared-agents') || '[]');
    const shareLink = sharedLinks.find(link => link.id === shareId);
    
    if (!shareLink) return null;
    
    // Check if link has expired
    if (shareLink.expiresAt && new Date() > new Date(shareLink.expiresAt)) {
      return null;
    }

    // Get agent data
    const agentsData = JSON.parse(localStorage.getItem('ai-messenger-data') || '{}');
    const agent = agentsData.agents?.find((a: Agent) => a.id === shareLink.agentId);
    
    if (!agent) return null;

    return { agent, shareLink };
  } catch (error) {
    console.error('Error retrieving shared agent:', error);
    return null;
  }
};

export const shareViaWebAPI = async (agent: Agent, shareUrl: string) => {
  const shareData = {
    title: `Conheça ${agent.name} - ${agent.role}`,
    text: `${agent.description}\n\nConverse com este agente de IA especializado!`,
    url: shareUrl
  };

  if (navigator.share && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
      return true;
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error('Error sharing:', error);
      }
      return false;
    }
  }
  
  // Fallback to clipboard
  try {
    await navigator.clipboard.writeText(shareUrl);
    return true;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return false;
  }
};

export const generateWhatsAppLink = (agent: Agent, shareUrl: string): string => {
  const message = encodeURIComponent(
    `Olá! Conheci este agente de IA incrível: ${agent.name} - ${agent.role}\n\n${agent.description}\n\nExperimente conversar: ${shareUrl}`
  );
  return `https://wa.me/?text=${message}`;
};

export const generateTelegramLink = (agent: Agent, shareUrl: string): string => {
  const message = encodeURIComponent(
    `Conheça ${agent.name} - ${agent.role}\n\n${agent.description}\n\nConverse agora: ${shareUrl}`
  );
  return `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${message}`;
};

export const generateEmailLink = (agent: Agent, shareUrl: string): string => {
  const subject = encodeURIComponent(`Conheça ${agent.name} - Agente de IA`);
  const body = encodeURIComponent(
    `Olá!\n\nQuero compartilhar com você este agente de IA incrível:\n\n` +
    `📋 Nome: ${agent.name}\n` +
    `💼 Função: ${agent.role}\n` +
    `📝 Descrição: ${agent.description}\n\n` +
    `🔗 Link para conversar: ${shareUrl}\n\n` +
    `É muito fácil de usar e pode te ajudar com várias tarefas!\n\n` +
    `Experimente e me conte o que achou!`
  );
  return `mailto:?subject=${subject}&body=${body}`;
};
