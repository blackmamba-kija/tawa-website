import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Command, Search, Globe, Shield, HelpCircle, Loader2 } from 'lucide-react';
import chatbotKnowledge from '../data/chatbot-knowledge.json';
import { destinations } from '../data/destinations';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Initialize AI Engines
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

interface Message {
    role: 'user' | 'assistant';
    content: string;
    isExternal?: boolean;
}

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: "Jambo! I am your official **TAWA AI Assistant**. I've been trained on our game reserves, conservation programs, and tourism services. **Ask me anything** about Tanzanian wildlife or your next adventure!"
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [thinkingStep, setThinkingStep] = useState<string>('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, thinkingStep]);

    const info = chatbotKnowledge.system_info;

    // Thinking simulation steps
    const simulateThinking = async () => {
        const steps = [
            "Analyzing query intent...",
            "Consulting TAWA knowledge base...",
            "Synthesizing official response...",
            "Verifying conservation data..."
        ];
        
        setIsTyping(true);
        for (const step of steps) {
            setThinkingStep(step);
            await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
        }
        setThinkingStep('');
    };

    const generateResponse = async (query: string): Promise<Message> => {
        const q = query.toLowerCase();

        // 1. Basic Greetings & Identity
        if (q.includes('hello') || q.includes('hi ') || q === 'hi' || q.includes('jambo') || q.includes('who are you')) {
            return { role: 'assistant', content: "Jambo! I am your official **TAWA Support Assistant**. I am here to provide accurate information about our game reserves, conservation programs, tourism services, and institutional background. How can I help you today?" };
        }

        // 2. Mission, Vision, History (About Us / Home)
        if (q.includes('mission') || q.includes('vision') || q.includes('goal') || q.includes('history') || q.includes('about') || q.includes('who is tawa') || q.includes('established')) {
            return { 
                role: 'assistant', 
                content: `**About TAWA:**\n\n${info.history}\n\n**Our Mission:**\n${info.mission}\n\n**Our Vision:**\n${info.vision}` 
            };
        }

        // 3. Contact & Reach
        if (q.includes('contact') || q.includes('address') || q.includes('phone') || q.includes('email') || q.includes('morogoro') || q.includes('location') || q.includes('reach') || q.includes('get to')) {
            const hq = `🏢 **Headquarters:** ${info.contact.headquarters}\n📍 **Address:** ${info.contact.address}\n📞 **Phone:** ${info.contact.phone}\n📧 **Email:** ${info.contact.email}`;
            
            const reachMatched = info.how_to_reach.find(r => q.includes(r.destination.toLowerCase()));
            if (reachMatched) {
                return { role: 'assistant', content: `📍 **How to reach ${reachMatched.destination}:**\n\n${reachMatched.directions}\n\n${hq}` };
            }

            return { 
                role: 'assistant', 
                content: `${hq}\n\n**Official Website:** [www.tawa.go.tz](https://www.tawa.go.tz)\n\n**Social Media:**\n- Instagram: [${info.contact.social.instagram}](https://instagram.com/tawa_tanzania)\n- Twitter: [${info.contact.social.twitter}](https://twitter.com/tawatanzania)` 
            };
        }

        // 4. Game Reserves & Destinations (Comprehensive Feed)
        const destMatched = destinations.find(d => q.includes(d.name.toLowerCase()) || q.includes(d.id.toLowerCase()));
        if (destMatched) {
            const toursList = destMatched.tours ? destMatched.tours.map(t => `- ${t}`).join('\n') : "Available upon request at the gate.";
            const attractionsList = destMatched.attractions.map(a => `- ${a}`).join('\n');
            
            return { 
                role: 'assistant', 
                content: `### ${destMatched.name}\n*${destMatched.highlight}*\n\n**Category:** ${destMatched.category} | **Total Area:** ${destMatched.area}\n\n**Official Overview:**\n${destMatched.description}\n\n**Deep Intelligence:**\n${destMatched.aboutContent || "No further historical data available."}\n\n**Key Attractions:**\n${attractionsList}\n\n**Official Tours & Activities:**\n${toursList}` 
            };
        }

        // 5. AI GENERATED RESPONSE FALLBACK (Gemini integration)
        if (genAI && (q.length > 10 || q.includes('ask') || q.includes('ai') || q.includes('intelligence'))) {
            try {
                setThinkingStep("Consulting Gemini AI...");
                const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
                
                // Construct context from knowledge base
                const context = `
                You are the official TAWA (Tanzania Wildlife Management Authority) Assistant.
                Institution Info: ${info.history}
                Mission: ${info.mission}
                Zonal Offices: ${info.zonal_offices.map(z => z.name).join(', ')}
                Major Reserves: Selous, Rungwa, Moyowosi, etc.
                
                Base your answers on conservation, wildlife, and TAWA's mandate. 
                If you don't know, refer them to info@tawa.go.tz.
                Keep responses professional and helpful.
                `;

                const result = await model.generateContent(`${context}\n\nUser Question: ${query}`);
                const response = await result.response;
                const text = response.text();
                
                return { role: 'assistant', content: text, isExternal: true };
            } catch (error) {
                console.error("Gemini Error:", error);
                // Continue to local knowledge if AI fails
            }
        }

        // 6. Conservation
        if (q.includes('conservation') || q.includes('protect') || q.includes('poach') || q.includes('wildlife health')) {
            const programs = info.conservation.programs.map(p => `\n- ${p}`).join('');
            return { role: 'assistant', content: `**Conservation Focus:** ${info.conservation.focus}\n\n**Our Major Programs:**${programs}` };
        }

        // 7. Tourism & Booking
        if (q.includes('tourism') || q.includes('visit') || q.includes('tour') || q.includes('book') || q.includes('activity')) {
            const services = info.services.map(s => `\n- **${s.name}**: ${s.detail}`).join('');
            return { role: 'assistant', content: `**Tourism Highlights:** ${info.tourism.highlights}\n\n**Our Services:**${services}\n\n**How to Book:** ${info.tourism.booking}` };
        }

        // 8. Investment
        if (q.includes('invest') || q.includes('business') || q.includes('opportunity') || q.includes('tent') || q.includes('joint venture')) {
            const opps = info.investments.opportunities.map(o => `\n- ${o}`).join('');
            return { role: 'assistant', content: `**Investment Opportunities:**${opps}\n\n**Process:** ${info.investments.process}` };
        }

        // 9. E-Services & Permits
        if (q.includes('e-service') || q.includes('online') || q.includes('portal') || q.includes('permit') || q.includes('license')) {
            return { role: 'assistant', content: `**Official TAWA/MNRT Portal:** [${info.e_services.portal}](${info.e_services.portal})\n\n**Usage:** ${info.e_services.usage}` };
        }

        // 10. Stats
        if (q.includes('how many') || q.includes('stat') || q.includes('count') || q.includes('area size')) {
            return { 
                role: 'assistant', 
                content: `**TAWA Key Statistics:**\n\n- **Managed Areas:** Over ${info.statistics.total_area}\n- **Reserves:** ${info.statistics.game_reserves_count} major game reserves\n- **Species:** ${info.statistics.wildlife_species}\n- **Visitors:** ${info.statistics.annual_visitors} per year` 
            };
        }

        // 11. FAQ Match
        const faqMatched = info.faqs.find(f => q.includes(f.question.toLowerCase()));
        if (faqMatched) {
            return { role: 'assistant', content: `**Q: ${faqMatched.question}**\n\n**A:** ${faqMatched.answer}` };
        }

        // Final Fallback
        return { 
            role: 'assistant', 
            content: "I'm not entirely sure about that specific detail. Based on my records, for official guidance, please contact our Conservation Commissioner's office in Morogoro:\n\n📞 **Phone:** +255 23 293 4204\n📧 **Email:** cc@tawa.go.tz" 
        };
    };

    const handleSend = async (text?: string) => {
        const queryText = text || input;
        if (!queryText.trim()) return;

        const userMsg: Message = { role: 'user', content: queryText };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        
        await simulateThinking();
        
        const responseMsg = await generateResponse(queryText);
        setMessages(prev => [...prev, responseMsg]);
        setIsTyping(false);
    };

    const QuickActions = () => (
        <div className="flex flex-wrap gap-2 mt-4">
            {['Ask Gemini AI', 'Reserve Info', 'Conservation', 'Tourism', 'Investments', 'Contact'].map((action) => (
                <button
                    key={action}
                    onClick={() => handleSend(action)}
                    className="text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full border border-primary/20 bg-muted hover:bg-primary-foreground hover:text-primary hover:border-primary transition-all text-muted-foreground"
                >
                    {action}
                </button>
            ))}
        </div>
    );

    return (
        <div className="fixed bottom-6 right-6 z-[9999]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
                        className="mb-4 bg-background border border-white/20 rounded-[32px] shadow-[0_32px_128px_rgba(0,0,0,0.4)] w-[420px] max-w-[92vw] h-[650px] overflow-hidden flex flex-col ring-1 ring-black/5"
                    >
                        {/* Header */}
                        <div className="p-6 bg-[#1a2e1a] text-white flex items-center justify-between relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent pointer-events-none" />
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-14 h-14 rounded-full bg-white flex-shrink-0 relative shadow-2xl flex items-center justify-center p-2.5">
                                     <img
                                         src="/tawa_logo_transparent.png"
                                         alt="TAWA Official Logo"
                                         className="w-full h-full object-contain filter brightness-100"
                                     />
                                     <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 border-2 border-[#1a2e1a] rounded-full" />
                                 </div>
                                <div>
                                    <h3 className="font-extrabold uppercase tracking-tight text-lg leading-tight">TAWA Assistant</h3>
                                    <div className="flex items-center gap-1.5 opacity-70">
                                        <span className="text-[10px] uppercase font-black tracking-widest font-montserrat">Artificial Intelligence</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-all">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                            {messages.map((message, index) => (
                                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${message.role === 'user' ? 'bg-[#4a7231] text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}`}>
                                        <div className={`text-sm leading-relaxed prose prose-sm max-w-none 
                                            ${message.role === 'user' ? 'prose-invert' : 'prose-slate'}`}>
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {message.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            
                            {isTyping && (
                                <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-left-2 transition-all duration-300">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center animate-pulse">
                                            <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
                                        </div>
                                        <div className="bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-[#4a7231]">
                                                {thinkingStep || "Thinking..."}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="ml-4 h-0.5 w-1/3 bg-slate-200 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-[#4a7231]"
                                            animate={{ x: [-100, 100] }}
                                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                        />
                                    </div>
                                </div>
                            )}
                            {messages.length < 3 && !isTyping && <QuickActions />}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Footer */}
                        <div className="p-6 bg-white border-t border-slate-100 shadow-up">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your question..."
                                    className="w-full bg-slate-50 border border-slate-200 p-4 pr-14 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-[#4a7231] transition-all"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isTyping}
                                    className="absolute right-2 top-2 bottom-2 w-10 h-10 bg-[#4a7231] text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg disabled:opacity-50"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-[9px] text-center mt-3 text-slate-400 uppercase tracking-tighter">
                                TAWA Official Virtual Assistant (Offline Mode Optimized)
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex flex-col items-center gap-2">
                <motion.button
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 rounded-full shadow-2xl relative overflow-hidden bg-white border-4 border-[#4a7231] flex items-center justify-center group"
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div
                                key="close"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                className="w-full h-full bg-[#4a7231] flex items-center justify-center"
                            >
                                <X className="w-8 h-8 text-white" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="bot"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                className="w-full h-full p-2.5"
                            >
                                <img
                                    src="/tawa_logo_transparent.png"
                                    alt="TAWA Official Logo"
                                    className="w-full h-full object-contain filter drop-shadow-md"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
                <div className="bg-[#4a7231] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                    Ask Me
                </div>
            </div>
        </div>
    );
};

export default Chatbot;
