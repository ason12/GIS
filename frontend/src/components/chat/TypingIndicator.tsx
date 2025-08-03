import { Bot } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex gap-3 max-w-4xl mx-auto">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <Bot className="w-4 h-4 text-primary-foreground" />
        </div>
      </div>
      
      <div className="bg-card border rounded-2xl rounded-bl-md px-4 py-3 max-w-[80%]">
        <div className="flex items-center space-x-1">
          <div className="text-sm text-muted-foreground mr-2">AI is typing</div>
          <div className="flex space-x-1">
            <div 
              className="w-2 h-2 bg-muted-foreground rounded-full animate-typing-dots"
              style={{ animationDelay: '0ms' }}
            />
            <div 
              className="w-2 h-2 bg-muted-foreground rounded-full animate-typing-dots"
              style={{ animationDelay: '200ms' }}
            />
            <div 
              className="w-2 h-2 bg-muted-foreground rounded-full animate-typing-dots"
              style={{ animationDelay: '400ms' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}