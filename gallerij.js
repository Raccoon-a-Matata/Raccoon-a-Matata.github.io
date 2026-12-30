
 // ========================================
 // SETTINGS
 // ========================================

 // Specify your image folder
 const imageFolder = "fotografie/";

 // List all image filenames here
 const imageNames = [
    "DSC03584.jpg", 
    "DSC03636.jpg",
    "DSC03666.jpg", 
    "DSC03709.jpg", 
    "DSC03748.jpg", 
    "DSC03813.jpg", 
    "DSC03916.jpg", 
    "DSC03918.jpg",
 ];


 // ========================================
 // VARIABLES
 // ========================================

 let currentPhotos = [];
 let currentPhoto = 0;


 // ========================================
 // LOAD GALLERY
 // ========================================


function showGallery() {

    const gallery = document.getElementById("gallery");

    // Create image paths from filenames
    currentPhotos = imageNames.map(filename =>
        imageFolder + filename
    );

    // Display images inside photo-grid
    gallery.innerHTML = `

        <div class="photo-grid">

            ${currentPhotos.map((photo, index) => `

                <img
                    src="${photo}"
                    alt="${imageNames[index]}"
                    data-index="${index}"
                    loading="lazy"
                >

            `).join("")}

        </div>

    `;


    // Make images clickable
    gallery.querySelectorAll(".photo-grid img").forEach((image, index) => {

        image.addEventListener("click", () => {
            openLightbox(index);
        });

    });

}


 // ========================================
 // OPEN LIGHTBOX
 // ========================================

 function openLightbox(index) {

     currentPhoto = index;

     const lightbox = document.getElementById("lightbox");
     const largeImage = document.getElementById("large-image");

     largeImage.src = currentPhotos[currentPhoto];

     lightbox.style.display = "flex";

 }


 // ========================================
 // CLOSE LIGHTBOX
 // ========================================

 function closeLightbox() {

     document.getElementById("lightbox").style.display = "none";

 }


 // ========================================
 // NEXT PHOTO
 // ========================================

 function nextPhoto() {

     currentPhoto++;

     if (currentPhoto >= currentPhotos.length) {
         currentPhoto = 0;
     }

     updateLargeImage();

 }


 // ========================================
 // PREVIOUS PHOTO
 // ========================================

 function previousPhoto() {

     currentPhoto--;

     if (currentPhoto < 0) {
         currentPhoto = currentPhotos.length - 1;
     }

     updateLargeImage();

 }


 // ========================================
 // UPDATE LARGE IMAGE
 // ========================================

 function updateLargeImage() {

     document.getElementById("large-image").src =
         currentPhotos[currentPhoto];

 }


 // ========================================
 // BUTTONS
 // ========================================

 document.addEventListener("DOMContentLoaded", function() {

     document.getElementById("previous")
         .addEventListener("click", previousPhoto);

     document.getElementById("next")
         .addEventListener("click", nextPhoto);

     document.getElementById("close")
         .addEventListener("click", closeLightbox);

     showGallery();

 });


 // ========================================
 // KEYBOARD NAVIGATION
 // ========================================

 document.addEventListener("keydown", function(event) {

     const lightbox = document.getElementById("lightbox");

     if (lightbox.style.display !== "flex") return;

     if (event.key === "ArrowRight") nextPhoto();

     if (event.key === "ArrowLeft") previousPhoto();

     if (event.key === "Escape") closeLightbox();

 });
