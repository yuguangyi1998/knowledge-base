import React, { useState, useMemo } from 'react';
import { useKnowledge } from '@/contexts/KnowledgeContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, X, Edit2 } from 'lucide-react';
import { Streamdown } from 'streamdown';
import { MarkdownEditor } from './MarkdownEditor';

export const DocumentViewer: React.FC = () => {
  const { getCurrentDocument, searchDocuments, setCurrentDocument, updateDocument } = useKnowledge();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const currentDoc = getCurrentDocument();
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchDocuments(searchQuery);
  }, [searchQuery, searchDocuments]);

  const handleSelectSearchResult = (docId: string) => {
    setCurrentDocument(docId);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const handleSaveDocument = (content: string) => {
    if (currentDoc) {
      updateDocument(currentDoc.id, { content });
      setIsEditing(false);
    }
  };

  if (isEditing && currentDoc) {
    return (
      <div className="kb-content">
        <MarkdownEditor
          content={currentDoc.content}
          onSave={handleSaveDocument}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="kb-content">
      {/* Search Bar */}
      <div className="border-b border-border p-3 md:p-4 bg-card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="全文搜索..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(e.target.value.length > 0);
            }}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setShowSearchResults(false);
              }}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {showSearchResults && searchResults.length > 0 && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-card border border-border rounded-md shadow-lg z-10">
            <ScrollArea className="max-h-64">
              <div className="p-2">
                {searchResults.map(doc => (
                  <button
                    key={doc.id}
                    onClick={() => handleSelectSearchResult(doc.id)}
                    className="w-full text-left p-2 hover:bg-secondary rounded-md transition-colors"
                  >
                    <div className="font-semibold text-sm">{doc.title}</div>
                    <div className="text-xs text-muted-foreground">{doc.category}</div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {showSearchResults && searchResults.length === 0 && searchQuery && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-card border border-border rounded-md shadow-lg z-10 p-4 text-center text-muted-foreground text-sm">
            未找到匹配的文档
          </div>
        )}
      </div>

      {/* Document Content */}
      {currentDoc ? (
        <>
          {/* Edit Button */}
          <div className="px-3 md:px-6 pt-3 md:pt-4 pb-2 flex justify-end">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsEditing(true)}
              className="gap-2"
            >
              <Edit2 className="w-4 h-4" />
              <span className="hidden sm:inline">编辑</span>
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="kb-document">
              <h1 className="text-3xl font-bold mb-4">{currentDoc.title}</h1>
              <div className="text-sm text-muted-foreground mb-6">
                分类：<span className="font-semibold">{currentDoc.category}</span> | 更新于：{currentDoc.updatedAt.toLocaleDateString()}
              </div>
              <div>
                <Streamdown>{currentDoc.content}</Streamdown>
              </div>
            </div>
          </ScrollArea>
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">选择一个文档开始阅读</p>
            <p className="text-sm">从左侧导航栏选择文档或使用搜索功能查找内容</p>
          </div>
        </div>
      )}
    </div>
  );
};
