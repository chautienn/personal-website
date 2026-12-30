import { About } from '@/components/home/about'
import { BeyondBuilds } from '@/components/home/beyond-builds'
import { Hero } from '@/components/home/hero'
import { SelectedWork } from '@/components/home/selected-work'
import { Skills } from '@/components/home/skills'
import { Websites } from '@/components/home/websites'
import { ContactFooter } from '@/components/site/contact-footer'
import { StackSection } from '@/components/site/stack-section'

export default function Home() {
  return (
    <>
      <main id="main">
        <StackSection label="Introduction" className="rounded-t-none shadow-none">
          <Hero />
        </StackSection>
        <StackSection id="work" label="Selected work" className="bg-muted">
          <SelectedWork />
        </StackSection>
        <StackSection id="skills" label="Skills" className="bg-burgundy text-primary-foreground">
          <Skills />
        </StackSection>
        <StackSection id="about" label="About">
          <About />
        </StackSection>
        <StackSection id="beyond" label="Beyond the builds" tone="dark">
          <BeyondBuilds />
        </StackSection>
        <StackSection id="websites" label="Websites" className="bg-muted">
          <Websites />
        </StackSection>
      </main>
      <ContactFooter />
    </>
  )
}
