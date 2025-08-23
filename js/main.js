var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,      // ekranda 3 ta ko‘rinadi
    spaceBetween: 20,      // kartalar orasidagi masofa
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});


// document.querySelector(".order").addEventListener("click", function () {
//     this.querySelectorAll(".order a, .order_nav").
//         forEach(el => {
//             el.style.color = "blue"; // bosilganda barcha ichki bo‘limlar ko‘k bo‘ladi
//         });
// });


// .order ustiga bosilganda ichidagi hamma elementlarga ta'sir qiladi
// document.querySelector(".order").addEventListener("click", function () {
//     this.classList.toggle("hover-all");
// });


// document.querySelector(".order").addEventListener("click", function () {
//     this.querySelectorAll(" .nav1, .fff")
//         .forEach(el => {
//             el.style.color = "blue";
//         });
// });


document.querySelectorAll(".order, .order a, .order_nav, .nav1, .nav2, .fff")
    .forEach(el => {
        el.addEventListener("click", function () {
            // Barcha elementlardan klassni olib tashlaymiz
            document.querySelectorAll(".order, .order a, .order_nav, .nav1, .nav2, .fff")
                .forEach(item => item.classList.remove("hover-click"));

            // Bosilgan elementga klass qo‘shamiz
            this.classList.add("hover-click");
        });
    });




// document.querySelector(".order").addEventListener("click", function () {
//     this.classList.toggle("hover");
// });
