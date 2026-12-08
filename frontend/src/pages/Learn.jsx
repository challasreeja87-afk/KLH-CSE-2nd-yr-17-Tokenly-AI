
function Learn() {
  const topics = [
    {
      number: "01",
      title: "Artificial Intelligence",
      description:
        "Artificial Intelligence enables machines to perform tasks that normally require human intelligence, such as reasoning, learning and problem-solving.",
      example: "Example: Virtual assistants and recommendation systems."
    },
    {
      number: "02",
      title: "Machine Learning",
      description:
        "Machine Learning is a branch of AI where systems learn patterns from data and use them to make predictions or decisions.",
      example: "Example: Email spam detection."
    },
    {
      number: "03",
      title: "Deep Learning",
      description:
        "Deep Learning uses multi-layered neural networks to learn complex patterns from large amounts of data.",
      example: "Example: Image recognition and speech recognition."
    },
    {
      number: "04",
      title: "Natural Language Processing",
      description:
        "NLP helps computers understand, process and generate human language.",
      example: "Example: Language translation and text classification."
    },
    {
      number: "05",
      title: "Generative AI",
      description:
        "Generative AI creates new content such as text, images, audio and code based on patterns learned from training data.",
      example: "Example: AI writing assistants and image generators."
    },
    {
      number: "06",
      title: "Large Language Models",
      description:
        "LLMs are AI models trained on large collections of text to understand and generate human language.",
      example: "Example: GPT and Llama."
    }
  ];

  return (
    <div className="page learn-page">
      <section className="page-hero">
        <span className="eyebrow">THE FOUNDATIONS OF AI</span>
        <h1>Explore the world of <span>Generative AI.</span></h1>
        <p>
          Understand the technologies behind modern AI, from basic
          intelligence concepts to large language models and tokenization.
        </p>
      </section>

      <section className="learning-section">
        <div className="section-heading">
          <span className="eyebrow">START WITH THE BASICS</span>
          <h2>Understanding AI step by step</h2>
          <p>Explore the key concepts that form the foundation of Generative AI.</p>
        </div>

        <div className="learning-grid">
          {topics.map((topic) => (
            <article className="learning-card" key={topic.number}>
              <span className="topic-number">{topic.number}</span>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <div className="topic-example">{topic.example}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="concept-section">
        <span className="eyebrow">HOW GENERATIVE AI WORKS</span>
        <h2>From input to generated output</h2>
        <p>
          A language model processes text, represents it as tokens,
          analyzes context and predicts the next token to generate a response.
        </p>

        <div className="process-grid">
          <div className="process-card">
            <span>01</span>
            <h3>Input</h3>
            <p>A user provides a text prompt.</p>
          </div>
          <div className="process-card">
            <span>02</span>
            <h3>Tokenization</h3>
            <p>The input is split into tokens.</p>
          </div>
          <div className="process-card">
            <span>03</span>
            <h3>Model Processing</h3>
            <p>The model analyzes context and predicts tokens.</p>
          </div>
          <div className="process-card">
            <span>04</span>
            <h3>Output</h3>
            <p>The generated tokens form a response.</p>
          </div>
        </div>
      </section>

      <section className="token-concept">
        <span className="eyebrow">UNDERSTANDING TOKENIZATION</span>
        <h2>What is a token?</h2>
        <p>
          A token is a unit of text processed by a language model.
          Depending on the tokenizer, it may represent a word, part of
          a word, punctuation or another text unit.
        </p>

        <div className="token-example">
          <p>Example sentence</p>
          <h3>Tokenization makes AI language processing possible.</h3>
          <div className="token-preview">
            <span>Token</span>
            <span>ization</span>
            <span>makes</span>
            <span>AI</span>
            <span>language</span>
            <span>processing</span>
            <span>possible</span>
          </div>
          <small>
            Illustrative word-part breakdown. Actual token boundaries depend on the tokenizer.
          </small>
        </div>
      </section>
    </div>
  );
}

export default Learn;
