
import { TicketPriority, TicketStatus, UserRole, User, Ticket } from './types';

// Enhanced User interface for directory
export interface DetailedUser extends User {
  phone: string;
  location: string;
  manager: string;
  status: 'Active' | 'On Leave' | 'Offline';
}

export const CURRENT_USER: User = {
  id: 'u-001',
  name: 'Sarah Jenkins',
  email: 's.jenkins@bt-nexus.com',
  role: UserRole.MANAGER,
  department: 'Service Delivery',
  avatar: 'https://picsum.photos/seed/sarah/100/100'
};

export const MOCK_USERS: DetailedUser[] = [
  { 
    id: 'u-001', 
    name: 'Sarah Jenkins', 
    email: 's.jenkins@bt-nexus.com', 
    role: UserRole.MANAGER, 
    department: 'Service Delivery',
    phone: '+44 20 7123 4567',
    location: 'London - BT Centre',
    manager: 'Director of Ops',
    status: 'Active'
  },
  { 
    id: 'u-002', 
    name: 'James Wilson', 
    email: 'j.wilson@bt-nexus.com', 
    role: UserRole.AGENT, 
    department: 'Broadband Support',
    phone: '+44 161 987 6543',
    location: 'Manchester - Riverside',
    manager: 'Sarah Jenkins',
    status: 'Active'
  },
  { 
    id: 'u-003', 
    name: 'Emily Chen', 
    email: 'e.chen@bt-nexus.com', 
    role: UserRole.AGENT, 
    department: 'Cloud Infrastructure',
    phone: '+44 113 555 0199',
    location: 'Leeds - Sovereign St',
    manager: 'Sarah Jenkins',
    status: 'Active'
  },
  { 
    id: 'u-004', 
    name: 'Mark Thompson', 
    email: 'm.thompson@bt-nexus.com', 
    role: UserRole.END_USER, 
    department: 'Marketing',
    phone: '+44 20 8888 1234',
    location: 'London - Wood St',
    manager: 'Head of Brand',
    status: 'On Leave'
  },
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'INC-10294',
    title: 'Major Outage - London Central Node 4',
    description: 'Connectivity lost for all enterprise customers in the EC1 region. Initial investigation suggests power failure.',
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.CRITICAL,
    category: 'Network',
    subCategory: 'Infrastructure',
    creatorId: 'u-004',
    assigneeId: 'u-002',
    createdAt: '2024-05-15T08:30:00Z',
    updatedAt: '2024-05-15T09:15:00Z',
    slaDeadline: '2024-05-15T10:30:00Z',
    comments: [
      { id: 'c1', authorId: 'u-002', text: 'Started initial diagnostics.', timestamp: '2024-05-15T08:45:00Z', isInternal: true }
    ],
    attachments: []
  },
  {
    id: 'REQ-10295',
    title: 'New User Onboarding - Cloud Access',
    description: 'Grant AWS console access to 5 new interns in the R&D department.',
    status: TicketStatus.OPEN,
    priority: TicketPriority.MEDIUM,
    category: 'Access Management',
    subCategory: 'Cloud',
    creatorId: 'u-004',
    createdAt: '2024-05-15T09:00:00Z',
    updatedAt: '2024-05-15T09:00:00Z',
    slaDeadline: '2024-05-17T09:00:00Z',
    comments: [],
    attachments: []
  },
  {
    id: 'INC-10296',
    title: 'CRM Latency Issues',
    description: 'Users reporting 5-10 second load times on the customer dashboard.',
    status: TicketStatus.IN_PROGRESS,
    priority: TicketPriority.HIGH,
    category: 'Applications',
    subCategory: 'Salesforce',
    creatorId: 'u-001',
    assigneeId: 'u-003',
    createdAt: '2024-05-15T07:45:00Z',
    updatedAt: '2024-05-15T09:20:00Z',
    slaDeadline: '2024-05-15T11:45:00Z',
    comments: [],
    attachments: []
  }
];

export const CATEGORIES = [
  { name: 'Network', subs: ['Infrastructure', 'Hardware', 'ISP'] },
  { name: 'Access Management', subs: ['Cloud', 'Internal Systems', 'Hardware Keys'] },
  { name: 'Applications', subs: ['CRM', 'ERP', 'Email', 'Internal Portal'] },
  { name: 'Hardware', subs: ['Laptop', 'Mobile', 'Peripheral'] }
];
