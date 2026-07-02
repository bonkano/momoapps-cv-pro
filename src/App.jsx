import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Mail, Globe, ExternalLink, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const comp = useRef(null);
  const navRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Navbar morphing on scroll
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
        onUpdate: (self) => {
          if (self.isActive) {
            gsap.to(navRef.current, { backgroundColor: 'rgba(10, 10, 20, 0.6)', backdropFilter: 'blur(16px)', border: '1px solid rgba(123, 97, 255, 0.2)', duration: 0.3 });
          } else {
            gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'none', border: '1px solid transparent', duration: 0.3 });
          }
        }
      });

      // Hero animations
      gsap.from('.hero-elem', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        ease: 'power3.out',
        duration: 1,
        delay: 0.2
      });

      // About section
      gsap.from('.about-elem', {
        scrollTrigger: {
          trigger: '#about',
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.2
      });

      // Experience cards
      gsap.utils.toArray('.exp-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          x: i % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      });

      // Skill rings
      gsap.utils.toArray('.skill-ring').forEach((ring) => {
        const percent = ring.getAttribute('data-percent');
        const circumference = 2 * Math.PI * 38;
        const offset = circumference - (percent / 100) * circumference;
        
        gsap.fromTo(ring, 
          { strokeDashoffset: circumference },
          { 
            scrollTrigger: { trigger: ring, start: 'top 85%' },
            strokeDashoffset: offset,
            duration: 1.5,
            ease: 'power2.inOut'
          }
        );
      });

      // Stats counter
      gsap.utils.toArray('.skill-percent').forEach((el) => {
        const val = parseInt(el.getAttribute('data-val'), 10);
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: 'top 85%' },
          innerHTML: val,
          duration: 1.5,
          ease: 'power2.inOut',
          snap: { innerHTML: 1 },
          onUpdate: function() {
            el.innerHTML = Math.round(this.targets()[0].innerHTML) + '%';
          }
        });
      });

    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="min-h-screen bg-primary text-light font-sans overflow-hidden">
      
      {/* NAVBAR */}
      <nav ref={navRef} className="fixed top-6 left-1/2 -translate-x-1/2 z-40 flex items-center justify-between px-6 py-3 rounded-[3rem] w-[90%] max-w-4xl transition-all duration-300">
        <div className="font-bold text-xl tracking-tight text-light">Momo</div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-accent transition-colors hover:-translate-y-[1px] transform inline-block">À propos</a>
          <a href="#experience" className="hover:text-accent transition-colors hover:-translate-y-[1px] transform inline-block">Expérience</a>
          <a href="#skills" className="hover:text-accent transition-colors hover:-translate-y-[1px] transform inline-block">Compétences</a>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-accent text-light px-5 py-2 rounded-full text-sm font-semibold hover:scale-[1.03] transition-transform" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          Contacter
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-[100dvh] flex flex-col justify-center items-center text-center px-4">
        {/* Background image with overlay */}
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Abstract" className="w-full h-full object-cover opacity-30 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/90 to-primary"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-32 h-32 rounded-full border-2 border-accent/50 p-1 mb-8 hero-elem overflow-hidden bg-dark flex items-center justify-center text-4xl font-serif text-accent">
            MO
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 hero-elem text-glow">
            Momo
          </h1>
          <h2 className="text-2xl md:text-4xl font-serif italic text-light/80 mb-8 hero-elem">
            Développeur & Formateur
          </h2>
          
          <div className="flex items-center gap-4 text-accent font-mono text-sm mb-10 hero-elem">
            <span>5 ans d'expérience</span>
            <span className="text-light/30">|</span>
            <span>+20 projets</span>
            <span className="text-light/30">|</span>
            <span>Freelance</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 hero-elem">
            <a href="#" download className="bg-accent text-light px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:scale-[1.03] transition-transform" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
              <Download size={18} /> Télécharger CV
            </a>
            <button onClick={() => setIsModalOpen(true)} className="border border-light/20 text-light px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-light/5 hover:scale-[1.03] transition-all" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
              <Mail size={18} /> Me contacter
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 px-6 bg-dark">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/3">
            <h2 className="text-5xl font-serif italic text-accent about-elem">À propos</h2>
          </div>
          <div className="hidden md:block w-[2px] h-32 bg-accent/30 about-elem"></div>
          <div className="md:w-2/3 about-elem">
            <p className="text-xl md:text-2xl leading-relaxed text-light/90 font-light">
              J'aide les entreprises à construire des produits digitaux performants. Je fais du vibe coding, j'ai été freelancer sur beaucoup de projets, je suis formateur et j'enseigne les maths au niveau lycée. Ma passion est de transformer des idées complexes en expériences utilisateur simples et élégantes.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-32 px-6">
        <div className="max-w-4xl mx-auto relative">
          <h2 className="text-4xl font-bold mb-20 text-center">Expérience</h2>
          
          <div className="hidden md:block absolute left-1/2 top-32 bottom-0 w-[1px] bg-accent/30 -translate-x-1/2 z-0"></div>

          <div className="space-y-16 relative z-10">
            {/* EXP 1 */}
            <div className="flex flex-col md:flex-row justify-between items-center w-full exp-card">
              <div className="w-full md:w-[45%] text-right pr-0 md:pr-8 mb-4 md:mb-0">
                <div className="font-mono text-accent text-sm mb-2">2021 - Présent</div>
                <h3 className="text-xl font-bold">Développeur Freelance</h3>
                <div className="text-light/60 mt-1">Indépendant</div>
                <p className="text-sm mt-4 text-light/80">Création d'applications web modernes avec React et Tailwind. Conception d'interfaces dynamiques et performantes pour divers clients internationaux.</p>
              </div>
              <div className="hidden md:flex w-4 h-4 rounded-full bg-accent relative z-10 shadow-[0_0_15px_rgba(123,97,255,0.6)]"></div>
              <div className="w-full md:w-[45%] pl-0 md:pl-8"></div>
            </div>

            {/* EXP 2 */}
            <div className="flex flex-col md:flex-row justify-between items-center w-full exp-card">
              <div className="w-full md:w-[45%] text-right pr-0 md:pr-8 hidden md:block"></div>
              <div className="hidden md:flex w-4 h-4 rounded-full bg-accent relative z-10 shadow-[0_0_15px_rgba(123,97,255,0.6)]"></div>
              <div className="w-full md:w-[45%] pl-0 md:pl-8 mb-4 md:mb-0">
                <div className="font-mono text-accent text-sm mb-2">2019 - Présent</div>
                <h3 className="text-xl font-bold">Formateur IT & Mathématiques</h3>
                <div className="text-light/60 mt-1">Lycées & Centres de formation</div>
                <p className="text-sm mt-4 text-light/80">Enseignement des mathématiques niveau lycée et animation de formations en développement web. Pédagogie orientée vers la pratique et la résolution de problèmes.</p>
              </div>
            </div>

            {/* EXP 3 */}
            <div className="flex flex-col md:flex-row justify-between items-center w-full exp-card">
              <div className="w-full md:w-[45%] text-right pr-0 md:pr-8 mb-4 md:mb-0">
                <div className="font-mono text-accent text-sm mb-2">2017 - 2019</div>
                <h3 className="text-xl font-bold">Développeur Frontend Junior</h3>
                <div className="text-light/60 mt-1">Agence Créative</div>
                <p className="text-sm mt-4 text-light/80">Intégration de maquettes, développement de composants réutilisables et optimisation des performances front-end.</p>
              </div>
              <div className="hidden md:flex w-4 h-4 rounded-full bg-accent relative z-10 shadow-[0_0_15px_rgba(123,97,255,0.6)]"></div>
              <div className="w-full md:w-[45%] pl-0 md:pl-8"></div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-32 px-6 bg-dark">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-20 text-center">Compétences</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { name: 'React', val: 95 },
              { name: 'Tailwind CSS', val: 90 },
              { name: 'GSAP', val: 85 },
              { name: 'Node.js', val: 80 },
              { name: 'Mathématiques', val: 98 }
            ].map((skill, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-6 bg-primary rounded-[2rem] shadow-lg hover:scale-[1.03] transition-transform duration-300">
                <div className="relative w-24 h-24 mb-4">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-light/10" />
                    <circle 
                      cx="50" cy="50" r="38" 
                      stroke="currentColor" 
                      strokeWidth="4" 
                      fill="transparent" 
                      strokeDasharray={2 * Math.PI * 38}
                      className="text-accent skill-ring drop-shadow-[0_0_8px_rgba(123,97,255,0.8)]"
                      data-percent={skill.val}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold">
                    <span className="skill-percent" data-val={skill.val}>0%</span>
                  </div>
                </div>
                <div className="font-bold text-center">{skill.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Formation</h2>
          <div className="space-y-6">
            <div className="bg-dark p-8 rounded-[2rem] hover:scale-[1.01] transition-transform">
              <div className="font-mono text-accent text-sm mb-2">2017</div>
              <h3 className="text-2xl font-bold mb-1">Licence en Informatique</h3>
              <div className="text-light/60">Université des Sciences</div>
            </div>
            <div className="bg-dark p-8 rounded-[2rem] hover:scale-[1.01] transition-transform">
              <div className="font-mono text-accent text-sm mb-2">2014</div>
              <h3 className="text-2xl font-bold mb-1">Baccalauréat Scientifique</h3>
              <div className="text-light/60">Lycée d'Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 px-6 bg-accent rounded-t-[4rem] text-primary relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-serif italic mb-12">Travaillons ensemble</h2>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a href="mailto:contact@example.com" className="group flex items-center gap-3 bg-primary text-light px-6 py-4 rounded-full hover:-translate-y-[2px] transition-all">
              <Mail size={20} className="text-accent group-hover:scale-110 transition-transform" />
              <span className="font-medium relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-accent after:origin-right after:scale-x-0 group-hover:after:origin-left group-hover:after:scale-x-100 after:transition-transform">Email</span>
            </a>
            <a href="#" className="group flex items-center gap-3 bg-primary text-light px-6 py-4 rounded-full hover:-translate-y-[2px] transition-all">
              <ExternalLink size={20} className="text-accent group-hover:scale-110 transition-transform" />
              <span className="font-medium relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-accent after:origin-right after:scale-x-0 group-hover:after:origin-left group-hover:after:scale-x-100 after:transition-transform">LinkedIn</span>
            </a>
            <a href="#" className="group flex items-center gap-3 bg-primary text-light px-6 py-4 rounded-full hover:-translate-y-[2px] transition-all">
              <Globe size={20} className="text-accent group-hover:scale-110 transition-transform" />
              <span className="font-medium relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-accent after:origin-right after:scale-x-0 group-hover:after:origin-left group-hover:after:scale-x-100 after:transition-transform">Portfolio</span>
            </a>
          </div>

          <button onClick={() => setIsModalOpen(true)} className="inline-block bg-primary text-light text-xl px-12 py-6 rounded-full font-bold hover:scale-[1.03] transition-transform shadow-xl" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            Envoyer un message
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary py-12 px-6 text-center border-t border-light/5 relative z-10 -mt-8 pt-16">
        <p className="text-light/60 font-medium mb-4">Momo © 2026</p>
        <div className="flex items-center justify-center gap-2 text-sm font-mono text-light/40">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          En ligne et disponible
        </div>
      </footer>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm transition-all">
          <div className="bg-dark p-8 rounded-[2rem] w-full max-w-md relative shadow-[0_0_40px_rgba(212,168,67,0.2)] border border-light/10 modal-anim">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-light/50 hover:text-accent transition-colors">
              <X size={24} />
            </button>
            <h3 className="text-3xl font-serif italic text-accent mb-6">Parlez-moi de votre projet</h3>
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); alert('Demande envoyée avec succès !'); }}>
              <div>
                <label className="block text-sm font-medium mb-2 text-light/80">Nom ou Entreprise</label>
                <input required type="text" className="w-full bg-primary border border-light/20 rounded-xl px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors shadow-inner" placeholder="Ex: Acme Corp" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-light/80">Mission confiée</label>
                <textarea required rows="4" className="w-full bg-primary border border-light/20 rounded-xl px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors shadow-inner" placeholder="Décrivez votre besoin en détail..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-light/80">Budget estimé</label>
                <input type="text" className="w-full bg-primary border border-light/20 rounded-xl px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors shadow-inner" placeholder="Ex: 5000€" />
              </div>
              <button type="submit" className="w-full bg-accent text-primary font-bold py-4 rounded-xl mt-4 hover:scale-[1.02] transition-transform text-lg shadow-[0_0_20px_rgba(212,168,67,0.4)]" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
                Envoyer la demande
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
