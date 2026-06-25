import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SEO from '@/components/SEO.jsx';
import { Button } from '@/components/ui/button';
import { User, Mail, MessageSquare, Loader2, Send, MailOpen } from 'lucide-react';
import emailjs from '@emailjs/browser';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState(''); 
  const messageTimeoutRef = useRef(null);

  useEffect(() => {
    emailjs.init("gX_ytzPxiJ58ryVbF");
    return () => {
      if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    };
  }, []);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.from_name || formData.from_name.trim().length < 2) {
      newErrors.from_name = 'Name must be at least 2 characters long.';
    }
    if (!formData.from_email || !emailRegex.test(formData.from_email)) {
      newErrors.from_email = 'Please enter a valid email address.';
    }
    if (!formData.message || formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    } else if (formData.message.length > 1000) {
      newErrors.message = 'Message cannot exceed 1000 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > 1000) return;
    
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitMessage) {
      setSubmitMessage('');
      setMessageType('');
    }
  };

  const handleSubmitContact = (e) => {
    e.preventDefault();
    if (messageTimeoutRef.current) clearTimeout(messageTimeoutRef.current);
    setSubmitMessage('');
    setMessageType('');

    if (!validateForm()) return;
    setIsLoading(true);

    const templateParams = {
      from_name: formData.from_name,
      from_email: formData.from_email,
      message: formData.message,
      timestamp: new Date().toISOString(),
      to_email: 'dsasimulator@gmail.com'
    };

    emailjs.send(
      'service_8d4jlir',
      'template_kco4oef',
      templateParams
    )
    .then(() => {
      setSubmitMessage(`✓ Thank you ${formData.from_name}! Your message has been sent successfully.`);
      setMessageType('success');
      setFormData({ from_name: '', from_email: '', message: '' });
    })
    .catch(() => {
      setSubmitMessage('✗ Failed to send message. Please check your internet connection and try again.');
      setMessageType('error');
    })
    .finally(() => {
      setIsLoading(false);
      messageTimeoutRef.current = setTimeout(() => {
        setSubmitMessage('');
        setMessageType('');
      }, 5000);
    });
  };

  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
      </Helmet>
      <SEO 
        title="Contact Us | DSA Visualizer Support"
        description="Get in touch with the DSA Visualizer team. Send us feedback, report bugs, or request new algorithmic visualizers to aid your interview preparation."
        url="https://dsasimulator.com/contact"
      />
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-16 lg:py-24 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Contact Us</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Have a question about a specific algorithm, a suggestion for a new visualizer, or found a bug? We value your feedback. Fill out the form below.
              </p>
            </div>
            
            <div className="bg-card p-8 md:p-10 rounded-2xl shadow-xl border border-border/50">
              <h2 className="sr-only">Get in Touch</h2>
              <form onSubmit={handleSubmitContact} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="from_name" className="text-sm font-semibold text-foreground">Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <input 
                        id="from_name" name="from_name" type="text"
                        value={formData.from_name} onChange={handleChange}
                        placeholder="Jane Doe" disabled={isLoading}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-background/50 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background ${
                          errors.from_name ? 'border-destructive focus:ring-destructive' : 'border-input'
                        }`}
                      />
                    </div>
                    {errors.from_name && <p className="text-sm text-destructive font-medium">{errors.from_name}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="from_email" className="text-sm font-semibold text-foreground">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <input 
                        id="from_email" name="from_email" type="email" 
                        value={formData.from_email} onChange={handleChange}
                        placeholder="jane@example.com" disabled={isLoading}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-background/50 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background ${
                          errors.from_email ? 'border-destructive focus:ring-destructive' : 'border-input'
                        }`}
                      />
                    </div>
                    {errors.from_email && <p className="text-sm text-destructive font-medium">{errors.from_email}</p>}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-foreground">Message</label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <textarea 
                      id="message" name="message"
                      value={formData.message} onChange={handleChange} disabled={isLoading}
                      className={`w-full pl-10 pr-4 py-3 min-h-[160px] rounded-xl border bg-background/50 resize-none transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background ${
                        errors.message ? 'border-destructive focus:ring-destructive' : 'border-input'
                      }`}
                      placeholder="How can we help you learn algorithms better?"
                    />
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex-1">
                      {errors.message && <p className="text-destructive font-medium">{errors.message}</p>}
                    </div>
                    <span className="text-muted-foreground font-medium tabular-nums ml-4">
                      {formData.message.length}/1000
                    </span>
                  </div>
                </div>

                {submitMessage && (
                  <div className={`p-4 rounded-xl text-sm font-medium flex items-start gap-3 ${
                    messageType === 'success' 
                      ? 'bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/20' 
                      : 'bg-destructive/10 text-destructive border border-destructive/20'
                  }`}>
                    {submitMessage}
                  </div>
                )}

                <Button type="submit" className="w-full h-14 text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]" disabled={isLoading}>
                  {isLoading ? (
                    <><Loader2 className="w-5 h-5 mr-3 animate-spin" /> Sending...</>
                  ) : (
                    <>Send Message <Send className="w-5 h-5 ml-3" /></>
                  )}
                </Button>
              </form>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">Email us directly</p>
              <a 
                href="mailto:dsasimulator@gmail.com" 
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors font-medium"
              >
                <MailOpen className="w-5 h-5 mr-2" />
                dsasimulator@gmail.com
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;