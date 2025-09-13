const API_KEY = "7234bb12825abbb449b0938cf331143e";
const url = "https://gnews.io/api/v4/search?q=";

window.addEventListener("load", () => fetchNews("india"));

function reload() {
  window.location.reload();
}

async function fetchNews(query) {
  const loadingSpinner = document.getElementById("loading-spinner");
  loadingSpinner.style.display = "block"; // Show spinner
  try {
    const response = await fetch(`${url}${query}&apikey=${API_KEY}`);
    const data = await response.json();
    bindData(data.articles);
  } catch (error) {
    console.error("Error fetching news:", error);
  } finally {
    loadingSpinner.style.display = "none"; // Hide spinner
  }
}

function bindData(articles) {
  const cardsContainer = document.getElementById("cards-container");
  cardsContainer.innerHTML = "";

  if (!articles || articles.length === 0) {
    cardsContainer.innerHTML = "<p>No news found</p>";
    return;
  }

  articles.forEach((article) => {
    if (!article.image) return;

    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <img src="${article.image}" alt="news-img">
      <h3>${article.title}</h3>
      <p>${article.description || ""}</p>
      <a href="${article.url}" target="_blank">Read more</a>
    `;
    cardsContainer.appendChild(card);
  });
}

function onNavItemClick(category) {
  fetchNews(category);
}

// Search feature
const searchBtn = document.getElementById("search-btn");
const searchText = document.getElementById("search-text");

searchBtn.addEventListener("click", () => {
  const query = searchText.value.trim();
  if (query) {
    fetchNews(query);
  }
});

searchText.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    const query = searchText.value.trim();
    if (query) {
      fetchNews(query);
    }
  }
});
