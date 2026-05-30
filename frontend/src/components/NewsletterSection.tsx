import { motion } from "framer-motion";
import { useState } from "react";
import { Send } from "lucide-react";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 border-[40px] border-safari-green/[0.03] rounded-full" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] border border-safari-gold/[0.1] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-white/10 shadow-2xl rounded-[40px] p-10 md:p-16 mirror-shine relative overflow-hidden group"
        >
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-safari-green via-safari-gold to-safari-green opacity-40" />

          <h2 className="font-display font-black text-4xl md:text-5xl text-primary mb-6 uppercase tracking-tight">
            Stay Connected <br /><span className="text-safari-gold italic normal-case font-medium">with the Wild</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto font-medium">
            Join our exclusive community to receive the latest conservation updates and photographic safari highlights.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-safari-green/10 py-6 rounded-2xl border border-safari-green/20"
            >
              <p className="text-primary font-black text-xl flex items-center justify-center gap-3">
                <Send className="w-6 h-6" /> THANK YOU FOR JOINING!
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-8 py-4 rounded-2xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
              />
              <button
                type="submit"
                className="px-10 py-4 rounded-2xl gold-gradient text-primary-foreground font-black uppercase tracking-widest text-xs shadow-xl hover:scale-105 active:scale-95 transition-all mirror-shine"
              >
                Join Now
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
