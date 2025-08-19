const API_KEY = "NwiQ7XLifC3tEPQjJh1dnEgDVrHsyumBAtVvM7fDlSiKTsKBZex4p5Yf";

async function loadImages() {
  const loader = document.querySelector(".loader");
  const swiperEl = document.querySelector(".swiper");
  loader.style.display = "block";
  swiperEl.style.display = "none";
  try {
    // generate page acak antara 1–50
    const page = Math.floor(Math.random() * 50) + 1;

    const res = await fetch(`https://api.pexels.com/v1/search?query=technology&per_page=5&page=${page}`, {
      headers: {Authorization: API_KEY},
    });

    const data = await res.json();
    const photos = data.photos;

    const cardList = document.querySelector(".card-list");
    cardList.innerHTML = ""; // kosongin dulu isi default

    photos.forEach((photo, index) => {
      const card = document.createElement("div");
      card.className = "card swiper-slide";
      card.innerHTML = `
        <div class="card-image">
          <img src="${photo.src.medium}" alt="${photo.alt}">
          <p class="card-tag">technology</p>
        </div>
        <div class="card-content">
          <h3 class="card-title">Image ${index + 1}</h3>
          <p class="card-text">
            ${photo.alt || "Inspirasi teknologi dari Pexels."}
          </p>
          <div class="card-footer">
            <div class="card-profile">
              <img src="img/user-${(index % 5) + 1}.jpg" alt="User"/>
              <div class="card-profile-info">
                <span class="card-profile-name">Author</span>
                <span class="card-profile-role">Tech Enthusiast</span>
              </div>
            </div>
            <a href="${photo.url}" target="_blank" class="card-button">View</a>
          </div>
        </div>
      `;

      cardList.appendChild(card);
    });

    loader.style.display = "none";
    swiperEl.style.display = "block";

    // inisialisasi Swiper setelah isi kartu dimuat
    new Swiper(".wrapper", {
      loop: true,
      spaceBetween: 30,
      // autoplay
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      // Pagination
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      // Navigation arrows
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      // responsive
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    });
  } catch (err) {
    console.error("Error fetching images:", err);
  }
}

loadImages();
