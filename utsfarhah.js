let searchBtn = document.querySelector('#search-btn');
let searchBar = document.querySelector('.search-bar-container');

  searchBtn.addEventListener('click', () => {
    searchBar.classList.toggle('active');
  });
let loginBtn = document.querySelector('#login-btn');
  let loginForm = document.querySelector('.login-form-container');
  let formClose = document.querySelector('#form-close');

  loginBtn.addEventListener('click', () => {
    loginForm.classList.add('active');
  });

  formClose.addEventListener('click', () => {
    loginForm.classList.remove('active');
  });
let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');
let videoBtn = document.querySelectorAll('.vid-btn');
let videoSlider = document.querySelector('#video-slider');
let seats = document.querySelector('.all-seats');

// buat 60 kursi acak
for (let i = 0; i < 60; i++) {
  let randint = Math.floor(Math.random() * 3);
  let booked = randint === 1 ? "booked" : "";
  seats.insertAdjacentHTML(
    "beforeend",
    `<input type="checkbox" name="tickets" id="s${i + 1}" ${booked ? "disabled" : ""}>
     <label for="s${i + 1}" class="seat ${booked}"></label>`
  );
}

let tickets = document.querySelectorAll(".all-seats input");
tickets.forEach((ticket) => {
  ticket.addEventListener("change", () => {
    let amount = Number(document.querySelector(".amount").innerHTML);
    let count = Number(document.querySelector(".count").innerHTML);

    if (ticket.checked) {
      count += 1;
      amount += 200;
    } else {
      count -= 1;
      amount -= 200;
    }

    document.querySelector(".amount").innerHTML = amount;
    document.querySelector(".count").innerHTML = count;
  });
});
  

videoBtn.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.vid-btn.active').classList.remove('active');
    btn.classList.add('active');

    let src = btn.getAttribute('data-src');
    videoSlider.src = src;
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("tickets-popup");
  const closeBtn = document.querySelector(".close-popup");
  const bookBtns = document.querySelectorAll(".book-now");

  // buka popup
  bookBtns.forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      popup.style.display = "flex";
    });
  });

  // tutup popup
  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  // klik di luar popup menutup
  window.addEventListener("click", e => {
    if (e.target === popup) popup.style.display = "none";
  });
});
// script.js
document.querySelectorAll('.book-now').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#tickets').classList.add('active');
    window.scrollTo({ top: document.querySelector('#tickets').offsetTop, behavior: 'smooth' });
  });
});

// Gallery popup logic
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("image-popup");
  const popupImg = document.getElementById("popup-img");
  const popupTitle = document.getElementById("popup-title");
  const popupDesc = document.getElementById("popup-desc");
  const popupClose = document.getElementById("popup-close");

  const seeMoreBtns = document.querySelectorAll(".see-more");

  seeMoreBtns.forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      popupImg.src = btn.dataset.img;
      popupTitle.textContent = btn.dataset.title;
      popupDesc.textContent = btn.dataset.desc;
      popup.classList.add("active");
    });
  });

  popupClose.addEventListener("click", () => {
    popup.classList.remove("active");
  });
});


window.onscroll = () => {
    searchBtn.classList.remove('fa-times');
    searchBar.classList.remove('active');
    navbar.classList.remove('active');
    loginForm.classList.remove('active');
};

menu.addEventListener('click', () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
});

formBtn.addEventListener('click', () => {
    loginForm.classList.toggle('active');
});

formClose.addEventListener('click', () => {
    loginForm.classList.remove('active');
});

videoBtn.forEach(btn => {
    btn.addEventListener('click', () =>{
        document.querySelector('controls .active').classList.remove('active');
        btn.classList.add('active');
        let src = btn.getAttribute('data-src');
         document.querySelector('#videoslider').src = src;


    }) 
});
const popup = document.getElementById("youtube-popup");
const btn = document.getElementById("discover-btn");
const close = document.querySelector(".close-btn");

btn.addEventListener("click", function(e){
  e.preventDefault();
  popup.style.display = "flex";
});

close.addEventListener("click", function(){
  popup.style.display = "none";
});

window.addEventListener("click", function(e){
  if(e.target === popup){
    popup.style.display = "none";
  }
});

