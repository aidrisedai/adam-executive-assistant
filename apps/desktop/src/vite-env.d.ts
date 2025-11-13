/// <reference types="vite/client" />

interface Window {
  electronAPI?: {
    sendNotification: (title: string, body: string) => void;
    onNavigate: (callback: (route: string) => void) => void;
    platform: string;
  };
}
