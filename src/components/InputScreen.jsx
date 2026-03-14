import { useState, useEffect } from "react";
import "./InputScreen.css";

function InputScreen({ onArticleSubmit, onError }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [cacheCount, setCacheCount] = useState(0);
  const [cachedArticles, setCachedArticles] = useState([]);

  // Count cached articles on component mount
  useEffect(() => {
    const articleIds = Object.keys(localStorage).filter((key) =>
      key.startsWith("medium-article-"),
    );

    setCacheCount(articleIds?.length || 0);

    const articles = articleIds.map((id) => {
      const article = JSON.parse(localStorage.getItem(id));
      return {
        id,
        title: article.title,
      };
    });

    setCachedArticles(articles);
  }, []);

  const clearCache = () => {
    const keys = Object.keys(localStorage).filter((key) =>
      key.startsWith("medium-article-"),
    );
    keys.forEach((key) => localStorage.removeItem(key));
    setCacheCount(0);
    console.log("Cache cleared");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    onError("");

    try {
      // Extract article ID from URL
      const articleId = extractArticleId(url);
      console.log("Extracted article ID:", articleId);
      if (!articleId || articleId.length < 8) {
        throw new Error(
          "Invalid Medium URL. Please enter a valid Medium article URL.",
        );
      }

      // Check cache first
      const cacheKey = `medium-article-${articleId}`;
      const cachedData = localStorage.getItem(cacheKey);

      if (cachedData) {
        console.log("Using cached data for:", articleId);
        const parsedData = JSON.parse(cachedData);
        onArticleSubmit(parsedData);
        return;
      }

      console.log("No cache found, fetching from API for:", articleId);

      // Fetch article content from Unofficial Medium API
      const apiKey = import.meta.env.VITE_RAPIDAPI_KEY;
      const apiHost = import.meta.env.VITE_RAPIDAPI_HOST;

      if (!apiKey || apiKey === "your-rapidapi-key-here") {
        throw new Error(
          "API key not configured. Please set VITE_RAPIDAPI_KEY in .env file.",
        );
      }

      // First get article info to validate and get proper ID
      console.log(
        `Trying article info endpoint: https://${apiHost}/article/${articleId}`,
      );
      const infoResponse = await fetch(
        `https://${apiHost}/article/${articleId}`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": apiHost,
          },
        },
      );

      if (!infoResponse.ok) {
        throw new Error(
          `Article not found (${infoResponse.status}). Please check the URL and try again.`,
        );
      }

      const infoData = await infoResponse.json();
      console.log("Article info response:", infoData);
      const actualId = infoData.id || articleId;
      const title = infoData.title || "Article";

      // Now try to fetch the content using markdown endpoint
      console.log(
        `Trying markdown endpoint: https://${apiHost}/article/${actualId}/markdown`,
      );
      let response = await fetch(
        `https://${apiHost}/article/${actualId}/markdown`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": apiHost,
          },
        },
      );

      // If markdown fails, try content endpoint
      if (!response.ok) {
        console.log(
          `Markdown failed, trying content endpoint: https://${apiHost}/article/${actualId}/content`,
        );
        response = await fetch(
          `https://${apiHost}/article/${actualId}/content`,
          {
            method: "GET",
            headers: {
              "x-rapidapi-key": apiKey,
              "x-rapidapi-host": apiHost,
            },
          },
        );
      }

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(
            "Article not found. Please check the URL and try again.",
          );
        }
        throw new Error(
          `Failed to fetch article (${response.status}). Please check the URL and try again.`,
        );
      }

      const data = await response.json();
      console.log("Content response:", data);

      // Extract content from the response
      const content = data.markdown || data.content || data.text || "";

      if (!content) {
        throw new Error(
          "Could not fetch article content. The article may not be publicly available.",
        );
      }

      const articleData = { url, content, title };

      // Save to cache for future use
      localStorage.setItem(cacheKey, JSON.stringify(articleData));
      setCacheCount((prev) => prev + 1);
      console.log("Cached article data for:", articleId);

      onArticleSubmit(articleData);
    } catch (error) {
      onError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCachedArticle = (article) => {
    const cachedData = localStorage.getItem(article.id);
    if (cachedData) {
      console.log("Using cached data for:", article.id);
      const parsedData = JSON.parse(cachedData);
      onArticleSubmit(parsedData);
      return;
    }
  };

  const extractArticleId = (urlString) => {
    try {
      const url = new URL(urlString);
      const pathname = url.pathname;

      // Extract the last part of the URL path
      const parts = pathname.split("/").filter(Boolean);
      if (parts.length === 0) return null;

      const lastPart = parts[parts.length - 1];
      if (!lastPart) return null;

      // Look for hex string at the end (can be 12 or more characters)
      const hexMatch = lastPart.match(/([a-f0-9]{12,})$/);
      if (hexMatch) {
        return hexMatch[1];
      }

      // If no hex ID found, return the entire last slug for custom domains
      return lastPart;
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  return (
    <div className="input-screen">
      <div className="input-content">
        <h1>Medium Article Reader</h1>
        <p className="subtitle">
          Enter any Medium article URL to read it in a clean, distraction-free
          format
        </p>

        <form onSubmit={handleSubmit} className="input-form">
          <input
            type="url"
            placeholder="https://medium.com/@author/article-title-id"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            className="url-input"
            required
          />
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? "Loading..." : "Read Article"}
          </button>
        </form>

        {cacheCount > 0 && (
          <div className="cache-info">
            <p className="cache-status">
              📦 {cacheCount} article{cacheCount !== 1 ? "s" : ""} cached
              locally
            </p>
            <ul className="cache-list">
              {cachedArticles.map((article) => (
                <li className="cache-list-item-container">
                  <div className="bullet-point" />
                  <a
                    className="cache-list-item"
                    onClick={() => handleCachedArticle(article)}
                  >
                    {article.title}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={clearCache}
              className="clear-cache-button"
              disabled={loading}
            >
              Clear Cache
            </button>
          </div>
        )}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://rapidapi.com/developer/billing/subscriptions-and-usage"
          className="api-usage"
        >
          Check your RapidAPI usage.
        </a>
      </div>
    </div>
  );
}

export default InputScreen;
