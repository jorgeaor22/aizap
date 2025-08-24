export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'dark' | 'light';
  notifications: boolean;
  language: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
  specialization: AgentSpecialization;
  capabilities: string[];
  personality: AgentPersonality;
  color: string;
  isOnline: boolean;
}

export type AgentSpecialization = 'secretary' | 'accountant' | 'trainer' | 'general';

export interface AgentPersonality {
  tone: 'formal' | 'casual' | 'friendly' | 'professional';
  responseStyle: 'brief' | 'detailed' | 'conversational';
  proactivity: 'low' | 'medium' | 'high';
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderType: 'user' | 'agent';
  content: string;
  type: MessageType;
  timestamp: Date;
  isRead: boolean;
  metadata?: MessageMetadata;
}

export type MessageType = 'text' | 'audio' | 'action-card' | 'system';

export interface MessageMetadata {
  audioUrl?: string;
  audioDuration?: number;
  actionCard?: ActionCard;
  replyTo?: string;
}

export interface ActionCard {
  id: string;
  title: string;
  description: string;
  type: ActionType;
  data: any;
  buttons: ActionButton[];
  status: 'pending' | 'completed' | 'cancelled';
}

export type ActionType = 
  | 'schedule-meeting' 
  | 'expense-record' 
  | 'workout-plan' 
  | 'reminder' 
  | 'task-confirmation'
  | 'information-request';

export interface ActionButton {
  id: string;
  label: string;
  style: 'primary' | 'secondary' | 'danger';
  action: string;
  data?: any;
}

export interface Conversation {
  id: string;
  agentId: string;
  userId: string;
  lastMessage?: Message;
  lastActivity: Date;
  unreadCount: number;
  isArchived: boolean;
  metadata: ConversationMetadata;
}

export interface ConversationMetadata {
  context: Record<string, any>;
  preferences: Record<string, any>;
  reminders: Reminder[];
}

export interface Reminder {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  isCompleted: boolean;
  agentId: string;
}

export interface ShareableAgent {
  agentId: string;
  shareCode: string;
  qrCode: string;
  expiresAt?: Date;
  sharedBy: string;
}

export interface AudioRecording {
  blob: Blob;
  duration: number;
  url: string;
}
