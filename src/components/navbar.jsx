import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Github, Home, Code2, Sparkles, Play } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'

export default function Navbar(props) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Code2 className="h-4 w-4 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse opacity-75"></div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {props.title}
            </h1>
            <p className="text-xs text-muted-foreground -mt-1">by Yatin Sharma</p>
          </div>
        </Link>

        {/* Navigation Items */}
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" asChild className="hidden md:flex hover:bg-blue-50 dark:hover:bg-blue-900/20">
            <Link href="/" className="flex items-center space-x-2">
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
          </Button>
          
          <Button variant="ghost" size="sm" asChild className="hidden md:flex hover:bg-green-50 dark:hover:bg-green-900/20">
            <Link href="/code-playground" className="flex items-center space-x-2">
              <Play className="h-4 w-4" />
              <span>Code & Visualize</span>
            </Link>
          </Button>
          
          <Button variant="ghost" size="sm" asChild className="hidden md:flex hover:bg-purple-50 dark:hover:bg-purple-900/20">
            <Link href="/about" className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4" />
              <span>About</span>
            </Link>
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* GitHub Button */}
          <Button 
            size="sm" 
            variant="outline" 
            asChild 
            className="border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
          >
            <Link href="https://github.com/YatinSharma37" className="flex items-center space-x-2">
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
            </Link>
          </Button>

          {/* Mobile menu button - could add later */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

