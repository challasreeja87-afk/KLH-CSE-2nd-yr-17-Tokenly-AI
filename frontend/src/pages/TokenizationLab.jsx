
import { useState } from "react";

const samples = {
  English: "Artificial intelligence is changing the world.",
  Telugu: "కృత్రిమ మేధస్సు ప్రపంచాన్ని మారుస్తోంది.",
  Hindi: "कृत्रिम बुद्धिमत्ता दुनिया को बदल रही है।",
};

function TokenizationLab() {
  const [text, setText] = useState(samples.English);
  const [language, setLanguage] = useState("English");
  const [results, setResults] = useState([]);
  const [wordCount, setWordCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const chooseLanguage = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setText(samples[selectedLanguage]);
    setResults([]);
    setError("");
  };

  const analyzeTokens = async () => {
    if (!text.trim()) {
      setError("Please enter some text first.");
      setResults([]);
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch(
        "http://localhost:8000/api/tokenize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Tokenization failed.");
      }

      setResults(data.results);
      setWordCount(data.word_count);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the TokenWise AI backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // Find the tokenizer with the lowest token count.
  const validResults = results.filter(
    (result) =>
      !result.error &&
      typeof result.token_count === "number"
  );

  const minimumTokenCount = validResults.length
    ? Math.min(
        ...validResults.map((result) => result.token_count)
      )
    : null;

  const recommendedResults =
    minimumTokenCount === null
      ? []
      : validResults.filter(
          (result) => result.token_count === minimumTokenCount
        );

  return (
    <div className="page lab-page">
      <section className="page-hero">
        <span className="eyebrow">INTERACTIVE EXPERIMENT</span>

        <h1>
          Multilingual <span>Tokenization Lab.</span>
        </h1>

        <p>
          Discover how different tokenization algorithms process
          the same sentence. Experiment with English, Telugu
          and Hindi.
        </p>
      </section>

      <section className="lab-workspace">
        <div className="lab-panel">
          <div className="lab-panel-header">
            <div>
              <span className="panel-label">01 / INPUT</span>
              <h3>Enter your text</h3>
            </div>

            <span className="api-status">
              ● TOKENWISE API
            </span>
          </div>

          <div className="language-buttons">
            {Object.keys(samples).map((item) => (
              <button
                key={item}
                className={
                  language === item
                    ? "language active"
                    : "language"
                }
                onClick={() => chooseLanguage(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <textarea
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setLanguage("");
              setResults([]);
              setError("");
            }}
            maxLength={2000}
            placeholder="Enter your sentence..."
          />

          <div className="input-footer">
            <span>{text.length} / 2000 characters</span>

            <button
              className="tokenize-button"
              onClick={analyzeTokens}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze Tokens →"}
            </button>
          </div>

          {error && (
            <div className="error-message">{error}</div>
          )}
        </div>

        {results.length > 0 && (
          <div className="results-section">
            <div className="results-heading">
              <div>
                <span className="panel-label">
                  02 / ANALYSIS
                </span>
                <h3>Tokenizer comparison</h3>
              </div>

              <span className="word-count">
                {wordCount} words
              </span>
            </div>

            <div className="results-grid">
              {results.map((result) => (
                <article
                  className="result-card"
                  key={result.name}
                >
                  {result.error ? (
                    <>
                      <h3>{result.name}</h3>
                      <p className="error-message">
                        {result.error}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="result-card-top">
                        <div>
                          <h3>{result.name}</h3>
                          <span className="method-label">
                            {result.method}
                          </span>
                        </div>

                        <div className="token-count">
                          <strong>
                            {result.token_count}
                          </strong>
                          <small>tokens</small>
                        </div>
                      </div>

                      <div className="token-list">
                        {result.tokens.map((token, index) => (
                          <span
                            className="token-chip"
                            key={index}
                          >
                            {token}
                          </span>
                        ))}
                      </div>

                      <details className="token-details">
                        <summary>View token IDs</summary>
                        <p>
                          {result.token_ids.join(", ")}
                        </p>
                      </details>

                      <p className="model-name">
                        Model: {result.model}
                      </p>
                    </>
                  )}
                </article>
              ))}
            </div>

            {recommendedResults.length > 0 && (
              <div className="token-recommendation">
                <div className="recommendation-icon">
                  ✦
                </div>

                <div className="recommendation-content">
                  <span className="eyebrow">
                    TOKEN EFFICIENCY ANALYSIS
                  </span>

                  <h3>
                    {recommendedResults.length > 1
                      ? "Recommended Tokenizers (Tie)"
                      : "Recommended Tokenizer"}
                  </h3>

                  {recommendedResults.map((result) => (
                    <h2 key={result.name}>
                      {result.name}
                    </h2>
                  ))}

                  <p>
                    {recommendedResults.length > 1
                      ? "These methods tied for the lowest token count among the tested tokenizers."
                      : "This method produced the lowest token count among the three tested tokenizers for your current input."}
                  </p>

                  <div className="recommendation-count">
                    {minimumTokenCount} tokens
                  </div>

                  <span className="planned-label">
                    Lowest token count for this input
                  </span>
                </div>
              </div>
            )}

            <p className="results-note">
              Token counts can include special tokens added by
              individual tokenizers. Different algorithms may
              split the same sentence differently. The lowest
              count here does not guarantee the lowest API cost:
              actual billing depends on the tokenizer and pricing
              of the deployed AI model.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default TokenizationLab;
