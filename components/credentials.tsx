import { Award, BookOpen, FileText } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/reveal'

const certifications = [
  'Power BI',
  'Data Science',
  'Machine Learning',
  'Big Data',
  'Analytics',
  'Hadoop',
  'Business Intelligence',
]

export function Credentials() {
  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Credenciais"
          title="Certificações & Publicações"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-card p-6">
              <div className="mb-5 flex items-center gap-2">
                <Award className="size-5 text-primary" />
                <h3 className="font-semibold text-foreground">Certificações</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {certifications.map((c) => (
                  <span
                    key={c}
                    className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-secondary-foreground"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-border bg-card p-6">
              <div className="mb-5 flex items-center gap-2">
                <FileText className="size-5 text-primary" />
                <h3 className="font-semibold text-foreground">
                  Publicações & Pesquisas
                </h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 rounded-lg bg-secondary/50 p-3">
                  <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Artigos científicos
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-lg bg-secondary/50 p-3">
                  <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Projetos acadêmicos
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
                  <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                      Livro
                    </span>
                    <p className="font-medium text-foreground">
                      &ldquo;O Mundo de Cá&rdquo;
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
