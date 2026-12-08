
function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            GENERATIVE AI • TOKENIZATION • MULTILINGUAL AI
          </span>

          <h1>
            Understand AI.
            <br />
            <span>Optimize Tokens.</span>
            <br />
            Discover More.
          </h1>

          <p>
            Explore how Generative AI understands language, how text becomes
            tokens, and how smarter token usage can help reduce AI costs.
          </p>

          <div className="hero-buttons">
            <a href="/tokenization" className="primary-button">
              Explore Tokenization →
            </a>
            <a href="/learn" className="secondary-button">
              Learn Generative AI
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-top">
              <span>✦ TOKEN PREVIEW</span>
              <span className="live-dot">● TOKENWISE AI</span>
            </div>

            <p className="preview-text">
              Artificial intelligence is changing the world.
            </p>

            <div className="token-preview">
              <span>Artificial</span>
              <span>intelligence</span>
              <span>is</span>
              <span>changing</span>
              <span>the</span>
              <span>world</span>
            </div>

            <div className="visual-bottom">
              <div>
                <small>Explore</small>
                <strong>3 Tokenizers</strong>
              </div>
              <div>
                <small>Languages</small>
                <strong>Multilingual</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <span className="eyebrow">WELCOME TO TOKENWISE AI</span>
        <h2>Making AI language easier to understand.</h2>
        <p>
          Learn the fundamentals of Generative AI, experiment with
          multilingual tokenization and discover how token-efficient
          communication can help optimize AI usage costs.
        </p>
      </section>

      <section className="home-cards">
        <article className="feature-card">
          <div className="feature-icon">✧</div>
          <h3>Learn Generative AI</h3>
          <p>Explore AI concepts, language models and tokenization.</p>
          <a href="/learn">Explore concepts →</a>
        </article>

        <article className="feature-card">
          <div className="feature-icon">⌘</div>
          <h3>Tokenization Lab</h3>
          <p>Compare BPE, WordPiece and SentencePiece.</p>
          <a href="/tokenization">Open the lab →</a>
        </article>

        <article className="feature-card">
          <div className="feature-icon">⇄</div>
          <h3>Translate & Optimize</h3>
          <p>Translate between languages and compare token usage.</p>
          <a href="/translate">Try translation →</a>
        </article>
      </section>
    </div>
  );
}

export default Home;
