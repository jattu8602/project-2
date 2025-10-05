"use client"

import { ScrollProvider } from "@/components/scroll-provider"
import { Navbar } from "@/components/navbar"
import { Hero3D } from "@/components/hero-3d"
import { Section } from "@/components/section"
import { ProjectCard } from "@/components/project-card"

export default function Page() {
  return (
    <ScrollProvider>
      <Navbar />
      <main>
        <Hero3D />

        <Section id="about" title="About Me">
          <div className="grid gap-6 md:grid-cols-[240px,1fr]">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-border">
              <img
                src="/images/headshot.jpg"
                alt="Akash Verma headshot"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="text-sm leading-relaxed text-pretty text-muted-foreground">
              <p>
                My journey into the world of technology began with a simple {'"Hello, World!"'} program in C++. That
                moment sparked a curiosity that has driven me ever since. I am a recent graduate with a B.Tech in
                Computer Science from the University Institute of Technology, RGPV, Bhopal.
              </p>
              <p className="mt-3">
                Throughout my degree, I&apos;ve developed a strong foundation in Data Structures, Algorithms, and OOP. I
                enjoy diving deep into how things work, which led me to focus on backend development. During my
                internship at Growthify Solutions, I built and deployed RESTful APIs using Spring Boot.
              </p>
              <p className="mt-3">
                I am a dedicated problem-solver, consistently practicing on platforms like LeetCode and CodeChef.
                I&apos;m now eager to apply my skills and passion to a full-time SDE role, contribute to meaningful
                projects, and learn from experienced professionals.
              </p>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
            <div className="rounded-md border border-border p-3">
              <p className="font-medium">Languages</p>
              <p className="text-muted-foreground mt-1">Java, Python, JavaScript, SQL</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <p className="font-medium">Backend</p>
              <p className="text-muted-foreground mt-1">Spring Boot, Node.js, Express.js, REST APIs</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <p className="font-medium">Frontend</p>
              <p className="text-muted-foreground mt-1">React.js, HTML5, CSS3, Tailwind CSS</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <p className="font-medium">Databases</p>
              <p className="text-muted-foreground mt-1">MySQL, MongoDB</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <p className="font-medium">Developer Tools</p>
              <p className="text-muted-foreground mt-1">Git, GitHub, Docker, Postman, Jira</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <p className="font-medium">Core Concepts</p>
              <p className="text-muted-foreground mt-1">Data Structures & Algorithms, OOP, DBMS, OS, Networks</p>
            </div>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="rounded-lg border border-border p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-lg font-semibold">Software Development Intern · Growthify Solutions (Remote)</h3>
              <p className="text-sm text-muted-foreground">June 2024 - August 2024</p>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm text-muted-foreground space-y-2">
              <li>
                Developed RESTful APIs in Java + Spring Boot for the {'"User Profile"'} module serving 10k+ users.
              </li>
              <li>Collaborated with frontend team to integrate APIs; improved retrieval times by 15%.</li>
              <li>Wrote unit/integration tests (JUnit, Mockito), increasing module coverage to 90%.</li>
              <li>Participated in Agile cycles, stand-ups, and code reviews in a collaborative environment.</li>
            </ul>
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-8">
            <ProjectCard
              title="Shopper&apos;s Bay - E-commerce Platform"
              description="Full-stack e-commerce: browse products, add to cart, and checkout."
              features={["JWT auth", "Search and filters", "Cart functionality", "Responsive UI"]}
              tech="React.js, Node.js, Express.js, MongoDB, JWT"
              imageSrc="/images/projects/shoppers-bay.jpg"
              links={[
                { label: "Live Demo", href: "#" },
                { label: "GitHub Repository", href: "#" },
              ]}
            />
            <ProjectCard
              title="CodeSnip - Code Snippet Manager"
              description="Backend-focused app to save, manage, and search code snippets. Clean REST API with documentation."
              features={["Secure CRUD for snippets", "Search by language/tags", "User-scoped data"]}
              tech="Java, Spring Boot, MySQL, Spring Security"
              imageSrc="/images/projects/codesnip-swagger.jpg"
              links={[{ label: "GitHub Repository", href: "#" }]}
            />
            <ProjectCard
              title="CampusConnect - College Discussion Forum"
              description="Web forum for students to share notes and discuss subjects; team project."
              features={["Posts and comments", "User auth", "Threaded discussions"]}
              tech="Python, Django, SQLite, HTML, CSS"
              imageSrc="/images/projects/campusconnect-thread.jpg"
              links={[{ label: "GitHub Repository", href: "#" }]}
            />
          </div>
        </Section>

        <Section id="achievements" title="Achievements">
          <ul className="grid gap-3 text-sm text-muted-foreground">
            <li>
              <span className="font-medium text-foreground">GATE 2025:</span> AIR 2145 (CS & IT)
            </li>
            <li>
              <span className="font-medium text-foreground">LeetCode:</span> 500+ solved, contest rating 1750 (Knight)
            </li>
            <li>
              <span className="font-medium text-foreground">CodeChef:</span> 4-Star (Max 1820)
            </li>
            <li>
              <span className="font-medium text-foreground">SIH 2024:</span> Finalist; built web app for village-level
              services
            </li>
          </ul>
        </Section>

        <Section id="education" title="Education">
          <div className="rounded-lg border border-border p-6">
            <h3 className="text-lg font-semibold">University Institute of Technology, RGPV, Bhopal</h3>
            <p className="text-sm mt-1">B.Tech, Computer Science & Engineering (2021 - 2025)</p>
            <p className="text-sm text-muted-foreground mt-2">CGPA: 8.5/10</p>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="text-sm text-muted-foreground">
              <p>
                I&apos;m actively looking for full-time SDE roles and would love to hear from you. Whether you have a
                question or just want to connect, feel free to reach out!
              </p>
              <ul className="mt-4 space-y-2">
                <li>
                  <span className="font-medium text-foreground">Email:</span> akash.verma.dev@email.com
                </li>
                <li>
                  <span className="font-medium text-foreground">LinkedIn:</span> linkedin.com/in/akash-verma-dev
                </li>
                <li>
                  <span className="font-medium text-foreground">Location:</span> Bhopal, Madhya Pradesh, India
                </li>
              </ul>
            </div>
            <form className="grid gap-3">
              <label className="grid gap-1 text-sm">
                <span>Name</span>
                <input className="h-10 rounded-md border border-input bg-background px-3" placeholder="Your name" />
              </label>
              <label className="grid gap-1 text-sm">
                <span>Email</span>
                <input
                  type="email"
                  className="h-10 rounded-md border border-input bg-background px-3"
                  placeholder="you@example.com"
                />
              </label>
              <label className="grid gap-1 text-sm">
                <span>Message</span>
                <textarea
                  className="min-h-28 rounded-md border border-input bg-background p-3"
                  placeholder="Say hello..."
                />
              </label>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm"
                onClick={() => alert("Thanks! This demo form doesn’t send yet.")}
              >
                Send
              </button>
            </form>
          </div>
        </Section>
      </main>
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 sm:px-8 text-sm text-center text-muted-foreground">
          © {new Date().getFullYear()} Akash Verma. All rights reserved.
        </div>
      </footer>
    </ScrollProvider>
  )
}
