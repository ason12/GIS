import { Bot, User } from 'lucide-react';
import { Message } from '@/store/chat';
import { cn } from '@/lib/utils';

interface ChatBubbleProps {
  message: Message;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isAI = message.sender === 'ai';
  
  return (
    <div className={cn(
      "flex gap-3 max-w-4xl mx-auto",
      isAI ? "justify-start" : "justify-end"
    )}>
      {isAI && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary-foreground" />
          </div>
        </div>
      )}
      
      <div className={cn(
        "px-4 py-3 rounded-2xl max-w-[80%] animate-slide-up",
        isAI 
          ? "bg-card border rounded-bl-md" 
          : "ai-gradient text-primary-foreground rounded-br-md ml-auto"
      )}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
        <p className={cn(
          "text-xs mt-1 opacity-70",
          isAI ? "text-muted-foreground" : "text-primary-foreground"
        )}>
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
      
      {!isAI && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <User className="w-4 h-4 text-secondary-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}