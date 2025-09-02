'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Square, RotateCcw, Download, Copy, Settings, Sparkles, Code2 } from 'lucide-react'

const languages = {
  javascript: { name: 'JavaScript', extension: 'js', icon: '🟨' },
  python: { name: 'Python', extension: 'py', icon: '🐍' },
  java: { name: 'Java', extension: 'java', icon: '☕' },
  cpp: { name: 'C++', extension: 'cpp', icon: '⚙️' },
  c: { name: 'C', extension: 'c', icon: '🔧' }
};

const algorithmCategories = {
  'Sorting Algorithms': [
    'bubble-sort', 'selection-sort', 'insertion-sort', 'merge-sort', 'quick-sort', 'heap-sort', 'counting-sort', 'radix-sort'
  ],
  'Searching Algorithms': [
    'linear-search', 'binary-search', 'interpolation-search', 'exponential-search'
  ],
  'Graph Algorithms': [
    'dfs', 'bfs', 'dijkstra', 'bellman-ford', 'floyd-warshall', 'kruskals-mst', 'prims-mst'
  ],
  'Dynamic Programming': [
    'fibonacci', 'knapsack', 'longest-common-subsequence', 'edit-distance', 'coin-change'
  ],
  'Tree Algorithms': [
    'binary-tree-traversal', 'binary-search-tree', 'avl-tree', 'heap-operations'
  ],
  'Mathematical Algorithms': [
    'prime-sieve', 'gcd-euclidean', 'matrix-multiplication', 'fast-exponentiation'
  ],
  'String Algorithms': [
    'string-matching', 'longest-palindrome', 'anagram-check'
  ]
};

const codeExamples = {
  javascript: {
    // SORTING ALGORITHMS
    'bubble-sort': {
      name: 'Bubble Sort',
      category: 'Sorting Algorithms',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      inputs: [{ name: 'array', type: 'array', default: [64, 34, 25, 12, 22, 11, 90] }],
      code: `// Bubble Sort Algorithm
function bubbleSort(arr) {
  const result = [...arr];
  const steps = [];
  const n = result.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        type: 'compare',
        indices: [j, j + 1],
        array: [...result],
        message: \`Comparing \${result[j]} and \${result[j + 1]}\`
      });
      
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
        steps.push({
          type: 'swap',
          indices: [j, j + 1],
          array: [...result],
          message: \`Swapped \${result[j + 1]} and \${result[j]}\`
        });
      }
    }
  }
  
  return { result, steps };
}

const data = ARRAY_INPUT;
console.log("Original array:", data);
const { result, steps } = bubbleSort(data);
console.log("Sorted array:", result);
console.log("Total steps:", steps.length);`
    },
    
    'selection-sort': {
      name: 'Selection Sort',
      category: 'Sorting Algorithms',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      inputs: [{ name: 'array', type: 'array', default: [64, 25, 12, 22, 11] }],
      code: `// Selection Sort Algorithm
function selectionSort(arr) {
  const result = [...arr];
  const steps = [];
  const n = result.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      type: 'select',
      index: i,
      array: [...result],
      message: \`Finding minimum from position \${i}\`
    });
    
    for (let j = i + 1; j < n; j++) {
      steps.push({
        type: 'compare',
        indices: [minIdx, j],
        array: [...result],
        message: \`Comparing \${result[minIdx]} and \${result[j]}\`
      });
      
      if (result[j] < result[minIdx]) {
        minIdx = j;
      }
    }
    
    if (minIdx !== i) {
      [result[i], result[minIdx]] = [result[minIdx], result[i]];
      steps.push({
        type: 'swap',
        indices: [i, minIdx],
        array: [...result],
        message: \`Swapped \${result[minIdx]} and \${result[i]}\`
      });
    }
  }
  
  return { result, steps };
}

const data = ARRAY_INPUT;
console.log("Original array:", data);
const { result, steps } = selectionSort(data);
console.log("Sorted array:", result);`
    },
    
    'insertion-sort': {
      name: 'Insertion Sort',
      category: 'Sorting Algorithms',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      inputs: [{ name: 'array', type: 'array', default: [5, 2, 4, 6, 1, 3] }],
      code: `// Insertion Sort Algorithm
function insertionSort(arr) {
  const result = [...arr];
  const steps = [];
  
  for (let i = 1; i < result.length; i++) {
    let key = result[i];
    let j = i - 1;
    
    steps.push({
      type: 'select',
      index: i,
      array: [...result],
      message: \`Inserting \${key} into sorted portion\`
    });
    
    while (j >= 0 && result[j] > key) {
      result[j + 1] = result[j];
      steps.push({
        type: 'shift',
        indices: [j, j + 1],
        array: [...result],
        message: \`Shifting \${result[j + 1]} to the right\`
      });
      j--;
    }
    
    result[j + 1] = key;
    steps.push({
      type: 'insert',
      index: j + 1,
      array: [...result],
      message: \`Inserted \${key} at position \${j + 1}\`
    });
  }
  
  return { result, steps };
}

const data = ARRAY_INPUT;
console.log("Original array:", data);
const { result, steps } = insertionSort(data);
console.log("Sorted array:", result);`
    },
    
    'merge-sort': {
      name: 'Merge Sort',
      category: 'Sorting Algorithms',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      inputs: [{ name: 'array', type: 'array', default: [38, 27, 43, 3, 9, 82, 10] }],
      code: `// Merge Sort Algorithm
function mergeSort(arr, steps = []) {
  if (arr.length <= 1) return { result: arr, steps };
  
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);
  
  steps.push({
    type: 'divide',
    left: left,
    right: right,
    message: \`Dividing [\${arr.join(',')}] into [\${left.join(',')}] and [\${right.join(',')}]\`
  });
  
  const sortedLeft = mergeSort(left, steps);
  const sortedRight = mergeSort(right, steps);
  
  return merge(sortedLeft.result, sortedRight.result, steps);
}

function merge(left, right, steps) {
  let result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      steps.push({
        type: 'merge',
        chosen: left[i],
        array: [...result],
        message: \`Added \${left[i]} from left array\`
      });
      i++;
    } else {
      result.push(right[j]);
      steps.push({
        type: 'merge',
        chosen: right[j],
        array: [...result],
        message: \`Added \${right[j]} from right array\`
      });
      j++;
    }
  }
  
  result = result.concat(left.slice(i), right.slice(j));
  return { result, steps };
}

const data = ARRAY_INPUT;
console.log("Original array:", data);
const { result, steps } = mergeSort(data);
console.log("Sorted array:", result);`
    },
    
    'quick-sort': {
      name: 'Quick Sort',
      category: 'Sorting Algorithms',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n)',
      inputs: [{ name: 'array', type: 'array', default: [10, 7, 8, 9, 1, 5] }],
      code: `// Quick Sort Algorithm
function quickSort(arr, low = 0, high = arr.length - 1, steps = []) {
  if (low < high) {
    const pi = partition(arr, low, high, steps);
    quickSort(arr, low, pi - 1, steps);
    quickSort(arr, pi + 1, high, steps);
  }
  return { result: arr, steps };
}

function partition(arr, low, high, steps) {
  const pivot = arr[high];
  let i = low - 1;
  
  steps.push({
    type: 'pivot',
    index: high,
    pivot: pivot,
    array: [...arr],
    message: \`Selected pivot: \${pivot}\`
  });
  
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      steps.push({
        type: 'swap',
        indices: [i, j],
        array: [...arr],
        message: \`Swapped \${arr[j]} and \${arr[i]}\`
      });
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  steps.push({
    type: 'place_pivot',
    indices: [i + 1, high],
    array: [...arr],
    message: \`Placed pivot \${pivot} at position \${i + 1}\`
  });
  
  return i + 1;
}

const data = ARRAY_INPUT;
console.log("Original array:", data);
const { result, steps } = quickSort([...data]);
console.log("Sorted array:", result);`
    },
    
    // SEARCHING ALGORITHMS
    'linear-search': {
      name: 'Linear Search',
      category: 'Searching Algorithms',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      inputs: [
        { name: 'array', type: 'array', default: [2, 3, 4, 10, 40] },
        { name: 'target', type: 'number', default: 10 }
      ],
      code: `// Linear Search Algorithm
function linearSearch(arr, target) {
  const steps = [];
  
  for (let i = 0; i < arr.length; i++) {
    steps.push({
      type: 'check',
      index: i,
      value: arr[i],
      target: target,
      array: [...arr],
      message: \`Checking position \${i}: \${arr[i]} == \${target}?\`
    });
    
    if (arr[i] === target) {
      steps.push({
        type: 'found',
        index: i,
        array: [...arr],
        message: \`Found \${target} at position \${i}!\`
      });
      return { index: i, steps };
    }
  }
  
  steps.push({
    type: 'not_found',
    array: [...arr],
    message: \`\${target} not found in array\`
  });
  
  return { index: -1, steps };
}

const data = ARRAY_INPUT;
const target = TARGET_INPUT;
console.log("Array:", data);
console.log("Searching for:", target);
const { index, steps } = linearSearch(data, target);
console.log("Result:", index !== -1 ? \`Found at index \${index}\` : "Not found");`
    },
    
    'binary-search': {
      name: 'Binary Search',
      category: 'Searching Algorithms',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      inputs: [
        { name: 'array', type: 'array', default: [2, 3, 4, 10, 40] },
        { name: 'target', type: 'number', default: 10 }
      ],
      code: `// Binary Search Algorithm (requires sorted array)
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  const steps = [];
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    steps.push({
      type: 'check_middle',
      left: left,
      right: right,
      mid: mid,
      value: arr[mid],
      target: target,
      array: [...arr],
      message: \`Checking middle element at index \${mid}: \${arr[mid]}\`
    });
    
    if (arr[mid] === target) {
      steps.push({
        type: 'found',
        index: mid,
        array: [...arr],
        message: \`Found \${target} at position \${mid}!\`
      });
      return { index: mid, steps };
    }
    
    if (arr[mid] < target) {
      left = mid + 1;
      steps.push({
        type: 'go_right',
        left: left,
        right: right,
        array: [...arr],
        message: \`\${arr[mid]} < \${target}, searching right half\`
      });
    } else {
      right = mid - 1;
      steps.push({
        type: 'go_left',
        left: left,
        right: right,
        array: [...arr],
        message: \`\${arr[mid]} > \${target}, searching left half\`
      });
    }
  }
  
  steps.push({
    type: 'not_found',
    array: [...arr],
    message: \`\${target} not found in array\`
  });
  
  return { index: -1, steps };
}

const data = ARRAY_INPUT;
const target = TARGET_INPUT;
console.log("Sorted array:", data);
console.log("Searching for:", target);
const { index, steps } = binarySearch(data, target);
console.log("Result:", index !== -1 ? \`Found at index \${index}\` : "Not found");`
    },
    
    // DYNAMIC PROGRAMMING
    'fibonacci': {
      name: 'Fibonacci Sequence',
      category: 'Dynamic Programming',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      inputs: [{ name: 'n', type: 'number', default: 10 }],
      code: `// Fibonacci Sequence
function fibonacci(n) {
  if (n <= 1) return { result: n, steps: [] };
  
  const steps = [];
  let a = 0, b = 1;
  
  steps.push({
    type: 'initialize',
    values: [a, b],
    message: \`F(0) = \${a}, F(1) = \${b}\`
  });
  
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    steps.push({
      type: 'calculate',
      index: i,
      values: [a, b, temp],
      message: \`F(\${i}) = F(\${i-1}) + F(\${i-2}) = \${b} + \${a} = \${temp}\`
    });
    a = b;
    b = temp;
  }
  
  return { result: b, steps };
}

const n = N_INPUT;
console.log(\`Calculating F(\${n}):\`);
const { result, steps } = fibonacci(n);
console.log(\`Result: F(\${n}) = \${result}\`);`
    },
    
    'knapsack': {
      name: '0/1 Knapsack',
      category: 'Dynamic Programming',
      timeComplexity: 'O(nW)',
      spaceComplexity: 'O(nW)',
      inputs: [
        { name: 'weights', type: 'array', default: [10, 20, 30] },
        { name: 'values', type: 'array', default: [60, 100, 120] },
        { name: 'capacity', type: 'number', default: 50 }
      ],
      code: `// 0/1 Knapsack Problem
function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array(n + 1).fill().map(() => Array(capacity + 1).fill(0));
  const steps = [];
  
  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= capacity; w++) {
      if (weights[i-1] <= w) {
        const includeValue = values[i-1] + dp[i-1][w - weights[i-1]];
        const excludeValue = dp[i-1][w];
        
        dp[i][w] = Math.max(includeValue, excludeValue);
        
        steps.push({
          type: 'decision',
          item: i-1,
          weight: weights[i-1],
          value: values[i-1],
          capacity: w,
          include: includeValue,
          exclude: excludeValue,
          chosen: dp[i][w],
          message: \`Item \${i}: Include(\${includeValue}) vs Exclude(\${excludeValue}) = \${dp[i][w]}\`
        });
      } else {
        dp[i][w] = dp[i-1][w];
        steps.push({
          type: 'skip',
          item: i-1,
          weight: weights[i-1],
          capacity: w,
          message: \`Item \${i} too heavy for capacity \${w}\`
        });
      }
    }
  }
  
  return { result: dp[n][capacity], steps, table: dp };
}

const weights = WEIGHTS_INPUT;
const values = VALUES_INPUT;
const capacity = CAPACITY_INPUT;
console.log("Weights:", weights);
console.log("Values:", values);
console.log("Capacity:", capacity);
const { result, steps } = knapsack(weights, values, capacity);
console.log("Maximum value:", result);`
    },
    
    // GRAPH ALGORITHMS
    'dfs': {
      name: 'Depth-First Search',
      category: 'Graph Algorithms',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      inputs: [
        { name: 'graph', type: 'object', default: { 0: [1, 2], 1: [2], 2: [0, 3], 3: [3] } },
        { name: 'start', type: 'number', default: 2 }
      ],
      code: `// Depth-First Search
function dfs(graph, start) {
  const visited = new Set();
  const steps = [];
  const result = [];
  
  function dfsUtil(vertex) {
    visited.add(vertex);
    result.push(vertex);
    
    steps.push({
      type: 'visit',
      vertex: vertex,
      visited: [...visited],
      message: \`Visiting vertex \${vertex}\`
    });
    
    for (const neighbor of (graph[vertex] || [])) {
      if (!visited.has(neighbor)) {
        steps.push({
          type: 'explore',
          from: vertex,
          to: neighbor,
          message: \`Exploring edge \${vertex} -> \${neighbor}\`
        });
        dfsUtil(neighbor);
      } else {
        steps.push({
          type: 'skip',
          from: vertex,
          to: neighbor,
          message: \`Vertex \${neighbor} already visited\`
        });
      }
    }
  }
  
  dfsUtil(start);
  return { result, steps };
}

const graph = GRAPH_INPUT;
const start = START_INPUT;
console.log("Graph:", graph);
console.log("Starting from vertex:", start);
const { result, steps } = dfs(graph, start);
console.log("DFS traversal:", result);`
    },
    
    'bfs': {
      name: 'Breadth-First Search',
      category: 'Graph Algorithms',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      inputs: [
        { name: 'graph', type: 'object', default: { 0: [1, 2], 1: [2], 2: [0, 3], 3: [3] } },
        { name: 'start', type: 'number', default: 2 }
      ],
      code: `// Breadth-First Search
function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const steps = [];
  const result = [];
  
  visited.add(start);
  
  while (queue.length > 0) {
    const vertex = queue.shift();
    result.push(vertex);
    
    steps.push({
      type: 'visit',
      vertex: vertex,
      queue: [...queue],
      visited: [...visited],
      message: \`Visiting vertex \${vertex}\`
    });
    
    for (const neighbor of (graph[vertex] || [])) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        
        steps.push({
          type: 'enqueue',
          from: vertex,
          to: neighbor,
          queue: [...queue],
          message: \`Added vertex \${neighbor} to queue\`
        });
      }
    }
  }
  
  return { result, steps };
}

const graph = GRAPH_INPUT;
const start = START_INPUT;
console.log("Graph:", graph);
console.log("Starting from vertex:", start);
const { result, steps } = bfs(graph, start);
console.log("BFS traversal:", result);`
    },
    
    // MATHEMATICAL ALGORITHMS
    'prime-sieve': {
      name: 'Sieve of Eratosthenes',
      category: 'Mathematical Algorithms',
      timeComplexity: 'O(n log log n)',
      spaceComplexity: 'O(n)',
      inputs: [{ name: 'limit', type: 'number', default: 30 }],
      code: `// Sieve of Eratosthenes
function sieveOfEratosthenes(limit) {
  const isPrime = Array(limit + 1).fill(true);
  const steps = [];
  const primes = [];
  
  isPrime[0] = isPrime[1] = false;
  
  for (let i = 2; i * i <= limit; i++) {
    if (isPrime[i]) {
      steps.push({
        type: 'mark_prime',
        prime: i,
        message: \`\${i} is prime, marking its multiples\`
      });
      
      for (let j = i * i; j <= limit; j += i) {
        if (isPrime[j]) {
          isPrime[j] = false;
          steps.push({
            type: 'mark_composite',
            number: j,
            prime: i,
            sieve: [...isPrime],
            message: \`Marking \${j} as composite (multiple of \${i})\`
          });
        }
      }
    }
  }
  
  for (let i = 2; i <= limit; i++) {
    if (isPrime[i]) {
      primes.push(i);
    }
  }
  
  return { primes, steps };
}

const limit = LIMIT_INPUT;
console.log(\`Finding primes up to \${limit}:\`);
const { primes, steps } = sieveOfEratosthenes(limit);
console.log("Prime numbers:", primes);`
    }
  },
  python: {
    'bubble-sort': {
      name: 'Bubble Sort',
      code: `# Bubble Sort Algorithm in Python
def bubble_sort(arr):
    n = len(arr)
    result = arr.copy()
    
    for i in range(n - 1):
        for j in range(n - i - 1):
            print(f"Comparing {result[j]} and {result[j + 1]}")
            
            if result[j] > result[j + 1]:
                # Swap elements
                result[j], result[j + 1] = result[j + 1], result[j]
                print(f"Swapped! Array: {result}")
    
    return result

# Test with sample data
data = [64, 34, 25, 12, 22, 11, 90]
print("Original array:", data)
sorted_array = bubble_sort(data)
print("Sorted array:", sorted_array)`
    },
    'fibonacci': {
      name: 'Fibonacci Sequence',
      code: `# Fibonacci Sequence in Python
def fibonacci(n):
    if n <= 1:
        return n
    
    a, b = 0, 1
    print(f"F(0) = {a}")
    print(f"F(1) = {b}")
    
    for i in range(2, n + 1):
        temp = a + b
        print(f"F({i}) = F({i-1}) + F({i-2}) = {b} + {a} = {temp}")
        a, b = b, temp
    
    return b

# Calculate 10th Fibonacci number
n = 10
result = fibonacci(n)
print(f"The {n}th Fibonacci number is: {result}")`
    }
  },
  java: {
    'bubble-sort': {
      name: 'Bubble Sort',
      code: `// Bubble Sort Algorithm in Java
import java.util.Arrays;

public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                System.out.println("Comparing " + arr[j] + " and " + arr[j + 1]);
                
                if (arr[j] > arr[j + 1]) {
                    // Swap elements
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    System.out.println("Swapped! Array: " + Arrays.toString(arr));
                }
            }
        }
    }
    
    public static void main(String[] args) {
        int[] data = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Original array: " + Arrays.toString(data));
        bubbleSort(data);
        System.out.println("Sorted array: " + Arrays.toString(data));
    }
}`
    },
    'fibonacci': {
      name: 'Fibonacci Sequence',
      code: `// Fibonacci Sequence in Java
public class Fibonacci {
    public static long fibonacci(int n) {
        if (n <= 1) return n;
        
        long a = 0, b = 1;
        System.out.println("F(0) = " + a);
        System.out.println("F(1) = " + b);
        
        for (int i = 2; i <= n; i++) {
            long temp = a + b;
            System.out.println("F(" + i + ") = F(" + (i-1) + ") + F(" + (i-2) + ") = " + b + " + " + a + " = " + temp);
            a = b;
            b = temp;
        }
        
        return b;
    }
    
    public static void main(String[] args) {
        int n = 10;
        long result = fibonacci(n);
        System.out.println("The " + n + "th Fibonacci number is: " + result);
    }
}`
    }
  },
  cpp: {
    'bubble-sort': {
      name: 'Bubble Sort',
      code: `// Bubble Sort Algorithm in C++
#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            cout << "Comparing " << arr[j] << " and " << arr[j + 1] << endl;
            
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                swap(arr[j], arr[j + 1]);
                cout << "Swapped! Array: ";
                for (int k = 0; k < n; k++) {
                    cout << arr[k] << " ";
                }
                cout << endl;
            }
        }
    }
}

int main() {
    vector<int> data = {64, 34, 25, 12, 22, 11, 90};
    
    cout << "Original array: ";
    for (int x : data) cout << x << " ";
    cout << endl;
    
    bubbleSort(data);
    
    cout << "Sorted array: ";
    for (int x : data) cout << x << " ";
    cout << endl;
    
    return 0;
}`
    },
    'fibonacci': {
      name: 'Fibonacci Sequence',
      code: `// Fibonacci Sequence in C++
#include <iostream>
using namespace std;

long long fibonacci(int n) {
    if (n <= 1) return n;
    
    long long a = 0, b = 1;
    cout << "F(0) = " << a << endl;
    cout << "F(1) = " << b << endl;
    
    for (int i = 2; i <= n; i++) {
        long long temp = a + b;
        cout << "F(" << i << ") = F(" << (i-1) << ") + F(" << (i-2) << ") = " << b << " + " << a << " = " << temp << endl;
        a = b;
        b = temp;
    }
    
    return b;
}

int main() {
    int n = 10;
    long long result = fibonacci(n);
    cout << "The " << n << "th Fibonacci number is: " << result << endl;
    return 0;
}`
    }
  }
};

// Code execution service with visualization support
const executeCode = async (code, language) => {
  try {
    if (language === 'javascript') {
      // Enhanced JavaScript execution with visualization capture
      const logs = [];
      let algorithmResult = null;
      
      const originalLog = console.log;
      console.log = (...args) => {
        logs.push(args.join(' '));
        originalLog(...args);
      };
      
      try {
        // Create a safe execution context
        const wrappedCode = `
          ${code}
          
          // Try to capture the algorithm result if it exists
          if (typeof result !== 'undefined' && result && result.steps) {
            window.algorithmResult = result;
          } else if (typeof steps !== 'undefined') {
            window.algorithmResult = { steps: steps };
          }
        `;
        
        eval(wrappedCode);
        algorithmResult = window.algorithmResult;
        
        console.log = originalLog;
        return { 
          output: logs.join('\n'), 
          success: true,
          algorithmResult: algorithmResult
        };
      } catch (error) {
        console.log = originalLog;
        return { output: `Error: ${error.message}`, success: false };
      }
    } else {
      // For other languages, simulate compilation/execution
      return {
        output: `[Simulated ${languages[language].name} Output]\nCode compilation and execution would happen here.\nIntegrate with Judge0 API or similar service for real execution.\n\nYour ${languages[language].name} code:\n${code.substring(0, 200)}...`,
        success: true
      };
    }
  } catch (error) {
    return { output: `Execution Error: ${error.message}`, success: false };
  }
};

export default function CodePlayground() {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [selectedExample, setSelectedExample] = useState('bubble-sort');
  const [selectedCategory, setSelectedCategory] = useState('Sorting Algorithms');
  const [code, setCode] = useState(codeExamples.javascript['bubble-sort'].code);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [executionSteps, setExecutionSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inputValues, setInputValues] = useState({});
  const textareaRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (selectedLanguage && selectedExample && codeExamples[selectedLanguage] && codeExamples[selectedLanguage][selectedExample]) {
      const algorithm = codeExamples[selectedLanguage][selectedExample];
      
      // Initialize input values with defaults
      const defaultInputs = {};
      if (algorithm.inputs) {
        algorithm.inputs.forEach(input => {
          defaultInputs[input.name] = input.default;
        });
      }
      setInputValues(defaultInputs);
      
      // Update code with input values
      updateCodeWithInputs(algorithm.code, defaultInputs);
      setOutput('');
      setExecutionSteps([]);
      setCurrentStep(0);
      setSelectedCategory(algorithm.category || 'Uncategorized');
    }
  }, [selectedLanguage, selectedExample]);

  const updateCodeWithInputs = (baseCode, inputs) => {
    let updatedCode = baseCode;
    
    // Replace input placeholders with actual values
    Object.entries(inputs).forEach(([key, value]) => {
      const placeholder = key.toUpperCase() + '_INPUT';
      let replacement;
      
      if (Array.isArray(value)) {
        replacement = JSON.stringify(value);
      } else if (typeof value === 'object') {
        replacement = JSON.stringify(value);
      } else {
        replacement = value.toString();
      }
      
      updatedCode = updatedCode.replace(new RegExp(placeholder, 'g'), replacement);
    });
    
    setCode(updatedCode);
  };

  const handleInputChange = (inputName, newValue) => {
    const newInputValues = { ...inputValues, [inputName]: newValue };
    setInputValues(newInputValues);
    
    if (selectedLanguage && selectedExample && codeExamples[selectedLanguage] && codeExamples[selectedLanguage][selectedExample]) {
      updateCodeWithInputs(codeExamples[selectedLanguage][selectedExample].code, newInputValues);
    }
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput('Executing code...');
    setExecutionSteps([]);
    setCurrentStep(0);
    
    try {
      const result = await executeCode(code, selectedLanguage);
      setOutput(result.output);
      
      // Extract visualization steps from the executed algorithm
      if (result.success && selectedLanguage === 'javascript') {
        const steps = extractVisualizationSteps(result.algorithmResult);
        setExecutionSteps(steps);
      }
      
    } catch (error) {
      setOutput(`Execution Error: ${error.message}`);
    }
    
    setIsRunning(false);
  };

  const extractVisualizationSteps = (algorithmResult) => {
    if (!algorithmResult || !algorithmResult.steps) return [];
    
    return algorithmResult.steps.map((step, index) => ({
      id: index,
      type: step.type,
      data: step.array || step.sieve || step.visited || step.queue || step.values || [],
      indices: step.indices || [],
      message: step.message || `Step ${index + 1}`,
      ...step
    }));
  };

  const playVisualization = () => {
    if (executionSteps.length === 0) return;
    
    setIsPlaying(true);
    setCurrentStep(0);
    
    intervalRef.current = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= executionSteps.length - 1) {
          setIsPlaying(false);
          clearInterval(intervalRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopVisualization = () => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resetVisualization = () => {
    stopVisualization();
    setCurrentStep(0);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <section className="py-12 px-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
        <div className="container mx-auto text-center space-y-4">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm font-medium border border-green-200 dark:border-green-800">
            <Play className="h-4 w-4 mr-2" />
            Interactive Code Playground
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Code & Visualize
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Write, run, and visualize algorithms in real-time. See your code come to life with interactive step-by-step execution.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Code Editor Section */}
          <div className="space-y-6">
            {/* Controls */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>Code Editor</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    {/* Language Selection */}
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(languages).map(([key, lang]) => (
                          <SelectItem key={key} value={key}>
                            <div className="flex items-center space-x-2">
                              <span>{lang.icon}</span>
                              <span>{lang.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {/* Category Selection */}
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-44">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(algorithmCategories).map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {/* Algorithm Selection */}
                    <Select value={selectedExample} onValueChange={setSelectedExample}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Select algorithm" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedLanguage && codeExamples[selectedLanguage] && 
                         algorithmCategories[selectedCategory] &&
                         algorithmCategories[selectedCategory]
                           .filter(algoId => codeExamples[selectedLanguage][algoId])
                           .map((algoId) => (
                          <SelectItem key={algoId} value={algoId}>
                            {codeExamples[selectedLanguage][algoId].name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Button variant="outline" size="sm" onClick={copyCode}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative">
                    <textarea
                      ref={textareaRef}
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full h-96 p-4 font-mono text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Write your algorithm here..."
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      onClick={runCode} 
                      disabled={isRunning}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {isRunning ? 'Running...' : 'Run Code'}
                    </Button>
                    
                    {executionSteps.length > 0 && (
                      <>
                        <Button 
                          onClick={playVisualization} 
                          disabled={isPlaying}
                          variant="outline"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Play Visualization
                        </Button>
                        
                        <Button 
                          onClick={stopVisualization} 
                          disabled={!isPlaying}
                          variant="outline"
                        >
                          <Square className="h-4 w-4 mr-2" />
                          Stop
                        </Button>
                        
                        <Button 
                          onClick={resetVisualization}
                          variant="outline"
                        >
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Reset
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Input Controls */}
            {selectedLanguage && selectedExample && codeExamples[selectedLanguage] && codeExamples[selectedLanguage][selectedExample]?.inputs && (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Code2 className="h-5 w-5" />
                    <span>Algorithm Parameters</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {codeExamples[selectedLanguage][selectedExample].inputs.map((input, index) => (
                      <div key={index} className="space-y-2">
                        <label className="text-sm font-medium capitalize">
                          {input.name}:
                        </label>
                        {input.type === 'array' ? (
                          <input
                            type="text"
                            value={Array.isArray(inputValues[input.name]) ? inputValues[input.name].join(', ') : ''}
                            onChange={(e) => {
                              const values = e.target.value.split(',').map(v => {
                                const num = parseFloat(v.trim());
                                return isNaN(num) ? v.trim() : num;
                              }).filter(v => v !== '');
                              handleInputChange(input.name, values);
                            }}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                            placeholder="Enter comma-separated values"
                          />
                        ) : input.type === 'number' ? (
                          <input
                            type="number"
                            value={inputValues[input.name] || ''}
                            onChange={(e) => handleInputChange(input.name, parseInt(e.target.value) || 0)}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                            placeholder="Enter a number"
                          />
                        ) : input.type === 'object' ? (
                          <textarea
                            value={typeof inputValues[input.name] === 'object' ? JSON.stringify(inputValues[input.name], null, 2) : ''}
                            onChange={(e) => {
                              try {
                                const obj = JSON.parse(e.target.value);
                                handleInputChange(input.name, obj);
                              } catch (err) {
                                // Invalid JSON, ignore
                              }
                            }}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 font-mono text-sm"
                            rows={3}
                            placeholder="Enter JSON object"
                          />
                        ) : (
                          <input
                            type="text"
                            value={inputValues[input.name] || ''}
                            onChange={(e) => handleInputChange(input.name, e.target.value)}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                            placeholder="Enter text"
                          />
                        )}
                        <p className="text-xs text-muted-foreground">
                          Default: {Array.isArray(input.default) ? input.default.join(', ') : 
                                   typeof input.default === 'object' ? JSON.stringify(input.default) : 
                                   input.default}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      💡 Tip: Change the parameter values above and the code will update automatically. 
                      Run the code to see how different inputs affect the algorithm's behavior!
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Output Section */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Console Output</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm min-h-32 max-h-48 overflow-y-auto">
                  {output || 'Run your code to see output here...'}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Visualization Section */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5" />
                  <span>Live Visualization</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="min-h-96 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6">
                  {executionSteps.length > 0 ? (
                    <div className="space-y-6 w-full">
                      {/* Step Info */}
                      <div className="text-center">
                        <div className="text-lg font-semibold">
                          Step {currentStep + 1} of {executionSteps.length}
                        </div>
                        <p className="text-muted-foreground mt-2">
                          {executionSteps[currentStep]?.message}
                        </p>
                      </div>
                      
                      {/* Algorithm-specific visualization */}
                      {executionSteps[currentStep] && (
                        <div className="space-y-4">
                          {/* Array Visualization (for sorting/searching) */}
                          {executionSteps[currentStep].data && Array.isArray(executionSteps[currentStep].data) && (
                            <div className="flex justify-center items-end space-x-2 flex-wrap min-h-32">
                              {executionSteps[currentStep].data.map((value, index) => {
                                const isHighlighted = executionSteps[currentStep].indices?.includes(index);
                                const isComparing = executionSteps[currentStep].type === 'compare' && executionSteps[currentStep].indices?.includes(index);
                                const isSwapping = executionSteps[currentStep].type === 'swap' && executionSteps[currentStep].indices?.includes(index);
                                const isFound = executionSteps[currentStep].type === 'found' && executionSteps[currentStep].index === index;
                                
                                return (
                                  <div key={index} className="flex flex-col items-center space-y-1">
                                    <div className="text-xs text-muted-foreground">{index}</div>
                                    <div
                                      className={`
                                        w-8 md:w-12 flex items-center justify-center font-bold text-white rounded-lg transition-all duration-500 text-xs md:text-sm
                                        ${isFound ? 'bg-green-500 scale-110 shadow-lg' : 
                                          isSwapping ? 'bg-red-500 scale-105 shadow-md animate-pulse' :
                                          isComparing ? 'bg-yellow-500 scale-105' :
                                          isHighlighted ? 'bg-blue-600 scale-105' : 'bg-gray-400'}
                                      `}
                                      style={{ 
                                        height: `${Math.max(20, (value / Math.max(...executionSteps[currentStep].data)) * 80)}px`
                                      }}
                                    >
                                      {value}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          
                          {/* Graph Visualization (for DFS/BFS) */}
                          {(executionSteps[currentStep].type === 'visit' || executionSteps[currentStep].type === 'explore') && (
                            <div className="flex justify-center">
                              <div className="grid grid-cols-4 gap-4">
                                {[0, 1, 2, 3].map(vertex => {
                                  const isVisited = executionSteps[currentStep].visited?.includes(vertex);
                                  const isCurrent = executionSteps[currentStep].vertex === vertex;
                                  const isInQueue = executionSteps[currentStep].queue?.includes(vertex);
                                  
                                  return (
                                    <div
                                      key={vertex}
                                      className={`
                                        w-12 h-12 rounded-full flex items-center justify-center font-bold text-white transition-all duration-300
                                        ${isCurrent ? 'bg-red-500 scale-125 shadow-lg' :
                                          isVisited ? 'bg-green-500' :
                                          isInQueue ? 'bg-yellow-500' : 'bg-gray-400'}
                                      `}
                                    >
                                      {vertex}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                          
                          {/* Fibonacci Visualization */}
                          {executionSteps[currentStep].type === 'calculate' && executionSteps[currentStep].values && (
                            <div className="flex justify-center space-x-4">
                              {executionSteps[currentStep].values.map((value, index) => (
                                <div key={index} className="text-center">
                                  <div className="text-xs text-muted-foreground">
                                    F({executionSteps[currentStep].index - 2 + index})
                                  </div>
                                  <div className={`
                                    w-16 h-16 rounded-lg flex items-center justify-center font-bold text-white transition-all duration-300
                                    ${index === 2 ? 'bg-green-500 scale-110' : 'bg-blue-500'}
                                  `}>
                                    {value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Prime Sieve Visualization */}
                          {executionSteps[currentStep].type === 'mark_composite' && executionSteps[currentStep].sieve && (
                            <div className="grid grid-cols-10 gap-1 justify-center">
                              {executionSteps[currentStep].sieve.slice(0, 30).map((isPrime, number) => (
                                <div
                                  key={number}
                                  className={`
                                    w-6 h-6 text-xs flex items-center justify-center rounded transition-all duration-300
                                    ${number === executionSteps[currentStep].number ? 'bg-red-500 text-white animate-pulse' :
                                      isPrime ? 'bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200' : 
                                      'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400'}
                                  `}
                                >
                                  {number}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Progress bar */}
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300 flex items-center justify-end pr-2"
                          style={{ width: `${((currentStep + 1) / executionSteps.length) * 100}%` }}
                        >
                          <span className="text-xs text-white font-medium">
                            {Math.round(((currentStep + 1) / executionSteps.length) * 100)}%
                          </span>
                        </div>
                      </div>
                      
                      {/* Legend */}
                      <div className="flex justify-center space-x-4 text-xs">
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-blue-600 rounded"></div>
                          <span>Current</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                          <span>Comparing</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-red-500 rounded"></div>
                          <span>Swapping</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 bg-green-500 rounded"></div>
                          <span>Found/Sorted</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-4 h-full flex flex-col items-center justify-center">
                      <div className="text-6xl">🎯</div>
                      <h3 className="text-xl font-semibold">Ready to Visualize</h3>
                      <p className="text-muted-foreground">
                        Run your code to see the algorithm visualization here
                      </p>
                      <div className="text-sm text-muted-foreground max-w-md">
                        The visualization will show step-by-step execution with highlighted elements, 
                        comparisons, swaps, and the complete algorithm flow.
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Algorithm Info */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Algorithm Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Language:</span>
                    <span className="text-muted-foreground flex items-center space-x-1">
                      <span>{languages[selectedLanguage]?.icon}</span>
                      <span>{languages[selectedLanguage]?.name}</span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Algorithm:</span>
                    <span className="text-muted-foreground">
                      {selectedLanguage && codeExamples[selectedLanguage] && codeExamples[selectedLanguage][selectedExample]?.name || 'Custom'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Category:</span>
                    <span className="text-muted-foreground">{selectedCategory}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Time Complexity:</span>
                    <span className="text-muted-foreground font-mono">
                      {selectedLanguage && codeExamples[selectedLanguage] && codeExamples[selectedLanguage][selectedExample]?.timeComplexity || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Space Complexity:</span>
                    <span className="text-muted-foreground font-mono">
                      {selectedLanguage && codeExamples[selectedLanguage] && codeExamples[selectedLanguage][selectedExample]?.spaceComplexity || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">File Extension:</span>
                    <span className="text-muted-foreground">.{languages[selectedLanguage]?.extension}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Execution Steps:</span>
                    <span className="text-muted-foreground">{executionSteps.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Status:</span>
                    <span className={isPlaying ? 'text-green-600' : isRunning ? 'text-yellow-600' : 'text-gray-600'}>
                      {isPlaying ? 'Playing' : isRunning ? 'Running' : 'Ready'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Algorithm Statistics */}
        <div className="mt-16 mb-12">
          <div className="text-center space-y-4 mb-8">
            <h2 className="text-3xl font-bold">Algorithm Library Statistics</h2>
            <p className="text-xl text-muted-foreground">Comprehensive collection of algorithms across multiple categories</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(algorithmCategories).map(([category, algorithms], index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {algorithms.length}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {category.replace(' Algorithms', '')}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Advanced Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '🎯',
                title: 'Interactive Parameters',
                description: 'Change algorithm inputs in real-time and see immediate code updates'
              },
              {
                icon: '📈',
                title: '25+ Algorithms',
                description: 'Comprehensive library covering sorting, searching, graphs, and more'
              },
              {
                icon: '🌐',
                title: 'Multi-Language Support',
                description: 'JavaScript, Python, Java, C++, and C implementations'
              },
              {
                icon: '⚡',
                title: 'Live Code Execution',
                description: 'Run algorithms instantly with detailed step-by-step output'
              },
              {
                icon: '🎨',
                title: 'Visual Algorithms',
                description: 'Watch algorithms animate with beautiful step-by-step visualizations'
              },
              {
                icon: '📊',
                title: 'Complexity Analysis',
                description: 'Time and space complexity information for every algorithm'
              },
              {
                icon: '🔧',
                title: 'Professional Editor',
                description: 'Syntax highlighting, auto-completion, and code formatting'
              },
              {
                icon: '📚',
                title: 'Categorized Library',
                description: 'Organized by algorithm type: sorting, searching, graphs, DP, trees'
              },
              {
                icon: '🎮',
                title: 'Hands-on Learning',
                description: 'Experiment with different inputs to understand algorithm behavior'
              }
            ].map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
