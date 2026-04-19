import { Code2, Palette, Zap } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const highlights = [
  {
    icon: Code2,
    title: "Código Limpo",
    desc: "Escrevo código legível, modular e bem documentado seguindo as melhores práticas.",
  },
  {
    icon: Palette,
    title: "Design Moderno",
    desc: "Interfaces elegantes e responsivas com foco em experiência do usuário.",
  },
  {
    icon: Zap,
    title: "Performance",
    desc: "Aplicações rápidas e otimizadas para a melhor experiência possível.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">Sobre mim</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Quem sou eu
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="max-w-3xl mx-auto mb-16">
            <p className="text-muted-foreground leading-relaxed text-center text-lg">
              Sou um desenvolvedor front-end apaixonado por criar experiências
              digitais que fazem a diferença. Com foco em React, JavaScript e
              design modernos, construo interfaces que são bonitas,
              acessíveis e performáticas. Estou sempre em busca de novos desafios
              e aprendizados para evoluir como profissional.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.title} delay={200 + i * 100}>
              <div className="glass rounded-xl p-8 text-center hover-lift group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-foreground font-semibold text-lg mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
