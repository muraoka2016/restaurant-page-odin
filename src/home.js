import sakuraLogo from "./assets/image_logo-removebg-preview.png";

export function loadHome() {
  const content = document.getElementById("content");
  content.replaceChildren();

  const homeDiv = document.createElement("div");
  homeDiv.classList.add("home-container");

  const logoContainer = document.createElement("div");
  logoContainer.classList.add("logo-container");

  const img = document.createElement("img");
  img.src = sakuraLogo;
  img.alt = "Muraoka Sakura Logo";
  img.classList.add("logo-img");

  const title = document.createElement("h1");
  title.textContent = "Muraoka Restaurant";

  logoContainer.appendChild(img);
  logoContainer.appendChild(title);

  const article = document.createElement("article");
  article.classList.add("about-card");

  const h2 = document.createElement("h2");
  h2.textContent = "Harmonizing Tradition and Elegance";

  const p1 = document.createElement("p");
  p1.classList.add("subtitle");
  p1.textContent =
    "Welcome to Muraoka, where culinary mastery meets the soft, poetic beauty of the cherry blossom. We believe that true Japanese gastronomy is an art form—one that honors the delicate balance between timeless technique and nature’s finest offerings.";

  const p2 = document.createElement("p");
  p2.classList.add("subtitle");
  p2.textContent =
    "Every piece of sushi is crafted with surgical precision and subtle sophistication. From the subtle aroma of seasoned rice to the pristine freshness of carefully selected fish, we invite you on an ethereal journey through the authentic flavors of Japan.";

  article.appendChild(h2);
  article.appendChild(p1);
  article.appendChild(p2);

  homeDiv.appendChild(logoContainer);
  homeDiv.appendChild(article);

  content.appendChild(homeDiv);
}
