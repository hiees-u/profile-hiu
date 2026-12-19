export function useScrollSpy(sectionIds: string[]) {
  const activeSection = useState<string>('active-section', () => 'home')
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) activeSection.value = visible.target.id
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    )
    sectionIds.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer?.observe(section)
    })
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { activeSection }
}
