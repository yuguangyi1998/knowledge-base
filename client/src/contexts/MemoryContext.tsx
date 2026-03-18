import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  documentId?: string;
}

export interface MemoryContextType {
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
  getMessagesByDocument: (documentId: string) => Message[];
  getAllMemories: () => Message[];
}

const MemoryContext = createContext<MemoryContextType | undefined>(undefined);

export const MemoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>([]);

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const getMessagesByDocument = useCallback((documentId: string) => {
    return messages.filter(msg => msg.documentId === documentId);
  }, [messages]);

  const getAllMemories = useCallback(() => {
    return messages;
  }, [messages]);

  const value: MemoryContextType = {
    messages,
    addMessage,
    clearMessages,
    getMessagesByDocument,
    getAllMemories,
  };

  return (
    <MemoryContext.Provider value={value}>
      {children}
    </MemoryContext.Provider>
  );
};

export const useMemory = () => {
  const context = useContext(MemoryContext);
  if (!context) {
    throw new Error('useMemory must be used within MemoryProvider');
  }
  return context;
};
