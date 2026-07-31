//! the navigation between sections,and managing the sidebar functionality.
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    sections.forEach((element) => {
      element.classList.add("hidden");
    });
    links.forEach((element) => {
      element.classList.add("hover:bg-slate-800", "text-slate-300");
      element.classList.remove("text-blue-400", "bg-blue-500/10");
    });

    sections[i].classList.remove("hidden");
    links[i].classList.add("bg-blue-500/10", "text-blue-400");
    links[i].classList.remove("hover:bg-slate-800", "text-slate-300");
  });
}

const sideBarBtn = document.getElementById("sidebar-toggle");
const sidebarOverlay = document.querySelector(".sidebar-overlay");
const sideBar = document.querySelector("aside");
const viewFullBtn = document.getElementById("view-full-btn");

sideBarBtn.addEventListener("click", function () {
  sidebarOverlay.classList.remove("hidden");
  sideBar.classList.add("sidebar-open");
});

sidebarOverlay.addEventListener("click", function () {
  sideBar.classList.remove("sidebar-open");
  sidebarOverlay.classList.add("hidden");
});

// ! Fetching and displaying the Astronomy Picture of the Day (APOD) from NASA's API.

const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const apodDate = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const loadDateBtn = document.getElementById("load-date-btn");
const apodDateInput = document.getElementById("apod-date-input");
const todayApodBtn = document.getElementById("today-apod-btn");
const apodDateTitle = document.getElementById("apod-date");
async function getNasaImage(date = "") {
  try {
    document.getElementById("apod-loading").classList.remove("hidden");
    apodImage.classList.add("hidden");
    let url = `https://api.nasa.gov/planetary/apod?api_key=t6BITtHaguXudo0LeiqPPZaxXfWlUYbX7OljM69A`;

    if (date) {
      url += `&date=${date}`;
    }

    let response = await fetch(url);
    let data = await response.json();

    apodImage.onload = function () {
      document.getElementById("apod-loading").classList.add("hidden");
      apodImage.classList.remove("hidden");
    };

    apodImage.onerror = function () {
      document.getElementById("apod-loading").classList.add("hidden");
      console.log("Image failed to load");
    };

    apodDateTitle.innerHTML = date
      ? ` Astronomy Picture of the Day - ${date}`
      : "Astronomy Picture of the Day";
    apodImage.src = data.url;
    apodTitle.innerHTML = data.title;
    apodExplanation.innerHTML = data.explanation;
    apodCopyright.innerHTML = data.copyright
      ? `&copy; ${data.copyright}`
      : "No copyright info";
    apodDate.innerHTML = data.date;
    apodDateInfo.innerHTML = data.date;
    apodMediaType.innerHTML = data.media_type;
  } catch (error) {
    document.getElementById("apod-loading").classList.add("hidden");
    document.getElementById("apod-loading").classList.remove("hidden");
    document.getElementById("apod-loading").innerHTML = `
    <i class="fa-solid fa-triangle-exclamation text-4xl text-red-400 mb-4"></i>
    <p class="text-slate-400">Failed to load today's image</p>
    <p class="text-slate-500 text-sm mt-2">Please try again later</p>
    `;
  }
}
viewFullBtn.addEventListener("click", function (e) {
  e.preventDefault();
  window.open(document.getElementById("apod-image").src, "_blank");
  viewFullBtn.setAttribute("href", document.getElementById("apod-image").src);
});

const today = new Date().toISOString().split("T")[0];
apodDateInput.value = today;
apodDateInput.nextElementSibling.innerHTML = `${today}`;
getNasaImage(apodDateInput.value);

loadDateBtn.addEventListener("click", function () {
  getNasaImage(apodDateInput.value);
});

todayApodBtn.addEventListener("click", function () {
  getNasaImage();
});


//! Fetching and displaying upcoming space launches from the API.

const featuredLaunch = document.getElementById("featured-launch");
const launchesGrid = document.getElementById("launches-grid");

async function getLaunchesData() {
  let url = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";

  let response = await fetch(url);
  let data = await response.json();

  featuredLaunch.innerHTML = `


              <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${data.results[0].status.abbrev || "N/A"}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${data.results[0].name || "N/A"}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${data.results[0].launch_service_provider?.name || "N/A"}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${data.results[0].mission?.name || "N/A"}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400"></p>
                        <p class="text-xs text-slate-400">${Math.ceil((new Date(data.results[0].net) - new Date()) / (1000 * 60 * 60 * 24))} Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${new Date(data.results[0].net).toLocaleDateString()}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${data.results[0].net.slice(11, 16)}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${data.results[0].pad.location.name || "N/A"}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${data.results[0].pad.country.name || "N/A"}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${data.results[0].mission?.description || "N/A"}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->

                      <img src="${data.results[0].image.image_url}" alt="Launch Image" class="object-cover w-full h-full" />

                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
  `;

  for (let i = 1; i < data.results.length; i++) {
    const launch = data.results[i];
    const launchCard = document.createElement("div");
    launchCard.className =
      "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer";

    let launchHeader = document.createElement("div");
    launchHeader.className =
      "relative h-48 bg-slate-900/50 flex items-center justify-center";

    let launchImage = document.createElement("img");
    launchImage.className =
      "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500";
    launchImage.src = `${launch.image.image_url}`;
    launchImage.alt = launch.name;
    launchImage.onerror = function () {
      this.setAttribute("src", "./assets/images/launch-placeholder.png");
    };

    let launchIcon = document.createElement("div");
    launchIcon.className = "absolute top-3 right-3";
    let launchIconSpan = document.createElement("span");
    launchIconSpan.className =
      "px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold";
    launchIconSpan.textContent = launch.status.abbrev;
    launchIcon.append(launchIconSpan);

    launchHeader.append(launchImage, launchIcon);

    let launchCardContent = document.createElement("div");
    launchCardContent.classList.add("p-5");

    let launchCardHeader = document.createElement("div");
    launchCardHeader.classList.add("mb-3");

    let launchCardTitle = document.createElement("h4");
    launchCardTitle.classList.add(
      "font-bold",
      "text-lg",
      "mb-2",
      "line-clamp-2",
      "group-hover:text-blue-400",
      "transition-colors",
    );
    launchCardTitle.textContent = launch.name;

    let launchP = document.createElement("p");
    launchP.className = "text-sm text-slate-400 flex items-center gap-2";

    let launchPIcon = document.createElement("i");
    launchPIcon.className = "fas fa-building text-xs";

    let launchPText = document.createElement("span");
    launchPText.textContent = launch.launch_service_provider.name;

    launchP.append(launchPIcon, launchPText);

    launchCardHeader.append(launchCardTitle, launchP);

    let cardDetails = document.createElement("div");
    cardDetails.className = "space-y-2 mb-4";

    let cardDate = document.createElement("div");
    cardDate.className = "flex items-center gap-2 text-sm";

    let cardDateIcon = document.createElement("i");
    cardDateIcon.className = "fas fa-calendar text-slate-500 w-4";
    let cardDateSpan = document.createElement("span");
    cardDateSpan.className = "text-slate-300";
    cardDateSpan.textContent = new Date(launch.net).toLocaleDateString();
    cardDate.append(cardDateIcon, cardDateSpan);

    let cardTime = document.createElement("div");
    cardTime.className = "flex items-center gap-2 text-sm";

    let cardTimeIcon = document.createElement("i");
    cardTimeIcon.className = "fas fa-clock text-slate-500 w-4";
    let cardTimeSpan = document.createElement("span");
    cardTimeSpan.className = "text-slate-300";
    cardTimeSpan.textContent = launch.net.slice(11, 16);
    cardTime.append(cardTimeIcon, cardTimeSpan);

    let cardRocket = document.createElement("div");
    cardRocket.className = "flex items-center gap-2 text-sm";

    let cardRocketIcon = document.createElement("i");
    cardRocketIcon.className = "fas fa-rocket text-slate-500 w-4";
    let cardRocketSpan = document.createElement("span");
    cardRocketSpan.className = "text-slate-300";
    cardRocketSpan.textContent = launch.rocket.configuration.name;
    cardRocket.append(cardRocketIcon, cardRocketSpan);

    let cardLocation = document.createElement("div");
    cardLocation.className = "flex items-center gap-2 text-sm";

    let cardLocationIcon = document.createElement("i");
    cardLocationIcon.className = "fas fa-map-marker-alt text-slate-500 w-4";
    let cardLocationSpan = document.createElement("span");
    cardLocationSpan.className = "text-slate-300";
    cardLocationSpan.textContent = launch.pad.location.name;
    cardLocation.append(cardLocationIcon, cardLocationSpan);

    cardDetails.append(cardDate, cardTime, cardRocket, cardLocation);

    let cardFooter = document.createElement("div");
    cardFooter.className =
      "flex items-center gap-2 pt-4 border-t border-slate-700";

    let detailsBtn = document.createElement("button");
    detailsBtn.className =
      "flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold";
    detailsBtn.textContent = "Details";

    let favBtn = document.createElement("button");
    favBtn.className =
      "px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors";
    let favBtnIcon = document.createElement("i");
    favBtnIcon.className = "far fa-heart";
    favBtn.append(favBtnIcon);
    cardFooter.append(detailsBtn, favBtn);

    launchCardContent.append(launchCardHeader, cardDetails, cardFooter);
    launchCard.append(launchHeader, launchCardContent);

    launchesGrid.append(launchCard);
  }
}

getLaunchesData();



// ! Fetching and displaying planet data from the API.

const planetCards = document.querySelectorAll(".planet-card");

let planetsData = [];

async function getAllPlanets() {
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets",
  );

  let data = await response.json();

  planetsData = data.bodies;
}

function displayPlanet(planet) {
  document.getElementById("planet-detail-name").innerHTML = planet.englishName;

  document.getElementById("planet-detail-description").innerHTML =
    planet.description;

  document.getElementById("planet-detail-image").src = planet.image;

  document.getElementById("planet-distance").innerHTML =
    planet.semimajorAxis.toLocaleString() + " km";

  document.getElementById("planet-radius").innerHTML =
    planet.meanRadius.toLocaleString() + " km";

  document.getElementById("planet-mass").innerHTML =
    `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`;

  document.getElementById("planet-density").innerHTML =
    planet.density + " g/cm³";

  document.getElementById("planet-orbital-period").innerHTML =
    planet.sideralOrbit + " days";

  document.getElementById("planet-rotation").innerHTML =
    planet.sideralRotation + " hours";

  document.getElementById("planet-moons").innerHTML = planet.moons
    ? planet.moons.length
    : 0;

  document.getElementById("planet-gravity").innerHTML =
    planet.gravity + " m/s²";

  document.getElementById("planet-discoverer").innerHTML =
    planet.discoveredBy || "Known since antiquity";

  document.getElementById("planet-discovery-date").innerHTML =
    planet.discoveryDate || "Ancient times";

  document.getElementById("planet-body-type").innerHTML = "Planet";

  document.getElementById("planet-volume").innerHTML =
    `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`;

  document.getElementById("planet-perihelion").innerHTML =
    planet.perihelion.toLocaleString() + " km";

  document.getElementById("planet-aphelion").innerHTML =
    planet.aphelion.toLocaleString() + " km";

  document.getElementById("planet-eccentricity").innerHTML =
    planet.eccentricity;

  document.getElementById("planet-inclination").innerHTML =
    planet.inclination + "°";

  document.getElementById("planet-axial-tilt").innerHTML =
    planet.axialTilt + "°";

  document.getElementById("planet-temp").innerHTML = planet.avgTemp + " K";

  document.getElementById("planet-escape").innerHTML =
    planet.escape.toLocaleString() + " m/s";
}

const planetMap = {
  mercury: "mercure",
  earth: "terre",
  saturn: "saturne",
};
planetCards.forEach((card) => {
  card.addEventListener("click", function () {
    const planetId = card.dataset.planetId;

    const selectedPlanet = planetsData.find(
      (planet) => planet.id === planetMap[planetId] || planet.id === planetId,
    );

    displayPlanet(selectedPlanet);
  });
});


async function init() {
  await getAllPlanets();

  const earth = planetsData.find((planet) => planet.id === "terre");

  displayPlanet(earth);
}

init();
