import { useState, useRef, useEffect } from 'react';
import { Send, X, MessageCircle } from 'lucide-react';

/**
 * MangoAI Chatbot - MangoTech
 * Interactive AI assistant with dark theme
 * Design: Glassmorphism with gradient accents
 */

const mangoAI = {
  nome: 'MangoAI',
  saudacao: 'Olá, sou o MangoAI, como posso ajudar?',

  processarMensagem(msg: string): string {
    const input = msg.toLowerCase().trim();

    // Budget keywords
    const keywordsOrcamento = ['orcamento', 'orçamento', 'preço', 'valor', 'cotacao', 'cotação'];
    if (keywordsOrcamento.some(key => input.includes(key))) {
      return 'Para gerar um orçamento preciso, você pode usar nossa calculadora acima ou me informar seu E-mail/WhatsApp que nossa equipe entrará em contato.';
    }

    // Tech context filter
    const termosTech = ['nuvem', 'cloud', 'banco', 'dados', 'rede', 'site', 'sistema', 'infra'];
    const ehTech = termosTech.some(t => input.includes(t));

    if (!ehTech && input.length > 15) {
      return 'Isso é bem específico, quer que eu te direcione para o nosso WhatsApp (21) 99446-7021?';
    }

    return 'Oferecemos serviços de Cloud, Redes, Gestão de Dados e Dev Web. Qual dessas áreas sua empresa precisa modernizar?';
  },
};

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function MangoAIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: mangoAI.saudacao,
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: mangoAI.processarMensagem(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-primary to-accent text-white rounded-full shadow-lg shadow-primary/50 hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-full max-w-sm glass-card rounded-2xl border-border overflow-hidden flex flex-col h-96 md:h-[500px] animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-accent text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">{mangoAI.nome}</h3>
              <p className="text-xs opacity-80">Sempre online para ajudar</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-primary to-accent text-white rounded-br-none'
                      : 'glass-card text-foreground rounded-bl-none border-border'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="glass-card px-4 py-2 rounded-lg rounded-bl-none border-border">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="border-t border-border p-4 bg-background/50 backdrop-blur">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 glass-card border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary text-sm"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-gradient-to-r from-primary to-accent text-white p-2 rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
