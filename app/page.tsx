import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import CategoryGrid from '@/components/home/CategoryGrid'
import ServicesPreview from '@/components/home/ServicesPreview'
import CallToAction from '@/components/home/CallToAction'

export const metadata: Metadata = {
  title: 'CERAK Ventures — Payless for Home Goodies',
  description: 'Quality housewares, beverages, beauty products, refrigeration parts, and services at affordable prices.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <ServicesPreview />
      <CallToAction />
    </>
  )
}
