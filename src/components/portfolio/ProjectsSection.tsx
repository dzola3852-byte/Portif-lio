
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { useState } from "react";
import { projects } from "@/lib/constantes";



export  function ProjectsSection() {
  const [currentIndex, setCurretIndex] = useState(0);
  const nextProject = () => {
    setCurretIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurretIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const project = projects[currentIndex];

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container   mx-auto px-6 grig grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        key={currentIndex}

      >

        <ScrollReveal >
          <div className="text-center mb-16"
          >
            <p className="text-primary font-mono text-sm mb-2">Portfólio</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Projetos em Destaque
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto ">

          <div className="text-4xl">
            {project.number}

          </div>
          <br />


          <ScrollReveal >
            <div
              className="glass rounded-xl p-8 hover-lift group relative overflow-hidden"
            >

              {/* Glow effect on hover */}
              <div className="absolute justify-center items-center inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project.description}
                </p>



                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={16} />
                    Código
                  </a>

                  <a
                    href={project.live}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden ">
              <img

                src={project.image}
                alt={project.title}
              />

            </div>
            <br />

          </ScrollReveal>


        </div>
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={prevProject}
            className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 hover:bg-primary/5 transition-all"
          >
            <ChevronLeft size={24} />
          </button>


          <button
            onClick={nextProject}
            className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 hover:bg-primary/5 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
