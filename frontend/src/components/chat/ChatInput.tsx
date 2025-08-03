import { useState } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useChatStore } from '@/store/chat';

export function ChatInput() {
  const [message, setMessage] = useState('');
  const sendMessage = useChatStore(state => state.sendMessage);
  const isTyping = useChatStore(state => state.isTyping);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim() || isTyping) return;
    
    const messageToSend = message.trim();
    setMessage('');
    await sendMessage(messageToSend);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t bg-background">
      <div className="max-w-4xl mx-auto p-4">
        <div className="flex items-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="flex-shrink-0 mb-2"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything about your course..."
              className="min-h-[50px] max-h-32 resize-none pr-12 rounded-2xl"
              disabled={isTyping}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!message.trim() || isTyping}
              className="absolute right-2 bottom-2 h-8 w-8 rounded-xl ai-gradient"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}