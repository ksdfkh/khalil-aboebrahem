const wrapper = document.getElementById("wrapper");
const fullImg = document.getElementById("fullimg");
const galleryImages = document.querySelectorAll(".img-gallery img");
const closeBtn = document.querySelector(".imagewrapper span");
const header = document.querySelector(".main-header");

const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const noResults = document.getElementById("noResults");


// ================= فتح الصورة =================
galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    wrapper.style.display = "flex";
    fullImg.src = img.src;
    header.style.display = "none";
  });
});


// ================= إغلاق الصورة =================
closeBtn.addEventListener("click", () => {
  wrapper.style.display = "none";
  header.style.display = "block";
});


// ================= فلترة بالاسم =================
function filterImages() {
  const filter = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  galleryImages.forEach(img => {

    // قراءة الاسم من data-name
    const imageName = img.getAttribute("data-name");

    if (imageName && imageName.toLowerCase().includes(filter)) {
      img.style.display = "block";
      visibleCount++;
    } else {
      img.style.display = "none";
    }

  });

  // رسالة لا توجد نتائج
  if (visibleCount === 0 && filter !== "") {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}


// البحث أثناء الكتابة
searchInput.addEventListener("keyup", filterImages);


// زر المسح
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  filterImages();
});
