export default function Home() {
  const skills = [
    {
      title: "Testing Tools",
      items: [
        "JMeter (Performance Testing)",
        "Postman (API Testing)",
        "Selenium WebDriver",
        "Protractor WebDriver",
      ],
    },
    {
      title: "Testing Approaches",
      items: [
        "Manual Testing",
        "Test Case Writing",
        "Regression Testing",
        "Functional Testing",
        "Integration Testing",
      ],
    },
    {
      title: "Querying & Reporting",
      items: [
        "Microsoft SQL Server Management",
        "DBeaver",
        "Cognos",
        "Azure Cloud",
        "DataStage",
      ],
    },
    {
      title: "Documentation",
      items: ["Microsoft Word", "MS Excel", "Jira", "Confluence"],
    },
    {
      title: "Programming",
      items: ["Python", "SQL", "Java (Basics)", "HTML"],
    },
    {
      title: "Other Expertise",
      items: ["Agile Methodology (Scrum)", "Keystone Maestro", "AWS"],
    },
  ];

  const experience = [
    {
      role: "Senior QA Engineer",
      company: "Beqisoft Technologies, Bangalore",
      period: "March 2022 – Present",
      highlights: [
        "Prepared test cases using Roxas format.",
        "Conducted Web API testing using Postman.",
        "Logged and consolidated defects in Jira.",
        "Mentored junior team members.",
      ],
    },
    {
      role: "Senior QA Engineer",
      company: "Cinch Business Solutions Pvt Ltd, Trivandrum",
      period: "Dec 2019 – Feb 2022",
      highlights: [
        "Conducted mobile app testing for Android and iOS platforms.",
        "Logged defects in Mantis Bug Tracking Tool.",
        "Mentored junior team members.",
      ],
    },
    {
      role: "Senior Software Test Engineer",
      company: "Derive Systems Pvt Ltd, Trivandrum",
      period: "Jan 2019 – Dec 2019",
      highlights: [
        "Conducted API testing using Postman and Openscript.",
        "Performed database testing using SQL queries.",
        "Logged defects in Zoho Bug Tracking Tool.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Eram Infotech, Thiruvananthapuram",
      period: "Dec 2017 – Dec 2018",
      highlights: [
        "Manual and database testing for ERP applications.",
        "Created test cases for backend testing.",
      ],
    },
    {
      role: "Program Analyst",
      company: "Broadtech IT Solutions, Kochi",
      period: "Aug 2016 – Dec 2017",
      highlights: [
        "Conducted database and automation testing.",
        "Created SQL queries for data validation.",
      ],
    },
  ];

  const projects = [
    {
      name: "Project Sonar, Mars, Knowhere, TeamTools, Tuscany, Datastage, Airtable, CWR, MAP3, Video Search",
      role: "Senior QA Engineer",
      duration: "Feb 2022 – Present",
      details: [
        "Conducted API testing using Postman.",
        "Created and executed test cases using Roxas format.",
        "Mentored junior team members.",
      ],
    },
    {
      name: "Project SmartFhr",
      role: "Senior QA Engineer",
      duration: "Dec 2019 – Feb 2022",
      details: [
        "Conducted mobile app testing for Android and iOS.",
        "Logged and consolidated defects in Mantis.",
      ],
    },
    {
      name: "Project Derive",
      role: "Senior Software Test Engineer",
      duration: "Jan 2019 – Dec 2019",
      details: [
        "Conducted API and database testing.",
        "Logged defects using Zoho Bug Tracking Tool.",
      ],
    },
    {
      name: "Project Gastro Hotel Booking",
      role: "Software Test Engineer",
      duration: "Aug 2016 – Dec 2018",
      details: [
        "Conducted manual and database testing.",
        "Created automation scripts using Openscript.",
      ],
    },
    {
      name: "Project Car Rental Management (ERP)",
      role: "Software Engineer",
      duration: "May 2016 – Aug 2016",
      details: [
        "Conducted manual execution of test cases.",
        "Performed data validation in databases.",
      ],
    },
    {
      name: "Project Integration (Travel Domain) | Arabian Travels",
      role: "Software Test Engineer",
      duration: "Jan 2016 – Aug 2016",
      details: [
        "Validated PNRs in Sabre workspace and XML.",
        "Extensively used SQL for backend testing.",
      ],
    },
    {
      name: "Project Support – Test Automation / Manual Testing",
      role: "Software Engineer",
      duration: "Aug 2015 – Dec 2015",
      details: [
        "Developed performance test scripts using JMeter.",
        "Customized testing environments for development, functionality, and staging.",
      ],
    },
  ];

  const education = [
    {
      program: "B.Tech in Information Technology",
      school: "Govt. Engineering College, Sreekrishnapuram",
      period: "2013",
      score: "61%",
    },
    {
      program: "THSE (Computer Science)",
      school: "THSS Muttom IHRD",
      period: "2009",
      score: "71%",
    },
    {
      program: "Tenth Grade",
      school: "SHEMHS Moolamattom",
      period: "2007",
      score: "81%",
    },
  ];

  const domains = ["Health", "Travel", "ERP", "Entertainment"];

  const achievements = [
    "Mentored junior team members successfully in all roles.",
    "Expertise in multiple testing tools and technologies.",
    "Delivered high-quality results across health, travel, and ERP systems.",
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute left-[-10%] top-[-10%] h-72 w-72 rounded-full bg-[rgba(228,87,46,0.15)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-[-5%] h-96 w-96 rounded-full bg-[rgba(59,74,98,0.12)] blur-3xl" />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 py-12 sm:px-10 lg:px-16 lg:py-20">
        <nav className="reveal flex flex-wrap items-center justify-between gap-4 text-sm uppercase tracking-[0.25em] text-[color:var(--ink-soft)]">
          <span className="font-semibold text-[color:var(--ink)]">
            Agile Mathew
          </span>
          <div className="flex flex-wrap gap-4">
            <a href="#skills" className="hover:text-[color:var(--accent)]">
              Skills
            </a>
            <a href="#experience" className="hover:text-[color:var(--accent)]">
              Experience
            </a>
            <a href="#projects" className="hover:text-[color:var(--accent)]">
              Projects
            </a>
            <a href="#education" className="hover:text-[color:var(--accent)]">
              Education
            </a>
            <a href="#contact" className="hover:text-[color:var(--accent)]">
              Contact
            </a>
          </div>
        </nav>

        <section className="reveal reveal-delay-1 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.4em] text-[color:var(--ink-soft)]">
              Senior QA Engineer · 8+ Years Experience
            </p>
            <h1 className="display-font text-4xl font-semibold leading-tight text-[color:var(--ink)] sm:text-5xl lg:text-6xl">
              Agile Mathew
              <span className="block text-[color:var(--accent)]">
                QA Leadership with hands-on testing depth.
              </span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--ink-soft)]">
              Senior QA Consultant with 8+ years of experience in manual, API,
              automation, and database testing. Passionate about building
              quality-first delivery teams, mentoring junior engineers, and
              driving reliable releases across health, travel, ERP, and
              entertainment products.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="chip rounded-full px-4 py-2">
                API & Automation Testing
              </span>
              <span className="chip rounded-full px-4 py-2">
                SQL Validation & Reporting
              </span>
              <span className="chip rounded-full px-4 py-2">
                Agile Delivery (Scrum)
              </span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <a
                href="mailto:agilemathew@gmail.com"
                className="rounded-full bg-[color:var(--accent)] px-5 py-3 text-white shadow-lg shadow-[rgba(228,87,46,0.3)] transition hover:translate-y-[-2px]"
              >
                agilemathew@gmail.com
              </a>
              <a
                href="tel:+918129688393"
                className="rounded-full border border-[color:var(--line)] px-5 py-3 text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
              >
                +91 8129688393
              </a>
            </div>
          </div>

          <div className="section-card rounded-3xl p-6 sm:p-8">
            <h2 className="display-font text-2xl text-[color:var(--ink)]">
              Professional Summary
            </h2>
            <div className="mt-6 grid gap-4 text-sm text-[color:var(--ink-soft)]">
              <p>Writing test cases using Roxas format.</p>
              <p>Extensive experience in API, manual, and automation testing.</p>
              <p>Proficient in SQL for data validation and report checking.</p>
              <p>Experienced in creating positive and negative test cases.</p>
              <p>
                Strong knowledge of Agile methodology and test management tools.
              </p>
              <p>Passionate about learning new technologies.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="reveal reveal-delay-2 grid gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-font text-3xl text-[color:var(--ink)]">
              Skills Snapshot
            </h2>
            <p className="max-w-xl text-sm text-[color:var(--ink-soft)]">
              A balanced toolkit covering test strategy, tooling, documentation,
              and data validation.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.title} className="section-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                  {skill.title}
                </h3>
                <ul className="mt-4 grid gap-2 text-sm text-[color:var(--ink-soft)]">
                  {skill.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="reveal reveal-delay-2 grid gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-font text-3xl text-[color:var(--ink)]">
              Experience
            </h2>
            <p className="max-w-xl text-sm text-[color:var(--ink-soft)]">
              Proven delivery in QA leadership roles across product and services
              environments.
            </p>
          </div>
          <div className="grid gap-6">
            {experience.map((role) => (
              <article
                key={`${role.role}-${role.company}`}
                className="section-card rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[color:var(--ink)]">
                      {role.role}
                    </h3>
                    <p className="text-sm text-[color:var(--ink-soft)]">
                      {role.company}
                    </p>
                  </div>
                  <span className="text-sm uppercase tracking-[0.2em] text-[color:var(--accent)]">
                    {role.period}
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-[color:var(--ink-soft)]">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="reveal reveal-delay-2 grid gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-font text-3xl text-[color:var(--ink)]">
              Project Highlights
            </h2>
            <p className="max-w-xl text-sm text-[color:var(--ink-soft)]">
              Hands-on testing roles across enterprise, travel, and product
              domains.
            </p>
          </div>
          <div className="grid gap-6">
            {projects.map((project) => (
              <article
                key={project.name}
                className="section-card rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[color:var(--ink-soft)]">
                      {project.role}
                    </p>
                  </div>
                  <span className="text-sm uppercase tracking-[0.2em] text-[color:var(--accent)]">
                    {project.duration}
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm text-[color:var(--ink-soft)]">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="education"
          className="reveal reveal-delay-3 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="grid gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display-font text-3xl text-[color:var(--ink)]">
                Education
              </h2>
              <p className="max-w-xl text-sm text-[color:var(--ink-soft)]">
                Academic foundation in Information Technology and computer
                science.
              </p>
            </div>
            <div className="grid gap-4">
              {education.map((item) => (
                <div key={item.program} className="section-card rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                    {item.program}
                  </h3>
                  <p className="text-sm text-[color:var(--ink-soft)]">
                    {item.school}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-[color:var(--ink-soft)]">
                    <span className="rounded-full bg-[color:var(--sky)] px-3 py-1">
                      {item.period}
                    </span>
                    <span className="rounded-full bg-[color:var(--mint)] px-3 py-1">
                      Score: {item.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="section-card rounded-2xl p-6">
              <h3 className="display-font text-2xl text-[color:var(--ink)]">
                Domain Expertise
              </h3>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                {domains.map((domain) => (
                  <span
                    key={domain}
                    className="chip rounded-full px-4 py-2 text-[color:var(--ink-soft)]"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>

            <div className="section-card rounded-2xl p-6">
              <h3 className="display-font text-2xl text-[color:var(--ink)]">
                Achievements
              </h3>
              <ul className="mt-4 grid gap-3 text-sm text-[color:var(--ink-soft)]">
                {achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="section-card reveal reveal-delay-3 rounded-3xl p-8"
        >
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2 className="display-font text-3xl text-[color:var(--ink)]">
                Let’s build quality together
              </h2>
              <p className="mt-3 text-sm leading-7 text-[color:var(--ink-soft)]">
                Open to senior QA roles where quality strategy, test automation,
                and mentorship are central to the team’s success. References are
                available upon request.
              </p>
            </div>
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="mailto:agilemathew@gmail.com"
                className="rounded-full bg-[color:var(--accent)] px-5 py-3 text-center text-white shadow-lg shadow-[rgba(228,87,46,0.3)] transition hover:translate-y-[-2px]"
              >
                Email Agile Mathew
              </a>
              <a
                href="tel:+918129688393"
                className="rounded-full border border-[color:var(--line)] px-5 py-3 text-center text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
              >
                Call +91 8129688393
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
