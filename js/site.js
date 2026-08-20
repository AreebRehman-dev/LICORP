/* Site-wide scripts.
   Previously these were inline <script> blocks inside includes/footer_links.php.
   Each block is wrapped in its own IIFE with element guards so that a block whose
   target elements are absent on a given page cannot stop the blocks after it.
   Behaviour on pages where the elements DO exist is unchanged. */

/* ---- Home banner swiper ---- */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof Swiper === "undefined") return;
    if (!document.querySelector(".mySwiper")) return;

    var swiper = new Swiper(".mySwiper", {
      loop: true,
      autoplay: {
        delay: 7000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  });
})();

/* ---- Team members hover ---- */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const teamContainer = document.querySelector(".team-members");
    if (!teamContainer) return;

    let lastActiveMember = document.querySelector(".team-member");
    const setActiveMember = (member) => {
      if (!member) return;

      document.querySelectorAll(".team-member").forEach((m) => {
        m.classList.remove("active-team-member");
        m.querySelector(".member-image")?.classList.remove("active-team-img");
      });

      member.classList.add("active-team-member");
      member.querySelector(".member-image")?.classList.add("active-team-img");

      lastActiveMember = member;
    };

    teamContainer.addEventListener("mouseover", (event) => {
      const member = event.target.closest(".team-member");
      if (member) setActiveMember(member);
    });

    if (lastActiveMember) {
      setActiveMember(lastActiveMember);
    }
  });
})();

/* ---- Expertise / sector filter ---- */
(function () {
  const topCards = document.querySelectorAll('.expertise-card:nth-child(-n+3)');
  const bottomCards = document.querySelectorAll('.expertise-card:nth-child(n+4)');
  const filterItems = document.querySelectorAll('.filter-item');
  const allCards = document.querySelectorAll('.expertise-card');
  const sectorName = document.querySelector('.sector-name');

  if (!filterItems.length || typeof gsap === "undefined") return;

  filterItems.forEach(filter => {
    filter.addEventListener('click', () => {
      filterItems.forEach(item => {
        item.classList.remove('active');
        gsap.to(item, {
          opacity: 0.6,
          duration: 0.3
        });
      });

      filter.classList.add('active');
      gsap.to(filter, {
        opacity: 1,
        duration: 0.3
      });

      const filterValue = filter.getAttribute('data-filter');

      gsap.to(allCards, {
        opacity: 0,
        y: 50,
        duration: 0.3,
        stagger: 0.02,
        onComplete: () => {
          allCards.forEach(card => {
            card.style.display = 'none';
          });

          const matchingCards = document.querySelectorAll(`.expertise-card[data-category="${filterValue}"]`);
          matchingCards.forEach(card => {
            card.style.display = '';
          });

          gsap.to(matchingCards, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1
          });
        }
      });
    });
  });

  filterItems[0].click();
})();

/* ---- Guide video custom player ---- */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    const video = document.getElementById('GuideMainVideo');
    const playButton = document.getElementById('customPlayButton');
    if (!video || !playButton) return;

    video.loop = true;

    video.muted = true;

    function playVideo() {
      video.play().then(() => {
        console.log('Video playing successfully');
      }).catch(error => {
        console.log('Autoplay failed:', error);
        playButton.innerHTML =
          `<ion-icon style="font-size: 40px; color: #fff;" name="play-circle-outline"></ion-icon>`;
      });
    }

    setTimeout(playVideo, 500);

    playButton.addEventListener('click', () => {
      if (video.paused) {
        video.muted = false;
        playVideo();
        playButton.innerHTML =
          `<ion-icon style="font-size: 40px; color: #fff;" name="pause-circle-outline"></ion-icon>`;
      } else {
        video.pause();
        playButton.innerHTML =
          `<ion-icon style="font-size: 40px; color: #fff;" name="play-circle-outline"></ion-icon>`;
      }
    });

    video.removeAttribute('controls');

    video.addEventListener('ended', () => {
      video.currentTime = 0;
      playVideo();
    });

    document.addEventListener('keydown', (event) => {
      if (event.code === 'Space') {
        if (video.paused) {
          playVideo();
          playButton.innerHTML =
            `<ion-icon style="font-size: 40px; color: #fff;" name="pause-circle-outline"></ion-icon>`;
        } else {
          video.pause();
          playButton.innerHTML =
            `<ion-icon style="font-size: 40px; color: #fff;" name="play-circle-outline"></ion-icon>`;
        }
        event.preventDefault();
      }
    });
  });
})();

/* ---- Scroll reveal animations ---- */
(function () {
  function initScrollAnimations() {
    const scrollAnimations = document.querySelectorAll('.scroll-animation');

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1 // Trigger when 10% of element is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          entry.target.classList.remove('active');
        }
      });
    }, observerOptions);

    // Observe each animation element
    scrollAnimations.forEach(element => {
      observer.observe(element);
    });
  }

  // Initialize animations when page loads
  window.addEventListener('load', initScrollAnimations);
})();
