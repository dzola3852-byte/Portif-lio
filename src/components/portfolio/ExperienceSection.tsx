import { Briefcase, GraduationCap } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { experiences } from "@/lib/constantes";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">Trajetória</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Experiência & Educação
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((item, i) => {
            const isLeft = i % 2 === 0;
            const Icon = item.type === "work" ? Briefcase : GraduationCap;

            return (
              <div
                key={i}
                className={`relative flex items-start mb-12 last:mb-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-5 z-10 ring-4 ring-background" />

                {/* Spacer for mobile */}
                <div className="w-12 shrink-0 md:hidden" />

                {/* Card */}
                <div
                  className={`flex-1 md:w-[calc(50%-2rem)] ${
                    isLeft ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <ScrollReveal delay={i * 150}>
                    <div className="glass rounded-xl p-6 hover-lift group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Icon className="text-primary" size={18} />
                        </div>
                        <span className="text-xs font-mono text-primary">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="text-foreground font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-primary/70 text-sm font-medium mb-3">
                        {item.company}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                </div>

                {/* Empty space for opposite side on desktop */}
                <div className="hidden md:block flex-1 md:w-[calc(50%-2rem)]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
