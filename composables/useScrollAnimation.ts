export function useScrollAnimation() {
  const observeElements = () => {
    if (typeof window === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = el.dataset.delay ? parseFloat(el.dataset.delay) : 0
            setTimeout(() => {
              el.classList.add('visible')
            }, delay * 1000)
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.3 }
    )

    document.querySelectorAll('.scroll-animate, .scroll-animate-card').forEach((el) => {
      observer.observe(el)
    })

    return observer
  }

  return { observeElements }
}
