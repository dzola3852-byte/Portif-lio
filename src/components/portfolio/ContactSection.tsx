import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import {useForm} from '@formspree/react'
import {toast} from "sonner"


export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", option: "" });

  const handleSubmil = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:seuemail@email.com?subject=Contato de ${formData.name}&body=${encodeURIComponent(formData.message)}`;
    window.open(mailtoLink);
  };

  const [state,handleSubmit] = useForm("mreooelq");
  if(state.succeeded){
    return toast.success("Mensagem enviada com sucesso!");
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">Contato</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Vamos Conversar
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <ScrollReveal delay={100}>
            <div className="space-y-8">
              <p className="text-muted-foreground leading-relaxed">
                Estou disponível para projetos freelance, colaborações e
                oportunidades de trabalho. Entre em contato e vamos criar algo
                incrível juntos!
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm text-foreground">dzola3852@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Localização</p>
                    <p className="text-sm text-foreground">Angola</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <form onSubmit={handleSubmit} className="space-y-5" action="https://formspree.io/f/mreooelq"
            
            >
              <div>
                <input
                  type="text"
                  placeholder="Digite seu nome completo"
                  required
                  name="Name"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Digite seu email"
                  required
                  name="Email"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <select

                name="Service"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                  value={formData.option}
                  onChange={(e) => setFormData({ ...formData, option: e.target.value })}
                >
                  <option value="">Selecione um serviço</option>
                  <option value="Site">Web Site</option>
                  <option value="Landing">Landing Page</option>
                  <option value="Commerce">E-Commerce</option>
                  <option value="Blog">Blog</option>
                  <option value="Portal">Portal de Notícias</option>
                  <option value="dash">Dashboard</option>

                  <option className="bg-secondary-50 text-foreground" value="Web">Web Aplicativo</option>
                </select>
              </div>

              <div>

                <textarea
                  placeholder="Deixe sua mensagem"
                  required
                  rows={5}
                  name="Message"
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity glow"
              >
                <Send size={16} />
                Enviar Mensagem
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
