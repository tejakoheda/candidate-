import { useState, useRef, useEffect } from "react";
import { FaRobot, FaPaperPlane, FaTimes, FaArrowLeft, FaComments } from "react-icons/fa";

const BOT_NAME = import.meta.env.VITE_CHATBOT_NAME || "One Step B Assistant";
const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || "support@onestepb.com";

const PREDEFINED_QA = [
  { question: "How do I create a profile?", answer: "Go to the 'Register' page, select 'Candidate', and follow the steps to build your professional profile." },
  { question: "How to apply for jobs?", answer: "Once logged in, search for jobs on the job board and click the 'Apply' button on any job listing." },
  { question: "Can I edit my resume?", answer: "Yes, you can use our built-in Resume Builder in your dashboard to update and download your CV." },
  { question: "How to contact support?", answer: `You can reach out to us at ${SUPPORT_EMAIL} or use the 'Contact Us' form.` },
  { question: "Are there free certifications?", answer: "Yes! We offer free professional certifications. Check the 'Certifications' section in your dashboard." },
];

const Chatbot = () => {
  // DISABLED - Component disabled but code preserved
  return null;

  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState('main'); // 'main' or 'chat'
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    const newMessages = [...messages, { type: 'user', text }];
    setMessages(newMessages);
    setInput('');
    setStep('chat');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "I'm sorry, I don't have an answer for that yet. Would you like to speak with an agent?";
      const found = PREDEFINED_QA.find(qa => text.toLowerCase().includes(qa.question.toLowerCase()) || qa.question.toLowerCase().includes(text.toLowerCase()));
      
      if (found) {
        botResponse = found.answer;
      }

      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
    }, 600);
  };

  const handleQuickQuestion = (qa) => {
    handleSend(qa.question);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-2 border-white/20 transition-all hover:scale-110 active:scale-95 group relative"
        >
          <FaComments size={24} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white w-[350px] h-[500px] rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-primary-600 p-4 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-3">
              {step === 'chat' && (
                <button onClick={() => setStep('main')} className="hover:bg-primary-500 p-1 rounded transition-colors">
                  <FaArrowLeft size={16} />
                </button>
              )}
              <div className="p-2 bg-white/20 rounded-lg">
                <FaRobot size={20} />
              </div>
              <div>
                <p className="font-bold text-sm">{BOT_NAME}</p>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  <p className="text-[10px] text-primary-100 font-medium">Always Online</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-primary-500 p-2 rounded-full transition-colors text-white/80 hover:text-white">
              <FaTimes size={18} />
            </button>
          </div>

          {/* Messages / Options Area */}
          <div className="flex-grow overflow-y-auto p-4 bg-gray-50/50 space-y-4">
            {step === 'main' ? (
              <div className="space-y-6 pt-2">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <p className="text-sm font-bold text-gray-800 mb-3">Frequently Asked Questions</p>
                  <div className="space-y-2">
                    {PREDEFINED_QA.map((qa, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickQuestion(qa)}
                        className="w-full text-left text-xs bg-gray-50 hover:bg-primary-50 hover:text-primary-700 p-2.5 rounded-lg border border-gray-100 transition-all font-medium text-gray-600 block"
                      >
                        {qa.question}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="text-center">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Or type your query below</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${
                      msg.type === 'user' 
                        ? 'bg-primary-600 text-white rounded-tr-none font-medium' 
                        : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none leading-relaxed'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-grow bg-transparent border-none outline-none px-2 text-sm text-gray-800"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors shadow-md shadow-primary-500/20"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
