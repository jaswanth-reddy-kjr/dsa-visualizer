import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Twitter,Mail} from 'lucide-react';


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
    { path: '/privacy-policy', label: 'Privacy Policy' },
    { path: '/terms-and-conditions', label: 'Terms & Conditions' }
  ];

  const footerTopics = [
  {
    heading: 'Sorting',
    links: [
      { name: 'Bubble Sort', path: '/bubble-sort' },
      { name: 'Selection Sort', path: '/selection-sort' },
      { name: 'Insertion Sort', path: '/insertion-sort' },
      { name: 'Quick Sort', path: '/quick-sort' },
      { name: 'Merge Sort', path: '/merge-sort' },
      { name: 'Heap Sort', path: '/heap-sort' }
    ]
  },
  {
    heading: 'Searching',
    links: [
      { name: 'Linear Search', path: '/linear-search' },
      { name: 'Binary Search', path: '/binary-search-visualizer' }
    ]
  },
  {
    heading: 'Data Structures',
    links: [
      { name: 'Linked List', path: '/linked-list-simulator' },
      { name: 'Stack', path: '/stack-visualizer' },
      { name: 'Queue', path: '/queue-visualizer' },
      { name: 'Hash Map', path: '/hash-map' },
      { name: 'Hash Set', path: '/hash-set' },
      { name: 'Heap', path: '/heap-visualizer' },
      { name: 'Trie', path: '/trie-visualizer' }
    ]
  },
  {
    heading: 'Trees & Graphs',
    links: [
      { name: 'Binary Tree', path: '/binary-tree-visualizer' },
      { name: 'BST', path: '/binary-search-tree-visualizer' },
      { name: 'Graph', path: '/graph-visualizer' },
      { name: 'BFS', path: '/bfs' },
      { name: 'DFS', path: '/dfs' },
      { name: "Dijkstra's", path: '/dijkstra' },
      { name: 'Segment Tree', path: '/segment-tree-visualizer' }
    ]
  },
  {
    heading: 'Techniques',
    links: [
      { name: 'Recursion', path: '/recursion-visualizer' },
      { name: 'Backtracking', path: '/backtracking-visualizer' },
      { name: 'Dynamic Programming', path: '/dynamic-programming-visualizer' },
      { name: 'Memoization', path: '/memoization' },
      { name: 'Sliding Window', path: '/sliding-window-visualizer' },
      { name: 'Two Pointers', path: '/two-pointer-visualizer' },
      { name: 'Fast & Slow Pointers', path: '/fast-slow-pointer-visualizer' },
      { name: 'Prefix Sum', path: '/prefix-sum' },
      { name: "Kadane's", path: '/kadane' },
      { name: 'Huffman Coding', path: '/huffman-coding' }
    ]
  }
];

  return (
    <footer className="border-t bg-muted/30 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-3">
            <Link to="/" className="flex items-center space-x-2 mb-4 group" aria-label="Navigate to Home">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground group-hover:scale-105 transition-transform" aria-hidden="true">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">DSA Visualizer</span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-sm">
              The interactive platform to learn Data Structures and Algorithms visually. Master coding interviews with real-time, step-by-step animations.
            </p>

            <div className="flex space-x-4">
  {/* Twitter / X */}
  <a
    href="https://x.com/DSASimulator"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Follow us on X (Twitter)"
    title="Follow us on X (Twitter)"
    className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center -ml-2"
  >
    <Twitter className="w-5 h-5" aria-hidden="true" />
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/dsa-simulator-91275b419"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit our LinkedIn page"
    title="Visit our LinkedIn page"
    className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
  >
    <Linkedin className="w-5 h-5" aria-hidden="true" />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/jaswanth-reddy-63"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit our GitHub"
    title="Visit our GitHub"
    className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
  >
    <Github className="w-5 h-5" aria-hidden="true" />
  </a>

  {/* Email */}
  <a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=dsasimulator@gmail.com&su=DSA%20Visualizer%20Contact"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Email DSA Visualizer"
    title="Email us"
    className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
  >
    <Mail className="w-5 h-5" aria-hidden="true" />
  </a>
</div>
          </div>

          <nav
            className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-10"
            aria-label="Footer Links"
          >
            {footerTopics.map((group) => (
              <div key={group.heading} className="min-w-0">
                <h3 className="text-[13px] font-bold text-white mb-3 uppercase tracking-wide whitespace-nowrap">
                  {group.heading}
                </h3>

                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="block text-[13px] leading-5 text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="min-w-0">
              <h3 className="text-[13px] font-bold text-white mb-3 uppercase tracking-wide whitespace-nowrap">
                Company
              </h3>

              <ul className="space-y-2">
                {companyLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="block text-[13px] leading-5 text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © {currentYear} DSA Visualizer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;