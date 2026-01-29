import React, { useState, useCallback } from 'react';
import ChatArea from './components/ChatArea';
import InputArea from './components/InputArea';
import useOllama from './hooks/useOllama';
import { MessageSquare } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState([]);
  const { sendMessage, isLoading, error } = useOllama();

  const handleSendMessage = useCallback(async (content) => {
    const userMessage = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);

    const newMessages = [...messages, userMessage];

    // Add a placeholder for the bot response
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

    let fullResponse = '';

    await sendMessage(newMessages, (chunk) => {
      fullResponse += chunk;
      setMessages((prev) => {
        const newPrev = [...prev];
        const lastMsg = newPrev[newPrev.length - 1];
        if (lastMsg.role === 'assistant') {
          lastMsg.content = fullResponse;
        }
        return newPrev;
      });
    });
  }, [messages, sendMessage]);

  return (
    <div className="flex flex-col h-screen bg-dark text-white font-sans">
      {/* Header */}
      <header className="p-4 border-b border-dark-lighter flex items-center gap-3 bg-dark/50 backdrop-blur-md sticky top-0 z-10">
        <div className="p-2 bg-primary rounded-xl shadow-lg shadow-indigo-500/20">
          <MessageSquare size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            VeriSense Chat
          </h1>
          <p className="text-xs text-gray-400">Powered by Ollama</p>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-hidden flex flex-col relative">
        <ChatArea messages={messages} isLoading={isLoading} />

        {error && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500/10 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}
      </main>

      {/* Input Area */}
      <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}

export default App;
