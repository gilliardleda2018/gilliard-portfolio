'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 8, prefix: '+', label: 'anos de experiência' },
  { value: 20, prefix: '+', label: 'projetos desenvolvidos' },
  { value: 100, prefix: '+', label: 'dashboards entregues' },
  { value: 30, prefix: '+', suffix: ' mil', label: 'pessoas impactadas' },
  { value: 150, prefix: '+', suffix: ' mil', label: 'áreas monitoradas' },
]

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return <span ref={ref}>{count}</span>
}

export function Stats() {
  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="text-center"
              >
                <p className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
                  {s.prefix}
                  <Counter value={s.value} />
                  {s.suffix}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
