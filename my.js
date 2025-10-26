$(function() {
  const $container = $(".slider-container");
  const $slider = $(".slider");
  const $slides = $(".slide");
  const $dotsWrap = $(".dots");
  const totalSlides = $slides.length;
  let page = 0;

  const isMobile = () => $(window).width() <= 768;
  const perPage = () => isMobile() ? 1 : 3;

  const totalPages = () => Math.ceil(totalSlides / perPage());

  const updateSlideWidths = () => {
    const visible = perPage();
    $slides.css("flex", `0 0 ${100 / visible}%`);
  };

  const renderDots = () => {
    $dotsWrap.empty();
    for (let i = 0; i < totalPages(); i++) {
      $dotsWrap.append(`<div class="dot" data-index="${i}"></div>`);
    }
    updateDots();
  };

  const updateDots = () => {
    $dotsWrap.find(".dot").removeClass("active");
    $dotsWrap.find(".dot").eq(page).addClass("active");
  };

  const updateSliderPosition = () => {
    const pages = totalPages();
    if (page >= pages) page = pages - 1;
    if (page < 0) page = 0;

    updateSlideWidths();
    const containerWidth = $container.innerWidth();
    const offsetPx = page * containerWidth;
    $slider.css("transform", `translateX(-${offsetPx}px)`);

    updateDots();
  };

  $(".arrow.right").on("click", () => {
    if (page < totalPages() - 1) {
      page++;
      updateSliderPosition();
    }
  });
  $(".arrow.left").on("click", () => {
    if (page > 0) {
      page--;
      updateSliderPosition();
    }
  });

  $dotsWrap.on("click", ".dot", function() {
    page = $(this).data("index");
    updateSliderPosition();
  });

  let resizeTimer;
  $(window).on("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const newPages = totalPages();
      if (page >= newPages) page = newPages - 1;
      renderDots();
      updateSliderPosition();
    }, 80);
  });

  renderDots();
  updateSliderPosition();
});
