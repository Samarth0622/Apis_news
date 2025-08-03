const containerwrapper = document.getElementById("containerwrapper");
const newsSearchInput = document.getElementById("newssearchinput");

const BASE_URL =
  "https://saurav.tech/NewsAPI/top-headlines/category/health/in.json";

async function getNews() {
  try {
    const getNewsDataApi = await fetch(BASE_URL);
    const data = await getNewsDataApi.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

getNews().then((data) => {
  if (data && Array.isArray(data.articles)) {
    renderNews(data.articles); // ✅ Pass only the array of articles
  } else {
    console.warn("No articles found");
  }
});

function renderNews(newsData) {
  // This function is now called from inside .then()
  console.log("Handling data:", newsData);
  //   console.log(newsData.author)
  newsData.forEach((news) => {
    const defaultImage = "https://picsum.photos/600";
    const data = {
      urlImage: news.urlToImage ?? defaultImage,
      title: news.title,
      description: news.description ?? '',
      date: news.publishedAt,
      url: news.url,
    };
    const card = `<div class="card">
                <div class="card-image-wrapper">
                    <img src="${data.urlImage}" alt="">
                </div>
                <div class="card-content">
                    <span class="card-date">
                        ${data.date}
                    </span>
                    <h2 class="crad-title">${data.title}</h2>
                    <p class="card-description">${data.description}</p>
                </div>
            </div>`;

    //append the card
    containerwrapper.insertAdjacentHTML("beforeend", card);
  });
}

///--------event Listner---------////

newsSearchInput.addEventListener("input", (event) => {
  const inputSearchValue = event.target.value;

  console.log(inputSearchValue);
});
