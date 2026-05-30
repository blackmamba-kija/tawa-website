import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-[150px] md:pt-[250px]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tight mb-4">
            Contact <span className="text-safari-gold">Us</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            We are here to assist you. Reach out to the Tanzania Wildlife Management Authority with your inquiries, feedback, or concerns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="bg-card border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-black/5">
            <div className="w-16 h-16 rounded-full bg-safari-green/10 flex items-center justify-center text-safari-green mb-6">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-primary">Call Us</h3>
            <p className="text-muted-foreground mb-4 text-sm font-medium">Available during business hours</p>
            <a href="tel:+255232934204" className="font-bold text-lg hover:text-safari-gold transition-colors">+255 23 293 4204</a>
          </div>

          <div className="bg-card border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-black/5">
            <div className="w-16 h-16 rounded-full bg-safari-green/10 flex items-center justify-center text-safari-green mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-primary">Email Us</h3>
            <p className="text-muted-foreground mb-4 text-sm font-medium">We'll respond within 24 hours</p>
            <a href="mailto:cc@tawa.go.tz" className="font-bold text-lg hover:text-safari-gold transition-colors break-all">cc@tawa.go.tz</a>
          </div>

          <div className="bg-card border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-black/5">
            <div className="w-16 h-16 rounded-full bg-safari-green/10 flex items-center justify-center text-safari-green mb-6">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-primary">Visit Us</h3>
            <p className="text-muted-foreground mb-4 text-sm font-medium">Headquarters</p>
            <p className="font-bold text-sm leading-relaxed">
              Tanzania Wildlife Management Authority,<br/>
              Morogoro, Tanzania
            </p>
          </div>

          <div className="bg-card border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-black/5">
            <div className="w-16 h-16 rounded-full bg-safari-green/10 flex items-center justify-center text-safari-green mb-6">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-primary">Office Hours</h3>
            <p className="text-muted-foreground mb-4 text-sm font-medium">Monday - Friday</p>
            <p className="font-bold text-sm leading-relaxed">
              8:00 AM - 4:00 PM<br/>
              Closed on Weekends & Public Holidays
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
