import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, Plus, X, Send, CheckCircle2, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api";
import CaptchaWidget from "./CaptchaWidget";

interface TestimonialItem {
  id: number;
  name: string;
  country?: string | null;
  content: string;
  rating: number;
  created_at?: string;
  status?: string;
}

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Bot verification CAPTCHA state
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | undefined>(undefined);
  const [captchaError, setCaptchaError] = useState(false);
  const [captchaResetTrigger, setCaptchaResetTrigger] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    content: "",
    rating: 5
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await api.getTestimonials();
      setTestimonials(res.data);
    } catch (err) {
      console.error("Error fetching testimonials:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    if (formLoading) return;
    setIsModalOpen(false);
    setCaptchaError(false);
    setCaptchaVerified(false);
    setCaptchaToken(undefined);
    setCaptchaResetTrigger((prev) => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Reject automated spam bots filling the hidden honeypot field
    if (honeypot) {
      console.warn("Spam attempt rejected.");
      return;
    }

    // Verify user is not a robot before submitting
    if (!captchaVerified) {
      setCaptchaError(true);
      return;
    }

    setFormLoading(true);
    setCaptchaError(false);
    try {
      await api.submitTestimonial({
        ...formData,
        captcha_token: captchaToken,
        website_trap: honeypot,
      });
      setSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setSuccess(false);
        setFormData({ name: "", country: "", content: "", rating: 5 });
        setCaptchaVerified(false);
        setCaptchaToken(undefined);
        setCaptchaResetTrigger((prev) => prev + 1);
      }, 3000);
    } catch (err) {
      alert("Error submitting testimonial. Please try again.");
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-safari-gold/5 blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="text-safari-gold font-black text-xs uppercase tracking-[0.3em] block mb-4 italic">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat leading-tight">
              What <span className="text-safari-gold italic">Visitors</span> Say
            </h2>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-3 px-8 py-4 bg-primary text-white font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-black transition-all shadow-xl group"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            Leave a Comment & Experience
          </motion.button>
        </div>

        {loading ? (
          <div className="text-center py-20 uppercase font-black tracking-widest text-muted-foreground animate-pulse">Loading feedback...</div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-20 bg-card/50 rounded-[3rem] border border-dashed border-white/10">
             <Quote className="w-12 h-12 text-safari-gold/20 mx-auto mb-4" />
             <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Be the first to share your journey with us.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
                whileHover={{ y: -6 }}
                className={`relative group flex flex-col rounded-[2.5rem] border transition-all duration-500 shadow-sm hover:shadow-2xl overflow-hidden
                  ${ i === 0
                    ? 'md:col-span-2 lg:col-span-1 bg-safari-gold/5 border-safari-gold/20 hover:border-safari-gold/40 p-10'
                    : 'bg-card border-white/5 hover:border-safari-gold/20 p-8'
                  }`
                }
              >
                {/* Decorative blur */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-safari-gold/5 blur-[60px] rounded-full pointer-events-none group-hover:bg-safari-gold/10 transition-colors" />

                {/* Quote icon */}
                <Quote className={`absolute top-7 right-7 transition-all duration-500
                  ${ i === 0 ? 'w-14 h-14 text-safari-gold/10 group-hover:text-safari-gold/20' : 'w-10 h-10 text-safari-gold/5 group-hover:text-safari-gold/10'}`}
                />

                {/* Stars */}
                <div className="flex gap-1 mb-6 relative z-10">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <motion.div key={j} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: i * 0.1 + j * 0.05 }} viewport={{ once: true }}>
                      <Star className={`${ i === 0 ? 'w-5 h-5' : 'w-4 h-4'} ${ j < t.rating ? 'fill-safari-gold text-safari-gold' : 'fill-white/5 text-white/5'}`} />
                    </motion.div>
                  ))}
                </div>

                {/* Content */}
                <p className={`text-foreground leading-relaxed italic font-medium mb-8 flex-1 relative z-10 line-clamp-5
                  ${ i === 0 ? 'text-xl' : 'text-base'}`}>
                  "{t.content}"
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between mt-auto relative z-10 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className={`rounded-2xl bg-safari-gold/10 flex items-center justify-center text-safari-gold font-black group-hover:bg-safari-gold group-hover:text-white transition-all
                      ${ i === 0 ? 'w-14 h-14 text-2xl' : 'w-10 h-10 text-lg'}`}>
                      {t.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-montserrat font-black text-foreground uppercase tracking-tight leading-none">{t.name}</h4>
                      <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest mt-1">{t.country || 'Explorer'}</p>
                    </div>
                  </div>
                  {t.created_at && (
                    <p className="text-[9px] text-muted-foreground/50 font-bold uppercase tracking-widest">
                      {new Date(t.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 15 }}
              className="w-full max-w-lg md:max-w-xl bg-card rounded-[2rem] sm:rounded-[2.5rem] border border-white/10 p-5 sm:p-7 md:p-8 relative z-10 shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-safari-gold/10 blur-[60px] pointer-events-none" />
              
              <button 
                type="button"
                onClick={handleCloseModal}
                className="absolute top-5 right-5 sm:top-6 sm:right-6 w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-20"
                disabled={formLoading}
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {success ? (
                <div className="text-center py-10 flex flex-col items-center">
                  <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-5 animate-bounce">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight mb-2">Message Received</h3>
                  <p className="text-muted-foreground font-medium text-xs sm:text-sm max-w-md">Thank you for sharing your journey. Our team will review and publish your feedback shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-4.5 overflow-y-auto pr-1 -mr-1">
                  {/* Invisible Honeypot field for bot protection */}
                  <input
                    type="text"
                    name="website_trap"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden opacity-0 pointer-events-none absolute -left-[9999px]"
                  />

                  <div className="pr-8">
                    <h3 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight leading-tight">
                      Give <span className="text-safari-gold">Feedback</span>
                    </h3>
                    <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mt-0.5">
                      Global Travel Journal
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Your Name</label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="e.g. John Smith"
                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:border-safari-gold focus:ring-0 transition-all font-medium text-xs sm:text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Your Country</label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => setFormData({...formData, country: e.target.value})}
                        placeholder="e.g. Germany"
                        className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:border-safari-gold focus:ring-0 transition-all font-medium text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Your Rating</label>
                    <div className="flex gap-2.5 px-4 py-2 sm:py-2.5 rounded-xl bg-white/5 border border-white/10 items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({...formData, rating: star})}
                          className="focus:outline-none transition-transform hover:scale-125 p-0.5"
                        >
                          <Star className={`w-5 h-5 ${star <= formData.rating ? 'fill-safari-gold text-safari-gold' : 'text-white/15'}`} />
                        </button>
                      ))}
                      <span className="text-[11px] font-bold text-safari-gold ml-2">
                        {formData.rating} / 5 Stars
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Your Experience</label>
                    <textarea
                      required
                      rows={3}
                      value={formData.content}
                      onChange={(e) => setFormData({...formData, content: e.target.value})}
                      placeholder="Tell the world about your safari..."
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:border-safari-gold focus:ring-0 transition-all font-medium resize-none text-xs sm:text-sm min-h-[75px]"
                    />
                  </div>

                  {/* CAPTCHA Robot Verification */}
                  <div className="space-y-1.5 pt-0.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1 flex items-center justify-between">
                      <span>Human Verification</span>
                      <span className="text-[9px] text-safari-gold font-bold">Required</span>
                    </label>
                    <CaptchaWidget
                      onVerify={(verified, token) => {
                        setCaptchaVerified(verified);
                        setCaptchaToken(token);
                        if (verified) setCaptchaError(false);
                      }}
                      hasError={captchaError}
                      resetTrigger={captchaResetTrigger}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className={`w-full py-4 sm:py-4.5 font-black uppercase tracking-widest text-xs rounded-xl sm:rounded-2xl flex items-center justify-center gap-2.5 transition-all shadow-xl ${
                      !captchaVerified
                        ? "bg-safari-gold/75 text-white/90 hover:bg-safari-gold"
                        : "bg-safari-gold text-white hover:bg-black"
                    } disabled:opacity-50`}
                  >
                    {formLoading ? (
                      "Submitting..."
                    ) : !captchaVerified ? (
                      <>
                        <Lock className="w-4 h-4 text-white/80" />
                        Verify Robot Check to Submit
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                        Send for Approval
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TestimonialsSection;
