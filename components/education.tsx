import { GraduationCap } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'

const education = [
  {
    school: 'Universidade Estadual do Piauí (UESPI)',
    degree: 'Bacharelado em Ciência da Computação',
  },
  { school: 'PUC Campinas', degree: 'Business Data Science' },
  {
    school: 'PUC Campinas',
    degree: 'Machine Learning & Strategic Analytics',
  },
  { school: 'Universidad San Carlos', degree: 'Mestrado em Informática' },
  { school: 'FAESF', degree: 'Especialização em Docência' },
]

export function Education() {
  return (
    <section id="formacao" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Acadêmico" title="Formação acadêmica" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <GraduationCap className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold leading-snug text-foreground">
                  {e.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
