/* SLIDE NAVIGATION */
const pages = document.querySelectorAll(".page");

let currentSlide = 0;

function showSlide(index) {

  if (index < 0 || index >= pages.length) return;

  pages[currentSlide].classList.remove("active");

  currentSlide = index;

  pages[currentSlide].classList.add("active");

  document.getElementById("slideCounter").textContent =
    `${currentSlide + 1}/${pages.length}`;
}

function nextSlide() {
  if (currentSlide < pages.length - 1) {
    showSlide(currentSlide + 1);
  }
}

function previousSlide() {
  if (currentSlide > 0) {
    showSlide(currentSlide - 1);
  }
}


/* Month Calculator */
function addMonths(date, months) {

  const result = new Date(date);

  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + months);

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  result.setDate(Math.min(originalDay, lastDay));

  return result;
}


/* ANNIVERSAY COUNTER */
// February 1st, 2026
const startDate = new Date(2026, 1, 1, 0, 0);

function updateCounter() {

  const now = new Date();

  if (now < startDate) return;

  let months =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth());

  let monthDate = addMonths(startDate, months);

  if (monthDate > now) {
    months--;
    monthDate = addMonths(startDate, months);
  }

  let remaining = now - monthDate;

  const days = Math.floor(remaining / 86400000);
  remaining %= 86400000;

  const hours = Math.floor(remaining / 3600000);
  remaining %= 3600000;

  const minutes = Math.floor(remaining / 60000);
  remaining %= 60000;

  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
}


/* FIRST "I LOVE YOU" COUNTER */
// May 24th, 2026
const startDate2 = new Date(2026, 4, 24, 19, 49);

function updateLoveCounter() {

  const now = new Date();

  if (now < startDate2) return;

  let months =
    (now.getFullYear() - startDate2.getFullYear()) * 12 +
    (now.getMonth() - startDate2.getMonth());

  let monthDate = addMonths(startDate2, months);

  if (monthDate > now) {
    months--;
    monthDate = addMonths(startDate2, months);
  }

  let remaining = now - monthDate;

  const days = Math.floor(remaining / 86400000);
  remaining %= 86400000;

  const hours = Math.floor(remaining / 3600000);
  remaining %= 3600000;

  const minutes = Math.floor(remaining / 60000);
  remaining %= 60000;

  document.getElementById("love-months").textContent = months;
  document.getElementById("love-days").textContent = days;
  document.getElementById("love-hours").textContent = hours;
  document.getElementById("love-minutes").textContent = minutes;
}

/* START COUNTERS */
updateCounter();
updateLoveCounter();

setInterval(updateCounter, 1000);
setInterval(updateLoveCounter, 1000);


/* FAVOURITE PLACES PHOTO GALLERIES */
const galleries = {

  bayfront: {
    title: "Bayfront 🌊",
    photos: [
      "images/bayfront1.JPG",
      "images/bayfront2.JPG",
      "images/bayfront1.JPG",
      "images/bayfront4.JPG"
    ]
  },

  swimming: {
    title: "Swimming Together ☀️",
    photos: [
      "images/swimming1.jpg",
      "images/swimming2.jpg",
      "images/swimming3.JPG",
      "images/swimming4.jpg"
    ]
  },

  cuddling: {
    title: "Cuddling 🧸",
    photos: [
      "images/cuddling1.JPG",
      "images/cuddling2.JPG",
      "images/cuddling3.JPG",
      "images/cuddling4.JPG"
    ]
  },

  together: {
    title: "Anywhere Together ♡",
    photos: [
      "images/together1.jpg",
      "images/together2.JPG",
      "images/together3.jpg",
      "images/together4.JPG"
    ]
  }

};

function openGallery(name) {

  const gallery = galleries[name];

  document.getElementById("galleryTitle").textContent =
    gallery.title;

  const photoContainer =
    document.getElementById("galleryPhotos");

  photoContainer.innerHTML = "";

  gallery.photos.forEach(photo => {

    const img = document.createElement("img");

    img.src = photo;
    img.alt = gallery.title;

    photoContainer.appendChild(img);

  });

  document.getElementById("galleryOverlay").classList.add("show");
}

function closeGallery() {
  document.getElementById("galleryOverlay").classList.remove("show");
}

/* CLOSE WHEN CLICKING OUTSIDE THE GALLERY */
document.getElementById("galleryOverlay").addEventListener("click", function(e) {

  if (e.target === this) {
    closeGallery();
  }

});

/* CLOSE WITH ESCAPE KEY */
document.addEventListener("keydown", function(e) {

  if (e.key === "Escape") {
    closeGallery();
  }

});


/* FAVOURITE RESTAURANTS */
const restaurants = {

  burgerpriest: {
    title: "The Burger's Priest 🍔",
    photos: ["images/burgerpriest1.JPG"]
  },

  tezgah: {
    title: "Tezgah 🥙",
    photos: ["images/tezgah1.JPG"]
  },

  hambrgr: {
    title: "HAMBRGR 🍟",
    photos: ["images/hambrgr1.jpg"]
  },

  papajohns: {
    title: "Papa John's 🍕",
    message: "Didn't have any photos of us at Papa John's,<br> I think this is better though ;)",
    photos: ["images/papajohns1.JPG"]
  },

  villacaledon: {
    title: "Villa Caledon Inn 🍽️",
    photos: ["images/villacaledon1.JPG"]
  },

  shawarma: {
    title: "Neighbourhood Shawarma 🥙",
    photos: ["images/shawarma1.jpg"]
  }

};

function openRestaurant(name) {

  const restaurant = restaurants[name];

  if (!restaurant) return;

  document.getElementById("restaurantTitle").textContent =
    restaurant.title;

  const message = document.getElementById("restaurantMessage");

  message.innerHTML = restaurant.message || "";

  const container =
    document.getElementById("restaurantPhotos");

  container.innerHTML = "";

  restaurant.photos.forEach(photo => {

    const img = document.createElement("img");

    img.src = photo;
    img.alt = restaurant.title;

    container.appendChild(img);

  });

  document.getElementById("restaurantOverlay")
    .classList.add("show");

}

function closeRestaurant() {

  document.getElementById("restaurantOverlay")
    .classList.remove("show");

}

/* CLOSE WHEN CLICKING OUTSIDE */
document.getElementById("restaurantOverlay")
  .addEventListener("click", function(e) {

    if (e.target === this) {
      closeRestaurant();
    }

  });

  
/* MOVIES WE'VE SEEN TOGETHER */

const movies = {

  sendhelp: {
    title: "Send Help 🎬",
    date: "February 16th",
    myRating: "6/10",
    yourRating: "6/10",
    memory: "Our very first movie together :)"
  },

  avatar3: {
    title: "Avatar 3 🎬",
    date: "February 21st",
    myRating: "8/10",
    yourRating: "5/10",
    memory: "I loved this movie but you were not impressed. You were too busy being a little touchy 👀"
  },

  hailmary: {
    title: "Hail Mary 🎬",
    date: "No date :/",
    myRating: "9.5/10",
    yourRating: "9.5/10",
    memory: "Our first movie after we started talking again!"
  },

  backrooms: {
    title: "Backrooms 🎬",
    date: "May 5th",
    myRating: "0/10",
    yourRating: "3/10",
    memory: "Definielty our least favourite, never again."
  },

  obsession: {
    title: "Obsession 🎬",
    date: "May 19th",
    myRating: "10/10",
    yourRating: "10/10",
    memory: "I love how much we talked about this movie right after we saw it, we were obsessed."
  },

  supergirl: {
    title: "Super-Girl 🎬",
    date: "July 2nd",
    myRating: "No Rating :/",
    yourRating: "7/10",
    memory: "We saw this after hanging out at bayfront, one of our fav spots"
  },

  evildead: {
    title: "Evil Dead Burn 🎬",
    date: "No Date :/",
    myRating: "6/10",
    yourRating: "5/10",
    memory: "You're the only perosn I've met that laughs during horror movies."
  },

  spiderman: {
    title: "Spider-Man: Brand New Day 🎬",
    date: "August 1st",
    myRating: "10/10",
    yourRating: "8/10",
    memory: "It was so special to me that we watched a movie about my favourite superhero together."
  },

  odyssey: {
    title: "The Odyssey 🎬",
    date: "August 8th",
    myRating: "8.5/10",
    yourRating: "8/10",
    memory: "I knew it would be good cause you were willing to watch it twice it :)"
  },

  residentevil: {
    title: "Resident Evil 🎬",
    date: "No date :/",
    myRating: "7/10",
    yourRating: "6.5/10",
    memory: "You can never tell anyone the ending made me cry."
  },

  othermommy: {
    title: "Other Mommy 🎬",
    date: "October 9th",
    myRating: "7/10",
    yourRating: "7.5/10",
    memory: "Your review was 'Could have been more scary.', I was terreifed. I guess opposites really do attract."
  },

  clayface: {
    title: "Clayface 🎬",
    date: "No date :/",
    myRating: "8.5/10",
    yourRating: "8.7/10",
    memory: "I don't remember much, sorry :("
  }

};

function openMovie(name) {

  const movie = movies[name];

  if (!movie) return;

  document.getElementById("movieTitle").textContent =
    movie.title;

  document.getElementById("movieDate").textContent =
    movie.date;

  document.getElementById("myRating").textContent =
    movie.myRating;

  document.getElementById("yourRating").textContent =
    movie.yourRating;

  document.getElementById("movieMemory").textContent =
    movie.memory;

  document.getElementById("movieOverlay")
    .classList.add("show");
}

function closeMovie() {
  document.getElementById("movieOverlay")
    .classList.remove("show");
}

/* CLOSE WHEN CLICKING OUTSIDE */

document.getElementById("movieOverlay")
  .addEventListener("click", function(e) {

    if (e.target === this) {
      closeMovie();
    }

  });

/* CLOSE WITH ESCAPE */

document.addEventListener("keydown", function(e) {

  if (e.key === "Escape") {
    closeMovie();
  }

});

const page = document.querySelectorAll(".page");