import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LoginModal } from '@/components/LoginModal';
import { useAuthStore } from '@/store/auth';

const Index = () => {
  const [message, setMessage] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const user = useAuthStore(state => state.user);
  const navigate = useNavigate();

  // Redirect authenticated users to their dashboard
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // Show login modal when user tries to send a message
    setShowLoginModal(true);
  };

  const handleLoginSuccess = () => {
    // After successful login, user will be redirected via useEffect
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-xl ai-glow">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">GIS AI</h1>
              <p className="text-sm text-muted-foreground">Your AI Learning Assistant</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button 
              variant="outline" 
              onClick={() => setShowLoginModal(true)}
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Welcome Section */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-2xl text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                AI-Powered Education Platform
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold gradient-text">
                Learn with AI
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Get instant help with your coursework, understand complex concepts, 
                and accelerate your learning with our AI assistant.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="p-4 rounded-xl border bg-card/50">
                <h3 className="font-semibold mb-2">Ask Questions</h3>
                <p className="text-sm text-muted-foreground">
                  Get instant answers to your academic questions
                </p>
              </div>
              <div className="p-4 rounded-xl border bg-card/50">
                <h3 className="font-semibold mb-2">Understand Concepts</h3>
                <p className="text-sm text-muted-foreground">
                  Break down complex topics into digestible explanations
                </p>
              </div>
              <div className="p-4 rounded-xl border bg-card/50">
                <h3 className="font-semibold mb-2">Study Better</h3>
                <p className="text-sm text-muted-foreground">
                  Get personalized study guidance and tips
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Input */}
        <div className="border-t bg-background">
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-4">
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything about your courses..."
                  className="min-h-[50px] max-h-32 resize-none pr-12 rounded-2xl"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!message.trim()}
                  className="absolute right-2 bottom-2 h-8 w-8 rounded-xl ai-gradient"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Sign in to start your AI-powered learning journey
            </p>
          </form>
        </div>
      </div>

      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default Index;
