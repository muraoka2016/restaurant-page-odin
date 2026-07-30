export function loadAbout() {
  const content = document.getElementById("content");
  content.replaceChildren();

  const aboutContainer = document.createElement("div");
  aboutContainer.classList.add("about-container");

  const heroSection = document.createElement("section");
  heroSection.classList.add("about-hero");

  const title = document.createElement("h2");
  title.textContent = "The Muraoka Philosophy";

  const description = document.createElement("p");
  description.textContent =
    "Rooted in ancient Omotenashi traditions, Muraoka blends culinary mastery with mindful hospitality. Every dish is a testament to precision, seasonal balance, and the art of Japanese fine dining.";

  heroSection.appendChild(title);
  heroSection.appendChild(description);

  const infoSection = document.createElement("section");
  infoSection.classList.add("about-info");

  const infoTitle = document.createElement("h3");
  infoTitle.textContent = "Visit Us";

  const location = document.createElement("p");
  location.innerHTML =
    "<strong>Location:</strong> 108 Culinary Way, Ginza District, Tokyo / SP";

  const hours = document.createElement("p");
  hours.innerHTML =
    "<strong>Hours:</strong> Tue - Sun: 18:00 – 23:30 (Reservations Required)";

  const phone = document.createElement("p");
  phone.innerHTML =
    "<strong>Contact:</strong> +55 (11) 99999-8888 | contact@muraoka.com";

  infoSection.appendChild(infoTitle);
  infoSection.appendChild(location);
  infoSection.appendChild(hours);
  infoSection.appendChild(phone);

  const formSection = document.createElement("section");
  formSection.classList.add("about-form-section");

  const formTitle = document.createElement("h3");
  formTitle.textContent = "Reserve a Table";

  const form = document.createElement("form");
  form.classList.add("contact-form");
  form.addEventListener("submit", (e) => e.preventDefault());

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your Full Name";
  nameInput.required = true;

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Your Email Address";
  emailInput.required = true;

  const guestsInput = document.createElement("input");
  guestsInput.type = "number";
  guestsInput.placeholder = "Number of Guests";
  guestsInput.min = "1";
  guestsInput.max = "8";

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Request Reservation";

  form.appendChild(nameInput);
  form.appendChild(emailInput);
  form.appendChild(guestsInput);
  form.appendChild(submitBtn);

  formSection.appendChild(formTitle);
  formSection.appendChild(form);

  aboutContainer.appendChild(heroSection);
  aboutContainer.appendChild(infoSection);
  aboutContainer.appendChild(formSection);

  content.appendChild(aboutContainer);
}
