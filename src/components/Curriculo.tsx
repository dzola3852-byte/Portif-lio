import React from 'react';
import { Mail, Star, GraduationCap, User, Phone, MapPin } from 'lucide-react';

const Curriculo = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-600 flex flex-col items-center p-4 md:p-10 font-sans print:p-0 print:bg-white">
      {/* Botão de Download - Oculto na Impressão */}
      <button 
      
        onClick={handlePrint}
        className="mb-6 px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors print:hidden"
      
      >
        BAIXAR PDF
      </button>

      {/* Página do Currículo (A4) */}
      <div className="relative w-[210mm] min-h-[297mm] bg-white shadow-2xl flex flex-col overflow-hidden print:shadow-none print:w-full">
        
        {/* Barra Lateral (Sidebar) */}
        <aside className="absolute top-0 left-0 w-[280px] h-full bg-black text-white p-12 z-10 rounded-r-[100px] print:rounded-none">
          {/* Foto Hexagonal */}
          <div className="w-40 h-44 bg-gray-950 mx-auto mb-10 overflow-hidden" 
               style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
            <img 
              src="public/Daniel.png" 
              alt="Daniel Zola" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Contato */}
          <section className="mb-8">
            <h3 className="bg-gray-800 py-2 px-4 rounded-full text-xs uppercase mb-4 flex items-center gap-2">
              <Mail size={14} /> Contato
            </h3>
            <div className="text-xs space-y-2 pl-2">
              <p>+244 942130523</p>
              <p>dzola3852@gmail.com</p>
              <p>Luanda, Angola</p>
            </div>
          </section>

          {/* Hard Skills */}
          <section className="mb-8">
            <h3 className="bg-gray-800 py-2 px-4 rounded-full text-xs uppercase mb-4 flex items-center gap-2">
              <Star size={14} /> Hard Skills
            </h3>
            <div className="text-xs grid grid-cols-1 gap-1 pl-2">
              {["REACT.JS", "TAILWIND CSS", "TYPESCRIPT", "CSS", "JAVASCRIPT", "HTML", "NEXT.JS", "GIT", "GITHUB", "REST API", "SUPABASE", "FIREBASE", "NODE.JS", "VITE", "BOOTSTRAP"].map(skill => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>

          {/* Soft Skills */}
          <section className="mb-8">
            <h3 className="bg-gray-800 py-2 px-4 rounded-full text-xs uppercase mb-4 flex items-center gap-2">
              <Star size={14} /> Soft Skills
            </h3>
            <div className="text-xs space-y-1 pl-2">
              <p>RESOLUÇÃO DE PROBLEMAS</p>
              <p>COMUNICAÇÃO ASSERTIVA</p>
              <p>ADAPTABILIDADE</p>
              <p>TRABALHO EM EQUIPE</p>
              <p>GESTÃO DO TEMPO</p>
            </div>
          </section>

          {/* Idiomas */}
          <section>
            <h3 className="bg-gray-800 py-2 px-4 rounded-full text-xs uppercase mb-4 flex items-center gap-2">
              <Star size={14} /> Idiomas
            </h3>
            <div className="text-xs space-y-1 pl-2">
              <p>PORTUGUÊS (Fluente)</p>
              <p>INGLÊS (Pré-Elementary)</p>
            </div>
          </section>
        </aside>

        {/* Cabeçalho */}
        <header className="h-[150px] bg-black mt-16 ml-[250px] pl-20 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold tracking-widest uppercase">DANIEL ZOLA</h1>
          <h2 className="text-lg font-light tracking-wide">DESENVOLVEDOR FRONT-END</h2>
        </header>

        {/* Conteúdo Principal */}
        <main className="ml-[280px] p-12 flex-1">
          {/* Perfil */}
          <section className="mb-8">
            <h3 className="flex items-center gap-3 text-lg font-bold border-b-2 border-gray-100 pb-2 mb-4">
              <User size={20} /> PERFIL
            </h3>
            <p className="text-sm text-gray-600 text-justify leading-relaxed">
              Sou um desenvolvedor front-end apaixonado por criar experiências digitais que fazem a diferença. 
              Com foco em React, JavaScript e design modernos, construo interfaces que são bonitas, 
              acessíveis e performáticas. Estou sempre em busca de novos desafios e aprendizados para evoluir como profissional.
            </p>
          </section>

          {/* Educação */}
          <section className="mb-8">
            <h3 className="flex items-center gap-3 text-lg font-bold border-b-2 border-gray-100 pb-2 mb-4">
              <GraduationCap size={20} /> EDUCAÇÃO
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-gray-800">Técnico de Informática</h4>
                <span className="text-xs font-bold text-black">2025 - Presente</span>
                <p className="text-sm text-gray-600">ITEL (Instituto de Telecomunicações)</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800">English</h4>
                <span className="text-xs font-bold text-black">2024 - 2025</span>
                <p className="text-sm text-gray-600">FES (Forever English School)</p>
              </div>
            </div>
          </section>

          {/* Experiência Profissional */}
          <section>
            <h3 className="flex items-center gap-3 text-lg font-bold border-b-2 border-gray-100 pb-2 mb-4">
              <GraduationCap size={20} /> EXPERIÊNCIA PROFISSIONAL
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-gray-800">Mestre do Front-end</h4>
                <span className="text-xs font-bold text-black">2026 - Presente</span>
                <p className="text-sm text-gray-600">Desenvolvi um site para ajudar na formação de jovens devs, precisamente desenvolvedores front-end.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Inkwell</h4>
                <span className="text-xs font-bold text-black">2026 - Presente</span>
                <p className="text-sm text-gray-600">Desenvolvi uma plataforma que ajuda na literatura, permitindo que os usuários leiam, escrevam e hospedem seus livros.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Curriculo;