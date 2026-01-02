// 1.0. Header Section
// right-sidebar
function open_aside() {
  "use strict";
  const sidepanel = document.getElementById("mySidenav");
  if (sidepanel) {
      sidepanel.style.left = "0";
  } else {
      console.error("Error: Side panel element not found!");
  }
}
function close_aside() {
  "use strict";
  const sidepanel = document.getElementById("mySidenav");
  if (sidepanel) {
      sidepanel.style.left = "-355px";
  } else {
      console.error("Error: Side panel element not found!");
  }
}
let slid = document.getElementById("slid-btn");
if (slid !== null) {
  slid.onclick = () => {
      let dropdwon = document.getElementById("slid-drop");
      dropdwon.classList.toggle("aside-dropdwon");
  }
}
// End of right-sidebar 

// DropDown menu slide section
const dropdowns = document.querySelectorAll('.navbar .dropdown');
dropdowns.forEach(dropdown => {
  const dropdownMenu = dropdown.querySelector('.dropdown-menu');
  dropdownMenu.style.maxHeight = '0';
  dropdown.addEventListener('mouseenter', () => {
      dropdownMenu.style.maxHeight = `${dropdownMenu.scrollHeight}px`;
      dropdownMenu.style.visibility = 'visible';
  });
  dropdown.addEventListener('mouseleave', () => {
      dropdownMenu.style.visibility = 'hidden';
      dropdownMenu.style.maxHeight = '0';
  });
});

// End of DropDown menu slide section

if (document.querySelector(".searchModal")) {
  function openSearchModal() {
      const modal = document.querySelector(".searchModal");
      modal.style.display = "flex";
      document.body.classList.add("modal-open");
      setTimeout(() => {
          modal.classList.add("show");
      }, 10);
  }
  function closeSearchModal() {
      const modal = document.querySelector(".searchModal");
      modal.classList.remove("show");
      setTimeout(() => {
          modal.style.display = "none";
          document.body.classList.remove("modal-open");
      }, 500);
  }
  document
      .querySelector(".SearchModal a")
      .addEventListener("click", openSearchModal);
}

document.querySelectorAll('.custom-number-input').forEach((container) => {
  const input = container.querySelector('input[type="number"]');
  const upButton = container.querySelector('.spin-up');
  const downButton = container.querySelector('.spin-down');

  upButton.addEventListener('click', () => {
      const step = parseFloat(input.step) || 1;
      const max = parseFloat(input.max);
      let value = parseFloat(input.value) || 0;

      value += step;
      if (!isNaN(max)) {
          value = Math.min(value, max);
      }
      input.value = value;
  });

  downButton.addEventListener('click', () => {
      const step = parseFloat(input.step) || 1;
      const min = parseFloat(input.min);
      let value = parseFloat(input.value) || 0;

      value -= step;
      if (!isNaN(min)) {
          value = Math.max(value, min);
      }
      input.value = value;
  });
});

// End of 1.0. Header Section

if (document.querySelector(".visaSlider")) {
  $(".visaSlider").slick({
    arrows: true,
    dots: false,
    infinite: true,
    autoplay: false,
    autoplaySpeed: 10000,
    speed: 1000,
    cssEase: "linear",
    slidesToShow: 4,
    slidesToScroll: 1,
    pauseOnHover: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 767, // Added breakpoint for 480px
        settings: {
          slidesToShow: 1, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 400, // Added breakpoint for 480px
        settings: {
          slidesToShow: 1, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
    ],
  });
}
// --------------- brand Slider ------------------
if (document.querySelector(".brandSlider")) {
  $(".brandSlider").slick({
    arrows: false,
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    cssEase: "linear",
    slidesToShow: 4,
    slidesToScroll: 1,
    pauseOnHover: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 767, // Added breakpoint for 480px
        settings: {
          slidesToShow: 2, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 400, // Added breakpoint for 480px
        settings: {
          slidesToShow: 2, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
    ],
  });
}
if (document.querySelector(".reverseBrand")) {
  $(".reverseBrand").slick({
    rtl:true,
    arrows: false,
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    cssEase: "linear",
    slidesToShow: 4,
    slidesToScroll: 1,
    pauseOnHover: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 767, // Added breakpoint for 480px
        settings: {
          slidesToShow: 2, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 400, // Added breakpoint for 480px
        settings: {
          slidesToShow: 2, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
    ],
  });
}
if (document.querySelector(".testimonialSlider")) {
  $(".testimonialSlider").slick({
    arrows: false,
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    cssEase: "linear",
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    draggable: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 767, // Added breakpoint for 480px
        settings: {
          slidesToShow: 1, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 400, // Added breakpoint for 480px
        settings: {
          slidesToShow: 1, // Show 1 slide at 480px
          slidesToScroll: 1,
        },
      },
    ],
  });
}

document.addEventListener("DOMContentLoaded", function () {
  let incremeentIcon = document.querySelector(".fa-plus");
  let decrementIcon = document.querySelector(".fa-minus");
  let passengerValue = document.getElementById("number");
  let count = 0;
  if (incremeentIcon) {
    incremeentIcon.addEventListener("click", function () {
      count += 1;
      passengerValue.value = count;
    });
  }
  if(passengerValue){
    passengerValue.addEventListener("keypress", function(event){
      event.preventDefault();
    })
  }
  if(decrementIcon){
    decrementIcon.addEventListener("click", function () {
      if (count > 0) {
        count -= 1;
        passengerValue.value = count;
      }
    });
  }
});


