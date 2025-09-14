"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Code, Server, Database, Wrench, Globe } from "lucide-react"

const skillCategories = [
  {
    title: "Front-end",
    icon: Code,
    skills: [
      { name: "HTML5 / CSS3", level: 90 },
      { name: "JavaScript Vanilla", level: 85 },
      { name: "TailwindCSS", level: 90 },
      { name: "Angular", level: 75 },
      { name: "TypeScript", level: 80 },
      { name: "UI/UX Design", level: 70 },
    ],
  },
  {
    title: "Back-end",
    icon: Server,
    skills: [
      { name: "PHP", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Java", level: 75 },
      { name: "Laravel", level: 80 },
      { name: "Spring", level: 70 },
      { name: "JSON Server", level: 85 },
    ],
  },
  {
    title: "Bases de données",
    icon: Database,
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 75 },
      { name: "Firebase", level: 80 },
      { name: "PostgreSQL", level: 70 },
      { name: "SQL Server", level: 75 },
    ],
  },
  {
    title: "Outils de développement",
    icon: Wrench,
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Visual Studio Code", level: 95 },
      { name: "PhpStorm", level: 80 },
      { name: "IntelliJ IDEA", level: 75 },
      { name: "Docker", level: 65 },
      { name: "Figma", level: 75 },
    ],
  },
]

const additionalSkills = [
  "UML",
  "PowerAMC",
  "PyCharm",
  "Android Studio",
  "Laragon",
  "Requêtes HTTP",
  "API REST",
  "Responsive Design",
  "Vite",
  "Webpack",
  "NPM",
  "Composer",
]

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 animate-slide-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Compétences</h1>
            <p className="text-xl text-muted-foreground text-pretty">Technologies et outils que je maîtrise</p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {skillCategories.map((category, categoryIndex) => (
              <Card
                key={category.title}
                className="p-8 animate-slide-in-up hover:shadow-lg transition-all duration-300"
                style={{ animationDelay: `${categoryIndex * 0.2}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress
                        value={skill.level}
                        className="h-2"
                        style={{
                          animationDelay: `${categoryIndex * 0.2 + skillIndex * 0.1}s`,
                        }}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Additional Skills */}
          <Card className="p-8 animate-slide-in-up" style={{ animationDelay: "0.8s" }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Autres compétences</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {additionalSkills.map((skill, index) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="text-sm py-2 px-3 animate-fade-in-scale"
                  style={{ animationDelay: `${1 + index * 0.05}s` }}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Learning Philosophy */}
          <Card className="p-8 mt-8 bg-primary/5 animate-slide-in-up" style={{ animationDelay: "1s" }}>
            <h2 className="text-2xl font-bold mb-4">Philosophie d'apprentissage</h2>
            <p className="text-muted-foreground leading-relaxed">
              Je crois fermement en l'apprentissage continu et l'adaptation aux nouvelles technologies. Chaque projet
              est une opportunité d'apprendre quelque chose de nouveau et d'améliorer mes compétences existantes. Je
              reste toujours curieux et ouvert aux nouvelles approches et méthodologies de développement.
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
