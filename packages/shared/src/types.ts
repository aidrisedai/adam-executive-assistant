// Core domain types

export interface User {
  id: string;
  email: string;
  name: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  timezone: string;
  workingHours: {
    start: string;
    end: string;
  };
  notificationSettings: {
    email: boolean;
    push: boolean;
    desktop: boolean;
  };
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  attendees?: string[];
  isAllDay: boolean;
}

export interface Message {
  id: string;
  sender: string;
  recipient: string;
  subject: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  threadId?: string;
}

export interface DayPlan {
  date: Date;
  summary: string;
  events: CalendarEvent[];
  tasks: Task[];
  suggestions: string[];
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
}

export interface Memory {
  id: string;
  content: string;
  type: 'fact' | 'preference' | 'context' | 'relationship';
  timestamp: Date;
  metadata?: Record<string, any>;
}
