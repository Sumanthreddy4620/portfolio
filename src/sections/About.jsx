const skills = [
    ['LLM engineering', 'LLM evaluation, tool calling, Ollama'],
    ['Search and retrieval', 'OpenSearch, BM25, vector search, pgvector'],
    ['Backend and data', 'Python, FastAPI, Node.js, PostgreSQL, SQLite'],
    ['Frontend and tooling', 'JavaScript, React, Docker, GitHub Actions'],
];

const About = () => (
    <section className="about-section" id="about" aria-labelledby="about-title">
        <div>
            <h2 className="section-title" id="about-title">About</h2>
            <p>I build and evaluate LLM applications, from indexing source documents to comparing model cost and quality. I’m based in Lowell, Massachusetts, and expect to complete my B.S. in Computer Science at UMass Lowell in December 2027.</p>
        </div>
        <dl className="skills-list" aria-label="Technical skills">
            {skills.map(([area, tools]) => (
                <div key={area}>
                    <dt>{area}</dt>
                    <dd>{tools}</dd>
                </div>
            ))}
        </dl>
    </section>
);

export default About;
