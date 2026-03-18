import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit2, Eye, Save, X } from 'lucide-react';
import { Streamdown } from 'streamdown';

interface MarkdownEditorProps {
  content: string;
  onSave: (content: string) => void;
  onCancel: () => void;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ content, onSave, onCancel }) => {
  const [editContent, setEditContent] = useState(content);
  const [activeTab, setActiveTab] = useState('edit');

  const handleSave = () => {
    onSave(editContent);
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-foreground">编辑文档</h3>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="default"
            onClick={handleSave}
            className="gap-2"
          >
            <Save className="w-4 h-4" />
            保存
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onCancel}
            className="gap-2"
          >
            <X className="w-4 h-4" />
            取消
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="m-4 mb-0">
          <TabsTrigger value="edit" className="gap-2">
            <Edit2 className="w-4 h-4" />
            编辑
          </TabsTrigger>
          <TabsTrigger value="preview" className="gap-2">
            <Eye className="w-4 h-4" />
            预览
          </TabsTrigger>
        </TabsList>

        {/* Edit Tab */}
        <TabsContent value="edit" className="flex-1 overflow-hidden m-4 mt-2">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full h-full p-4 bg-input border border-border rounded-md font-mono text-sm text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="输入 Markdown 内容..."
          />
        </TabsContent>

        {/* Preview Tab */}
        <TabsContent value="preview" className="flex-1 overflow-y-auto m-4 mt-2">
          <div className="max-w-none">
            <Streamdown>{editContent}</Streamdown>
          </div>
        </TabsContent>
      </Tabs>

      {/* Tips */}
      <div className="px-4 py-3 border-t border-border bg-secondary text-secondary-foreground text-xs">
        <p className="font-semibold mb-1">Markdown 语法提示：</p>
        <p># 标题 | **粗体** | *斜体* | [链接](url) | - 列表项 | `代码`</p>
      </div>
    </div>
  );
};
