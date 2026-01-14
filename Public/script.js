/* ================= HEADER SCROLL ================= */
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


/* ================= MENU FILTER ================= */
document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll('.menu-tab');
    const items = document.querySelectorAll('.menu-card');
    const searchInput = document.getElementById('searchInput');
    const popularOnly = document.getElementById('popularOnly');
    const count = document.querySelector('.count');

    if (!tabs.length || !items.length) return;

    function filterMenu() {
        let visible = 0;
        const keyword = searchInput ? searchInput.value.toLowerCase() : '';
        const activeTab = document.querySelector('.menu-tab.active');
        if (!activeTab) return;

        const activeCat = activeTab.dataset.cat;

        items.forEach(item => {
            const matchText = item.innerText.toLowerCase().includes(keyword);
            const matchPopular =
                !popularOnly || !popularOnly.checked || item.classList.contains('popular');
            const matchCat = item.dataset.cat === activeCat;

            if (matchText && matchPopular && matchCat) {
                item.style.display = 'block';
                visible++;
            } else {
                item.style.display = 'none';
            }
        });

        if (count) count.textContent = `${visible} món`;
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterMenu();
        });
    });

    if (searchInput) searchInput.addEventListener('input', filterMenu);
    if (popularOnly) popularOnly.addEventListener('change', filterMenu);

    filterMenu();
});


/* ================= VIDEO INLINE PLAY ================= */
document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("chillVideo");
    const playBtn = document.getElementById("playBtn");

    if (!video || !playBtn) return;

    playBtn.addEventListener("click", () => {
        video.play();
        playBtn.style.display = "none";
        video.setAttribute("controls", "controls");
    });

    video.addEventListener("pause", () => {
        playBtn.style.display = "flex";
    });
});


/* ================= VIDEO POPUP ================= */
document.addEventListener("DOMContentLoaded", () => {
    const openVideo = document.getElementById("openVideo");
    const videoModal = document.getElementById("videoModal");
    const closeVideo = document.getElementById("closeVideo");
    const popupVideo = document.getElementById("popupVideo");

    if (!openVideo || !videoModal || !popupVideo) return;

    openVideo.addEventListener("click", () => {
        videoModal.classList.add("active");
        popupVideo.currentTime = 0;
        popupVideo.play();
    });

    if (closeVideo) {
        closeVideo.addEventListener("click", () => {
            videoModal.classList.remove("active");
            popupVideo.pause();
        });
    }

    videoModal.addEventListener("click", e => {
        if (e.target === videoModal) {
            videoModal.classList.remove("active");
            popupVideo.pause();
        }
    });
});


/* ================= GALLERY LIGHTBOX ================= */
document.addEventListener("DOMContentLoaded", () => {
    const galleryImages = document.querySelectorAll(".gallery-grid img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeLightbox = document.querySelector(".close-lightbox");

    if (!galleryImages.length || !lightbox) return;

    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.classList.add("active");
            lightboxImg.src = img.src;
        });
    });

    if (closeLightbox) {
        closeLightbox.addEventListener("click", () => {
            lightbox.classList.remove("active");
        });
    }

    lightbox.addEventListener("click", e => {
        if (e.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });
});


/* ================= OPEN / CLOSE TIME ================= */
const schedule = {
    0: { open: "07:00", close: "22:00" },
    1: { open: "08:00", close: "22:00" },
    2: { open: "08:00", close: "22:00" },
    3: { open: "08:00", close: "22:00" },
    4: { open: "08:00", close: "22:00" },
    5: { open: "08:00", close: "23:00" },
    6: { open: "07:00", close: "23:00" }
};

function checkOpenTime() {
    const status = document.getElementById("openStatus");
    if (!status) return;

    const now = new Date();
    const day = now.getDay();
    const current = now.getHours() * 60 + now.getMinutes();

    const open = schedule[day].open.split(":");
    const close = schedule[day].close.split(":");

    const openTime = open[0] * 60 + parseInt(open[1]);
    const closeTime = close[0] * 60 + parseInt(close[1]);

    if (current >= openTime && current <= closeTime) {
        status.textContent = "🟢 Đang mở cửa";
        status.className = "open";
    } else {
        status.textContent = "🔴 Đã đóng cửa";
        status.className = "close";
    }
}

checkOpenTime();


/* ================= BACK TO TOP ================= */
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.style.display = window.scrollY > 400 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


/* ================= FLOATING CONTACT FAB (+) ================= */
document.addEventListener("DOMContentLoaded", () => {
    const fabMain = document.getElementById("fabMain");
    const fabActions = document.getElementById("fabActions");

    if (!fabMain || !fabActions) return;

    fabMain.addEventListener("click", e => {
        e.stopPropagation();
        fabActions.classList.toggle("active");
        fabMain.textContent =
            fabActions.classList.contains("active") ? "×" : "+";
    });

    document.addEventListener("click", () => {
        fabActions.classList.remove("active");
        fabMain.textContent = "+";
    });
});
// ================= BOOKING MODAL =================
const bookingModal = document.getElementById("bookingModal");
const closeBooking = document.getElementById("closeBooking");
const bookingForm = document.getElementById("bookingForm");

// TẤT CẢ nút Đặt bàn
document.querySelectorAll(".btn-book, .btn-secondary, .about-btn").forEach(btn => {
    btn.addEventListener("click", e => {
        e.preventDefault();
        bookingModal.classList.add("active");
    });
});

// Đóng popup
closeBooking.addEventListener("click", () => {
    bookingModal.classList.remove("active");
});

// Click nền tối để đóng
bookingModal.addEventListener("click", e => {
    if (e.target === bookingModal) {
        bookingModal.classList.remove("active");
    }
});

// Submit form
// ===== SUCCESS EFFECT =====
const successModal = document.getElementById("successModal");
const successText = document.getElementById("successText");

function typeText(text, element, speed = 70) {
    element.textContent = "";
    let i = 0;
    const timer = setInterval(() => {
        element.textContent += text.charAt(i);
        i++;
        if (i === text.length) clearInterval(timer);
    }, speed);
}

// SUBMIT FORM
bookingForm.addEventListener("submit", e => {
    e.preventDefault();

    bookingModal.classList.remove("active");

    // Reset animation
    successModal.classList.add("active");
    successText.textContent = "";

    // Typing effect
    setTimeout(() => {
        typeText("🎉 Đặt bàn thành công!", successText);
    }, 900);

    // Auto close
    setTimeout(() => {
        successModal.classList.remove("active");
        bookingForm.reset();
    }, 3500);
});
// ================= CONTACT FORM SUBMIT =================
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const successModal = document.getElementById("successModal");
    const successText = document.getElementById("successText");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        successModal.classList.add("active");
        successText.textContent = "Hệ thống đã ghi nhận yêu cầu!";

        setTimeout(() => {
            successModal.classList.remove("active");
        }, 3000);

        contactForm.reset();
    });
});


