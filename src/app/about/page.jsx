'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Github, Linkedin, Mail, Code2, Users, Star, BookOpen, Sparkles } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20">
      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25"></div>
        <div className="relative container mx-auto text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-sm font-medium border border-blue-200 dark:border-blue-800">
              <Sparkles className="h-4 w-4 mr-2" />
              About the Developer
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Hi, I'm Yatin Sharma
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A passionate Software Engineer from India, specializing in web development and algorithm visualization. 
              I love creating interactive experiences that make learning programming concepts more engaging and accessible.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* About Me Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl">
                  <Code2 className="h-6 w-6 text-blue-600" />
                  <span>About Me</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  I'm a 1st year Computer Science Engineering student with a passion for creating meaningful software solutions. 
                  Currently focused on mastering the MERN stack and building interactive web applications that solve real-world problems.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  My journey in programming started with Python, and I've since expanded my skills to include modern web technologies. 
                  I believe in learning by doing, which is why I created this Algorithm Visualizer - to help students like myself 
                  understand complex algorithms through interactive visualizations.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm">
                    🔭 Currently working on frontend projects
                  </span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm">
                    🌱 Learning MERN stack
                  </span>
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm">
                    💬 Ask me about Python
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Skills Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                  <span>Skills & Technologies</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: 'Python', icon: '🐍', level: 'Advanced' },
                    { name: 'JavaScript', icon: '⚡', level: 'Intermediate' },
                    { name: 'React', icon: '⚛️', level: 'Intermediate' },
                    { name: 'Node.js', icon: '🟢', level: 'Learning' },
                    { name: 'HTML/CSS', icon: '🎨', level: 'Advanced' },
                    { name: 'MongoDB', icon: '🍃', level: 'Learning' },
                    { name: 'Java', icon: '☕', level: 'Intermediate' },
                    { name: 'MySQL', icon: '🗄️', level: 'Intermediate' }
                  ].map((skill, index) => (
                    <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center space-y-2 hover:shadow-md transition-shadow">
                      <div className="text-2xl">{skill.icon}</div>
                      <div className="font-medium text-sm">{skill.name}</div>
                      <div className="text-xs text-muted-foreground">{skill.level}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Projects Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl">
                  <Star className="h-6 w-6 text-yellow-600" />
                  <span>Featured Projects</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {[
                    {
                      name: 'Algorithm Visualizer',
                      description: 'Interactive visualizations for various algorithms including pathfinding, sorting, and graph algorithms.',
                      tech: ['Next.js', 'React', 'Tailwind CSS'],
                      status: 'Active'
                    },
                    {
                      name: 'TaskMaster - Productivity Hub',
                      description: 'Ultimate ToDo List and Day Scheduler for productivity management.',
                      tech: ['JavaScript', 'HTML', 'CSS'],
                      status: 'Completed'
                    },
                    {
                      name: 'Planet Simulation',
                      description: 'Solar system simulation using Python and SQL for data management.',
                      tech: ['Python', 'SQL'],
                      status: 'Completed'
                    },
                    {
                      name: 'Currency Converter',
                      description: 'Real-time currency conversion tool with modern UI.',
                      tech: ['JavaScript', 'API Integration'],
                      status: 'Completed'
                    }
                  ].map((project, index) => (
                    <div key={index} className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg space-y-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{project.name}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          project.status === 'Active' 
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                            : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((tech, techIndex) => (
                          <span key={techIndex} className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span>Let's Connect</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="https://github.com/YatinSharma37" className="flex items-center space-x-3">
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </Link>
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="https://linkedin.com/in/yatin-sharma-53766a2aa" className="flex items-center space-x-3">
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </Link>
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="mailto:yatinsharmabecse@gmail.com" className="flex items-center space-x-3">
                      <Mail className="h-4 w-4" />
                      <span>Email</span>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Location & Info Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center space-x-3">
                  <span className="font-medium">📍 Location:</span>
                  <span className="text-muted-foreground">Narayangarh, Ambala, Haryana</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-medium">🎓 Education:</span>
                  <span className="text-muted-foreground">CS Engineering Student</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-medium">💼 Role:</span>
                  <span className="text-muted-foreground">MEAN Stack Developer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-medium">🏆 Certification:</span>
                  <span className="text-muted-foreground">POSTMAN Student Expert</span>
                </div>
              </CardContent>
            </Card>

            {/* Fun Fact Card */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardContent className="pt-6">
                <div className="text-center space-y-3">
                  <div className="text-4xl">🚀</div>
                  <h3 className="font-semibold">Fun Fact</h3>
                  <p className="text-sm text-muted-foreground">
                    I created this Algorithm Visualizer to make learning algorithms more fun and interactive for students worldwide!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Explore Algorithms?</h2>
              <p className="text-xl mb-8 opacity-90">
                Dive into interactive visualizations and make learning algorithms fun!
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/">
                  Start Exploring →
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
