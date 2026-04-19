"use client"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <p className="text-primary  font-mono mb-4 animate-fade-up opacity-0 stagger-1 text-xl">
          Desenvolvedor Front-End
         
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 animate-fade-up opacity-0 stagger-2">
          <span className="text-foreground text-3xl"> Olá, eu sou</span>
          <br />
          <span className="text-gradient">Daniel Zola</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-up opacity-0 stagger-3">
          Transformo ideias em experiências digitais incríveis com código limpo
          e design moderno.
        </p>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-12 animate-fade-up opacity-0 stagger-4">
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Mail, href: "#contact", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        {/* CV Download */}
        <div className="mb-12 animate-fade-up opacity-0 stagger-5">
          <a
            href="#Curriculo"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow"
          >
            <Download size={18}/>
            Download Currículo
          </a>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-fade-up opacity-0 stagger-5"
        >
          <span className="text-xs font-mono">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
