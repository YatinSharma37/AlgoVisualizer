'use client'

import { useEffect, useState } from 'react';
import GitHubButton from 'react-github-btn';

export default function Footer() {
  const [visitors, setVisitors] = useState(0)

  useEffect(() => {
    // Get visitor count from localStorage or start at 0
    const storedVisitors = localStorage.getItem('visitorCount')
    const currentCount = storedVisitors ? parseInt(storedVisitors) : 0
    const newCount = currentCount + 1
    setVisitors(newCount)
    localStorage.setItem('visitorCount', newCount.toString())
  }, [])

  return (
    <footer className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-6 mt-20 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          
          {/* Left Section - Copyright & Info */}
          <div className="text-center lg:text-left space-y-2">
            <div className="flex items-center justify-center lg:justify-start space-x-2 mb-3">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">Y</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">Algorithm Visualizer</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Yatin Sharma. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground max-w-md">
              Interactive algorithm visualizations for better learning and understanding
            </p>
          </div>

          {/* Right Section - GitHub Buttons & Stats */}
          <div className="flex flex-col items-center gap-4">
            {/* GitHub Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              <GitHubButton 
                href="https://github.com/YatinSharma37" 
                data-show-count="false" 
                data-size='large' 
                aria-label="Follow @YatinSharma37 on GitHub"
              >
                Follow @YatinSharma37
              </GitHubButton>
              <GitHubButton 
                href="https://github.com/YatinSharma37/AlgorithmVisualizer" 
                data-icon="octicon-star" 
                data-size='large' 
                data-show-count="false" 
                aria-label="Star YatinSharma37/AlgorithmVisualizer on GitHub"
              >
                Star
              </GitHubButton>
              <GitHubButton 
                href="https://github.com/YatinSharma37/AlgorithmVisualizer/fork" 
                data-icon="octicon-repo-forked" 
                data-size='large' 
                data-show-count="false" 
                aria-label="Fork YatinSharma37/AlgorithmVisualizer on GitHub"
              >
                Fork
              </GitHubButton>
            </div>
            
            {/* Visitor Counter */}
            <div className="flex items-center justify-center px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {visitors.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">visitors</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Additional Links */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span className="flex items-center space-x-1">
                <span>Made with</span>
                <span className="text-red-500 animate-pulse">❤️</span>
                <span>using Next.js</span>
              </span>
            </div>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>Open Source</span>
              <span>•</span>
              <span>Educational</span>
              <span>•</span>
              <span>Interactive</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

