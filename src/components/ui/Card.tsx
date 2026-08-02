import React from 'react'
import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
  onClick?: () => void
  style?: React.CSSProperties
}

export function Card({ children, className, hoverable, onClick, style }: CardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={clsx(
        'bg-surface-2 border border-border/40 rounded-card p-6 shadow-card',
        hoverable && 'cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200',
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}
export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={clsx('mb-4', className)}>{children}</div>
}

interface CardTitleProps {
  children: React.ReactNode
  className?: string
}
export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={clsx('font-display text-lg text-text-primary leading-tight', className)}>
      {children}
    </h3>
  )
}
