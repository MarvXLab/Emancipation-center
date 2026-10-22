import { useScrollReveal } from '../hooks/useScrollReveal'

const animations = {
  'fade-up': {
    hidden: { opacity: 0, transform: 'translateY(40px)' },
    visible: { opacity: 1, transform: 'translateY(0)' },
  },
  'fade-in': {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  'slide-left': {
    hidden: { opacity: 0, transform: 'translateX(50px)' },
    visible: { opacity: 1, transform: 'translateX(0)' },
  },
  'slide-right': {
    hidden: { opacity: 0, transform: 'translateX(-50px)' },
    visible: { opacity: 1, transform: 'translateX(0)' },
  },
  'scale-up': {
    hidden: { opacity: 0, transform: 'scale(0.92)' },
    visible: { opacity: 1, transform: 'scale(1)' },
  },
}

export default function ScrollReveal({ children, animation = 'fade-up', delay = 0, duration = 600, className = '', threshold }) {
  const { ref, isVisible } = useScrollReveal({ threshold })
  const anim = animations[animation] || animations['fade-up']

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms ease ${delay}ms`,
        ...(isVisible ? anim.visible : anim.hidden),
      }}
    >
      {children}
    </div>
  )
}
