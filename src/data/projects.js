
export const projects = [
  {
    number: "01",
    name: "DevDocs AI",
    category: "AI / RAG Application",
    description:
      "A documentation Q&A assistant that answers questions strictly from your uploaded docs and web pages.",
    features: [
      "PDF, Markdown, text, and safe URL ingestion",
      "Scoped retrieval with verified citations",
      "Chat history, follow-ups, and source cards",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Tailwind CSS",
      "Google Gemini API",
      "ChromaDB",
      "SQLite",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/Sanjeet015/DevDoc-AI",
  },
  {
    number: "02",
    name: "IMDB",
    category: "Systems Programming",
    description:
      "A Redis-inspired in-memory key-value database built in C++ with persistence, concurrency, and TTL expiration.",
    features: [
      "O(1) average operations via hash maps & doubly linked lists",
      "Write-ahead log replay for crash recovery",
      "Multithreaded TCP server synchronized with std::mutex",
      "Min-heap TTL expiration scheduler",
    ],
    technologies: [
      "C++",
      "Multithreading",
      "TCP Sockets",
      "Hash Maps",
      "Min-Heap",
      "Write-Ahead Log",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/Sanjeet015/InMemDB",
  },
  {
    number: "03",
    name: "DevConnect",
    category: "Full-Stack Web Application",
    description:
      "A full-stack networking platform where developers connect, manage requests, and browse a personalized feed.",
    features: [
      "Layered REST API with Node.js, Express, and MongoDB",
      "JWT auth and middleware for protected routes",
      "Connection requests blocking duplicates and invalid actions",
      "Feed showing updates from connections",
    ],
    technologies: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React.js",
      "JWT",
    ],
    liveUrl: "https://dev-connect-front-end-5m1x.vercel.app/",
    githubUrl: null,
  },
];
