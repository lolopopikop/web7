$(document).ready(function() {
  const slides = $(".slide");
  const slider = $(".slider");
  const totalSlides = slides.length;
  let page = 0;

  const isMobile = () => $(window).width() <= 768;
  const perPage = () => isMobile() ? 1 : 3;

  // функция для обновления ширины каждого слайда
  const updateSlideWidths = () => {
    const visible = perPage();
    slides.css("flex", `0 0 ${100 / visible}%`);
  };
  
  const createDots = () => {
    const dotsContainer = $(".dots");
    dotsContainer.empty();
    const totalPages = Math.ceil(totalSlides / perPage());
    for (let i = 0; i < totalPages; i++) {
      dotsContainer.append(`<div class="dot" data-index="${i}"></div>`);
    }
    updateDots();
  };

  const updateDots = () => {
    $(".dot").removeClass("active");
    $(".dot").eq(page).addClass("active");
  };

  const updateSlider = () => {
    const visible = perPage();
    const totalPages = Math.ceil(totalSlides / visible);
    if (page >= totalPages) page = totalPages - 1;
    const offset = -(page * 100);
    slider.css("transform", `translateX(${offset}%)`);
    updateSlideWidths();
    createDots();
  };

  $(".arrow.right").click(() => {
    const totalPages = Math.ceil(totalSlides / perPage());
    if (page < totalPages - 1) page++;
    updateSlider();
  });

  $(".arrow.left").click(() => {
    if (page > 0) page--;
    updateSlider();
  });

  $(document).on("click", ".dot", function() {
    page = $(this).data("index");
    updateSlider();
  });

  $(window).on("resize", () => {
    updateSlider();
  });

  updateSlider();
});
