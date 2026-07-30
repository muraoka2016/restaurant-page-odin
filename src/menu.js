import sakuraOmakase from "./assets/omase-sakura.jpg";
import tunaTataki from "./assets/tuna-takaki.jpg";
import salmonAvocado from "./assets/salmon-avocado-roll.jpg";
import sakuraMatcha from "./assets/sakura-matcha.jpg";

const menuItems = [
  {
    name: "Sakura Omakase Combo",
    image: sakuraOmakase,
    alt: "Sakura Omakase sushi combo platter",
    description:
      "12-piece chef selection featuring premium nigiri and sashimi, finished with truffle oil and smoked sea salt.",
    price: "R$ 180",
  },
  {
    name: "Tuna Tataki with Ponzu",
    image: tunaTataki,
    alt: "Seared tuna tataki with microgreens",
    description:
      "Seared bigeye tuna crusted with toasted sesame, served alongside citrusy ponzu sauce and fresh microgreens.",
    price: "R$ 95",
  },
  {
    name: "Salmon & Avocado Roll",
    image: salmonAvocado,
    alt: "Salmon and avocado uramaki roll",
    description:
      "Fresh Atlantic salmon, creamy avocado, and cucumber wrapped in seasoned rice, drizzled with sweet unagi sauce.",
    price: "R$ 68",
  },
  {
    name: "Matcha Blossom Ice Cream",
    image: sakuraMatcha,
    alt: "Matcha ice cream with cherry reduction",
    description:
      "Artisanal ceremonial matcha ice cream paired with a light cherry reduction and toasted almond crunch.",
    price: "R$ 32",
  },
];

export function loadMenu() {
  const content = document.getElementById("content");
  content.replaceChildren();

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("menu-container");

  menuItems.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.alt;
    img.classList.add("menu-item-img");

    const itemName = document.createElement("h3");
    itemName.textContent = item.name;

    const itemDescription = document.createElement("p");
    itemDescription.textContent = item.description;

    const itemPrice = document.createElement("span");
    itemPrice.textContent = item.price;
    itemPrice.classList.add("price");

    card.appendChild(img);
    card.appendChild(itemName);
    card.appendChild(itemDescription);
    card.appendChild(itemPrice);

    menuContainer.appendChild(card);
  });

  content.appendChild(menuContainer);
}
