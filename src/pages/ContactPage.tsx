import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ParallaxHero } from "@/components/ui/parallax";

// Import actual tour image
import tourSunset from "@/assets/tour-sunset.jpg";

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const whatsappMessage = `Hello! I'm ${formData.name}.

Email: ${formData.email}
Phone: ${formData.phone}

Message: ${formData.message}`;

    window.open(
      `https://wa.me/919995519860?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );

    toast({
      title: "Redirecting to WhatsApp",
      description: "Your message will be sent via WhatsApp for faster response.",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      {/* Hero with Parallax */}
      <ParallaxHero imageSrc={tourSunset} speed={0.3} overlayOpacity={0.4}>
        <div className="container mx-auto px-4 text-center relative">
          <div className="grain-overlay" />
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            Contact Us
          </p>
          <h1 className="heading-display text-white mb-6">
            Get in <span className="text-gradient-gold">Touch</span>
          </h1>
          <p className="body-refined text-white/80 text-lg max-w-2xl mx-auto">
            Have questions or ready to book? We're here to help you plan your perfect backwater experience.
          </p>
          <div className="divider-gold mx-auto mt-8" />
        </div>
      </ParallaxHero>

      {/* Contact Section */}
      <section className="py-24 relative">
        <div className="grain-overlay" />
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Reach Out
              </p>
              <h2 className="heading-display text-3xl md:text-4xl mb-8">
                We'd Love to <span className="text-gradient-gold">Hear From You</span>
              </h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4 glass-card p-4 rounded-xl card-glass-premium">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 icon-hover-scale">
                    <MapPin className="text-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="heading-premium text-base mb-1">Location</h3>
                    <p className="body-refined text-muted-foreground">
                      Near Raja Tea Shop, Pallathuruthy,<br />
                      Alappuzha, Kerala 688009
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 glass-card p-4 rounded-xl card-glass-premium">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 icon-hover-scale">
                    <Phone className="text-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="heading-premium text-base mb-1">Phone</h3>
                    <a
                      href="tel:+919995519860"
                      className="body-refined text-muted-foreground hover:text-gold transition-colors"
                    >
                      +91 999 551 9860
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 glass-card p-4 rounded-xl card-glass-premium">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 icon-hover-scale">
                    <Mail className="text-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="heading-premium text-base mb-1">Email</h3>
                    <a
                      href="mailto:info@govillagealleppey.com"
                      className="body-refined text-muted-foreground hover:text-gold transition-colors"
                    >
                      info@govillagealleppey.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 glass-card p-4 rounded-xl card-glass-premium">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 icon-hover-scale">
                    <Clock className="text-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="heading-premium text-base mb-1">Operating Hours</h3>
                    <p className="body-refined text-muted-foreground">
                      Daily: 6:00 AM - 6:00 PM<br />
                      Booking: 24/7 Available
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Button */}
              <Button
                asChild
                size="lg"
                className="bg-[#25D366] hover:bg-[#20BD5A] text-white w-full sm:w-auto"
              >
                <a
                  href="https://wa.me/919995519860?text=Hello! I'm interested in booking a Shikara boat tour."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            {/* Contact Form */}
            <Card className="p-8 border-0 shadow-luxury glass-card card-glass-premium border-gradient-gold">
              <h3 className="heading-premium text-xl mb-6">
                Send us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="bg-background"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your preferred tour, dates, group size..."
                    rows={4}
                    required
                    className="bg-background"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  variant="gold"
                  className="w-full btn-gold-glow"
                >
                  Send via WhatsApp
                </Button>

                <p className="text-xs body-refined text-muted-foreground text-center">
                  Your message will be sent via WhatsApp for faster response.
                </p>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-secondary relative">
        <div className="grain-overlay" />
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Find Us
            </p>
            <h2 className="heading-display text-3xl md:text-4xl">
              Visit Us at <span className="text-gradient-gold">Pallathuruthy</span>
            </h2>
            <div className="divider-gold mx-auto mt-6" />
          </div>

          <div className="rounded-2xl overflow-hidden shadow-luxury h-[500px] card-glass-premium">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3937.0!2d76.33594!3d9.47949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0883f0f04157f7%3A0x1517b1343be752df!2sGovillage%20Alleppey%20Shikara%20Boat!5e0!3m2!1sen!2sin!4v1704067200000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GoVillage Location Map"
            />
          </div>

          <div className="mt-8 text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-gold text-gold hover:bg-gold hover:text-jet-black btn-gold-glow"
            >
              <a
                href="https://maps.app.goo.gl/s4rotyE9XP5ZgaWZ8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
