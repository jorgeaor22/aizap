import React, { useState, useEffect } from 'react';
import { 
  X, 
  Copy, 
  QrCode, 
  Share2, 
  MessageCircle,
  Mail,
  Download,
  Check,
  ExternalLink
} from 'lucide-react';
import { Agent } from '../../types';
import { 
  generateShareableLink, 
  shareViaWebAPI,
  generateWhatsAppLink,
  generateTelegramLink,
  generateEmailLink,
  ShareableLink
} from '../../utils/sharing';

interface SharingModalProps {
  agent: Agent;
  onClose: () => void;
}

const SharingModal: React.FC<SharingModalProps> = ({ agent, onClose }) => {
  const [shareLink, setShareLink] = useState<ShareableLink | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    generateLink();
  }, [agent]);

  const generateLink = async () => {
    setIsGenerating(true);
    try {
      const link = await generateShareableLink(agent);
      setShareLink(link);
    } catch (error) {
      console.error('Error generating share link:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }));
      }, 2000);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
  };

  const downloadQRCode = () => {
    if (!shareLink) return;

    const link = document.createElement('a');
    link.download = `qr-code-${agent.name.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = shareLink.qrCode;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWebShare = async () => {
    if (!shareLink) return;
    
    const success = await shareViaWebAPI(agent, shareLink.url);
    if (!success) {
      // Fallback to copy link
      copyToClipboard(shareLink.url, 'web-share');
    }
  };

  const shareOptions = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: '💬',
      color: 'bg-green-600 hover:bg-green-700',
      action: () => shareLink && window.open(generateWhatsAppLink(agent, shareLink.url), '_blank')
    },
    {
      id: 'telegram',
      name: 'Telegram',
      icon: '📱',
      color: 'bg-blue-600 hover:bg-blue-700',
      action: () => shareLink && window.open(generateTelegramLink(agent, shareLink.url), '_blank')
    },
    {
      id: 'email',
      name: 'E-mail',
      icon: '📧',
      color: 'bg-gray-600 hover:bg-gray-700',
      action: () => shareLink && window.open(generateEmailLink(agent, shareLink.url), '_blank')
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg max-w-md w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
          <h2 className="text-white text-lg font-semibold">Compartilhar Agente</h2>
          <button
            onClick={onClose}
            className="text-spotify-lightgray hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Agent Preview */}
          <div className="text-center mb-6">
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-16 h-16 rounded-full mx-auto mb-3"
            />
            <h3 className="text-white text-lg font-bold">{agent.name}</h3>
            <p className="text-spotify-lightgray text-sm">{agent.role}</p>
          </div>

          {isGenerating ? (
            <div className="text-center py-8">
              <div className="text-spotify-lightgray">Gerando link de compartilhamento...</div>
            </div>
          ) : shareLink ? (
            <>
              {/* QR Code */}
              <div className="text-center mb-6">
                <div className="inline-block bg-white p-4 rounded-lg">
                  <img 
                    src={shareLink.qrCode} 
                    alt="QR Code"
                    className="w-48 h-48"
                  />
                </div>
                <p className="text-spotify-lightgray text-sm mt-2">
                  Escaneie o QR code para conversar com {agent.name}
                </p>
                <button
                  onClick={downloadQRCode}
                  className="mt-2 text-spotify-green hover:text-green-400 text-sm flex items-center justify-center space-x-1 mx-auto"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar QR Code</span>
                </button>
              </div>

              {/* Share Link */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-2">Link direto</label>
                <div className="flex">
                  <input
                    type="text"
                    value={shareLink.url}
                    readOnly
                    className="flex-1 bg-gray-700 border border-gray-600 rounded-l-lg px-3 py-2 text-white text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard(shareLink.url, 'direct-link')}
                    className="bg-spotify-green hover:bg-green-600 text-white px-3 py-2 rounded-r-lg transition-colors flex items-center space-x-1"
                  >
                    {copiedStates['direct-link'] ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Web Share API */}
              <div className="mb-6">
                <button
                  onClick={handleWebShare}
                  className="w-full bg-spotify-green hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Compartilhar</span>
                </button>
              </div>

              {/* Social Share Options */}
              <div className="mb-6">
                <h4 className="text-white font-medium mb-3">Compartilhar via</h4>
                <div className="grid grid-cols-3 gap-3">
                  {shareOptions.map(option => (
                    <button
                      key={option.id}
                      onClick={option.action}
                      className={`${option.color} text-white p-3 rounded-lg transition-colors flex flex-col items-center space-y-1`}
                    >
                      <span className="text-xl">{option.icon}</span>
                      <span className="text-xs">{option.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Link Info */}
              <div className="bg-gray-700 rounded-lg p-3">
                <div className="text-spotify-lightgray text-xs space-y-1">
                  <div>📅 Criado: {shareLink.createdAt.toLocaleDateString('pt-BR')}</div>
                  {shareLink.expiresAt && (
                    <div>⏰ Expira: {shareLink.expiresAt.toLocaleDateString('pt-BR')}</div>
                  )}
                  <div>🔗 ID: {shareLink.id}</div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="text-red-400">Erro ao gerar link de compartilhamento</div>
              <button
                onClick={generateLink}
                className="mt-2 text-spotify-green hover:text-green-400 text-sm"
              >
                Tentar novamente
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SharingModal;
