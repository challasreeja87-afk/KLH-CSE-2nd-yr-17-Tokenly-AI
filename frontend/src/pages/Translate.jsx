
import { useState } from "react";

const languages = ["English", "Telugu", "Hindi"];

function Translate() {
  const [text, setText] = useState(
    "Artificial intelligence is transforming the world."
  );
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [targetLanguage, setTargetLanguage] = useState("Telugu");
  const [translation, setTranslation] = useState("");
  const [comparison, setComparison] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setText(translation || text);
    setTranslation("");
    setComparison([]);
    setError("");
  };

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError("Please enter some text to translate.");
      return;
    }

    if (sourceLanguage === targetLanguage) {
      setError("Please select two different languages.");
      return;
    }

    setLoading(true);
    setError("");
    setTranslation("");
    setComparison([]);

    try {
      const response = await fetch("http://localhost:8000/api/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          source_language: sourceLanguage,
          target_language: targetLanguage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Translation failed.");
      }

      setTranslation(data.translated_text);
      setComparison(data.token_comparison || []);
    } catch (err) {
      setError(
        err.message || "Unable to connect to the translation service."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page translate-page">
      <section className="page-hero">
        <span className="eyebrow">
          MULTILINGUAL AI • TOKEN EFFICIENCY
        </span>
        <h1>
          Translate smarter. <span>Optimize better.</span>
        </h1>
        <p>
          Translate text across languages using your local AI model and
          compare how different tokenizers process the original and
          translated sentences.
        </p>
      </section>

      <section className="translation-workspace">
        <div className="translation-panel">
          <div className="language-selectors">
            <div className="language-select">
              <label htmlFor="source-language">FROM</label>
              <select
                id="source-language"
                value={sourceLanguage}
                onChange={(event) =>
                  setSourceLanguage(event.target.value)
                }
              >
                {languages.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="swap-button"
              onClick={swapLanguages}
              title="Swap languages"
              aria-label="Swap languages"
            >
              ⇄
            </button>

            <div className="language-select">
              <label htmlFor="target-language">TO</label>
              <select
                id="target-language"
                value={targetLanguage}
                onChange={(event) =>
                  setTargetLanguage(event.target.value)
                }
              >
                {languages.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="translation-columns">
            <div className="translation-box">
              <div className="translation-box-header">
                <span>ORIGINAL TEXT</span>
                <span>{text.length} characters</span>
              </div>

              <textarea
                value={text}
                onChange={(event) => {
                  setText(event.target.value);
                  setTranslation("");
                  setComparison([]);
                  setError("");
                }}
                placeholder="Enter text to translate..."
                maxLength={2000}
              />
            </div>

            <div className="translation-box output-box">
              <div className="translation-box-header">
                <span>TRANSLATED TEXT</span>
                <span>{targetLanguage}</span>
              </div>

              <div className="translation-output">
                {loading
                  ? "Generating translation..."
                  : translation ||
                    "Your translated text will appear here."}
              </div>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            className="translate-button"
            onClick={handleTranslate}
            disabled={loading}
          >
            {loading
              ? "Translating..."
              : "Translate & Analyze Tokens →"}
          </button>

          {/* Planned Token Saver Feature */}

          <div className="token-saver-preview">
            <div className="token-saver-icon">✦</div>

            <div className="token-saver-content">
              <span className="eyebrow">
                COMING IN THE NEXT ITERATION
              </span>

              <h3>Token Saver Mode</h3>

              <p>
                An upcoming optimization feature that aims to generate
                concise translations while preserving the original
                meaning, helping reduce token consumption and potential
                AI API costs.
              </p>

              <span className="planned-label">
                Planned Feature
              </span>
            </div>
          </div>
        </div>

        {comparison.length > 0 && (
          <div className="translation-results">
            <div className="section-heading">
              <span className="eyebrow">TOKEN ANALYSIS</span>
              <h2>Compare token usage</h2>
              <p>
                The same tokenizer analyzes both the original and
                translated text.
              </p>
            </div>

            <div className="comparison-grid">
              {comparison.map((item) => (
                <article
                  className="comparison-card"
                  key={item.tokenizer}
                >
                  <h3>{item.tokenizer}</h3>

                  <div className="comparison-values">
                    <div>
                      <span>Original</span>
                      <strong>{item.original_tokens}</strong>
                    </div>

                    <div>
                      <span>Translated</span>
                      <strong>{item.translated_tokens}</strong>
                    </div>
                  </div>

                  <div className="comparison-savings">
                    <span>Token difference</span>
                    <strong>
                      {item.tokens_saved > 0
                        ? `${item.tokens_saved} fewer tokens`
                        : item.tokens_saved < 0
                          ? `${Math.abs(item.tokens_saved)} more tokens`
                          : "No token difference"}
                    </strong>
                  </div>

                  <p className="reduction-label">
                    {item.reduction_percent > 0
                      ? `${item.reduction_percent}% fewer tokens`
                      : item.reduction_percent < 0
                        ? `${Math.abs(item.reduction_percent)}% more tokens`
                        : "0% change"}
                  </p>
                </article>
              ))}
            </div>

            <p className="results-note">
              Token difference is a comparison of text length as
              measured by each tokenizer. It does not prove translation
              quality or guaranteed monetary savings. Actual API costs
              depend on the model and provider pricing.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Translate;
