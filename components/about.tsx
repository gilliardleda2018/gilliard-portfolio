import { Briefcase, Building2, GraduationCap, User } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'

const facts = [
  { icon: User, label: 'Nome completo', value: 'Gilliard Cardoso Léda' },
  { icon: Briefcase, label: 'Profissão', value: 'Data Scientist' },
  {
    icon: Building2,
    label: 'Cargo atual',
    value: 'Diretor de TI — Município de Tuntum',
  },
  { icon: Building2, label: 'Empresa', value: 'Aggilli Intelligence' },
]

const credentials = [
  'Graduado em Ciência da Computação',
  'Especialista em Data Science for Business',
  'Especialista em Machine Learning',
  'Especialista em Strategic Analytics',
  'Mestre em Informática',
]

export function About() {
  return (
    <section id="sobre" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Sobre mim"
          title="Dados, inteligência e impacto social"
          description="Atuo desenvolvendo soluções de Inteligência Artificial, Analytics e Sistemas Inteligentes para apoio à tomada de decisão no setor público e privado."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-pretty text-base leading-relaxed text-muted-foreground">
              <p>
                Profissional com mais de 8 anos de experiência atuando em Ciência
                de Dados, Inteligência Artificial, Machine Learning, Business
                Intelligence, Analytics, Geoprocessamento e Transformação
                Digital.
              </p>
              <p>
                Especialista em desenvolver soluções baseadas em dados para
                governos, organizações públicas e empresas privadas, unindo
                visão estratégica e tecnologia de ponta para gerar resultados
                mensuráveis.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <f.icon className="size-4" />
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {f.label}
                      </span>
                    </div>
                    <p className="mt-1.5 font-medium text-foreground">
                      {f.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="size-5 text-primary" />
                <h3 className="font-semibold text-foreground">
                  Resumo de qualificações
                </h3>
              </div>
              <ul className="space-y-3">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
