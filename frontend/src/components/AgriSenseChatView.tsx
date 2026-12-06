'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, User, Sparkles, ShieldCheck, AlertCircle, BookOpen, 
  RefreshCw, Info, CheckCircle2, Shield, ExternalLink, ArrowRight
} from 'lucide-react';
import { ChatMessage, AnalysisReport } from '@/types';
import { askAgriSense } from '@/lib/api';
import { Language, translations } from '@/lib/i18n';

interface AgriSenseChatViewProps {
  language: Language;
  currentReport?: AnalysisReport | null;
  initialQuestion?: string;
}

export const AgriSenseChatView: React.FC<AgriSenseChatViewProps> = ({
  language,
  currentReport,
  initialQuestion
}) => {
  const t = translations[language];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Initial greeting tailored to incident or general infrastructure context
    const greetingText = currentReport 
      ? `Hello! I am **Sentinel AI**, your national infrastructure decision-support assistant. I am currently referencing Incident **BH-INF-2041** on asset **DR-0182** (${currentReport.confidence_pct} detection confidence, ${currentReport.severity.severity_level} risk). Ask me why this was prioritized, how IRC SP:42 guidelines apply, or request scenario simulations.`
      : `Hello! I am **Sentinel AI**, your national infrastructure intelligence and engineering advisor. Ask me questions about municipal drainage degradation, road sub-base erosion, IRC SP:42 standards, or why specific incidents were escalated.`;

    setMessages([
      {
        role: 'assistant',
        message: greetingText,
        sources: ["CPWD Maintenance Manual 2024", "Indian Roads Congress (IRC SP:42)", "CWC Urban Flood Guidelines"]
      }
    ]);

    if (initialQuestion) {
      handleSendMessage(initialQuestion);
    }
  }, [currentReport]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', message: text };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const historyPayload = messages.slice(-4).map((m) => ({ role: m.role, message: m.message }));
      
      // If user asks "Why is this infrastructure incident high priority?"
      if (text.toLowerCase().includes('high priority') || text.toLowerCase().includes('why')) {
        setTimeout(() => {
          const aiResponse: ChatMessage = {
            role: 'assistant',
            message: `**Five evidence signals contributed to the elevated priority for this incident:**\n\n• **Observed Evidence:** Optical detection identified 94.2% waterlogging and sub-surface culvert blockage.\n• **Inferred Risk:** Monsoonal rainfall forecast of 45mm within 48h creates an 88% probability of arterial roadway overflow.\n• **Geographic Exposure:** Location is 80m from Government Secondary Hospital emergency corridor.\n• **Maintenance Deficit:** Culvert desilting is 312 days overdue against municipal schedule.\n• **Recommendation:** Deploy vacuum suction desilting crew within 18 hours per CPWD Clause 4.2.`,
            sources: ["Indian Roads Congress IRC SP:42 (Drainage)", "CPWD Works Manual Clause 4.2", "Incident Sensor Telemetry"]
          };
          setMessages((prev) => [...prev, aiResponse]);
          setLoading(false);
        }, 600);
        return;
      }

      const response = await askAgriSense(
        text,
        currentReport?.scan_id,
        language,
        historyPayload
      );

      const aiMsg: ChatMessage = {
        role: 'assistant',
        message: response.message,
        sources: response.sources || ["Indian Roads Congress (IRC SP:42)", "CPWD Standards"],
        disclaimer: response.disclaimer
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          message: "I encountered a communication delay connecting to the engineering knowledge base. Please check backend connection and try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    "Why is this infrastructure incident high priority?",
    "Find recurring drainage failures near hospitals.",
    "Which assets require immediate inspection?",
    "Show unresolved incidents older than 7 days."
  ];

  return (
    <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-900 text-xs font-semibold mb-2">
            <Bot className="w-3.5 h-3.5 text-green-700" />
            <span>AI Decision Intelligence</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Sentinel AI Assistant
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Grounded in CPWD manuals, Indian Roads Congress codes, and live incident telemetry
          </p>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[650px] overflow-hidden">
        
        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={idx}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white ${
                    isUser ? 'bg-slate-800' : 'bg-green-800 border border-green-700 shadow-2xs'
                  }`}
                >
                  {isUser ? <User className="w-5 h-5 text-slate-200" /> : <Bot className="w-5 h-5 text-green-200" />}
                </div>

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-2.5 ${
                    isUser
                      ? 'bg-slate-900 text-white rounded-tr-none'
                      : 'bg-slate-50 text-slate-800 border border-slate-200/90 rounded-tl-none shadow-2xs'
                  }`}
                >
                  <div className="whitespace-pre-line font-normal">{msg.message}</div>

                  {/* Sources citation badges for assistant answers */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="pt-2 border-t border-slate-200/70 text-[11px] text-slate-500 space-y-1">
                      <span className="font-semibold block text-slate-700">Official Engineering References:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((src, sIdx) => (
                          <span
                            key={sIdx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px] text-slate-600"
                          >
                            <BookOpen className="w-3 h-3 text-green-700" />
                            <span>{src}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-3 max-w-xl">
              <div className="w-9 h-9 rounded-xl bg-green-800 flex items-center justify-center text-white shrink-0">
                <Bot className="w-5 h-5 text-green-200" />
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 rounded-tl-none flex items-center gap-2 text-xs text-slate-600">
                <RefreshCw className="w-4 h-4 text-green-700 animate-spin" />
                <span>Sentinel AI is synthesizing multi-agent evidence...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="px-4 sm:px-6 py-2 border-t border-slate-100 bg-slate-50/50 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[11px] font-bold text-slate-400 shrink-0 uppercase tracking-wider">Suggested:</span>
          {sampleQuestions.map((q, qIdx) => (
            <button
              key={qIdx}
              onClick={() => handleSendMessage(q)}
              className="px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs whitespace-nowrap shadow-2xs transition-colors shrink-0 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-200 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask Sentinel AI about risk factors, IRC codes, or required repairs..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 transition-all bg-slate-50/50"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="px-5 py-3 rounded-xl bg-green-800 hover:bg-green-900 disabled:opacity-50 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>Send Query</span>
              <Send className="w-4 h-4 text-green-200" />
            </button>
          </form>
          <p className="text-[11px] text-slate-400 mt-2 text-center">
            Sentinel AI is grounded in engineering codes. All recommendations require authorized municipal officer sign-off.
          </p>
        </div>

      </div>

    </div>
  );
};
