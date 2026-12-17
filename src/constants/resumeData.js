import { projects } from './index.js';

export const resumeData = {
  email: 'sumanthreddykasireddy6@gmail.com',
  resumePath: '/resume.pdf?v=20261217',
};

export const resumeChunks = [
  {
    section: 'profile',
    content: `Sumanth Reddy Kasireddy is a computer science student at the University of Massachusetts Lowell in Lowell, MA. His B.S. in Computer Science is expected in December 2027. He is seeking a Summer 2027 AI/ML engineering internship. Contact: ${resumeData.email}. LinkedIn: https://www.linkedin.com/in/sumanthreddykasireddy/ | GitHub: https://github.com/Sumanthreddy4620`,
  },
  {
    section: 'resume-download',
    content: `View the current résumé at https://sumanthreddykasireddy.vercel.app${resumeData.resumePath}.`,
  },
  {
    section: 'technical-skills',
    content: 'Python, SQL, JavaScript, C++, FastAPI, React, Node.js, REST APIs, Supabase, Tailwind CSS, OpenSearch, PostgreSQL, pgvector, SQLite, Docker, Git, GitHub Actions, retrieval-augmented generation (RAG), LLM evaluation, tool calling, Ollama, and Sentence Transformers.',
  },
  ...projects.map(project => ({
    section: project.title,
    content: [
      project.title,
      project.url,
      project.description,
      ...(project.benchmark ? [
        `Passed ${project.benchmark.passed} tasks with ${project.benchmark.savings} lower estimated inference cost than the always-strong model policy.`,
        'The comparison bypassed the reply cache and disabled cross-model fallback. The reported savings measure the routing policy.',
      ] : []),
      ...project.highlights.map(highlight => highlight.text),
      `Tech stack: ${project.tags.join(', ')}.`,
    ].join('\n'),
  })),
];
