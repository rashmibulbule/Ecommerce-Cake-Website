
let navbar= document.querySelector('.navbar');
document.querySelector('#menu-bar').onclick=() =>{
    navbar.classList.toggle('active');
}



let search = document.querySelector('.search');
document.querySelector('#search').onclick=() =>{
    search.classList.toggle('active');
}


document.getElementById('siteSearch').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    event.preventDefault(); // prevent page reload
    const term = this.value.trim().toLowerCase();
    filterProducts(term);
  }
});

function filterProducts(searchTerm) {
  const boxes = document.querySelectorAll('.product .box');
  boxes.forEach(box => {
    const title = box.querySelector('h3')?.textContent.toLowerCase() || '';
    const desc  = box.querySelector('p')?.textContent.toLowerCase() || '';
    // Show box if title or description matches the search term
    if (!searchTerm || title.includes(searchTerm) || desc.includes(searchTerm)) {
      box.style.display = '';
    } else {
      box.style.display = 'none';
    }
  });
}


var swiper = new Swiper(".product-row", {
    spaceBetween: 30,
    loop:true,
    centeredSlides:true,
    autoplay:{
        delay:9500,
        disableOnInteraction:false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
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

  var swiper = new Swiper(".blogs-row", {
    spaceBetween: 30,
    loop:true,
    centeredSlides:true,
    autoplay:{
        delay:9500,
        disableOnInteraction:false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation:{
        nextE1 :".swiper-button-next",
        prevE1 :".swiper-button-prev",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      1024: {
        slidesPerView: 1,
      },
    },
  });
  
  var swiper = new Swiper(".review-row", {
    spaceBetween: 30,
    loop:true,
    centeredSlides:true,
    autoplay:{
        delay:9500,
        disableOnInteraction:false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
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

  const form = document.getElementById('newsletterForm');
const emailInput = document.getElementById('newsletterEmail');
const subscribeBtn = document.getElementById('subscribeBtn');
const msg = document.getElementById('subscribeMsg');

subscribeBtn.addEventListener('click', () => {
  const email = emailInput.value.trim();

  if (!email) {
    msg.style.color = 'red';
    msg.textContent = 'Please enter your email.';
    msg.style.display = 'block';
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    msg.style.color = 'red';
    msg.textContent = 'Please enter a valid email address.';
    msg.style.display = 'block';
    return;
  }

  // Here you’d typically send the email to a server.
  // Simulating success:
  msg.style.color = 'green';
  msg.textContent = '🎉 Successfully subscribed!';
  msg.style.display = 'block';
  
  // Optionally clear input
  emailInput.value = '';

  // Optional: hide message after 3 seconds
  setTimeout(() => msg.style.display = 'none', 3000);
});


