import express from "express";
import axios from "axios";

const router = express.Router();


// Top headlines
router.get("/top-headlines", async (req, res) => {

  const { country = "us", category } = req.query;
  try {
    const url = `https://newsapi.org/v2/top-headlines?country=${country}${category ? `&category=${category}` : ""}&apiKey=${process.env.NEWS_API_KEY}`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search news
router.get("/search", async (req, res) => {
  const { q, page = 1, limit = 12 } = req.query;

  if (!q) return res.status(400).json({ error: "Query required" });

  try {
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&page=${page}&pageSize=${limit}&apiKey=${process.env.NEWS_API_KEY}`;

    const response = await axios.get(url);

    const totalResults = response.data.totalResults || 0;
    const totalPages = Math.ceil(totalResults / limit);

    res.json({
      articles: response.data.articles,
      totalResults,
      totalPages,
      currentPage: Number(page),
      pageSize: Number(limit),
    });
  } catch (error) {
    console.error("Error fetching search results:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});


export default router;
