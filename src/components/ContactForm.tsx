import React from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, ShieldCheck, Mail, User, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ContactForm() {
  const [formData, setFormData] = React.useState({ name: '', email: '', opinion: '' });
  const [captchaVerified, setCaptchaVerified] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (captchaVerified) {
      setSubmitted(true);
      // Simulate API call
      console.log('Sending contact data:', formData);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 glass-card text-center gap-6 max-w-xl mx-auto mt-20">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring' }}
          className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h2 className="text-3xl font-black text-on-surface uppercase italic">¡Mensaje Enviado!</h2>
        <p className="text-on-surface-variant font-medium">Gracias por tu opinión, {formData.name}. Nos pondremos en contacto pronto.</p>
        <button onClick={() => setSubmitted(false)} className="btn-primary">Enviar otro</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      <header className="text-center mb-8">
        <h2 className="text-8xl font-black text-primary/10 italic tracking-tighter absolute top-0 left-1/2 -translate-x-1/2 -z-10 select-none">FEEDBACK</h2>
        <h3 className="text-4xl font-black text-white uppercase italic tracking-tight">ENVIAR REPORTE</h3>
        <p className="text-on-surface-variant font-medium mt-1">Valoramos tu entrada táctica para mejorar la IA.</p>
      </header>

      <form onSubmit={handleSubmit} className="glass-card bg-surface-container-low/50 p-8 md:p-10 flex flex-col gap-6 shadow-2xl relative border-outline-variant">
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">Identidad del Usuario</label>
            <input 
              required
              type="text"
              placeholder="Nomade_42"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">Correo Seguro</label>
            <input 
              required
              type="email"
              placeholder="player@aqua.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-field"
            />
          </div>
          
          <div className="flex flex-col">
            <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">Reporte Táctico</label>
            <textarea 
              required
              rows={4}
              placeholder="¿Cómo podemos mejorar la IA?"
              value={formData.opinion}
              onChange={(e) => setFormData({ ...formData, opinion: e.target.value })}
              className="input-field resize-none h-32"
            />
          </div>
        </div>

        {/* Mock ReCAPTCHA */}
        <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-lg flex items-center justify-between">
           <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={captchaVerified}
                onChange={() => setCaptchaVerified(!captchaVerified)}
                className="w-5 h-5 rounded border-outline-variant bg-transparent text-primary focus:ring-primary cursor-pointer accent-primary"
              />
              <span className="text-xs text-white/60 font-bold">Verificar Identidad (reCAPTCHA)</span>
           </div>
           <ShieldCheck size={20} className="text-on-surface-variant/30" />
        </div>

        <button 
          type="submit" 
          disabled={!captchaVerified}
          className={cn(
            "w-full py-4 bg-linear-to-r from-primary to-secondary text-on-primary font-black text-sm uppercase tracking-widest rounded-full transition-all hover:shadow-[0_0_20px_rgba(0,219,232,0.4)]",
            !captchaVerified && "opacity-50 cursor-not-allowed grayscale"
          )}
        >
          Transmitir Datos
        </button>
      </form>

      {/* Background glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl -z-10"></div>
    </div>
  );
}
