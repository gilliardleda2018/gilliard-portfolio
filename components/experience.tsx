import { Reveal, SectionHeading } from '@/components/reveal'

const jobs = [
  {
    role: 'Diretor de Tecnologia da Informação',
    org: 'Prefeitura Municipal de Tuntum',
    period: '2025 — Atual',
    items: [
      'Modernização tecnológica',
      'Transformação digital',
      'Governança de dados',
      'Sistemas públicos',
    ],
  },
  {
    role: 'Cientista de Dados',
    org: 'Aggilli Intelligence',
    period: '2018 — Atual',
    items: [
      'Modelagem preditiva',
      'Machine Learning',
      'Business Intelligence',
      'IA aplicada à gestão pública',
      'Geoprocessamento',
    ],
  },
  {
    role: 'Professor',
    org: 'Centro Educa Mais',
    period: '2025 — Atual',
    items: ['Informática', 'Programação', 'Tecnologia'],
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="border-t border-border py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Trajetória"
          title="Experiência profissional"
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-1/2"
          />
          <div className="space-y-10">
            {jobs.map((job, i) => (
              <Reveal key={job.role} delay={i * 0.05}>
                <div
                  className={`relative pl-8 md:w-1/2 md:pl-0 ${
                    i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <span
                    className={`absolute top-1.5 z-10 flex size-4 items-center justify-center rounded-full border-2 border-primary bg-background left-0 ${
                      i % 2 === 0
                        ? 'md:left-auto md:-right-2'
                        : 'md:-left-2'
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-primary" />
                  </span>
                  <div className="rounded-xl border border-border bg-card p-5">
                    <span className="font-mono text-xs text-primary">
                      {job.period}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-foreground">
                      {job.role}
                    </h3>
                    <p className="text-sm text-muted-foreground">{job.org}</p>
                    <ul
                      className={`mt-3 flex flex-wrap gap-2 ${
                        i % 2 === 0 ? 'md:justify-end' : ''
                      }`}
                    >
                      {job.items.map((it) => (
                        <li
                          key={it}
                          className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
