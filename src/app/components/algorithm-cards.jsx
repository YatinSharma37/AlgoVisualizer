import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'



const algorithms = [
  {
    id: 'pathfinder',
    title: "Pathfinder",
    description: "Visualize graph algorithms like dijkstra, BFS, DFS",
    image: '/images/graph.png?height=200&width=300'
  },
  {
    id: 'recursion-tree',
    title: 'Recursion Tree',
    description: "The process in which a function calls itself directly or indirectly is called recursion",
    image: '/images/recursion.jpg?height=200&width=300'
  },
  {
    id: 'sorting',
    title: 'Sorting Algorithm',
    description: "Compare different sorting algorithms",
    image: '/images/sort.png?height=200&width=300'
  },
  {
    id: 'recursive-sorting',
    title: 'Recursive Sorting',
    description: "Compare different recursive sorting algorithms",
    image: '/images/sort.png?height=200&width=300'
  },
  {
    id: 'n-queen',
    title: 'N Queen',
    description: "The N queens puzzle is the problem of placing N chess queens on an N*N chessboard so that no two queens threaten each other",
    image: '/images/queen.PNG?height=200&width=300'
  },
  {
    id: 'turing-machine',
    title: 'Turing Machine',
    description: "A Turing machine is a mathematical model of computation that defines an abstract machine that manipulates symbols on a strip of tape according to a table of rules",
    image: '/images/turing.jpg?height=200&width=300'
  },
  {
    id: 'prime-numbers',
    title: 'Prime Numbers',
    description: "Visualize how Seive is better than brute force",
    image: '/images/primes.jpg?height=200&width=300'
  },
  {
    id: 'convex-hull',
    title: 'Convex Hull',
    description: "The convex hull of a set of points is the smallest convex polygon that contains all the points of it",
    image: '/images/convex-hull.png?height=200&width=300'
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    description: "Binary search is an efficient algorithm for finding an item from a sorted list of item",
    image: '/images/binary-search.png?height=200&width=300'
  },{
    id: 'game-of-life',
    title: 'Game of Life',
    description: "Visualize the Game of Life cellular automaton",
    image: '/images/game-of-life.png?height=200&width=300'
  },
  // {
  //   id: '15-puzzle',
  //   title: '15 Puzzle',
  //   description: "The 15-puzzle is a sliding puzzle that consists of a frame of numbered square tiles in random order with one tile missing",
  //   image: '/images/15puzzle.PNG?height=200&width=300'
  // }
]

export function AlgorithmCards() {
  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Explore Algorithms
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Dive into interactive visualizations of classic computer science algorithms
        </p>
      </div>
      
      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {algorithms.map((algorithm, index) => (
          <Link key={algorithm.id} href={`/${algorithm.id}`} className="block group">
            <Card className="relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 h-full flex flex-col border-0 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 hover:-translate-y-2">
              {/* Card gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg blur-sm"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 group-hover:border-transparent transition-all duration-300">
                
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                  <Image
                    src={algorithm.image}
                    alt={algorithm.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-all duration-500 group-hover:scale-110 group-hover:rotate-1"
                  />
                  {/* Algorithm type badge */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="px-3 py-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-xs font-medium rounded-full border border-gray-200 dark:border-gray-600">
                      #{index + 1}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 space-y-4">
                  <CardHeader className="p-0">
                    <CardTitle className="text-xl font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-1">
                      {algorithm.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-0">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {algorithm.description}
                    </p>
                  </CardContent>
                  
                  {/* Action Button */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-300">
                        Try it out →
                      </span>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-xs text-muted-foreground">Ready</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
      
      {/* Call to Action */}
      <div className="text-center pt-8">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full border border-blue-200 dark:border-blue-800">
          <span className="text-sm font-medium text-blue-800 dark:text-blue-300">
            More algorithms coming soon!
          </span>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  )
}

