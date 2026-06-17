import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Gilliard Cardoso Léda | Cientista de Dados & Especialista em IA',
  description:
    'Cientista de Dados, Engenheiro de IA e Especialista em Inteligência Geoespacial. Transformando dados em decisões estratégicas para governos e empresas.',
  generator: 'v0.app',
  keywords: [
    'Gilliard Cardoso Léda',
    'Cientista de Dados',
    'Inteligência Artificial',
    'Machine Learning',
    'Geotecnologias',
    'Transformação Digital',
    'Business Intelligence',
  ],
  openGraph: {
    title: 'Gilliard Cardoso Léda | Cientista de Dados & Especialista em IA',
    description:
      'Transformando dados em decisões estratégicas através da Inteligência Artificial, Ciência de Dados e Inteligência Territorial.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101620',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
