import { AnimatedHeroTitle } from "@/components/animated-hero-title";
import { AnimatedSkillCloud } from "@/components/animated-skill-cloud";
import { ContactForm } from "@/components/contact-form";
import { MagneticButton } from "@/components/magnetic-button";
import { ProjectCard } from "@/components/project-card";
import { ScrollParallax } from "@/components/scroll-parallax";
import { ScrollProgress } from "@/components/scroll-progress";
import { SectionReveal } from "@/components/section-reveal";
import { caseStudies, services, skills, socialLinks, testimonials } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const navItems = ["About", "Expertise", "Work", "Contact"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  jobTitle: "Digital strategist and web experience designer",
  description: siteConfig.description,
  sameAs: socialLinks
    .filter((link) => link.href.startsWith("http"))
    .map((link) => link.href),
  knowsAbout: [
    "Brand strategy",
    "Web experience design",
    "Next.js",
    "TypeScript",
    "Framer Motion",
    "SEO",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <main id="main-content" className="overflow-hidden text-ink">
      <ScrollProgress />
      <header className="section-padding fixed inset-x-0 top-0 z-50">
        <nav
          aria-label="Primary navigation"
          className="mx-auto mt-3 grid max-w-7xl gap-3 rounded-[8px] border border-ink/10 bg-paper/88 px-3 py-3 shadow-sm backdrop-blur-xl sm:rounded-full sm:px-4 md:mt-4 md:flex md:items-center md:justify-between md:px-6"
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              className="text-xs font-bold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.2em]"
            >
              Hasan Shkera
            </a>
            <a
              href="#contact"
              className="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-graphite sm:text-sm md:hidden"
            >
              Start
            </a>
          </div>
          <div className="flex items-center justify-between gap-2 overflow-x-auto text-xs text-ink/70 [scrollbar-width:none] sm:justify-center sm:gap-5 sm:text-sm md:gap-7">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="shrink-0 rounded-full px-2 py-1 transition-colors hover:text-ink sm:px-0"
              >
                {item}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-graphite md:inline-flex"
          >
            Start a Project
          </a>
        </nav>
      </header>

      <section
        id="top"
        aria-labelledby="hero-title"
        className="section-padding hero-cinema relative min-h-screen overflow-hidden pt-40 sm:pt-36 md:pt-40"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(185,147,98,0.22),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(78,91,74,0.2),transparent_30%),linear-gradient(135deg,rgba(246,243,238,0.96),rgba(232,224,213,0.82)_52%,rgba(18,18,17,0.12))]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-paper via-paper/65 to-transparent" />
        <ScrollParallax
          offset={24}
          className="pointer-events-none absolute left-1/2 top-28 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full border border-ink/10 opacity-50 sm:h-[32rem] sm:w-[32rem] md:top-24 md:h-[42rem] md:w-[42rem] md:opacity-60"
        />
        <ScrollParallax
          offset={-32}
          className="pointer-events-none absolute right-[-16rem] top-20 h-[28rem] w-[28rem] rounded-full border border-brass/25 opacity-50 md:right-[-12rem] md:top-16 md:h-[38rem] md:w-[38rem] md:opacity-70"
        />

        <div className="relative mx-auto grid min-h-[calc(100vh-10rem)] max-w-7xl gap-8 md:gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div className="max-w-5xl pb-4 md:pb-10">
            <SectionReveal>
              <div className="mb-5 inline-flex max-w-full items-center gap-3 rounded-full border border-ink/10 bg-white/45 px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/62 backdrop-blur-md sm:mb-6 sm:px-4 sm:text-xs sm:tracking-[0.24em]">
                <span className="h-1.5 w-1.5 rounded-full bg-moss" />
                Available for premium builds
              </div>
            </SectionReveal>

            <AnimatedHeroTitle id="hero-title" />

            <SectionReveal delay={0.78}>
              <p className="mt-6 max-w-2xl text-base leading-7 text-ink/70 sm:text-lg sm:leading-8 md:mt-8 md:text-xl">
                Hasan Shkera creates cinematic, conversion-minded brand and web
                systems for founders, consultants, and teams ready to look more
                credible before the first conversation.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
                <MagneticButton href="#contact">Hire Hasan</MagneticButton>
                <MagneticButton href="#contact" variant="light">
                  Start a Project
                </MagneticButton>
              </div>
              <div aria-label="Core services" className="mt-8 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-ink/10 bg-ink/10 sm:mt-10 sm:grid-cols-3">
                {["Brand systems", "Web builds", "Growth assets"].map((item) => (
                  <div key={item} className="bg-paper/72 p-3 backdrop-blur-md sm:p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/52">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.35} variant="scale" className="relative pb-12 md:pb-10">
            <div className="relative min-h-[390px] overflow-hidden rounded-[8px] bg-ink p-4 text-paper shadow-soft sm:min-h-[460px] sm:p-5 lg:min-h-[540px]">
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(185,147,98,0.42),transparent_30%),radial-gradient(circle_at_70%_70%,rgba(78,91,74,0.52),transparent_34%),linear-gradient(150deg,rgba(18,18,17,0.35),rgba(18,18,17,0.98))]" />
              <div aria-hidden="true" className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(90deg,rgba(246,243,238,.7)_1px,transparent_1px),linear-gradient(rgba(246,243,238,.7)_1px,transparent_1px)] [background-size:38px_38px]" />
              <div aria-hidden="true" className="absolute -right-20 top-16 h-64 w-64 rounded-full border border-paper/20" />
              <div aria-hidden="true" className="absolute -bottom-28 left-10 h-72 w-72 rounded-full border border-brass/30" />
              <div className="relative flex h-full min-h-[360px] flex-col justify-between sm:min-h-[420px] lg:min-h-[500px]">
                <div className="flex flex-col gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-paper/60 sm:flex-row sm:justify-between sm:text-xs sm:tracking-[0.22em]">
                  <span>Industry-facing portfolio</span>
                  <span>Dubai / Global</span>
                </div>
                <div className="max-w-sm">
                  <p className="font-display text-5xl leading-[0.9] sm:text-6xl md:text-7xl md:leading-[0.88]">
                    Built for first impressions that hold.
                  </p>
                </div>
                <div className="grid gap-3">
                  {["Strategy", "Identity", "Experience"].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center justify-between border-t border-paper/20 py-3 sm:py-4"
                    >
                      <span className="font-display text-3xl sm:text-4xl">{item}</span>
                      <span className="text-sm text-paper/60">0{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="section-padding content-auto py-16 sm:py-20 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-6 border-t border-ink/12 pt-8 md:grid-cols-[0.7fr_1.3fr] md:gap-10 md:pt-10">
          <SectionReveal>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-ink/45">
              About
            </p>
          </SectionReveal>
          <SectionReveal delay={0.08} variant="scale">
            <h2 id="about-title" className="text-balance font-display text-4xl leading-[0.98] sm:text-5xl md:text-7xl md:leading-[0.95]">
              Strategy-led execution with the finish of a premium studio.
            </h2>
            <div className="mt-6 grid gap-5 text-base leading-7 text-ink/68 md:mt-8 md:grid-cols-2 md:gap-6 md:leading-8">
              <p>
                Hasan works across brand, web, and digital growth to help
                industry-facing companies look more credible, communicate with
                more precision, and convert attention into qualified leads.
              </p>
              <p>
                The work is designed to feel calm, direct, and commercially useful:
                strong positioning, intentional motion, structured content, and
                systems that remain easy to maintain after launch.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section id="expertise" aria-labelledby="expertise-title" className="section-padding content-auto bg-ink py-16 text-paper sm:py-20 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionReveal className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end md:gap-6">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-paper/45">
                Expertise
              </p>
              <h2 id="expertise-title" className="max-w-3xl font-display text-4xl leading-[0.98] sm:text-5xl md:text-7xl md:leading-none">
                High-trust assets for serious commercial moments.
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-paper/62 md:max-w-sm">
              Every engagement is shaped around the visible moments that influence
              confidence: first impression, proof, offer, and next step.
            </p>
          </SectionReveal>
          <div className="grid gap-px overflow-hidden rounded-[8px] border border-paper/12 bg-paper/12 sm:grid-cols-2">
            {services.map((service, index) => (
              <SectionReveal
                key={service.title}
                delay={index * 0.06}
                variant="scale"
                className="bg-ink p-6 transition-colors hover:bg-graphite sm:p-7 md:p-10"
              >
                <span className="text-sm text-brass">0{index + 1}</span>
                <h3 className="mt-10 font-display text-3xl sm:mt-12 sm:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-md leading-7 text-paper/62">{service.copy}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="section-padding content-auto py-16 sm:py-20 md:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionReveal className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[1fr_0.55fr] md:items-end md:gap-6">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-ink/45">
                Featured Work
              </p>
              <h2 id="work-title" className="font-display text-4xl leading-[0.98] sm:text-5xl md:text-7xl md:leading-none">
                Selected systems, launches, and digital experiences.
              </h2>
            </div>
            <p className="leading-7 text-ink/64">
              Case studies are presented as placeholders here so the structure is
              ready for real project proof, metrics, imagery, and outcomes.
            </p>
          </SectionReveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {caseStudies.map((project, index) => (
              <ProjectCard key={project.title} index={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-title" className="section-padding content-auto py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl border-y border-ink/12 py-10 md:py-12">
          <SectionReveal className="grid gap-6 md:grid-cols-[0.45fr_1fr] md:items-start md:gap-8">
            <div>
              <h2 id="skills-title" className="text-sm font-semibold uppercase tracking-[0.25em] text-ink/45">
                Skills / Tools
              </h2>
            </div>
            <AnimatedSkillCloud skills={skills} />
          </SectionReveal>
        </div>
      </section>

      <section aria-labelledby="testimonials-title" className="section-padding content-auto py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionReveal className="mb-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-ink/45">
              Testimonials
            </p>
            <h2 id="testimonials-title" className="font-display text-4xl leading-[0.98] sm:text-5xl md:text-7xl md:leading-none">
              Client words, ready for proof.
            </h2>
          </SectionReveal>
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {testimonials.map((testimonial, index) => (
              <SectionReveal
                key={testimonial.role}
                delay={index * 0.08}
                className="rounded-[8px] border border-ink/10 bg-white/70 p-6 sm:p-8"
              >
                <p className="font-display text-2xl leading-tight sm:text-3xl">
                  “{testimonial.quote}”
                </p>
                <div className="mt-8 text-sm text-ink/58">
                  <p className="font-semibold text-ink">{testimonial.name}</p>
                  <p>{testimonial.role}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="section-padding content-auto bg-bone py-16 sm:py-20 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <SectionReveal>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-ink/45">
              Contact
            </p>
            <h2 id="contact-title" className="font-display text-4xl leading-[0.98] sm:text-5xl md:text-7xl md:leading-none">
              Bring the next serious version of your brand online.
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-ink/66 md:mt-7 md:max-w-lg md:leading-8">
              Share the shape of the project, the commercial goal, and where the
              current experience is underperforming. Hasan will respond with a
              clear next step.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <ContactForm />
          </SectionReveal>
        </div>
      </section>

      <footer className="section-padding bg-ink py-9 text-paper md:py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <div>
            <p className="font-display text-3xl">Hasan Shkera</p>
            <p className="mt-2 text-sm text-paper/50">
              Premium digital portfolio and creative systems.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-paper/62 sm:gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-paper"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
      </main>
    </>
  );
}
