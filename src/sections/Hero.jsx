const greeting = 'Hi, I am Sumanth';

const Hero = () => (
    <section className="site-hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-title">
            <span className="sr-only">{greeting}</span>
            <span aria-hidden="true">
                {Array.from(greeting.matchAll(/\S+/g), ({ 0: word, index: start }) => (
                    <span key={start}>
                        {start > 0 && ' '}
                        <span className="inline-block">
                            {Array.from(word, (letter, index) => (
                                <span
                                    key={index}
                                    className="hero-greeting-letter inline-block"
                                    style={{ '--letter-index': start + index }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>
                    </span>
                ))}
            </span>
        </h1>
        <p className="hero-focus">LLM applications, retrieval, and model evaluation</p>
        <p className="hero-summary">Computer science student at UMass Lowell, seeking a Summer 2027 AI/ML engineering internship.</p>
        <a className="text-link" href="#work">Explore my projects <span aria-hidden="true">↓</span></a>
    </section>
);

export default Hero;
