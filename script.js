const images = [
    "https://picsum.photos/id/1015/1200/800",
    "https://picsum.photos/id/1016/1200/800",
    "https://picsum.photos/id/1018/1200/800",
    "https://picsum.photos/id/1020/1200/800",
    "https://picsum.photos/id/1024/1200/800",
    "https://picsum.photos/id/1025/1200/800",
    "https://picsum.photos/id/1035/1200/800",
    "https://picsum.photos/id/1043/1200/800"
];

let currentIndex = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");


/* Open lightbox */

function openLightbox(index) {

    currentIndex = index;

    lightboxImage.src = images[currentIndex];

    lightbox.style.display = "flex";
}


/* Close lightbox */

function closeLightbox() {

    lightbox.style.display = "none";
}


/* Change image */

function changeImage(direction) {

    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImage.src = images[currentIndex];
}


/* Keyboard navigation */

document.addEventListener("keydown", function (event) {

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            changeImage(1);
        }

        if (event.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (event.key === "Escape") {
            closeLightbox();
        }
    }

});


/* Close when clicking outside image */

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});