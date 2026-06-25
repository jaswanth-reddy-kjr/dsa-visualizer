import React, { useState, useEffect, useRef } from 'react';
import { Star, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import emailjs from '@emailjs/browser';

const FeedbackSection = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' | 'error'
  const messageTimeoutRef = useRef(null);

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init("YOUR_ACTUAL_PUBLIC_KEY_HERE");
    
    return () => {
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  const validateFeedback = () => {
    if (rating === 0) {
      setSubmitMessage('Please select a rating before submitting.');
      setMessageType('error');
      return false;
    }
    if (message.length < 10) {
      setSubmitMessage('Message must be at least 10 characters long.');
      setMessageType('error');
      return false;
    }
    if (message.length > 500) {
      setSubmitMessage('Message cannot exceed 500 characters.');
      setMessageType('error');
      return false;
    }
    return true;
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    
    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
    }
    
    setSubmitMessage('');
    setMessageType('');
    
    if (!validateFeedback()) return;
    
    setIsLoading(true);
    
    const templateParams = {
      rating: rating.toString(),
      message: message,
      timestamp: new Date().toISOString(),
      to_email: 'jeshuwijjs@gmail.com'
    };
    
    emailjs.send(
      'gmail', 
      'dsa_simulator_feedback', 
      templateParams
    )
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      setSubmitMessage('✓ Thank you! Your feedback has been sent successfully.');
      setMessageType('success');
      setRating(0);
      setMessage('');
    })
    .catch((error) => {
      console.error('FAILED...', error);
      setSubmitMessage('✗ Failed to send feedback. Please check your internet connection and try again.');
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
    <section className="py-20 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <div className="bg-card p-8 md:p-10 rounded-2xl shadow-lg border border-border/50">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-3 tracking-tight">How was your experience?</h2>
            <p className="text-muted-foreground text-lg">Help us improve DSA Visualizer by sharing your feedback.</p>
          </div>
          
          <form onSubmit={handleSubmitFeedback} className="space-y-8">
            <div className="flex justify-center gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full transition-transform hover:scale-110 active:scale-95"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => {
                    setRating(star);
                    if (messageType === 'error' && submitMessage.includes('rating')) {
                      setSubmitMessage('');
                    }
                  }}
                  disabled={isLoading}
                  aria-label={`Rate ${star} stars`}
                >
                  <Star 
                    className={`w-12 h-12 transition-all duration-200 ${
                      (hoverRating || rating) >= star 
                        ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.4)]' 
                        : 'text-muted-foreground/20 hover:text-muted-foreground/40'
                    }`} 
                  />
                </button>
              ))}
            </div>
            
            <div className="space-y-3">
              <textarea
                className={`w-full min-h-[140px] p-4 rounded-xl border bg-background/50 resize-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent focus:bg-background ${
                  messageType === 'error' && message.length > 0 && (message.length < 10 || message.length > 500)
                    ? 'border-destructive focus:ring-destructive'
                    : 'border-input'
                }`}
                placeholder="Share your feedback, report bugs, or suggest new topics..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value.slice(0, 500));
                  if (messageType === 'error') {
                    setSubmitMessage('');
                    setMessageType('');
                  }
                }}
                disabled={isLoading}
              />
              <div className="flex justify-between items-center text-sm">
                <span className={messageType === 'error' && message.length > 0 && message.length < 10 ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                  {message.length > 0 && message.length < 10 ? 'Minimum 10 characters required' : ''}
                </span>
                <span className="text-muted-foreground font-medium tabular-nums">
                  {message.length}/500
                </span>
              </div>
            </div>

            {submitMessage && (
              <div className={`p-4 rounded-xl text-sm font-medium flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 ${
                messageType === 'success' 
                  ? 'bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/20' 
                  : 'bg-destructive/10 text-destructive border border-destructive/20'
              }`}>
                {submitMessage}
              </div>
            )}
            
            <Button 
              type="submit" 
              className="w-full rounded-xl h-14 text-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-3 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Submit Feedback <Send className="w-5 h-5 ml-3" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;