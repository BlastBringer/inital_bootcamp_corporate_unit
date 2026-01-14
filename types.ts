
export enum UserRole {
  END_USER = 'END_USER',
  AGENT = 'AGENT',
  MANAGER = 'MANAGER',
  ADMIN = 'ADMIN'
}

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING = 'PENDING',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED'
}

export enum TicketPriority {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  subCategory: string;
  creatorId: string;
  assigneeId?: string;
  createdAt: string;
  updatedAt: string;
  slaDeadline: string;
  comments: TicketComment[];
  attachments: string[];
}

export interface TicketComment {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
  isInternal: boolean;
}

export interface SLAConfig {
  priority: TicketPriority;
  responseTime: number; // in minutes
  resolutionTime: number; // in minutes
}
