import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  ArrowRight, Sparkles, Cpu, Zap, Lightbulb, Users, GraduationCap,
  Rocket, Leaf, Wrench, Brain, Plane, Globe2, Heart, Mail, Phone,
  MapPin, Twitter, Linkedin, Instagram, Facebook, Check, Trophy,
  Target, Eye, Quote, Calendar,
} from "lucide-react";
import logo from "@/assets/logo.jpg";
import founder from "@/assets/founder.jpg";
import hero from "@/assets/hero.jpg";
import pStem from "@/assets/program-stem.jpg";
import pLead from "@/assets/program-leadership.jpg";
import pEnergy from "@/assets/program-energy.jpg";
import pInno from "@/assets/program-innovation.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Civitas Africa Foundation — Building Africa's Future" },
      { name: "description", content: "Pan-African nonprofit raising visionary African leaders, innovators and engineers through technology education, robotics, leadership and community impact." },
      { property: "og:title", content: "Civitas Africa Foundation" },
      { property: "og:description", content: "Building Africa's future through leadership, innovation and technology." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

/* -------------------- Nav -------------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: "#about", label: "About" },
    { href: "#programs", label: "Programs" },
    { href: "#impact", label: "Impact" },
    { href: "#gallery", label: "Gallery" },
    { href: "#blog", label: "Insights" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 transition-all bg-white ${scrolled ? "rounded-2xl shadow-soft border border-border" : "border-b border-border"}`}>
        <div className="flex items-center justify-between py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src={logo} alt="Civitas Africa Foundation" className="size-16 object-contain" />
            <div className="leading-tight">
              <div className="font-display font-bold text-sm tracking-wide text-foreground">CIVITAS AFRICA</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Foundation</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {links.map(l => (
              <a key={l.href} href={l.href} className="text-foreground/80 hover:text-primary transition-colors">{l.label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#volunteer"><Button variant="default" className="bg-primary-gradient text-primary-foreground shadow-elegant hover:opacity-95">Get Involved <Heart className="size-4" /></Button></a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* -------------------- Hero -------------------- */
function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-ink text-white pt-32 pb-24">
      <img src={hero} alt="" className="absolute inset-0 size-full object-cover opacity-90" />
      <div className="absolute inset-0 bg-hero-gradient opacity-40" />
      <div className="absolute inset-0 grid-pattern opacity-15" />
      <div className="absolute inset-0 bg-veil-gradient opacity-70" />


      {/* Floating chips */}
      <FloatingIcon icon={<Brain className="size-5" />} label="AI" className="top-32 left-[8%]" delay="0s" />
      <FloatingIcon icon={<Cpu className="size-5" />} label="Robotics" className="top-48 right-[10%]" delay="1.2s" />
      <FloatingIcon icon={<Zap className="size-5" />} label="Solar" className="bottom-44 left-[12%]" delay="0.6s" />
      <FloatingIcon icon={<Plane className="size-5" />} label="Drones" className="bottom-56 right-[14%]" delay="2s" />
      <FloatingIcon icon={<Wrench className="size-5" />} label="Engineering" className="top-1/2 left-[4%]" delay="1.8s" />
      <FloatingIcon icon={<GraduationCap className="size-5" />} label="Education" className="top-1/3 right-[4%]" delay="0.9s" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] mb-8 animate-rise">
            <Sparkles className="size-3.5 text-gold" />
            <span className="text-white/90">A Pan-African Movement</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] animate-rise" style={{ animationDelay: "0.1s" }}>
            Building Africa's Future Through{" "}
            <span className="text-gradient-gold">Bold Young Minds.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl animate-rise" style={{ animationDelay: "0.25s" }}>
            Civitas Africa Foundation is a pan-African movement empowering young Africans through
            leadership, innovation, technology and community impact — equipping a generation ready to build the continent's future.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 animate-rise" style={{ animationDelay: "0.4s" }}>
            <a href="#volunteer"><Button size="lg" className="bg-gold-gradient text-gold-foreground hover:opacity-95 shadow-gold">Join the Movement <ArrowRight className="size-4" /></Button></a>
            <a href="https://learn-anything.xyz/" target="_blank" rel="noopener noreferrer"><Button size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10"><Brain className="size-4" /> Explore & Learn Anything</Button></a>
            <a href="#partner"><Button size="lg" variant="ghost" className="text-white hover:bg-white/10">Partner With Us</Button></a>
            <a href="#contact"><Button size="lg" variant="ghost" className="text-white hover:bg-white/10">Get in Touch</Button></a>
          </div>
        </div>

        {/* stat strip */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl animate-rise" style={{ animationDelay: "0.55s" }}>
          {[
            { n: "5,000+", l: "Students Inspired" },
            { n: "50+", l: "Schools Reached" },
            { n: "100+", l: "Volunteers" },
            { n: "20+", l: "Innovation Labs" },
          ].map(s => (
            <div key={s.l} className="glass rounded-2xl p-5">
              <div className="font-display text-3xl font-bold text-gradient-gold">{s.n}</div>
              <div className="text-xs uppercase tracking-wider text-white/70 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingIcon({ icon, label, className, delay }: { icon: React.ReactNode; label: string; className: string; delay: string }) {
  return (
    <div className={`absolute hidden md:flex items-center gap-2 glass rounded-full pl-3 pr-4 py-2 text-xs animate-float ${className}`} style={{ animationDelay: delay }}>
      <span className="text-gold">{icon}</span>
      <span className="text-white/90 font-medium">{label}</span>
    </div>
  );
}

/* -------------------- Section primitives -------------------- */
function SectionTitle({ eyebrow, title, subtitle, center = false }: { eyebrow?: string; title: React.ReactNode; subtitle?: React.ReactNode; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
          <span className="size-1.5 rounded-full bg-gold" /> {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">{title}</h2>
      {subtitle && <p className="mt-5 text-lg text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

/* -------------------- About -------------------- */
function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <SectionTitle
              eyebrow="Who We Are"
              title={<>Raising the next generation of <span className="text-primary">African builders.</span></>}
            />
            <div className="mt-8 space-y-5 text-foreground/80 leading-relaxed text-lg">
              <p>Civitas Africa Foundation is a youth-focused pan-African nonprofit working across leadership, innovation, technology, education and community impact.</p>
              <p>We expose young Africans to ideas, skills and experiences that prepare them to <em>think, build and serve</em> — and to take active responsibility for the future of their communities.</p>
              <p>Our work spans school visits, hands-on STEM and robotics, innovation labs, sustainability projects and civic learning — designed to spark capability and courage in equal measure.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#programs"><Button className="bg-primary-gradient text-primary-foreground">Explore Our Programs <ArrowRight className="size-4" /></Button></a>
              <a href="https://learn-anything.xyz/" target="_blank" rel="noopener noreferrer"><Button variant="outline" className="border-ink/20 hover:bg-ink hover:text-white"><Brain className="size-4" /> Explore & Learn Anything</Button></a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <div className="size-12 rounded-xl bg-ink text-white grid place-items-center mb-5"><Trophy className="size-6" /></div>
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold">Pillar</div>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink leading-tight">Leadership</h3>
              <p className="mt-3 text-muted-foreground">Character, civic responsibility, communication and the courage to build — woven through every program we run.</p>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="size-10 rounded-lg bg-secondary grid place-items-center mb-3 text-ink"><Lightbulb className="size-5" /></div>
                <div className="font-display font-bold text-ink">Innovation</div>
                <p className="mt-1 text-xs text-muted-foreground">Turning ideas into action.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="size-10 rounded-lg bg-secondary grid place-items-center mb-3 text-ink"><Cpu className="size-5" /></div>
                <div className="font-display font-bold text-ink">Technology</div>
                <p className="mt-1 text-xs text-muted-foreground">Tools for the future.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="size-10 rounded-lg bg-secondary grid place-items-center mb-3 text-ink"><Users className="size-5" /></div>
                <div className="font-display font-bold text-ink">Community</div>
                <p className="mt-1 text-xs text-muted-foreground">Where leaders prove their worth.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="size-10 rounded-lg bg-secondary grid place-items-center mb-3 text-ink"><Leaf className="size-5" /></div>
                <div className="font-display font-bold text-ink">Sustainability</div>
                <p className="mt-1 text-xs text-muted-foreground">Building futures that last.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats counters */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-5 gap-px bg-border rounded-3xl overflow-hidden shadow-soft">
          {[
            { n: "5,000+", l: "Students Reached" },
            { n: "50+", l: "Schools Visited" },
            { n: "100+", l: "Volunteers" },
            { n: "20+", l: "Innovation Programs" },
            { n: "30+", l: "Communities Impacted" },
          ].map(s => (
            <div key={s.l} className="bg-card p-8 text-center">
              <div className="font-display text-3xl sm:text-4xl font-bold text-primary">{s.n}</div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Mission / Vision / Values -------------------- */
function Mission() {
  const values = [
    { icon: <Trophy className="size-5" />, label: "Leadership" },
    { icon: <Lightbulb className="size-5" />, label: "Innovation" },
    { icon: <Check className="size-5" />, label: "Integrity" },
    { icon: <Heart className="size-5" />, label: "Service" },
    { icon: <Sparkles className="size-5" />, label: "Excellence" },
    { icon: <Users className="size-5" />, label: "Community" },
    { icon: <Leaf className="size-5" />, label: "Sustainability" },
  ];
  return (
    <section className="py-24 sm:py-32 bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute -top-40 -left-40 size-[500px] rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 size-[500px] rounded-full bg-gold/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-gold-gradient grid place-items-center text-gold-foreground"><Target className="size-5" /></div>
              <div className="text-xs uppercase tracking-[0.25em] text-gold">Our Mission</div>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug">
              "To raise a new generation of African leaders, innovators, and problem-solvers
              through technology exposure, leadership development, and practical innovation education."
            </p>
          </div>
          <div className="glass rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-gold-gradient grid place-items-center text-gold-foreground"><Eye className="size-5" /></div>
              <div className="text-xs uppercase tracking-[0.25em] text-gold">Our Vision</div>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-semibold leading-snug">
              "To help build a future where African youth become creators of technology, infrastructure,
              and sustainable solutions that transform communities across the continent."
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-6 text-center">Core Values</div>
          <div className="flex flex-wrap justify-center gap-3">
            {values.map(v => (
              <div key={v.label} className="flex items-center gap-2 glass rounded-full pl-3 pr-5 py-2.5">
                <span className="text-gold">{v.icon}</span>
                <span className="font-medium">{v.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Programs -------------------- */
function Programs() {
  const programs = [
    { letter: "A", title: "Future Builders Initiative", img: pStem, icon: <Rocket />, desc: "School outreach program introducing students to future technologies, leadership, robotics, AI, renewable energy, engineering, and innovation." },
    { letter: "B", title: "Leadership Development Program", img: pLead, icon: <Trophy />, desc: "Training young people in leadership, communication, civic responsibility, and problem-solving." },
    { letter: "C", title: "STEM & Robotics Education", img: pStem, icon: <Cpu />, desc: "Hands-on exposure to hardware, robotics, electronics, coding, drones, and engineering." },
    { letter: "D", title: "Innovation & Entrepreneurship Lab", img: pInno, icon: <Lightbulb />, desc: "Helping students and young innovators turn ideas into practical solutions and startups." },
    { letter: "E", title: "Renewable Energy & Sustainability", img: pEnergy, icon: <Leaf />, desc: "Teaching communities about solar energy, sustainability, and environmental innovation." },
    { letter: "F", title: "Community Innovation Projects", img: pInno, icon: <Users />, desc: "Supporting local problem-solving and grassroots innovation initiatives." },
  ];
  return (
    <section id="programs" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="What We Do"
          title={<>Six programs. One <span className="text-primary">continental mission</span>.</>}
          subtitle="From classroom robotics to rural solar — every initiative is designed to put tools, skills, and confidence into African hands."
          center
        />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map(p => (
            <article key={p.title} className="group relative rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition-all duration-500 hover:-translate-y-1">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute top-4 left-4 size-10 rounded-full bg-gold-gradient grid place-items-center text-gold-foreground font-display font-bold">{p.letter}</div>
                <div className="absolute bottom-4 left-4 size-10 rounded-full glass grid place-items-center text-white">{p.icon}</div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <a href="#contact" className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                  Learn more <ArrowRight className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- School Visit -------------------- */
function SchoolVisit() {
  const timeline = [
    { time: "09:00", title: "Leadership Session", desc: "Inspiring opening on character, vision and civic responsibility." },
    { time: "10:30", title: "Future Technology Introduction", desc: "AI, drones, renewable energy and Africa's tech opportunity." },
    { time: "12:00", title: "Robotics & Hardware Demos", desc: "Hands-on with sensors, microcontrollers and robotic kits." },
    { time: "14:00", title: "Innovation Challenge", desc: "Teams design solutions to real community problems." },
    { time: "15:30", title: "Career Guidance", desc: "Pathways into engineering, tech, science and entrepreneurship." },
  ];
  return (
    <section className="py-24 sm:py-32 bg-secondary/40 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <SectionTitle
              eyebrow="Future Builders School Visit"
              title={<>One day. One school. <span className="text-primary">A spark that lasts a lifetime.</span></>}
              subtitle="Our flagship school visit brings leadership, robotics demos and an innovation challenge directly into classrooms across Africa."
            />
            <div className="mt-8 rounded-2xl overflow-hidden border border-border shadow-elegant">
              <img src={pStem} alt="School visit" loading="lazy" className="w-full aspect-[4/3] object-cover" />
            </div>
            <div className="mt-8 rounded-2xl bg-primary-gradient p-6 sm:p-8 text-primary-foreground shadow-elegant">
              <Quote className="size-8 text-gold mb-3" />
              <p className="font-display text-xl sm:text-2xl font-semibold leading-snug">
                "We are not only teaching technology. We are raising the next generation of African builders."
              </p>
            </div>
          </div>

          <ol className="relative space-y-6 before:absolute before:left-6 before:top-3 before:bottom-3 before:w-px before:bg-border">
            {timeline.map((t, i) => (
              <li key={t.time} className="relative pl-16">
                <div className="absolute left-0 top-0 size-12 rounded-full bg-card border-2 border-primary grid place-items-center font-display font-bold text-primary shadow-soft">
                  {i + 1}
                </div>
                <div className="rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant transition-shadow">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold-deep font-semibold">
                    <Calendar className="size-3.5" /> {t.time}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Impact + Testimonials -------------------- */
function Impact() {
  const stats = [
    { n: "5,000+", l: "Students Inspired" },
    { n: "50+", l: "Schools Reached" },
    { n: "100+", l: "Volunteers" },
    { n: "20+", l: "Innovation Workshops" },
  ];
  const tests = [
    { q: "Before this program I never thought I could build a robot. Now I'm leading my school's STEM club.", a: "Amara, 16 — Lagos" },
    { q: "Civitas Africa brought a vision of the future into our classroom. Our students will never see themselves the same way again.", a: "Mr. Okoye, Principal" },
    { q: "The leadership sessions changed how I see my role in my community. I want to build, not just consume.", a: "Kwame, 18 — Accra" },
  ];
  return (
    <section id="impact" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Our Impact" title={<>Measurable change across <span className="text-primary">the continent</span>.</>} center />
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.l} className="relative rounded-3xl bg-primary-gradient p-8 text-primary-foreground overflow-hidden shadow-elegant">
              <div className="absolute -top-10 -right-10 size-32 rounded-full bg-gold/20 blur-2xl" />
              <div className="font-display text-5xl font-bold text-gradient-gold">{s.n}</div>
              <div className="mt-3 text-sm uppercase tracking-wider text-white/80">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {tests.map(t => (
            <figure key={t.a} className="rounded-3xl bg-card border border-border p-8 shadow-soft">
              <Quote className="size-7 text-gold mb-4" />
              <blockquote className="text-foreground/85 leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-primary">{t.a}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Gallery -------------------- */
function Gallery() {
  const items = [
    { src: g1, span: "md:col-span-2 md:row-span-2" },
    { src: g2, span: "" },
    { src: g3, span: "" },
    { src: g4, span: "md:col-span-2" },
    { src: pLead, span: "" },
    { src: pEnergy, span: "" },
  ];
  return (
    <section id="gallery" className="py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Gallery" title={<>Moments from the <span className="text-primary">movement</span>.</>} center />
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {items.map((it, i) => (
            <div key={i} className={`relative overflow-hidden rounded-2xl group shadow-soft ${it.span}`}>
              <img src={it.src} alt="" loading="lazy" className="size-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Volunteer -------------------- */
function Volunteer() {
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for joining the movement!", { description: "We'll be in touch shortly." });
    (e.target as HTMLFormElement).reset();
  };
  return (
    <section id="volunteer" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle
              eyebrow="Volunteer"
              title={<>Help Build <span className="text-primary">Africa's Future.</span></>}
              subtitle="We need young professionals, engineers, teachers, developers, designers and innovators to join the mission. Whatever your craft — Africa needs it."
            />
            <ul className="mt-8 space-y-3">
              {["Mentor students at school visits", "Lead a robotics or coding workshop", "Help organize community innovation projects", "Contribute design, content or engineering skills"].map(x => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-1 size-5 rounded-full bg-gold-gradient grid place-items-center text-gold-foreground"><Check className="size-3" /></span>
                  <span className="text-foreground/80">{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit} className="rounded-3xl bg-card border border-border p-8 shadow-elegant space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">First name</label><Input required className="mt-1.5" placeholder="Amara" /></div>
              <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last name</label><Input required className="mt-1.5" placeholder="Okafor" /></div>
            </div>
            <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label><Input type="email" required className="mt-1.5" placeholder="you@email.com" /></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Country</label><Input required className="mt-1.5" placeholder="Nigeria" /></div>
              <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Skill / Role</label><Input required className="mt-1.5" placeholder="Software Engineer" /></div>
            </div>
            <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Why do you want to join?</label><Textarea className="mt-1.5" rows={4} placeholder="Tell us briefly..." /></div>
            <Button type="submit" size="lg" className="w-full bg-primary-gradient text-primary-foreground">Submit Application <ArrowRight className="size-4" /></Button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Partnership -------------------- */
function Partnership() {
  return (
    <section id="partner" className="py-24 sm:py-32 bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 size-[600px] bg-primary/30 blur-3xl rounded-full" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-4">
            <span className="size-1.5 rounded-full bg-gold" /> Partnership
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Let's build <span className="text-gradient-gold">Africa's future</span> — together.
          </h2>
          <p className="mt-5 text-lg text-white/75">
            We collaborate with schools, universities, NGOs, tech hubs, companies, donors and government organizations
            to scale impact across the continent.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { i: <GraduationCap />, t: "Schools" },
            { i: <Globe2 />, t: "Universities" },
            { i: <Heart />, t: "NGOs" },
            { i: <Cpu />, t: "Tech Hubs" },
            { i: <Rocket />, t: "Companies" },
            { i: <Sparkles />, t: "Donors" },
            { i: <Users />, t: "Government" },
            { i: <Lightbulb />, t: "Innovators" },
          ].map(x => (
            <div key={x.t} className="glass rounded-2xl p-5 flex items-center gap-3">
              <div className="size-10 rounded-xl bg-gold-gradient grid place-items-center text-gold-foreground">{x.i}</div>
              <div className="font-semibold">{x.t}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <a href="#contact"><Button size="lg" className="bg-gold-gradient text-gold-foreground shadow-gold">Become a Partner <ArrowRight className="size-4" /></Button></a>
          <a href="#contact"><Button size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10">Sponsor a Program</Button></a>
        </div>
      </div>
    </section>
  );
}


/* -------------------- Blog -------------------- */
function Blog() {
  const posts = [
    { tag: "Innovation", title: "Why Africa's next decade belongs to its builders", img: pInno, date: "May 12, 2026" },
    { tag: "STEM", title: "Robotics in rural classrooms: what we learned", img: g1, date: "Apr 28, 2026" },
    { tag: "Leadership", title: "Civic responsibility as a 21st-century skill", img: pLead, date: "Apr 04, 2026" },
  ];
  return (
    <section id="blog" className="py-24 sm:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <SectionTitle eyebrow="Insights" title={<>Stories from the <span className="text-primary">field</span>.</>} />
          <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">View all <ArrowRight className="size-4" /></a>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {posts.map(p => (
            <article key={p.title} className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition-all hover:-translate-y-1">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold uppercase tracking-wider">{p.tag}</span>
                  <span className="text-muted-foreground">{p.date}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink group-hover:text-primary transition-colors">{p.title}</h3>
                <a href="#" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Read article <ArrowRight className="size-4" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Contact -------------------- */
function Contact() {
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent!", { description: "We'll get back to you within 48 hours." });
    (e.target as HTMLFormElement).reset();
  };
  return (
    <section id="contact" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionTitle eyebrow="Contact" title={<>Let's start a <span className="text-primary">conversation</span>.</>} subtitle="Schools, partners, volunteers, donors — we'd love to hear from you." />
            <div className="mt-10 space-y-5">
              {[
                { i: <Mail className="size-5" />, l: "Email", v: "hello@civitasafrica.org" },
                { i: <Phone className="size-5" />, l: "Phone", v: "+234 800 000 0000" },
                { i: <MapPin className="size-5" />, l: "Headquarters", v: "Lagos, Nigeria — Operating across Africa" },
              ].map(c => (
                <div key={c.l} className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5 shadow-soft">
                  <div className="size-11 rounded-xl bg-primary-gradient grid place-items-center text-primary-foreground">{c.i}</div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.l}</div>
                    <div className="mt-1 font-medium text-foreground">{c.v}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl overflow-hidden border border-border shadow-soft aspect-[16/9]">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=3.0%2C6.3%2C3.7%2C6.7&layer=mapnik"
                className="w-full h-full"
              />
            </div>
          </div>
          <form onSubmit={submit} className="rounded-3xl bg-card border border-border p-8 shadow-elegant space-y-4 self-start">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</label><Input required className="mt-1.5" /></div>
              <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Organization</label><Input className="mt-1.5" /></div>
            </div>
            <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label><Input type="email" required className="mt-1.5" /></div>
            <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Subject</label><Input required className="mt-1.5" placeholder="School partnership, sponsorship, volunteering..." /></div>
            <div><label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label><Textarea required rows={5} className="mt-1.5" /></div>
            <Button type="submit" size="lg" className="w-full bg-primary-gradient text-primary-foreground">Send Message <ArrowRight className="size-4" /></Button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Footer -------------------- */
function Footer() {
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Subscribed!");
    (e.target as HTMLFormElement).reset();
  };
  return (
    <footer className="bg-ink text-white pt-20 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-white/10 grid place-items-center overflow-hidden">
                <img src={logo} alt="Civitas Africa Foundation" className="size-12 object-cover invert-0" />
              </div>
              <div>
                <div className="font-display font-bold tracking-wide">CIVITAS AFRICA</div>
                <div className="text-xs uppercase tracking-[0.25em] text-white/60">Foundation</div>
              </div>
            </div>
            <p className="mt-5 text-white/70 max-w-md">
              A pan-African movement raising visionary leaders, innovators and engineers
              who will build the continent's future.
            </p>
            <form onSubmit={subscribe} className="mt-6 flex gap-2 max-w-md">
              <Input type="email" required placeholder="Your email" className="bg-white/5 border-white/15 text-white placeholder:text-white/50" />
              <Button type="submit" className="bg-gold-gradient text-gold-foreground shrink-0">Subscribe</Button>
            </form>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-4">Explore</div>
            <ul className="space-y-2.5 text-white/75 text-sm">
              <li><a href="#about" className="hover:text-gold">About</a></li>
              <li><a href="#programs" className="hover:text-gold">Programs</a></li>
              <li><a href="#impact" className="hover:text-gold">Impact</a></li>
              <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
              <li><a href="#blog" className="hover:text-gold">Insights</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-4">Get Involved</div>
            <ul className="space-y-2.5 text-white/75 text-sm">
              <li><a href="#volunteer" className="hover:text-gold">Volunteer</a></li>
              <li><a href="#partner" className="hover:text-gold">Partner</a></li>
              <li><a href="#contact" className="hover:text-gold">Sponsor</a></li>
              <li><a href="#contact" className="hover:text-gold">Contact</a></li>
            </ul>
            <div className="flex gap-3 mt-6">
              {[Twitter, Linkedin, Instagram, Facebook].map((I, i) => (
                <a key={i} href="#" className="size-9 rounded-full glass grid place-items-center hover:bg-gold/20 transition"><I className="size-4" /></a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="text-white/60">© {new Date().getFullYear()} Civitas Africa Foundation. All rights reserved.</div>
          <div className="flex items-center gap-2.5 opacity-50 hover:opacity-90 transition-opacity">
            <img src={founder} alt="EO Thompson" className="size-7 rounded-full object-cover grayscale" />
            <span className="text-xs text-white/60">Founded by <span className="text-white/80">EO Thompson</span></span>
          </div>
          <div className="text-white/70 font-display font-semibold tracking-wide text-xs uppercase">Empowering Citizens. Building Africa.</div>
        </div>
      </div>
    </footer>
  );
}

/* -------------------- Page -------------------- */
function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <About />
      <Mission />
      <Programs />
      <SchoolVisit />
      <Impact />
      <Gallery />
      <Volunteer />
      <Partnership />
      
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
