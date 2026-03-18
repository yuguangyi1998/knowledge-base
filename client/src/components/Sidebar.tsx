import React, { useState } from 'react';
import { useKnowledge } from '@/contexts/KnowledgeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { documents, currentDocumentId, setCurrentDocument, deleteDocument, addDocument, getCategories } = useKnowledge();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(getCategories()));
  const [showNewDocForm, setShowNewDocForm] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] = useState('');

  const categories = getCategories();

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const handleDeleteDocument = (e: React.MouseEvent, docId: string) => {
    e.stopPropagation();
    if (confirm('确定要删除这个文档吗？')) {
      deleteDocument(docId);
    }
  };

  const handleCreateDocument = () => {
    if (newDocTitle.trim() && newDocCategory.trim()) {
      const newDocId = addDocument({
        title: newDocTitle,
        content: '# ' + newDocTitle + '\n\n开始编辑您的文档...',
        category: newDocCategory,
      });
      setCurrentDocument(newDocId);
      setShowNewDocForm(false);
      setNewDocTitle('');
      setNewDocCategory('');
    }
  };

  return (
    <div className="kb-sidebar w-64 h-screen flex flex-col border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-bold text-foreground mb-4">知识库</h2>
        <Button
          size="sm"
          variant="outline"
          className="w-full justify-start gap-2"
          onClick={() => setShowNewDocForm(!showNewDocForm)}
        >
          <Plus className="w-4 h-4" />
          新建文档
        </Button>
      </div>

      {/* New Document Form */}
      {showNewDocForm && (
        <div className="p-4 border-b border-border space-y-2">
          <Input
            placeholder="文档标题"
            value={newDocTitle}
            onChange={(e) => setNewDocTitle(e.target.value)}
            className="text-sm"
          />
          <Input
            placeholder="分类"
            value={newDocCategory}
            onChange={(e) => setNewDocCategory(e.target.value)}
            className="text-sm"
          />
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="default"
              onClick={handleCreateDocument}
            >
              创建
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowNewDocForm(false)}
            >
              取消
            </Button>
          </div>
        </div>
      )}

      {/* Documents List */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {categories.map(category => (
            <div key={category}>
              <button
                onClick={() => toggleCategory(category)}
                className="kb-sidebar-item w-full flex items-center justify-between font-semibold text-sm"
              >
                <span>{category}</span>
                {expandedCategories.has(category) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {expandedCategories.has(category) && (
                <div className="ml-2 mt-1 space-y-1">
                  {documents
                    .filter(doc => doc.category === category)
                    .map(doc => (
                      <div
                        key={doc.id}
                        className={`kb-sidebar-item flex items-center justify-between group text-sm ${
                          currentDocumentId === doc.id ? 'active' : ''
                        }`}
                        onClick={() => setCurrentDocument(doc.id)}
                      >
                        <span className="truncate flex-1">{doc.title}</span>
                        <button
                          onClick={(e) => handleDeleteDocument(e, doc.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-destructive hover:text-destructive-foreground rounded"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
