
function About() {
  const technologies = [
    {
      name: "React.js",
      description: "Builds the interactive frontend and user interface.",
    },
    {
      name: "FastAPI",
      description: "Connects the frontend with backend AI services.",
    },
    {
      name: "Python",
      description: "Handles tokenization, translation and analysis.",
    },
    {
      name: "Hugging Face",
      description: "Provides pretrained multilingual tokenizer models.",
    },
    {
      name: "Ollama",
      description: "Runs the Llama language model locally for translation.",
    },
    {
      name: "JavaScript",
      description: "Handles frontend interactions and API communication.",
    },
  ];

  const objectives = [
    "Understand how tokenization works in language models.",
    "Compare BPE, WordPiece and SentencePiece algorithms.",
    "Explore tokenization across English, Telugu and Hindi.",
    "Translate text using a locally running language model.",
    "Analyze token usage to understand potential cost differences.",
  ];

  return (
    <div className="page about-page">
      <section className="page-hero">
        <span className="eyebrow">ABOUT THE PROJECT</span>
        <h1>Making AI <span>more understandable.</span></h1>
        <p>
          TokenWise AI is an interactive learning and analysis platform
          designed to explore multilingual tokenization, translation and
          token efficiency in Generative AI.
        </p>
      </section>

      <section className="about-intro">
        <div className="about-intro-content">
          <span className="eyebrow">OUR IDEA</span>
          <h2>Why TokenWise AI?</h2>
          <p>
            Large Language Models process text as tokens rather than
            ordinary words. Different tokenization methods can divide the
            same sentence into different numbers of tokens.
          </p>
          <p>
            TokenWise AI makes this process easier to understand by
            allowing users to experiment with multiple tokenizers and
            languages in one place.
          </p>
        </div>

        <div className="about-highlight">
          <span className="highlight-symbol">✳</span>
          <h3>Understand.</h3>
          <h3>Compare.</h3>
          <h3>Optimize.</h3>
          <p>Three ideas behind TokenWise AI.</p>
        </div>
      </section>

      <section className="objectives-section">
        <div className="section-heading">
          <span className="eyebrow">PROJECT GOALS</span>
          <h2>Our objectives</h2>
          <p>What this project aims to explore and demonstrate.</p>
        </div>

        <div className="objectives-list">
          {objectives.map((objective, index) => (
            <div className="objective-item" key={index}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{objective}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="technology-section">
        <div className="section-heading">
          <span className="eyebrow">BUILT WITH</span>
          <h2>Technologies used</h2>
          <p>The tools and frameworks powering TokenWise AI.</p>
        </div>

        <div className="technology-grid">
          {technologies.map((technology) => (
            <article className="technology-card" key={technology.name}>
              <span className="technology-symbol">✦</span>
              <h3>{technology.name}</h3>
              <p>{technology.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-ending">
        <span className="eyebrow">TOKENWISE AI</span>
        <h2>Every token tells a story.</h2>
        <p>
          Explore language, understand AI and discover how tokenization
          shapes the way language models work.
        </p>
      </section>
    </div>
  );
}

export default About;
