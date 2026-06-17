'use client'

import { motion } from 'framer-motion'
import {
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Database,
  Globe2,
  LineChart,
} from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'

const groups = [
  {
    icon: LineChart,
    title: 'Ciência de Dados',
    level: 95,
    skills: ['Python', 'R', 'Pandas', 'NumPy', 'Scikit-Learn', 'TensorFlow', 'PyTorch'],
  },
  {
    icon: Brain,
    title: 'Inteligência Artificial',
    level: 92,
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'LLMs', 'Generative AI'],
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    level: 90,
    skills: ['Power BI', 'Dashboards', 'KPIs', 'Analytics'],
  },
  {
    icon: Database,
    title: 'Big Data',
    level: 82,
    skills: ['Hadoop', 'Spark', 'Data Engineering'],
  },
  {
    icon: Globe2,
    title: 'Geotecnologias',
    level: 93,
    skills: ['QGIS', 'ArcGIS', 'GeoPandas', 'PostGIS', 'Remote Sensing'],
  },
  {
    icon: Cloud,
    title: 'Cloud',
    level: 85,
    skills: ['AWS', 'Google Cloud', 'Azure', 'Render', 'Vercel'],
  },
  {
    icon: Code2,
    title: 'Desenvolvimento',
    level: 88,
    skills: ['FastAPI', 'React', 'JavaScript', 'TypeScript', 'Node.js', 'Git'],
  },
]

export function Skills() {
  return (
    <section id="competencias" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Stack técnico"
          title="Competências técnicas"
          description="Um conjunto de habilidades que cobre toda a cadeia de valor dos dados — da engenharia à inteligência aplicada."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 2) * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <g.icon className="size-5" />
                    </span>
                    <h3 className="font-semibold text-foreground">{g.title}</h3>
                  </div>
                  <span className="font-mono text-sm text-primary">
                    {g.level}%
                  </span>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${g.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
