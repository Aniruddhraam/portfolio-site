import type {
	ExperienceItem,
	HonorItem,
	PortfolioData,
	ProjectItem,
	PublicationItem,
} from "./data/portfolioData.ts"
import { icons, iconSprite } from "./icons.ts"

const esc = (value: string): string =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;")

const renderExperience = (exp: ExperienceItem): string => `
	<article class="card exp">
		<div class="badge">${icons.briefcase}</div>
		<div class="exp-body">
			<div class="exp-head">
				<h3>${esc(exp.role)}</h3>
				<span class="pill-date">${esc(exp.date)}</span>
			</div>
			<p class="accent-label">${esc(exp.company)}</p>
			<ul class="pts pts-lg">
				${exp.points.map((point) => `<li>${esc(point)}</li>`).join("")}
			</ul>
		</div>
	</article>`

const renderProject = (project: ProjectItem): string => {
	const inner = `
		<div class="card-top">
			${icons.folderGit2}
			<div class="meta">
				<span class="date">${esc(project.date)}</span>
				${project.url ? icons.externalLink : ""}
			</div>
		</div>
		<h3>${esc(project.name)}</h3>
		<p class="desc">${esc(project.description)}</p>
		${
			project.points.length > 0
				? `<ul class="pts">${project.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>`
				: ""
		}
		<ul class="tags" aria-label="Technologies">
			${project.stack.map((tech) => `<li>${esc(tech)}</li>`).join("")}
		</ul>`

	return project.url
		? `<a class="card link-card" href="${esc(project.url)}" target="_blank" rel="noreferrer">${inner}</a>`
		: `<article class="card">${inner}</article>`
}

const renderPublication = (pub: PublicationItem): string => {
	const inner = `
		<div class="card-top compact">
			<span class="type-pill">${esc(pub.type)}</span>
			<div class="meta">
				<span class="year">${esc(pub.year)}</span>
				${pub.url ? icons.externalLink : ""}
			</div>
		</div>
		<h3 class="sm">${esc(pub.title)}</h3>
		<p class="venue">${esc(pub.venue)}</p>
		<p class="authors">${esc(pub.authors)}</p>
		<p class="desc sm push">${esc(pub.description)}</p>`

	return pub.url
		? `<a class="card link-card" href="${esc(pub.url)}" target="_blank" rel="noreferrer">${inner}</a>`
		: `<article class="card">${inner}</article>`
}

const renderHonor = (honor: HonorItem): string => `
	<article class="card">
		<div class="card-top compact">
			<span class="issuer">${esc(honor.issuer)}</span>
			<span class="year">${esc(honor.year)}</span>
		</div>
		<h3 class="sm">${esc(honor.title)}</h3>
		<p class="desc sm">${esc(honor.description)}</p>
	</article>`

const renderSkills = (title: string, items: string[]): string => `
	<div class="skill-group">
		<h3>${esc(title)}</h3>
		<ul class="skills">
			${items.map((skill) => `<li>${esc(skill)}</li>`).join("")}
		</ul>
	</div>`

export const renderPortfolio = (data: PortfolioData): string => {
	const { about, experience, openSource, projects, honorsAndPublications, skills } = data
	const year = new Date().getFullYear()

	return `${iconSprite}
<main>
	<section class="hero" aria-label="Introduction">
		<div class="hero-inner">
			<h1>${esc(about.name)}</h1>
			<p class="role">${esc(about.title)}</p>
			<p class="bio">${esc(about.interests)}</p>
			<p class="loc">Based in ${esc(about.location)}</p>
		</div>
	</section>

	<section id="experience" class="sec reveal">
		<div class="wrap">
			<h2>Experience.</h2>
			<div class="stack">
				${experience.map(renderExperience).join("")}
			</div>
		</div>
	</section>

	<section id="projects" class="sec reveal">
		<div class="wrap">
			<div class="sub">
				<h2>Open Source Libraries.</h2>
				<div class="grid">
					${openSource.map(renderProject).join("")}
				</div>
			</div>

			<div>
				<div class="head-row head-row--act">
					<h2>Selected Work.</h2>
					<a
						class="ic-btn"
						href="https://github.com/Aniruddhraam"
						target="_blank"
						rel="noreferrer"
						title="View all repositories on GitHub"
						aria-label="View all repositories on GitHub"
					>${icons.github}</a>
				</div>
				<div class="grid">
					${projects.map(renderProject).join("")}
				</div>
			</div>
		</div>
	</section>

	<section id="honors" class="sec reveal">
		<div class="wrap">
			<div class="sub">
				<div class="head-row">
					${icons.bookOpen}
					<h2>Research &amp; Publications.</h2>
				</div>
				<div class="grid">
					${honorsAndPublications.publications.map(renderPublication).join("")}
				</div>
			</div>

			<div>
				<div class="head-row">
					${icons.award}
					<h2>Honors &amp; Competitive Achievements.</h2>
				</div>
				<div class="grid">
					${honorsAndPublications.honors.map(renderHonor).join("")}
				</div>
			</div>
		</div>
	</section>

	<section id="skills" class="sec reveal">
		<div class="wrap">
			<h2>Toolkit.</h2>
			${renderSkills("Languages", skills.languages)}
			${renderSkills("Machine Learning & AI", skills.ml_ai)}
			${renderSkills("Systems & Infrastructure", skills.systems_infra)}
		</div>
	</section>
</main>

<footer class="foot">
	<div class="wrap">
		<p>&copy; ${year} ${esc(about.name)}. All rights reserved.</p>
		<nav aria-label="Contact and profiles">
			<a href="mailto:${esc(about.email)}">Contact</a>
			<a href="https://github.com/Aniruddhraam" target="_blank" rel="noreferrer">GitHub</a>
			<a href="https://www.linkedin.com/in/aniruddhraam-srinivasan/" target="_blank" rel="noreferrer">LinkedIn</a>
		</nav>
	</div>
</footer>`
}
