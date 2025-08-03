import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isTyping: boolean;
  addMessage: (content: string, sender: 'user' | 'ai') => void;
  setTyping: (typing: boolean) => void;
  clearMessages: () => void;
  sendMessage: (content: string) => Promise<void>;
}

// Dummy AI responses for demo
const AI_RESPONSES = [
  "That's an interesting question! Let me help you understand this concept better.",
  "Based on the course materials, here's what you need to know about this topic...",
  "Great question! This relates to several key concepts we've covered in the syllabus.",
  "I can help explain this concept step by step. Let's break it down...",
  "This is a fundamental concept in our curriculum. Here's a detailed explanation...",
  "Excellent question! This connects to the learning objectives we discussed earlier.",
];

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      isTyping: false,
      addMessage: (content: string, sender: 'user' | 'ai') => {
        const message: Message = {
          id: Date.now().toString(),
          content,
          sender,
          timestamp: new Date()
        };
        set(state => ({
          messages: [...state.messages, message]
        }));
      },
      setTyping: (typing: boolean) => {
        set({ isTyping: typing });
      },
      clearMessages: () => {
        set({ messages: [] });
      },
      sendMessage: async (content: string) => {
        const { addMessage, setTyping } = get();
        
        // Add user message
        addMessage(content, 'user');
        
        // Simulate AI typing
        setTyping(true);
        
        // Simulate AI response delay
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
        
        // Add AI response
        const randomResponse = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
        addMessage(randomResponse, 'ai');
        
        setTyping(false);
      }
    }),
    {
      name: 'gis-chat-store'
    }
  )
);