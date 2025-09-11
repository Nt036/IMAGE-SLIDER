const images = ['Bride.jpg', 'Church.jpg', 'Intro2.jpg']; // Replace with your actual image file names
let index = 0;

function showImage() {
  const img = document.getElementById('slider-image');
  img.src = images[index];
}

function nextImage() {
  index = (index + 1) % images.length;
  showImage();
}

function prevImage() {
  index = (index - 1 + images.length) % images.length;
  showImage();
}

