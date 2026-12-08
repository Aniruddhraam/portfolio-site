const prefersReducedMotion = window.matchMedia(
	"(prefers-reduced-motion: reduce)",
).matches

if (!prefersReducedMotion && "IntersectionObserver" in window) {
	const sections = Array.from(document.querySelectorAll<HTMLElement>(".reveal"))
	const pending = sections.filter(
		(el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
	)

	if (pending.length > 0) {
		for (const el of pending) {
			el.classList.add("reveal--pending")
		}

		let remaining = pending.length
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue
					entry.target.classList.remove("reveal--pending")
					observer.unobserve(entry.target)
					remaining -= 1
					if (remaining === 0) observer.disconnect()
				}
			},
			{ rootMargin: "0px 0px -48px 0px", threshold: 0.01 },
		)

		for (const el of pending) {
			observer.observe(el)
		}
	}
}
