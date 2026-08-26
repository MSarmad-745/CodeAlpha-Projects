let currentImage = 0;

const images = [
    "images/image1.jpeg",
    "images/image2.jpeg",
    "images/image3.jpeg",
    "images/image4.jpeg",
    "images/image5.jpeg",
    "images/image6.jpeg"
];


// Open Lightbox

function openLightbox(index) {

    currentImage = index;

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("lightboxImage").src = images[currentImage];
}


// Close Lightbox

function closeLightbox() {

    document.getElementById("lightbox").style.display = "none";
}


// Next Image

function nextImage() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    document.getElementById("lightboxImage").src = images[currentImage];
}


// Previous Image

function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    document.getElementById("lightboxImage").src = images[currentImage];
}


// Filter Images

function filterImages(category) {

    const imageBoxes = document.querySelectorAll(".image-box");

    imageBoxes.forEach(function(box) {

        if (category === "all" || box.classList.contains(category)) {
            box.style.display = "block";
        } else {
            box.style.display = "none";
        }

    });
}