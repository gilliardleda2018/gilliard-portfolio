import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'

const projects = [
  {
    name: 'GeoAlerta AI',
    image: '/projects/geoalerta-ai.png',
    description:
      'Plataforma baseada em IA para monitoramento de enchentes e riscos hidrológicos.',
    highlights: [
      '21.394 microcélulas monitoradas',
      'IA preditiva',
      'Integração meteorológica',
      'Apoio à Defesa Civil',
    ],
  },
  {
    name: 'GeoAlerta SP',
    image: '/projects/geoalerta-sp.png',
    description: 'Sistema de monitoramento climático para São Paulo.',
    highlights: [
      '153.607 microcélulas',
      'Modelos ConvLSTM',
      'IA espacial',
      'Previsão de riscos urbanos',
    ],
  },
  {
    name: 'Atlas Municipal Inteligente',
    image: '/projects/atlas-municipal.png',
    description: 'Sistema geoespacial para gestão pública baseada em dados.',
    highlights: ['Inteligência territorial', 'Decisão orientada a dados'],
  },
]

export function Projects() {
  return (
    <section id="projetos" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos em destaque"
          description="Soluções de inteligência artificial e geotecnologia desenvolvidas para impacto real em escala territorial."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image || '/placeholder.svg'}
                    alt={`Interface do projeto ${p.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contato"
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground"
                  >
                    Ver Projeto
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
