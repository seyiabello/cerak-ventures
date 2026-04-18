import { HTMLAttributes } from 'react'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  bg?: 'white' | 'gray' | 'green' | 'dark'
  size?: 'sm' | 'md' | 'lg'
}

const bgs = {
  white: 'bg-white',
  gray: 'bg-gray-50',
  green: 'bg-brand-50',
  dark: 'bg-brand-900 text-white',
}

const sizes = {
  sm: 'py-12',
  md: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
}

export default function Section({ bg = 'white', size = 'md', className = '', children, ...props }: SectionProps) {
  return (
    <section className={`${bgs[bg]} ${sizes[size]} ${className}`} {...props}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
