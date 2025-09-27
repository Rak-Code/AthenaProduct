import { cn } from "@/lib/utils"

interface TypographyProps {
  children: React.ReactNode
  className?: string
}

export function H1({ children, className }: TypographyProps) {
  return (
    <h1 className={cn(
      "scroll-m-20 text-4xl font-bold tracking-tight text-athena-navy lg:text-5xl",
      className
    )}>
      {children}
    </h1>
  )
}

export function H2({ children, className }: TypographyProps) {
  return (
    <h2 className={cn(
      "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight text-athena-charcoal first:mt-0",
      className
    )}>
      {children}
    </h2>
  )
}

export function H3({ children, className }: TypographyProps) {
  return (
    <h3 className={cn(
      "scroll-m-20 text-2xl font-semibold tracking-tight text-athena-charcoal",
      className
    )}>
      {children}
    </h3>
  )
}

export function H4({ children, className }: TypographyProps) {
  return (
    <h4 className={cn(
      "scroll-m-20 text-xl font-semibold tracking-tight text-athena-charcoal",
      className
    )}>
      {children}
    </h4>
  )
}

export function P({ children, className }: TypographyProps) {
  return (
    <p className={cn(
      "leading-7 text-athena-charcoal [&:not(:first-child)]:mt-6",
      className
    )}>
      {children}
    </p>
  )
}

export function BlockQuote({ children, className }: TypographyProps) {
  return (
    <blockquote className={cn(
      "mt-6 border-l-2 border-athena-olive pl-6 italic text-athena-charcoal",
      className
    )}>
      {children}
    </blockquote>
  )
}

export function InlineCode({ children, className }: TypographyProps) {
  return (
    <code className={cn(
      "relative rounded bg-athena-cream px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-athena-navy",
      className
    )}>
      {children}
    </code>
  )
}

export function Lead({ children, className }: TypographyProps) {
  return (
    <p className={cn(
      "text-xl text-athena-charcoal/90",
      className
    )}>
      {children}
    </p>
  )
}

export function Large({ children, className }: TypographyProps) {
  return (
    <div className={cn(
      "text-lg font-semibold text-athena-navy",
      className
    )}>
      {children}
    </div>
  )
}

export function Small({ children, className }: TypographyProps) {
  return (
    <small className={cn(
      "text-sm font-medium leading-none text-athena-charcoal/80",
      className
    )}>
      {children}
    </small>
  )
}

export function Subtle({ children, className }: TypographyProps) {
  return (
    <p className={cn(
      "text-sm text-athena-charcoal/80",
      className
    )}>
      {children}
    </p>
  )
}

export function Premium({ children, className }: TypographyProps) {
  return (
    <span className={cn(
      "font-semibold text-athena-gold",
      className
    )}>
      {children}
    </span>
  )
}