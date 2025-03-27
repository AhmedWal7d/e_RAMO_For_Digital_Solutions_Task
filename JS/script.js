
window.onscroll = function() {
let button = document.getElementById("backToTop");
if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
   button.style.display = "block";
} else {
   button.style.display = "none";
}
};

function scrollToTop() {
window.scrollTo({ top: 0, behavior: 'smooth' });
}


const toggleSwitch = document.getElementById("toggleSwitch");
const monthlyDiv = document.getElementById("monthlyDiv");
const annualDiv = document.getElementById("annualDiv");

toggleSwitch.addEventListener("change", function() {
    if (this.checked) {
        monthlyDiv.classList.add("d-none");
        annualDiv.classList.remove("d-none");
    } else {
        monthlyDiv.classList.remove("d-none");
        annualDiv.classList.add("d-none");
    }
});






$(document).ready(function(){
    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        rtl: true,  // يدعم اللغة العربية
        responsive:{
            0:{ items: 1 },
            600:{ items: 2 },
            1000:{ items: 3 }
        }
    });
});