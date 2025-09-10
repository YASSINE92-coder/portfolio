'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}

//modal interactivity
document.addEventListener('DOMContentLoaded', function() {

  const modal = document.getElementById('projectModal');
  const modalMedia = document.getElementById('modalMedia');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDescription = document.getElementById('modalDescription');
  const closeModalBtn = document.querySelector('.modal-close');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const projectCards = Array.from(document.querySelectorAll('.project-item'));
  let currentIndex = -1;

  // Open modal for specific project
  // Open modal for specific project
function openModal(index) {
  if (index < 0 || index >= projectCards.length) return;

  currentIndex = index;
  const card = projectCards[index];
  const title = card.querySelector('.project-title').textContent;
  const category = card.querySelector('.project-category').textContent;
  const description = card.getAttribute('data-description') || 'No description available.';

  // Look for image with data-video-src OR regular media
  const imgWithVideo = card.querySelector('.project-img img[data-video-src]');
  const regularMedia = card.querySelector('.project-img img:not([data-video-src]), .project-img iframe');

  // Clear modal media
  modalMedia.innerHTML = '';

  if (imgWithVideo) {
    // This card uses a poster image → load video in modal
    const videoSrc = imgWithVideo.getAttribute('data-video-src');
    const iframeClone = document.createElement('iframe');
    iframeClone.src = videoSrc;
    iframeClone.frameBorder = '0';
    iframeClone.allowFullscreen = true;
    iframeClone.style.width = '100%';
    iframeClone.style.height = '320px';
    iframeClone.style.borderRadius = '10px';
    iframeClone.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframeClone.setAttribute('allowfullscreen', '');
    modalMedia.appendChild(iframeClone);
  } else if (regularMedia) {
    // Regular image or existing iframe
    if (regularMedia.tagName === 'IMG') {
      const imgClone = document.createElement('img');
      imgClone.src = regularMedia.src;
      imgClone.alt = regularMedia.alt || title;
      imgClone.style.maxWidth = '100%';
      imgClone.style.borderRadius = '10px';
      modalMedia.appendChild(imgClone);
    } else if (regularMedia.tagName === 'IFRAME') {
      const iframeClone = document.createElement('iframe');
      iframeClone.src = regularMedia.src;
      iframeClone.frameBorder = '0';
      iframeClone.allowFullscreen = true;
      iframeClone.style.width = '100%';
      iframeClone.style.height = '320px';
      iframeClone.style.borderRadius = '10px';
      iframeClone.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframeClone.setAttribute('allowfullscreen', '');
      modalMedia.appendChild(iframeClone);
    }
  }

  // Update text content
  modalTitle.textContent = title;
  modalCategory.textContent = category;
  modalDescription.textContent = description;

  // Update nav buttons
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === projectCards.length - 1;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

  // Attach click listeners to all images
  projectCards.forEach((card, index) => {
    const imgContainer = card.querySelector('.project-img');
    imgContainer.addEventListener('click', function(e) {
      e.preventDefault();
      openModal(index);
    });
  });

  // Close modal
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
    // Optional: pause any playing video
    const iframe = modalMedia.querySelector('iframe');
    if (iframe) iframe.src = iframe.src; // reload to stop
  }

  closeModalBtn.addEventListener('click', closeModal);

  // Click outside modal
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });

  // Keyboard support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
    if (e.key === 'ArrowLeft' && modal.classList.contains('active')) {
      if (currentIndex > 0) openModal(currentIndex - 1);
    }
    if (e.key === 'ArrowRight' && modal.classList.contains('active')) {
      if (currentIndex < projectCards.length - 1) openModal(currentIndex + 1);
    }
  });

  // Nav buttons
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) openModal(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < projectCards.length - 1) openModal(currentIndex + 1);
  });

});
