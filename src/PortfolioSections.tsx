import { useEffect, useLayoutEffect, useRef, useState } from "react"
import "./portfolio-sections.css"
import { section, type SectionId } from "./sections"
import { labPosts } from "./lab"

/* ------------------------------------------------------------------
   Portfolio sections after Selected Work: Experience, Education, Lab,
   About, Associations and Contact (the order in sections.ts). Content restored from experiment/photo-desk.
   Section ids match the homepage hotspots and navigation.
------------------------------------------------------------------- */

type Role = {
  id: string
  when: string
  organization: string
  unit?: string
  /** Theme of the work, shown as the entry's headline. */
  theme: string
  /** Formal job title, shown quietly beneath the headline. */
  title: string
  text: string
  /** Selected skills, project themes or contributions. */
  highlights: string[]
  /** Public work related to the role: announcements, publications, case studies. */
  related?: { label: string; href: string }[]
  /** Recognition for the work in this role, styled like the Education awards. */
  award?: { name: string; year: string; category?: string; organization: string }
  /** A small linked credit beneath the role, e.g. a presentation. */
  credit?: { kicker: string; title: string; href: string }
  /** A related piece of work shown inside the entry. */
  feature?: {
    kicker: string
    title: string
    text: string
    recognition: string
    links: { label: string; href?: string }[]
  }
}

/* The written proposal is not yet published online; add its URL here and
   the "Read the proposal" link appears. */
const POLICY_PROPOSAL_URL: string | undefined = undefined

/* Most recent first. */
const roles: Role[] = [
  {
    id: "role-critical-minerals",
    when: "Nov 2022 – Present",
    organization: "Natural Resources Canada",
    unit: "Critical Minerals Centre of Excellence",
    theme: "Critical minerals & clean energy",
    title: "Policy Analyst",
    text: "Led the rare earth, cobalt and nickel projects for the $2B Canada Critical Minerals Accelerator, shaped its investment strategy and pipeline, and recommended equity, debt and offtake structures. Managed the project portfolio for the $1.5B Strategic Response Fund critical minerals stream, directed technical and commercial due diligence on critical minerals and clean technology projects, and coordinated cross-functional teams across engineering, finance, legal and policy. Led departmental negotiations and helped structure first-of-kind critical minerals offtake agreements with Rio Tinto and Nouveau Monde Graphite, securing contractual rights to future mineral supply for Canada.",
    highlights: [
      "Project due diligence",
      "Investment strategy",
      "Commercial negotiations",
      "Cross-functional project leadership",
    ],
    related: [
      {
        label: "Government of Canada announcement: critical minerals offtake arrangements (Oct. 2025)",
        href: "https://www.canada.ca/en/natural-resources-canada/news/2025/10/canada-unlocks-25-new-investments-and-partnerships-with-9-allied-countries-to-secure-critical-minerals-supply-chains.html",
      },
      { label: "Case study: Critical minerals", href: "#case-study/critical-minerals" },
    ],
    award: {
      name: "Departmental Achievement Award",
      year: "2026",
      category: "Defence Industrial Strategy & Stockpiling",
      organization: "Natural Resources Canada",
    },
  },
  {
    id: "role-carbon-capture",
    when: "Jan 2022 – Nov 2022",
    organization: "Natural Resources Canada",
    unit: "Carbon Capture Division",
    theme: "Carbon management",
    title: "Policy Analyst",
    text: "Analyzed carbon capture, utilization and storage (CCUS) technology maturity, market conditions, trade dynamics and regulatory frameworks to inform the development of Canada’s Carbon Management Strategy. Contributed technical analysis and Canadian regulatory expertise to International Energy Agency (IEA) initiatives, including a CCUS regulatory handbook and the Committee on Energy Research and Technology.",
    highlights: [
      "Carbon capture, utilization & storage (CCUS)",
      "Energy technology assessment",
      "International technical collaboration",
    ],
    related: [
      {
        label: "Canada’s Carbon Management Strategy",
        href: "https://natural-resources.canada.ca/energy-sources/carbon-management/canada-s-carbon-management-strategy",
      },
      {
        label: "IEA: Legal and Regulatory Frameworks for CCUS",
        href: "https://www.iea.org/reports/legal-and-regulatory-frameworks-for-ccus",
      },
      { label: "Case study: Energy", href: "#case-study/clean-energy-innovation" },
    ],
  },
  {
    id: "role-intellectual-property",
    when: "Oct 2020 – Jan 2022",
    organization: "Natural Resources Canada",
    unit: "Intellectual Property Division",
    theme: "Intellectual property, AI & emerging technologies",
    title: "Policy Analyst",
    text: "Led analysis of Canada’s intellectual property landscape, AI and emerging technologies, collaborating with external think tanks on AI research and assessing barriers to technology commercialization. Led the development of key performance indicators (KPIs) to evaluate the Intellectual Property Division’s impact and inform program improvements.",
    highlights: ["Artificial intelligence", "Intellectual property", "Performance measurement"],
    award: {
      name: "Strategic Policy & Innovation Merit Award",
      year: "2023",
      organization: "Natural Resources Canada",
    },
  },
  {
    id: "role-forwater",
    when: "Feb 2019 – Jul 2020",
    organization: "University of Waterloo",
    unit: "forWater Network",
    theme: "Water security & climate adaptation",
    title: "Researcher",
    text: "Collaborated with economists to develop an engineering and policy framework for assessing climate-related risks to drinking water security and informing adaptation planning, presenting findings at the 2020 forWater Network Research Conference. Analyzed operational challenges facing drinking water utilities, with research findings presented at the 2023 National Water and Wastewater Conference.",
    highlights: ["Water security", "Climate adaptation", "Engineering research", "Interdisciplinary collaboration"],
    feature: {
      kicker: "Policy proposal · 2019",
      title: "A Holistic Approach to Measuring Drinking Water Success in Indigenous Communities",
      text: "Developed in connection with this water security work: a policy proposal arguing that boil water advisories alone do not capture the state of drinking water in Indigenous communities, and recommending new measures of drinking water success created in collaboration with Indigenous communities — from water quality to residents’ satisfaction with their tap water and health outcomes.",
      recognition: "Runner-up, Canadian Science Policy Centre, 5th Annual Science Policy Awards of Excellence — Youth Category (2019)",
      links: [
        { label: "Read the proposal", href: POLICY_PROPOSAL_URL },
        { label: "Watch the policy interview", href: "https://www.youtube.com/watch?v=ECDsMIN_8EY" },
      ],
    },
  },
  {
    id: "role-ontario-tech",
    when: "Sep 2015 – Feb 2019",
    organization: "Ontario Tech University",
    theme: "Research data & visualization",
    title: "Data Management Lead",
    text: "Led research data management and qualitative analysis using NVivo, developing data organization and analysis methods and supervising technical staff for a multi-year research project.",
    highlights: ["Research data management", "Qualitative analysis", "Structured research datasets"],
    credit: {
      kicker: "Co-authored conference presentation · 2016",
      title: "Video diaries of the (un)made",
      href: "https://www.researchgate.net/publication/322444850_Video_diaries_of_the_unmade",
    },
  },
]

/* Career Highlights: four cards above the timeline, for a quick read. */
const careerHighlights = [
  {
    title: "Investment & project evaluation",
    text: "Managed the project portfolio for the $1.5B Strategic Response Fund critical minerals stream, directed technical and commercial due diligence on critical minerals and clean technology projects, and coordinated cross-functional teams across engineering, finance, legal and policy. Shaped investment strategy and developed a project pipeline for the $2 billion Canada Critical Minerals Accelerator.",
  },
  {
    title: "Commercial negotiations",
    text: "Led departmental negotiations and helped structure first-of-kind critical minerals offtake agreements with Rio Tinto and Nouveau Monde Graphite, securing contractual rights to future mineral supply for Canada. The agreements support the development of Canada’s strategic stockpiling capability and strengthen defence supply chains.",
  },
  {
    title: "Science & engineering",
    text: "Background in environmental engineering and mathematical modelling, with award-winning research applying experimental and analytical methods to complex technical challenges.",
  },
  {
    title: "Energy & technology strategy",
    text: "Experience spanning clean energy, carbon management and emerging technologies, connecting technical assessments with investment strategy, commercialization and policy.",
  },
]

/* Career overview above the roles, oldest first; each milestone links to its role. */
const careerMilestones = [
  { year: "2015", label: "Research & data", role: "role-ontario-tech" },
  { year: "2019", label: "Water security", role: "role-forwater" },
  { year: "2020", label: "IP & emerging technology", role: "role-intellectual-property" },
  { year: "2022", label: "Carbon management", role: "role-carbon-capture" },
  { year: "2022–Present", label: "Critical minerals & clean energy", role: "role-critical-minerals" },
]

const education: { degree: string; detail: string; award?: string; link?: { label: string; href: string } }[] = [
  {
    degree: "Master of Applied Science (MASc) in Civil and Environmental Engineering",
    detail: "Water specialization · University of Waterloo",
    award: "First place, American Water Works Association (AWWA) Master’s Academic Achievement Award",
  },
  {
    degree: "BSc, Highest Distinction (Biology and Mathematics)",
    detail: "Ontario Tech University",
    link: {
      label: "Undergraduate water quality research · Ontario Tech University, 2013",
      href: "https://news.ontariotechu.ca/archives/2013/07/uoit-faculty-of-science-professor-and-grad-student-team-up-to-help-with-water-quality-study.php",
    },
  },
  { degree: "BEd", detail: "Ontario Tech University" },
]

/* Skills grouped so the list is easier to scan; Projects & Investment leads. */
const skillGroups = [
  {
    heading: "Projects & investment",
    skills: ["Project due diligence", "Investment strategy", "Project evaluation", "Commercial negotiations", "Agreement structuring"],
  },
  {
    heading: "Technical & analytical",
    skills: ["Techno-economic assessment", "Energy & emerging technologies", "Data analysis & visualization", "Technical research"],
  },
  { heading: "Strategy & policy", skills: ["Strategic analysis", "Technology policy", "Program evaluation"] },
  {
    heading: "Leadership & collaboration",
    skills: ["Cross-functional project leadership", "Multidisciplinary coordination", "Stakeholder engagement"],
  },
]

const toolGroups = [
  { heading: "Data & analytics", tools: ["Power BI", "Excel", "R", "Python (foundational)", "Tableau", "Flourish", "NVivo"] },
  { heading: "Design & AI development", tools: ["Figma Make", "Claude Code"] },
]

/* Dates and fuller descriptions to be added once confirmed. */
const associations = [
  {
    role: "Mentor",
    organization: "Clean Technology Open",
    text: "Mentor within the Clean Technology Open community, contributing to the clean technology entrepreneurship ecosystem.",
    tags: ["Mentorship", "Clean technology", "Entrepreneurship"],
  },
  {
    role: "Volunteer",
    organization: "Women in Clean Technology",
    text: "Volunteer with Women in Clean Technology, taking part in the community of women working across the clean technology sector.",
    tags: ["Volunteering", "Community", "Clean technology"],
  },
]

/**
 * Professional Experience: a horizontal overview whose milestones select a
 * role, and the roles as a vertical timeline. The selected role stays
 * highlighted, and a small brass rocket flies along the rail to it.
 */
function Experience() {
  const [active, setActive] = useState(roles[0].id)
  const list = useRef<HTMLOListElement>(null)
  const car = useRef<HTMLLIElement>(null)
  const arrived = useRef<number | null>(null)
  const activeRef = useRef(roles[0].id)

  // where the rocket parks: just above the selected role's marker on the rail
  const parkingSpot = (roleId: string) => {
    const entry = document.getElementById(roleId)
    const marker = entry?.querySelector<HTMLElement>(".ps-role__when")
    if (!list.current || !entry || !marker) return 0
    return marker.getBoundingClientRect().top - list.current.getBoundingClientRect().top
  }

  // The rocket is moved straight on the page rather than through React state, so
  // following the scroll never re-renders the section and stays smooth on phones.
  const moveCar = (top: number, heading: "down" | "up" | null, tracking: boolean) => {
    const el = car.current
    if (!el) return
    el.style.top = `${top}px`
    el.classList.toggle("ps-car--down", heading === "down")
    el.classList.toggle("ps-car--up", heading === "up")
    el.classList.toggle("ps-car--tracking", tracking)
  }

  useLayoutEffect(() => {
    const place = () => moveCar(parkingSpot(activeRef.current), null, false)
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [])

  useEffect(() => () => {
    if (arrived.current) window.clearTimeout(arrived.current)
  }, [])

  // Scrolling moves the rocket too, in both directions. While the page moves, the rocket
  // rides the rail right beside the middle of the screen, so it never runs ahead of you.
  useEffect(() => {
    let frame = 0
    let idle = 0
    let lastY = window.scrollY
    const follow = () => {
      frame = 0
      const goingDown = window.scrollY >= lastY
      lastY = window.scrollY
      const line = window.innerHeight * 0.45
      let current = roles[0].id
      for (const role of roles) {
        const top = document.getElementById(role.id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line) current = role.id
      }
      if (current !== activeRef.current) {
        activeRef.current = current
        setActive(current)
      }
      const listTop = list.current?.getBoundingClientRect().top ?? 0
      const first = parkingSpot(roles[0].id)
      const last = parkingSpot(roles[roles.length - 1].id)
      moveCar(Math.min(last, Math.max(first, line - listTop)), goingDown ? "down" : "up", true)
      if (arrived.current) window.clearTimeout(arrived.current)
      window.clearTimeout(idle)
      // when scrolling stops the rocket stays put and just turns upright
      idle = window.setTimeout(() => {
        car.current?.classList.remove("ps-car--down", "ps-car--up")
      }, 200)
    }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(follow) }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.clearTimeout(idle)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const select = (roleId: string) => {
    const from = parkingSpot(activeRef.current)
    const to = parkingSpot(roleId)
    activeRef.current = roleId
    setActive(roleId)
    moveCar(to, to === from ? null : to > from ? "down" : "up", false)
    if (arrived.current) window.clearTimeout(arrived.current)
    arrived.current = window.setTimeout(() => car.current?.classList.remove("ps-car--down", "ps-car--up"), 950)
    const entry = document.getElementById(roleId)
    if (!entry) return
    // restart the arrival highlight even when the same milestone is chosen again
    entry.classList.remove("is-arrived")
    void entry.offsetWidth
    entry.classList.add("is-arrived")
    window.setTimeout(() => entry.classList.remove("is-arrived"), 3200)
  }

  return (
    <>
      <nav className="ps-overview" aria-label="Career overview, 2015 to present">
        <p className="ps-overview__label">Career at a glance</p>
        <ol className="ps-career">
          {careerMilestones.map((milestone, i) => {
            const role = roles.find((r) => r.id === milestone.role)!
            const classes = [
              i === careerMilestones.length - 1 ? "is-current" : "",
              active === milestone.role ? "is-selected" : "",
            ].join(" ").trim()
            return (
              <li className={classes || undefined} key={milestone.label}>
                <a
                  href={`#${milestone.role}`}
                  aria-label={`${milestone.year}, ${milestone.label}: go to ${[role.organization, role.unit].filter(Boolean).join(", ")}`}
                  aria-current={active === milestone.role ? "true" : undefined}
                  onClick={() => select(milestone.role)}
                >
                  <span className="ps-career__year">{milestone.year}</span>
                  <span className="ps-career__label">{milestone.label}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      <ol className="ps-roles" ref={list}>
        <li
          className="ps-car"
          ref={car}
          aria-hidden="true"
        >
          <img src="/home-objects/timeline-rocket.webp" alt="" draggable={false} />
        </li>
        {roles.map((role, i) => (
          <li
            className={`ps-role${i === 0 ? " ps-role--current" : ""}${active === role.id ? " is-active" : ""}`}
            id={role.id}
            key={role.id}
          >
            <div className="ps-role__meta">
              <p className="ps-role__when">{role.when}</p>
              <p className="ps-role__org">{role.organization}</p>
              {role.unit && <p className="ps-role__unit">{role.unit}</p>}
            </div>
            <div className="ps-role__body">
              <h3>{role.theme}</h3>
              <p className="ps-role__title">{role.title}</p>
              <p className="ps-role__text">{role.text}</p>
              <ul className="ps-pills" aria-label="Focus areas">
                {role.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {role.related && (
                <div className="ps-related">
                  <p className="ps-related__label">Related work</p>
                  <ul>
                    {role.related.map((link) => {
                      const external = link.href.startsWith("http")
                      return (
                        <li key={link.href}>
                          <a href={link.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                            {link.label} <span aria-hidden="true">{external ? "↗" : "→"}</span>
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
              {role.award && (
                <div className="ps-role__award">
                  <p className="ps-education__award">
                    <span>Award · {role.award.year}</span> {role.award.name}
                  </p>
                  <p className="ps-role__award-meta">
                    {[role.award.category, role.award.organization].filter(Boolean).join(" · ")}
                  </p>
                </div>
              )}
              {role.credit && (
                <p className="ps-credit">
                  <span className="ps-credit__kicker">{role.credit.kicker}</span>
                  <a href={role.credit.href} target="_blank" rel="noreferrer">
                    {role.credit.title} <span aria-hidden="true">↗</span>
                  </a>
                </p>
              )}
              {role.feature && (
                <aside className="ps-feature" aria-label={role.feature.title}>
                  <p className="ps-feature__kicker">{role.feature.kicker}</p>
                  <h4>{role.feature.title}</h4>
                  <p>{role.feature.text}</p>
                  <p className="ps-feature__award">{role.feature.recognition}</p>
                  <p className="ps-feature__links">
                    {role.feature.links
                      .filter((link) => link.href)
                      .map((link) => (
                        <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
                          {link.label} <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                  </p>
                </aside>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

/** Number and heading come from sections.ts, shared with the navigation. */
function SectionHead({ id, lede, title }: { id: SectionId; lede?: string | string[]; title?: string }) {
  const { label } = section(id)
  return (
    <header className="ps-head">
      {/* section numbers stay on the homepage desk labels only; a custom title keeps the section name above it */}
      {title && <p className="ps-number">{label}</p>}
      <h2 id={`${id}-title`}>{title ?? label}</h2>
      {[lede ?? []].flat().map((paragraph) => (
        <p className="ps-lede" key={paragraph}>{paragraph}</p>
      ))}
    </header>
  )
}

export default function PortfolioSections() {
  return (
    <div className="ps">
      <section id="experience" className="ps-section" aria-labelledby="experience-title">
        <div className="ps-wrap">
          <SectionHead
            id="experience"
            lede={[
              "My career has taken me from scientific research and engineering into energy and technology strategy, project evaluation, investment decisions and commercial negotiations.",
              "With experience spanning critical minerals, clean energy and emerging technologies, I focus on understanding complex technologies, informing strategic decisions and helping turn technical opportunities into tangible outcomes.",
            ]}
          />
          <section className="ps-highlights" aria-labelledby="highlights-title">
            <h3 id="highlights-title" className="ps-highlights__label">Career highlights</h3>
            <ul>
              {careerHighlights.map((item, i) => (
                <li key={item.title}>
                  <span className="ps-highlights__number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <Experience />
        </div>
      </section>

      <section id="education" className="ps-section ps-section--tint" aria-labelledby="education-title">
        <div className="ps-wrap">
          <SectionHead id="education" />
          <div className="ps-two">
          <div>
            <ul className="ps-education">
              {education.map((item) => (
                <li key={item.degree}>
                  <h3>{item.degree}</h3>
                  <p>{item.detail}</p>
                  {item.award && (
                    <p className="ps-education__award">
                      <span>Award</span> {item.award}
                    </p>
                  )}
                  {item.link && (
                    <p className="ps-education__link">
                      <a href={item.link.href} target="_blank" rel="noreferrer">
                        {item.link.label} <span aria-hidden="true">↗</span>
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="ps-skills">
            <h2 id="skills-title">Skills</h2>
            <div className="ps-skills__groups">
            {skillGroups.map((group, i) => (
              <div className={`ps-skills__group${i === 0 ? " ps-skills__group--lead" : ""}`} key={group.heading}>
                <h3>{group.heading}</h3>
                <ul className="ps-pills">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
            </div>
            <div className="ps-tools">
              {toolGroups.map((group) => (
                <p key={group.heading}>
                  <span className="ps-tools__label">{group.heading}</span> {group.tools.join(" · ")}
                </p>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Lab projects to be added. */}
      <section id="lab" className="ps-section" aria-labelledby="lab-title">
        <div className="ps-wrap">
          <SectionHead
            id="lab"
            title="A place to experiment."
            lede="A place for the things I make, experiment with and learn along the way."
          />
          <ul className="ps-posts">
            {labPosts.map((post) => (
              <li key={post.slug}>
                <a href={`#lab/${post.slug}`} className="ps-post">
                  {post.image && (
                    <img
                      className="ps-post__image"
                      src={post.image.src}
                      alt=""
                      width={post.image.width}
                      height={post.image.height}
                      loading="lazy"
                    />
                  )}
                  {post.draft && <span className="lab-draft">Draft</span>}
                  <h3>{post.title}</h3>
                  <p>{post.subtitle}</p>
                  <span className="ps-post__more">Read the article <span aria-hidden="true">→</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="ps-section ps-section--tint" aria-labelledby="about-title">
        <div className="ps-wrap ps-about">
          {/* Temporary photo from the earlier portfolio version. */}
          <figure className="ps-about__photo">
            <img src="/about-portrait.jpg" alt="Sabrina Bedjera" width="800" height="800" />
          </figure>
          <div>
            <SectionHead id="about" />
            <p className="ps-about__lead">
              My background is in science, mathematics and engineering, but my interests have always
              extended beyond any one discipline. I enjoy understanding how things work, exploring new
              ideas and finding ways to turn them into something useful.
            </p>
            <p>
              Professionally, I’ve worked across clean energy, critical minerals, emerging technologies
              and investment strategy. What I enjoy most is working on complex problems that bring
              together different perspectives, whether that’s understanding a technology, evaluating a
              project or figuring out how to move an idea forward.
            </p>
            <p>
              Outside of work, I have a lot of creative interests. I enjoy writing fiction,
              experimenting with data visualization, building websites and tinkering with technology.
              I’m often working on a new project or learning something simply because I find it
              interesting. I also enjoy running, playing pickleball, art and exploring new places.
            </p>
          </div>
        </div>
      </section>

      <section id="associations" className="ps-section" aria-labelledby="associations-title">
        <div className="ps-wrap">
          <SectionHead id="associations" />
          <div className="ps-associations">
            {associations.map((item) => (
              <article className="ps-association" key={item.organization}>
                <p className="ps-association__role">{item.role}</p>
                <h3>{item.organization}</h3>
                <p className="ps-association__text">{item.text}</p>
                <ul className="ps-pills" aria-label="Focus areas">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Résumé download to be added once the PDF is available. */}
      <section id="contact" className="ps-section ps-section--dark" aria-labelledby="contact-title">
        <div className="ps-wrap">
          <SectionHead
            id="contact"
            lede="Interested in working together or talking about energy, technology and investment? I’d be glad to hear from you."
          />
          <div className="ps-actions">
            <a className="ps-button" href="https://www.linkedin.com/in/sabrinabedjera/" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="ps-button" href="mailto:sabrinabedjera@gmail.com">
              Email: sabrinabedjera@gmail.com
            </a>
          </div>
          <ul className="ps-social" aria-label="Elsewhere">
            <li>
              <a href="https://github.com/SabrinaBedjera" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                GitHub
              </a>
            </li>
          </ul>
          <div className="ps-footer">
            <p>© 2026 Sabrina Bedjera</p>
            <div className="ps-footer__links">
              <a href="/privacy.html">Privacy</a>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
