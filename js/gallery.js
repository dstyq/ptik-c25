const galleryGrid = document.getElementById("galleryGrid");

const galleryData = {
  smt1: {
    all: [
      "gallery/smt1/1.jpg",
      "gallery/smt1/2.jpg",
      "gallery/smt1/3.jpg",
      "gallery/smt1/4.jpg",
      "gallery/smt1/5.jpg",
      "gallery/smt1/6.jpg",
      "gallery/smt1/7.jpg",
      "gallery/smt1/8.jpg",
      "gallery/smt1/9.jpg"
    ],
    cewe: [
      "gallery/smt1/01.jpg",
      "gallery/smt1/02.jpg",
      "gallery/smt1/03.jpg",
      "gallery/smt1/04.jpg",
      "gallery/smt1/05.jpg"
    ],
    cowo: [
      "gallery/smt1/001.jpg",
      "gallery/smt1/002.jpg",
      "gallery/smt1/003.jpg",
      "gallery/smt1/004.jpg",
      "gallery/smt1/005.jpg"
    ]
  },

  smt2: {
    all: [
      "gallery/smt2/1.jpg",
      "gallery/smt2/2.jpg",
      "gallery/smt2/3.jpg",
      "gallery/smt2/4.jpg",
      "gallery/smt2/5.jpg",
      "gallery/smt2/6.jpg",
      "gallery/smt2/7.jpg",
      "gallery/smt2/8.jpg",
      "gallery/smt2/9.jpg",
      "gallery/smt2/10.jpg"

    ],
    cewe: [
      "gallery/smt2/01.jpg",
      "gallery/smt2/02.jpg",
      "gallery/smt2/03.jpg",
      "gallery/smt2/04.jpg",
      "gallery/smt2/05.jpg",
      "gallery/smt2/06.jpg",
      "gallery/smt2/07.jpg",
      "gallery/smt2/08.jpg",
      "gallery/smt2/09.jpg",
      "gallery/smt2/010.jpg",
      "gallery/smt2/011.jpg",
      "gallery/smt2/012.jpg",
      "gallery/smt2/013.jpg",
      "gallery/smt2/014.jpg",
      "gallery/smt2/015.jpg",
      "gallery/smt2/016.jpg",
      "gallery/smt2/017.jpg",
      "gallery/smt2/018.jpg",
      "gallery/smt2/019.jpg",
      "gallery/smt2/020.jpg",
      "gallery/smt2/021.jpg",
      "gallery/smt2/022.jpg"
    ],
    cowo: [
      "gallery/smt2/001.jpg",
      "gallery/smt2/002.jpg",
      "gallery/smt2/003.jpg",
      "gallery/smt2/004.jpg"
    ]
  },

  smt3: {
    all: [
      "gallery/smt3/1.jpg",
      "gallery/smt3/2.jpg",
      "gallery/smt3/3.jpg",
      "gallery/smt3/4.jpg",
      "gallery/smt3/5.jpg",
      "gallery/smt3/6.jpg",
      "gallery/smt3/7.jpg",
      "gallery/smt3/8.jpg",
      "gallery/smt3/9.jpg"
    ],
    cewe: [
      "gallery/smt3/01.jpg",
      "gallery/smt3/02.jpg",
      "gallery/smt3/03.jpg",
      "gallery/smt3/04.jpg",
      "gallery/smt3/05.jpg",
      "gallery/smt3/06.jpg",
      "gallery/smt3/07.jpg",
      "gallery/smt3/08.jpg",
      "gallery/smt3/09.jpg",
      "gallery/smt3/010.jpg"
    ],
    cowo: [
      "gallery/smt3/001.jpg",
      "gallery/smt3/002.jpg",
      "gallery/smt3/003.jpg",
      "gallery/smt3/004.jpg"
    ]
  }
};

let currentYear = "smt1";
let currentFilter = "all";

// RENDER
function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = "";

  const photos = galleryData[currentYear]?.[currentFilter] || [];

  photos.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Gallery";
    galleryGrid.appendChild(img);
  });
}

// PILIH TAHUN
function showGallery(year, event) {
  currentYear = year;
  currentFilter = "all";

  document
    .querySelectorAll(".gallery-buttons button")
    .forEach((btn) => btn.classList.remove("active"));

  if (event && event.target) {
    event.target.classList.add("active");
  }

  if (!galleryData[year]) {
    if (galleryGrid) {
      galleryGrid.innerHTML = "<p style='color:#94a3b8'>Coming Soon ✨</p>";
    }
    return;
  }

  renderGallery();
}

function showGirlsGallery() {
  currentFilter = "cewe";
  renderGallery();
}

function showBoysGallery() {
  currentFilter = "cowo";
  renderGallery();
}

function showAllGallery() {
  currentFilter = "all";
  renderGallery();
}

function setActiveFilter(btn) {
  document
    .querySelectorAll(".gallery-filter button")
    .forEach((b) => b.classList.remove("active"));

  if (btn) {
    btn.classList.add("active");
  }
}

// DEFAULT
showGallery("smt1");