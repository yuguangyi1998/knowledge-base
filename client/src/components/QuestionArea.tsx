import React, { useState } from 'react';
import { useKnowledge } from '@/contexts/KnowledgeContext';
import { useMemory } from '@/contexts/MemoryContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Loader2, Trash2, BookOpen } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const QuestionArea: React.FC = () => {
  const { getCurrentDocument } = useKnowledge();
  const { messages, addMessage, getMessagesByDocument, getAllMemories, clearMessages } = useMemory();
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');

  const currentDoc = getCurrentDocument();
  const currentDocMessages = currentDoc ? getMessagesByDocument(currentDoc.id) : [];
  const allMemories = getAllMemories();

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentDoc) return;

    addMessage({
      type: 'user',
      content: inputValue,
      documentId: currentDoc.id,
    });

    const userQuery = inputValue;
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/minimax/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: userQuery,
          documentContent: currentDoc.content,
          documentTitle: currentDoc.title,
          conversationHistory: currentDocMessages.map(msg => ({
            role: msg.type === 'user' ? 'user' : 'assistant',
            content: msg.content,
          })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        addMessage({
          type: 'assistant',
          content: data.reply,
          documentId: currentDoc.id,
        });
      } else {
        addMessage({
          type: 'assistant',
          content: `基于文档《${currentDoc.title}》，我理解您的问题是："${userQuery}"。\n\n（注：当前未配置 MiniMax API，请在环境变量中设置 MINIMAX_API_KEY 和 MINIMAX_GROUP_ID）`,
          documentId: currentDoc.id,
        });
      }
    } catch (error) {
      console.error('Error calling MiniMax API:', error);
      addMessage({
        type: 'assistant',
        content: '抱歉，发生了一个错误。请稍后重试。',
        documentId: currentDoc.id,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!currentDoc) {
    return (
      <div className="kb-question-area flex items-center justify-center text-muted-foreground">
        <p className="text-sm">选择一个文档后，您可以在这里提问</p>
      </div>
    );
  }

  return (
    <div className="kb-question-area flex flex-col h-80 md:h-80 border-t border-border">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="m-2 md:m-4 mb-0">
          <TabsTrigger value="chat" className="text-xs md:text-sm">对话</TabsTrigger>
          <TabsTrigger value="memory" className="gap-1 md:gap-2 text-xs md:text-sm">
            <BookOpen className="w-3 h-3 md:w-4 md:h-4" />
            <span className="hidden sm:inline">记忆</span>
            <span className="sm:hidden">({allMemories.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="flex-1 flex flex-col overflow-hidden m-2 md:m-4 mt-1 md:mt-2">
          <ScrollArea className="flex-1 mb-2 md:mb-4">
            <div className="space-y-2 md:space-y-3 pr-2 md:pr-4">
              {currentDocMessages.length === 0 ? (
                <div className="text-center text-muted-foreground text-sm py-8">
                  <p>开始提问关于《{currentDoc.title}》的问题</p>
                </div>
              ) : (
                currentDocMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] md:max-w-xs px-3 md:px-4 py-2 rounded-lg ${
                        msg.type === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-secondary-foreground'
                      }`}
                    >
                      <p className="text-xs md:text-sm whitespace-pre-wrap">{msg.content}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {msg.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="flex gap-2 px-2 md:px-4 py-2 md:py-3 border-t border-border">
            <Input
              placeholder="输入问题..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="flex-1 text-sm"
            />
            <Button
              size="sm"
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="gap-1 md:gap-2"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">发送</span>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="memory" className="flex-1 flex flex-col overflow-hidden m-2 md:m-4 mt-1 md:mt-2">
          <ScrollArea className="flex-1">
            <div className="space-y-2 md:space-y-3 pr-2 md:pr-4">
              {allMemories.length === 0 ? (
                <div className="text-center text-muted-foreground text-sm py-8">
                  <p>还没有记忆内容</p>
                </div>
              ) : (
                allMemories.map(msg => (
                  <div key={msg.id} className="p-3 bg-secondary rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1">
                      {msg.type === 'user' ? '提问' : '回答'} • {msg.timestamp.toLocaleString()}
                    </div>
                    <p className="text-sm text-secondary-foreground whitespace-pre-wrap">{msg.content}</p>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          {allMemories.length > 0 && (
            <div className="px-4 py-3 border-t border-border flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (confirm('确定要清空所有记忆内容吗？')) {
                    clearMessages();
                  }
                }}
                className="gap-2 flex-1"
              >
                <Trash2 className="w-4 h-4" />
                清空记忆
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
