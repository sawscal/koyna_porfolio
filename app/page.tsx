"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  MapPin,
  ExternalLink,
  Download,
  Award,
  Code,
  Users,
  Briefcase,
} from "lucide-react"

export default function Portfolio() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(saved === "dark" || (!saved && prefersDark))
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (isDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [isDark, mounted])

  const toggleTheme = () => setIsDark(!isDark)
  const [activeButton, setActiveButton] = useState<string | null>(null)


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-slate-900/80">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 rounded-lg flex items-center justify-center">
              <span className="text-white dark:text-slate-900 font-bold text-sm">KT</span>
            </div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Koyna Tiwari</h1>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#experience"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors font-medium"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors font-medium"
              >
                Projects
              </a>
              <a
                href="#skills"
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors font-medium"
              >
                Expertise
              </a>
            </nav>
            {mounted && (
              <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-6xl">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="text-center mb-16">

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight">
              Software Engineer
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed font-light">
              Experienced mobile application developer specializing in cross-platform solutions with Flutter and native
              Android development. Focused on delivering scalable, user-centric applications with modern architectural
              patterns.
            </p>
            <div className="flex items-center justify-center gap-8 text-slate-500 dark:text-slate-400 mb-12">
              {/* <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">Jabalpur, India</span>
              </div> */}
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                <span className="font-medium">Computer Science Engineering</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
  size="lg"
  onClick={() => setActiveButton("contact")}
  className={`border-slate-300 dark:border-slate-600 bg-transparent ${
    activeButton === "contact" ? "text-white" : "text-slate-900 dark:text-slate-200"
  }`}
  variant="outline"
  asChild
>
  <a href="mailto:koynatiwari2911@gmail.com">
    <Mail className="w-5 h-5 mr-2" />
    Contact Me
  </a>
</Button>

              <Button
                variant="outline"
                size="lg"
                className="border-slate-300 dark:border-slate-600 bg-transparent"
                asChild
              >
                <a href="/resume.pdf" target="_blank" rel="noreferrer">
                  <Download className="w-5 h-5 mr-2" />
                  Resume
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-300 dark:border-slate-600 bg-transparent"
                asChild
              >
                <a href="https://www.linkedin.com/in/koyna-tiwari-5594352a3/" target="_blank" rel="noreferrer">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-300 dark:border-slate-600 bg-transparent"
                asChild
              >
                <a href="https://github.com/sawscal" target="_blank" rel="noreferrer">
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>

          {/* Professional Metrics */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">80+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Algorithm Problems Solved</div>
            </div>
            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">5+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Programming Contests</div>
            </div>
            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">2+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Production Applications</div>
            </div>
            <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">1K+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">End Users Served</div>
            </div>
          </div> */}
        </section>

        {/* Professional Experience */}
        <section id="experience" className="mb-20 scroll-mt-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Briefcase className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Professional Experience</h2>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Delivering high-quality mobile solutions and contributing to enterprise-level applications
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-700">
              <CardContent className="p-10">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white font-bold text-xl">Z</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                        Mobile Application Developer
                      </h3>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                      >
                        Internship
                      </Badge>
                    </div>
                    <p className="text-lg text-slate-600 dark:text-slate-300 mb-2 font-medium">
                      Zivika Technologies • Remote
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 mb-6 font-medium">January 2025 - March 2025</p>
                    <ul className="space-y-3 text-slate-600 dark:text-slate-300 mb-8">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          Redesigned and enhanced UI/UX for educational technology platform, improving user engagement
                          and accessibility standards
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          Integrated RESTful APIs and resolved critical production issues, ensuring seamless deployment
                          for 1,000+ active users
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          Collaborated with cross-functional development teams to deliver high-quality mobile solutions
                          within project timelines
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>
                          Participated in code reviews and maintained industry-standard coding practices and
                          documentation
                        </span>
                      </li>
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-slate-300 dark:border-slate-600">
                        Flutter
                      </Badge>
                      <Badge variant="outline" className="border-slate-300 dark:border-slate-600">
                        API Integration
                      </Badge>
                      <Badge variant="outline" className="border-slate-300 dark:border-slate-600">
                        UI/UX Design
                      </Badge>
                      <Badge variant="outline" className="border-slate-300 dark:border-slate-600">
                        Quality Assurance
                      </Badge>
                      <Badge variant="outline" className="border-slate-300 dark:border-slate-600">
                        Agile Development
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="mb-20 scroll-mt-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Code className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Featured Projects</h2>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Innovative solutions demonstrating technical expertise and problem-solving capabilities
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            {/* PINGme Project */}
            <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 group border-slate-200 dark:border-slate-700">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold">PM</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      PINGme
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                      Quantum-Secure Communication Platform
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-purple-300 text-purple-700 dark:border-purple-600 dark:text-purple-300"
                  >
                    Featured
                  </Badge>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  Advanced secure messaging application implementing post-quantum cryptography, real-time communication
                  protocols, and decentralized architecture using modern Rust backend infrastructure and IPFS
                  distributed storage.
                </p>
                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Post-quantum encryption algorithms for enhanced security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Real-time messaging with WebSocket implementation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Decentralized room management with IPFS integration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Blockchain-based identity verification system</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-8">
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  >
                    Flutter
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  >
                    Firebase
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  >
                    WebSockets
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  >
                    Rust
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                  >
                    IPFS
                  </Badge>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-300 dark:border-slate-600 bg-transparent"
                    asChild
                  >
                    <a href="https://github.com/sawscal/Pingme" target="_blank" rel="noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Source Code
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-300 dark:border-slate-600 bg-transparent"
                    asChild
                  >
                    <a href="#" target="_blank" rel="noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* InsightX Project */}
         <Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 group border-slate-200 dark:border-slate-700">
  <CardContent className="p-8">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
        <span className="text-white font-bold">IX</span>
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          InsightX
        </h3>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          AI-Powered News Aggregation Platform
        </p>
      </div>
      <Badge
        variant="outline"
        className="border-green-300 text-green-700 dark:border-green-600 dark:text-green-300"
      >
        AI/ML
      </Badge>
    </div>

    <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
      Intelligent mobile news application featuring real-time content aggregation, machine learning-powered
      categorization, and comprehensive accessibility features including advanced text-to-speech
      functionality.
    </p>

    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-8">
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
        <span>Real-time news aggregation with RESTful API integration</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
        <span>AI-powered content categorization and recommendation</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
        <span>Advanced accessibility with text-to-speech integration</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
        <span>Clean architecture with robust state management</span>
      </div>
    </div>

    <div className="flex flex-wrap gap-2 mb-8">
      <Badge
        variant="secondary"
        className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
      >
        Flutter
      </Badge>
      <Badge
        variant="secondary"
        className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
      >
        Dart
      </Badge>
      <Badge
        variant="secondary"
        className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
      >
        REST APIs
      </Badge>
      <Badge
        variant="secondary"
        className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
      >
        Firebase
      </Badge>
      <Badge
        variant="secondary"
        className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
      >
        Machine Learning
      </Badge>
    </div>

    <div className="flex gap-3">
      <Button
        variant="outline"
        size="sm"
        className="border-slate-300 dark:border-slate-600 bg-transparent"
        asChild
      >
        <a href="https://github.com/sawscal/InshightX" target="_blank" rel="noreferrer">
          <Github className="w-4 h-4 mr-2" />
          Source Code
        </a>
      </Button>
    </div>
  </CardContent>
</Card>

{/* ---------------- PingMe Project ---------------- */}

<Card className="bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 group border-slate-200 dark:border-slate-700">
  <CardContent className="p-8">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
        <span className="text-white font-bold">PM</span>
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          PingMe
        </h3>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          Real-Time Chat Application
        </p>
      </div>
      <Badge
        variant="outline"
        className="border-blue-300 text-blue-700 dark:border-blue-600 dark:text-blue-300"
      >
        Full Stack
      </Badge>
    </div>

    <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
      A secure and scalable real-time messaging platform with Firebase integration, responsive UI, and message encryption.
    </p>

    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-8">
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
        <span>End-to-end encryption for user chats</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
        <span>Real-time updates with Firebase Firestore</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
        <span>Cross-platform compatibility and responsive UI</span>
      </div>
    </div>

    <div className="flex flex-wrap gap-2 mb-8">
      <Badge variant="secondary" className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
        Flutter
      </Badge>
      <Badge variant="secondary" className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
        Firebase
      </Badge>
      <Badge variant="secondary" className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
        WebSockets
      </Badge>
      <Badge variant="secondary" className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
        Cloud Firestore
      </Badge>
    </div>

    <div className="flex gap-3">
      <Button
        variant="outline"
        size="sm"
        className="border-slate-300 dark:border-slate-600 bg-transparent"
        asChild
      >
        <a href="https://github.com/sawscal/PingMe" target="_blank" rel="noreferrer">
          <Github className="w-4 h-4 mr-2" />
          Source Code
        </a>
      </Button>
    </div>
  </CardContent>
</Card>
</div>
</section>

        {/* Technical Expertise */}
        <section id="skills" className="mb-20 scroll-mt-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Award className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Technical Expertise</h2>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Comprehensive technology stack and professional development tools
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">
                  Programming Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    C++
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Python
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Dart
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Kotlin
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Java
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">
                  Mobile Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Flutter
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Android Studio
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    XML Layouts
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Jetpack Compose
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">
                  Backend & Database
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Firebase
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    WebSockets
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    REST APIs
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Hive
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Rust
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">
                  Development Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Git
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    GitHub
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    VS Code
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Android Studio
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">Design & UI/UX</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Figma
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Adobe Creative Suite
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    UI Design
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Prototyping
                  </Badge>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">
                  Emerging Technologies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Machine Learning
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    AI Integration
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    IPFS
                  </Badge>
                  <Badge variant="outline" className="border-slate-300 dark:border-slate-600 px-3 py-1">
                    Blockchain
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Education & Achievements */}
        <section className="mb-20 scroll-mt-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Education & Achievements</h2>
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700">
              <CardContent className="p-10">
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">Bachelor of Technology</h3>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-2 font-medium">
                  Computer Science Engineering
                </p>
                <p className="text-slate-500 dark:text-slate-400 mb-2">
                  Specialization: Artificial Intelligence & Machine Learning
                </p>
                <p className="text-slate-600 dark:text-slate-300 mb-4 font-medium">
                  Gyan Ganga Institute of Technology and Science
                </p>
                <p className="text-slate-500 dark:text-slate-400 mb-6">2022 - 2026 • Jabalpur, India</p>
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  {/* <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Previous Education: Delhi Public School Udaipur (Physics, Chemistry, Mathematics - 2022)
                  </p> */}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700">
              <CardContent className="p-10">
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
                  Professional Achievements
                </h3>
                <ul className="space-y-4 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-slate-600 dark:bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Successfully solved 80+ algorithmic problems on LeetCode platform, demonstrating strong
                      problem-solving capabilities
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-slate-600 dark:bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Active participant in 5+ competitive programming contests on Codeforces and HackerEarth platforms
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-slate-600 dark:bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Designed comprehensive brand assets and UI component libraries for multiple student technology
                      communities
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-600 dark:text-slate-300 font-medium">
            &copy; {new Date().getFullYear()} Koyna Tiwari. Engineered with precision and passion for innovation.
          </p>
        </div>
      </footer>
    </div>
  )
}
