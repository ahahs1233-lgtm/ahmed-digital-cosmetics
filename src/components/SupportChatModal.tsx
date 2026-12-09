import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCheck, Send, X } from 'lucide-react';
import { TealLogoCircle } from './BrandMark';

interface ChatMessage {
  id: string;
  sender: 'support' | 'user';
  text: string;
  time: string;
}

interface SupportChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_QUESTIONS = [
  'كم مدة التوصيل داخل العراق؟',
  'هل العطور والمنتجات أصلية؟',
  'ما هي عروض بدائل جيفار؟',
  'كيف أجمع وأستخدم النقاط؟',
];

function getAutoReply(question: string): string {
  if (question.includes('توصيل') || question.includes('مدة')) {
    return 'التوصيل داخل بغداد خلال 24 ساعة، ولباقي محافظات العراق خلال 24 إلى 48 ساعة، والدفع نقداً عند الاستلام.';
  }
  if (question.includes('أصلية') || question.includes('اصلي')) {
    return 'نعم بالتأكيد! جميع العطور ومنتجات العناية والمكياج في كوزمتك خالد أصلية 100% ومضمونة من الوكلاء الرسميين.';
  }
  if (question.includes('جيفار')) {
    return 'تتوفر لدينا أحدث بدائل العطور العالمية من جيفار بأسعار تبدأ من 24,500 د.ع وثبات ممتاز يدوم طوال اليوم.';
  }
  if (question.includes('نقاط') || question.includes('المحفظة')) {
    return 'مع كل طلب تكسب نقاط ولاء تضاف تلقائياً إلى محفظتك، ويمكنك استبدالها بخصومات نقدية على طلباتك القادمة.';
  }
  return 'أهلاً بكِ في خدمة عملاء كوزمتك خالد! تم استلام رسالتك وسيقوم فريقنا بالرد عليك فوراً، كما يمكنك تصفح الأقسام والطلب مباشرة.';
}

export const SupportChatModal: React.FC<SupportChatModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'support',
      text: 'مرحباً بكِ في كوزمتك خالد للعطور والكوزماتك! كيف يمكننا مساعدتك اليوم؟',
      time: 'الآن',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: 'الآن',
    };
    const replyMsg: ChatMessage = {
      id: `s-${Date.now() + 1}`,
      sender: 'support',
      text: getAutoReply(trimmed),
      time: 'الآن',
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="دعم عملاء كوزمتك خالد"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-[480px] h-[82vh] sm:h-[600px] bg-[#E8F4F5] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* WhatsApp-style Deep Teal Header */}
            <div className="bg-[#0F5257] text-white px-4 py-3 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <TealLogoCircle size="sm" />
                <div>
                  <h2 className="text-sm font-extrabold">خدمة عملاء كوزمتك خالد</h2>
                  <p className="text-[11px] text-[#4FD1D9] font-semibold">
                    متصل الآن · رد فوري
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق المحادثة"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#D7F7F9] text-[#0F5257] rounded-tr-sm'
                        : 'bg-white text-[#0F5257] rounded-tl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-[#4E7478]">
                      <span>{msg.time}</span>
                      {msg.sender === 'user' && (
                        <CheckCheck className="w-3.5 h-3.5 text-[#4FD1D9]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Reply Suggestions */}
            <div className="px-3 py-2 bg-[#F2FBFC] border-t border-[#0F5257]/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-[#4FD1D9]/40 text-[11px] font-bold text-[#0F5257] hover:bg-[#4FD1D9] hover:text-white transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 bg-white border-t border-[#0F5257]/10 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اكتب رسالتك هنا..."
                aria-label="اكتب رسالتك"
                className="flex-1 h-10 px-4 rounded-full bg-[#F2FBFC] border border-[#0F5257]/12 text-xs sm:text-sm text-[#0F5257] focus:outline-none focus:border-[#4FD1D9]"
              />
              <button
                type="submit"
                aria-label="إرسال"
                className="w-10 h-10 rounded-full bg-[#4FD1D9] hover:bg-[#33B6BE] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
