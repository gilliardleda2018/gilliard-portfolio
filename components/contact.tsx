'use client'

import { useState } from 'react'
import { GraduationCap, Link2, Send } from 'lucide-react'
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  YoutubeIcon,
} from '@/components/brand-icons'
import { Reveal, SectionHeading } from '@/components/reveal'

const socials = [
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
  { icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
  { icon: WhatsappIcon, label: 'WhatsApp', href: 'https://wa.me/' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://youtube.com' },
  { icon: GraduationCap, label: 'Lattes', href: 'http://lattes.cnpq.br' },
  { icon: GraduationCap, label: 'Scholar', href: 'https://scholar.google.com' },
  { icon: Link2, label: 'ORCID', href: 'https://orcid.org' },
  { icon: Link2, label: 'ResearchGate', href: 'https://researchgate.net' },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contato" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos construir algo inteligente"
          description="Disponível para projetos de Inteligência Artificial, Ciência de Dados e Transformação Digital no setor público e privado."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="space-y-4 rounded-2xl border border-border bg-card p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Nome" type="text" />
                <Field id="email" label="Email" type="email" />
              </div>
              <Field id="phone" label="Telefone" type="tel" />
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  placeholder="Conte sobre o seu projeto..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Send className="size-4" />
                {sent ? 'Mensagem enviada!' : 'Enviar Mensagem'}
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground">Redes sociais</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Conecte-se e acompanhe meu trabalho.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 rounded-xl border border-border bg-secondary/40 p-4 text-center transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <s.icon className="size-5 text-primary" />
                    <span className="text-xs text-muted-foreground">
                      {s.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type,
}: {
  id: string
  label: string
  type: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={type !== 'tel'}
        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
      />
    </div>
  )
}
