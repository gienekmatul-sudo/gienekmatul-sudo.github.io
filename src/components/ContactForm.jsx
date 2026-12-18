import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Send, AlertCircle, Loader2, Sun, Moon, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const ContactForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // State for form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    callbackTime: ''
  });

  // State for errors
  const [errors, setErrors] = useState({});

  // State for submission status: 'idle', 'submitting', 'success', 'error'
  const [status, setStatus] = useState('idle');

  // Handle input changes using useCallback
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when typing
    setErrors(prev => {
        if (prev[name]) {
            const newErrors = { ...prev };
            delete newErrors[name];
            return newErrors;
        }
        return prev;
    });
  }, []);

  // Validation logic
  const validate = useCallback(() => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Imię i nazwisko jest wymagane';
    }

    // Phone validation
    const phoneRegex = /^[0-9+ ]{9,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Numer telefonu jest wymagany';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Numer telefonu musi zawierać 9-15 znaków (cyfry, spacje, +)';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Adres e-mail jest wymagany';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Proszę podać prawidłowy adres email';
    }

    // Callback time validation
    if (!formData.callbackTime) {
      newErrors.callbackTime = 'Proszę wybrać preferowaną porę kontaktu';
    }

    // Message validation is removed to make it optional

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Handle submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting' || status === 'success') return; // Prevent multiple submits

    if (validate()) {
      setStatus('submitting');
      
      try {
        const response = await fetch("https://formspree.io/f/xdaggnbb", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            callbackTime: formData.callbackTime,
            _subject: `Nowe zgłoszenie od ${formData.name}` // Optional Formspree subject customization
          })
        });

        if (response.ok) {
            setStatus('success');
            toast({
                title: "Wiadomość wysłana!",
                description: "Dziękuję! Oddzwonię w wybranej przez Ciebie porze. Jeśli wolisz od razu wybrać termin, możesz to zrobić w kalendarzu powyżej.",
                variant: "default", 
                className: "bg-green-50 border-green-200 text-green-900",
            });
            
            // Clear form
            setFormData({ name: '', phone: '', email: '', message: '', callbackTime: '' });
            
        } else {
            throw new Error("Formspree submission failed");
        }
      } catch (error) {
        console.error("Submission error:", error);
        setStatus('error');
        toast({
            variant: "destructive",
            title: "Błąd wysyłania",
            description: "Wystąpił problem podczas wysyłania wiadomości. Spróbuj ponownie później.",
        });
      }
    } else {
        toast({
            variant: "destructive",
            title: "Błąd walidacji",
            description: "Proszę poprawić błędy w formularzu.",
        });
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl border border-primary/10 p-6 md:p-8 relative overflow-hidden contain-content h-full flex flex-col">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none will-change-transform" />

        {status === 'success' ? (
            <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="py-12 text-center relative z-10 flex flex-col items-center justify-center flex-grow"
            >
                <CheckCircle className="w-16 h-16 text-green-500 mb-6" />
                <h4 className="text-2xl font-bold text-graphite mb-4 font-serif">Wiadomość wysłana!</h4>
                <p className="text-graphite/70 leading-relaxed text-lg max-w-md mx-auto">
                    Dziękuję! Oddzwonię w wybranej przez Ciebie porze. Jeśli wolisz od razu wybrać termin, możesz to zrobić w kalendarzu powyżej.
                </p>
                <Button 
                    onClick={() => setStatus('idle')} 
                    variant="outline" 
                    className="mt-8 border-primary text-primary hover:bg-primary/5"
                >
                    Wyślij kolejną wiadomość
                </Button>
            </motion.div>
        ) : (
            <>
                {/* Header */}
                <div className="mb-8 relative z-10">
                    <h3 
                      id="meeting-form-heading" 
                      className="text-2xl md:text-3xl font-serif font-bold text-graphite mb-3 scroll-mt-32"
                    >
                        Wolisz, żebym to ja zadzwonił?
                    </h3>
                    <p className="text-graphite/60 text-sm md:text-base leading-relaxed">
                        Zostaw kontakt, a oddzwonię i wspólnie ustalimy termin oraz formę spotkania — w biurze lub online.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10 flex-grow">
                    {/* Name Field */}
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-semibold text-graphite/80 block">
                            Imię i Nazwisko <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'} bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all duration-200`}
                            placeholder="Jan Kowalski"
                            disabled={status === 'submitting'}
                        />
                        {errors.name && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                <AlertCircle className="w-3 h-3" /> {errors.name}
                            </motion.p>
                        )}
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-semibold text-graphite/80 block">
                            Numer Telefonu <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'} bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all duration-200`}
                            placeholder="500 600 700"
                            disabled={status === 'submitting'}
                        />
                        {errors.phone && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                <AlertCircle className="w-3 h-3" /> {errors.phone}
                            </motion.p>
                        )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-graphite/80 block">
                            Adres E-mail <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'} bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all duration-200`}
                            placeholder="twój@mail.pl"
                            disabled={status === 'submitting'}
                        />
                        {errors.email && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                <AlertCircle className="w-3 h-3" /> {errors.email}
                            </motion.p>
                        )}
                    </div>

                    {/* Callback Time Field */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-graphite/80 block">
                            Kiedy najlepiej do Ciebie oddzwonić? <span className="text-red-500">*</span>
                        </label>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <label className={`flex-1 relative border rounded-lg p-3 cursor-pointer transition-all duration-200 hover:border-primary/50 ${formData.callbackTime === 'Rano' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200 bg-white'}`}>
                                <input
                                    type="radio"
                                    name="callbackTime"
                                    value="Rano"
                                    checked={formData.callbackTime === 'Rano'}
                                    onChange={handleChange}
                                    className="sr-only"
                                    disabled={status === 'submitting'}
                                />
                                <div className="flex items-center justify-center gap-2">
                                    <Sun className={`w-4 h-4 ${formData.callbackTime === 'Rano' ? 'text-primary' : 'text-gray-400'}`} />
                                    <span className={`text-sm font-medium ${formData.callbackTime === 'Rano' ? 'text-primary' : 'text-gray-600'}`}>Rano</span>
                                </div>
                            </label>
                            
                            <label className={`flex-1 relative border rounded-lg p-3 cursor-pointer transition-all duration-200 hover:border-primary/50 ${formData.callbackTime === 'Popołudniu' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200 bg-white'}`}>
                                <input
                                    type="radio"
                                    name="callbackTime"
                                    value="Popołudniu"
                                    checked={formData.callbackTime === 'Popołudniu'}
                                    onChange={handleChange}
                                    className="sr-only"
                                    disabled={status === 'submitting'}
                                />
                                <div className="flex items-center justify-center gap-2">
                                    <Moon className={`w-4 h-4 ${formData.callbackTime === 'Popołudniu' ? 'text-primary' : 'text-gray-400'}`} />
                                    <span className={`text-sm font-medium ${formData.callbackTime === 'Popołudniu' ? 'text-primary' : 'text-gray-600'}`}>Popołudniu</span>
                                </div>
                            </label>
                        </div>
                        {errors.callbackTime && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                                <AlertCircle className="w-3 h-3" /> {errors.callbackTime}
                            </motion.p>
                        )}
                    </div>

                    {/* Message Field (Now Optional) */}
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-semibold text-graphite/80 block">
                            Wiadomość
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="3"
                            className={`w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-primary/20 bg-white text-graphite placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all duration-200 resize-none`}
                            placeholder="Np. Kupno mieszkania w Szczecinie, potrzebuję sprawdzić moją zdolność kredytową"
                            disabled={status === 'submitting'}
                        />
                    </div>

                    {/* Submit Area */}
                    <div className="pt-2">
                        <Button 
                            type="submit" 
                            className="w-full py-6 text-base md:text-lg font-semibold bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                            disabled={status === 'submitting'}
                        >
                            {status === 'submitting' ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Wysyłanie...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    Wyślij zgłoszenie <Send className="w-5 h-5" />
                                </span>
                            )}
                        </Button>
                        <p className="text-sm text-center text-graphite/60 mt-3 font-medium">
                            Oddzwaniam tego samego dnia roboczego
                        </p>
                    </div>
                    
                    <p className="text-[10px] sm:text-xs text-center text-gray-400 mt-4 leading-tight px-4 pb-2">
                        Wysyłając formularz, wyrażasz zgodę na przetwarzanie danych osobowych w celu kontaktu.
                    </p>
                </form>
            </>
        )}
    </div>
  );
};

export default ContactForm;