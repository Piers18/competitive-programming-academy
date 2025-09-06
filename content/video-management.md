# Video Content Management

This document outlines how we'll organize and manage video content for the CP Academy.

## Content Organization

### Directory Structure
```
content/
├── videos/
│   ├── beginner/
│   │   ├── intro/
│   │   ├── basic_math/
│   │   ├── conditionals/
│   │   └── loops/
│   ├── easy/
│   │   ├── sorting/
│   │   ├── searching/
│   │   └── greedy/
│   ├── medium/
│   │   ├── binary_search/
│   │   ├── dp_intro/
│   │   └── graphs/
│   ├── hard/
│   │   ├── advanced_dp/
│   │   ├── segment_trees/
│   │   └── math/
│   └── very_hard/
│       ├── advanced_structures/
│       └── geometry/
├── problem_walkthroughs/
│   ├── beginner/
│   ├── easy/
│   ├── medium/
│   ├── hard/
│   └── very_hard/
└── practice_solutions/
```

## Video Metadata Format

Each video will have a corresponding JSON metadata file:

```json
{
  "id": "sorting_001",
  "title": "Introduction to Sorting Algorithms",
  "description": "Learn the basics of sorting algorithms including bubble sort, selection sort, and insertion sort.",
  "category": "sorting",
  "difficulty": "easy",
  "rating_range": "1000-1200",
  "duration": 900,
  "related_problems": ["cf_123a", "cf_456b"],
  "prerequisites": ["basic_loops", "arrays"],
  "learning_outcomes": [
    "Understand time complexity of basic sorting algorithms",
    "Implement bubble sort from scratch",
    "Compare different sorting approaches"
  ]
}
```

## Video Production Guidelines

### Theory Videos
- Length: 10-15 minutes
- Format: Screen recording with voiceover
- Content: Explanation of concept with visual examples
- Code: Clean, readable code with comments
- Practice problems: 2-3 suggested problems at end

### Problem Walkthroughs
- Length: 15-20 minutes
- Format: Screen recording with voiceover
- Content: Step-by-step solution of a Codeforces problem
- Explanation: Why each approach works or doesn't work
- Optimization: Show how to improve initial solutions

### Practice Solutions
- Length: 5-10 minutes
- Format: Code only with text annotations
- Content: Clean solutions to practice problems
- Explanation: Key insights in text form