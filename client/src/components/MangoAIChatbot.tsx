import { useState, useRef, useEffect } from 'react';
import { Send, X, MessageCircle } from 'lucide-react';

/**
 * MangoAI Chatbot - MangoTech
 * Assistente IA inteligente com design glassmorphism moderno
 * Design: Vidro translúcido com efeitos blur e gradientes elegantes
 */

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// Lógica da MangoIA
const mangoAI = {
  nome: 'MangoIA',
  
  // Identificar hora do dia para saudação
  obterSaudacaoInicial(): string {
    const hora = new Date().getHours();
    if (hora < 12) return 'Bom dia! 👋 Como posso te ajudar?';
    if (hora < 18) return 'Boa tarde! 👋 Como posso te ajudar?';
    return 'Boa noite! 👋 Como posso te ajudar?';
  },

  // Processar mensagem e gerar resposta inteligente
  processarMensagem(msg: string): string {
    const input = msg.toLowerCase().trim();

    // ========== SAUDAÇÕES COM HORÁRIO ==========
    if (input === 'bom dia' || input === 'bom-dia') {
      return 'Bom dia! 👋 Como posso te ajudar?';
    }
    if (input === 'boa tarde' || input === 'boa-tarde') {
      return 'Boa tarde! 👋 Como posso te ajudar?';
    }
    if (input === 'boa noite' || input === 'boa-noite') {
      return 'Boa noite! 👋 Como posso te ajudar?';
    }

    // ========== SAUDAÇÕES GERAIS ==========
    if (
      input === 'olá' ||
      input === 'oi' ||
      input === 'oii' ||
      input === 'oie' ||
      input === 'eai' ||
      input === 'como vai' ||
      input === 'como você vai' ||
      input === 'e aí'
    ) {
      return 'Olá! Como posso te ajudar? 😊';
    }

    // ========== INTERESSE EM SITES ==========
    if (
      input.includes('site') ||
      input.includes('vcs fazem site') ||
      input.includes('vocês fazem site') ||
      input.includes('fazem site') ||
      input.includes('criar site') ||
      input.includes('desenvolver site')
    ) {
      return 'Fazemos sim! 🎨 Desenvolvemos sites personalizados e profissionais para empresas. Quer me contar o que você precisa?';
    }

    // ========== INTERESSE EM APPS ==========
    if (
      input.includes('app') ||
      input.includes('aplicativo') ||
      input.includes('desenvolver app') ||
      input.includes('criar app') ||
      input.includes('mobile')
    ) {
      return 'Ótimo! 📱 Desenvolvemos aplicativos mobile e web personalizados. Qual tipo de app você está pensando?';
    }

    // ========== INTERESSE EM AUTOMAÇÃO ==========
    if (
      input.includes('automação') ||
      input.includes('automacao') ||
      input.includes('automação de processos') ||
      input.includes('automatizar')
    ) {
      return 'Excelente! 🤖 Fazemos automação de processos para otimizar sua empresa. Qual processo você gostaria de automatizar?';
    }

    // ========== INTERESSE EM BANCO DE DADOS ==========
    if (
      input.includes('banco de dados') ||
      input.includes('banco dados') ||
      input.includes('integração') ||
      input.includes('integracao') ||
      input.includes('integrar') ||
      input.includes('sistema')
    ) {
      return 'Perfeito! 🗄️ Fazemos integrações com bancos de dados e sistemas. Qual tipo de integração você precisa?';
    }

    // ========== INTERESSE EM INFRAESTRUTURA ==========
    if (
      input.includes('rede') ||
      input.includes('infraestrutura') ||
      input.includes('infraestrutura') ||
      input.includes('servidor') ||
      input.includes('cloud') ||
      input.includes('nuvem')
    ) {
      return 'Ótimo! 🌐 Oferecemos soluções de infraestrutura de redes e servidores. Qual é sua necessidade?';
    }

    // ========== ORÇAMENTO ==========
    if (
      input.includes('quanto custa') ||
      input.includes('qual o valor') ||
      input.includes('preço') ||
      input.includes('preco') ||
      input.includes('orçamento') ||
      input.includes('orcamento') ||
      input.includes('valor') ||
      input.includes('tabela de preço') ||
      input.includes('quanto é')
    ) {
      return 'Ótima pergunta! 💰 O valor depende do tipo e complexidade do projeto. Que tal você me contar mais sobre o que precisa? Assim posso te dar uma estimativa melhor! Ou use nossa calculadora de orçamento acima.';
    }

    // ========== CONTATO ==========
    if (
      input.includes('contato') ||
      input.includes('falar com alguém') ||
      input.includes('falar com alguem') ||
      input.includes('suporte') ||
      input.includes('equipe') ||
      input.includes('whatsapp') ||
      input.includes('email')
    ) {
      return 'Claro! 📞 Você pode entrar em contato conosco pelo WhatsApp (botão flutuante) ou enviar um email para mangotechcontact@gmail.com. Prefere falar com alguém agora?';
    }

    // ========== DÚVIDAS GERAIS ==========
    if (
      input.includes('dúvida') ||
      input.includes('duvida') ||
      input.includes('como funciona') ||
      input.includes('como é o processo') ||
      input.includes('como e o processo') ||
      input.includes('qual é o processo')
    ) {
      return 'Claro! 🤔 Estou aqui para ajudar. Qual é sua dúvida específica?';
    }

    // ========== AGRADECIMENTO ==========
    if (
      input.includes('obrigado') ||
      input.includes('valeu') ||
      input.includes('thanks') ||
      input.includes('brigado') ||
      input.includes('muito obrigado') ||
      input.includes('obrigada')
    ) {
      return 'De nada! 😊 Fico feliz em ajudar. Tem mais alguma dúvida?';
    }

    // ========== SOBRE A EMPRESA ==========
    if (
      input.includes('quem é') ||
      input.includes('quem e') ||
      input.includes('sobre vocês') ||
      input.includes('sobre vcs') ||
      input.includes('sobre a mangotech') ||
      input.includes('quem são vocês')
    ) {
      return 'Somos a MangoTech! 🥭 Uma empresa de tecnologia especializada em criar soluções inovadoras como sites, apps, automação e infraestrutura. Quer saber mais sobre algum serviço específico?';
    }

    // ========== RESPOSTA PADRÃO ==========
    return 'Entendi! 😊 Posso verificar isso pra você ou te conectar com alguém da equipe. Qual é sua necessidade específica?';
  },
};

export default function MangoAIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: mangoAI.obterSaudacaoInicial(),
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

    // Adicionar mensagem do usuário
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simular delay de resposta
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
      {/* Chat Button - Glassmorphism Style */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full shadow-2xl shadow-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/60 hover:scale-110 transition-all duration-300 flex items-center justify-center backdrop-blur-xl border border-orange-400/30"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window - Glassmorphism Design */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-40 w-full sm:w-72 md:w-80 max-w-[calc(100vw-2rem)] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 h-64 sm:h-72 md:h-80 backdrop-blur-2xl bg-white/10 dark:bg-slate-900/20 border border-white/20 dark:border-white/10">
        
          {/* Header - Gradient Glass */}
          <div className="bg-gradient-to-r from-orange-500/90 to-red-500/90 backdrop-blur-xl text-white p-4 flex items-center justify-between border-b border-white/20">
            <div>
              <h3 className="font-bold text-lg">{mangoAI.nome}</h3>
              <p className="text-sm text-orange-100">Sempre pronta para ajudar 🥭</p>
            </div>
          </div>

          {/* Messages - Glass Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-white/5 to-transparent dark:from-slate-900/10 dark:to-transparent">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl backdrop-blur-md ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-br-none shadow-lg shadow-orange-500/30 border border-orange-400/30'
                      : 'bg-white/20 dark:bg-white/10 text-gray-900 dark:text-white rounded-bl-none shadow-lg shadow-black/10 border border-white/30 dark:border-white/10'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/20 dark:bg-white/10 px-4 py-2 rounded-2xl rounded-bl-none shadow-lg border border-white/30 dark:border-white/10 backdrop-blur-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input - Glass Style */}
          <form onSubmit={handleSendMessage} className="border-t border-white/20 p-4 bg-white/5 dark:bg-slate-900/10 backdrop-blur-xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 bg-white/30 dark:bg-white/10 border border-white/30 dark:border-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:text-white text-gray-900 placeholder-gray-600 dark:placeholder-gray-400 text-sm backdrop-blur-md transition-all"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-400 disabled:to-gray-400 text-white p-2 rounded-full transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 disabled:shadow-none backdrop-blur-md border border-orange-400/30"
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
