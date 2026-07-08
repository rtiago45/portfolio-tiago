import { getDictionary, isLocale, type Locale } from "@/content";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Principles } from "@/components/Principles";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { StackMap } from "@/components/StackMap";
import { TraceLine } from "@/components/TraceLine";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const dict = getDictionary(locale);

  return (
    <>
      <BackgroundGrid />
      <Header dict={dict} locale={locale} />
      <TraceLine />

      <main className="relative z-10">
        <Hero dict={dict} />

        <Section id="about" label={dict.about.label} title={dict.about.title}>
          <Reveal delay={0.1}>
            <div className="max-w-2xl space-y-6 leading-relaxed text-muted">
              {dict.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Section>

        <Section
          id="experience"
          label={dict.experience.label}
          title={dict.experience.title}
        >
          <ExperienceTimeline roles={dict.experience.roles} />
          <Credentials dict={dict.credentials} />
        </Section>

        <Section id="stack" label={dict.stack.label} title={dict.stack.title}>
          <StackMap layers={dict.stack.layers} />
        </Section>

        <Section
          id="principles"
          label={dict.principles.label}
          title={dict.principles.title}
        >
          <Principles items={dict.principles.items} />
        </Section>

        <Section
          id="contact"
          label={dict.contact.label}
          title={dict.contact.title}
        >
          <Contact dict={dict.contact} />
        </Section>
      </main>

      <Footer text={dict.footer} />
    </>
  );
}
