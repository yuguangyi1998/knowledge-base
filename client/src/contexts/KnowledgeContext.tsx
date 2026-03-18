import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Document {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeContextType {
  documents: Document[];
  currentDocumentId: string | null;
  addDocument: (doc: Omit<Document, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateDocument: (id: string, doc: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  setCurrentDocument: (id: string | null) => void;
  getCurrentDocument: () => Document | undefined;
  searchDocuments: (query: string) => Document[];
  getDocumentsByCategory: (category: string) => Document[];
  getCategories: () => string[];
}

const KnowledgeContext = createContext<KnowledgeContextType | undefined>(undefined);

export const KnowledgeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      title: 'React 基础',
      content: '# React 基础\n\nReact 是一个用于构建用户界面的 JavaScript 库。它使用组件化的方式来组织代码。\n\n## 核心概念\n\n1. **组件**：React 应用的基本构建块\n2. **JSX**：JavaScript 的语法扩展\n3. **Props**：组件的属性\n4. **State**：组件的状态',
      category: '前端',
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      title: 'TypeScript 入门',
      content: '# TypeScript 入门\n\nTypeScript 是 JavaScript 的超集，添加了静态类型检查。\n\n## 基本类型\n\n- string\n- number\n- boolean\n- any\n- unknown\n- void\n- null\n- undefined',
      category: '前端',
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date('2024-01-02'),
    },
    {
      id: '3',
      title: 'Material UI 组件库',
      content: '# Material UI 组件库\n\nMaterial UI 是一个流行的 React 组件库，基于 Material Design 设计系统。\n\n## 常用组件\n\n- Button：按钮组件\n- TextField：文本输入框\n- Card：卡片组件\n- Dialog：对话框\n- Drawer：抽屉导航',
      category: '前端',
      createdAt: new Date('2024-01-03'),
      updatedAt: new Date('2024-01-03'),
    },
  ]);

  const [currentDocumentId, setCurrentDocumentId] = useState<string | null>('1');

  const addDocument = useCallback((doc: Omit<Document, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDoc: Document = {
      ...doc,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setDocuments(prev => [...prev, newDoc]);
    return newDoc.id;
  }, []);

  const updateDocument = useCallback((id: string, updates: Partial<Document>) => {
    setDocuments(prev =>
      prev.map(doc =>
        doc.id === id
          ? { ...doc, ...updates, updatedAt: new Date() }
          : doc
      )
    );
  }, []);

  const deleteDocument = useCallback((id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
    if (currentDocumentId === id) {
      setCurrentDocumentId(null);
    }
  }, [currentDocumentId]);

  const getCurrentDocument = useCallback(() => {
    return documents.find(doc => doc.id === currentDocumentId);
  }, [documents, currentDocumentId]);

  const searchDocuments = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return documents.filter(doc =>
      doc.title.toLowerCase().includes(lowerQuery) ||
      doc.content.toLowerCase().includes(lowerQuery) ||
      doc.category.toLowerCase().includes(lowerQuery)
    );
  }, [documents]);

  const getDocumentsByCategory = useCallback((category: string) => {
    return documents.filter(doc => doc.category === category);
  }, [documents]);

  const getCategories = useCallback(() => {
    const categories = new Set(documents.map(doc => doc.category));
    return Array.from(categories).sort();
  }, [documents]);

  const value: KnowledgeContextType = {
    documents,
    currentDocumentId,
    addDocument,
    updateDocument,
    deleteDocument,
    setCurrentDocument: setCurrentDocumentId,
    getCurrentDocument,
    searchDocuments,
    getDocumentsByCategory,
    getCategories,
  };

  return (
    <KnowledgeContext.Provider value={value}>
      {children}
    </KnowledgeContext.Provider>
  );
};

export const useKnowledge = () => {
  const context = useContext(KnowledgeContext);
  if (!context) {
    throw new Error('useKnowledge must be used within KnowledgeProvider');
  }
  return context;
};
