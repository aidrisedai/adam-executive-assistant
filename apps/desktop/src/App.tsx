import { useState, useEffect } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [greeting, setGreeting] = useState<string>('');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Load greeting on mount
    fetchGreeting();
  }, []);

  const fetchGreeting = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/adam/greeting');
      if (response.ok) {
        const data = await response.json();
        setGreeting(data.greeting);
      }
    } catch (error) {
      console.error('Failed to fetch greeting:', error);
      setGreeting("Hey there! I'm Adam, your executive assistant. Let's make today productive.");
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/adam/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting to the server. Make sure it's running with `npm run dev:server`.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestNotification = () => {
    if (window.electronAPI) {
      window.electronAPI.sendNotification(
        'Test from Adam',
        'Your executive assistant is ready!'
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            Adam
          </h1>
          <p className="text-xl text-blue-200">Your Autonomous Executive Assistant</p>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl mb-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-semibold mb-2">{greeting || 'Loading...'}</h2>
                <p className="text-blue-100">
                  Adam is here to manage your day with the intelligence of Donna and the wit of Gretchen.
                </p>
              </div>
              <div className="text-2xl font-mono text-cyan-300">
                {currentTime.toLocaleTimeString()}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="mb-6">
              <div className="bg-black/30 rounded-lg p-4 h-64 overflow-y-auto mb-4">
                {messages.length === 0 ? (
                  <p className="text-blue-200 text-center py-8">Ask me anything! I'm here to help manage your day.</p>
                ) : (
                  messages.map((msg, idx) => (
                    <div key={idx} className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-block px-4 py-2 rounded-lg max-w-[80%] ${
                        msg.role === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white/20 text-blue-100'
                      }`}>
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                        <p className="text-xs opacity-60 mt-1">
                          {msg.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                {isLoading && (
                  <div className="text-left">
                    <div className="inline-block px-4 py-2 rounded-lg bg-white/20 text-blue-100">
                      <p>Adam is thinking...</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Message Adam..."
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-blue-400/30 focus:border-blue-400 focus:outline-none text-white placeholder-blue-300/50"
                  disabled={isLoading}
                />
                <button
                  onClick={sendMessage}
                  disabled={isLoading || !input.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Send
                </button>
              </div>
            </div>

            <button
              onClick={handleTestNotification}
              className="bg-blue-600/50 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Test Notification
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-colors cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">📅 Today's Plan</h3>
              <p className="text-blue-200">View and manage your schedule</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-colors cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">📧 Messages</h3>
              <p className="text-blue-200">Check your communications</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-colors cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">✅ Tasks</h3>
              <p className="text-blue-200">Track your to-dos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
