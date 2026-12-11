$(document).ready(function () {
    // Set current year
    $("#year").text(new Date().getFullYear());
  
    // Live clock via JavaScript
    function updateClock() {
      const now = new Date();
      $("#live-clock").text(now.toLocaleString());
    }
    updateClock();
    setInterval(updateClock, 1000);
  
    // Mobile menu toggle via jQuery
    $("#menu-toggle").on("click", function () {
      $("#main-nav").toggleClass("open");
    });
  
    // Toggle skill category filter bar on Resume page
    $("#toggle-highlights").on("click", function () {
      $("#skill-filter-bar").slideToggle(200);
    });
  
    // Filter skills by category
    $(".chip").on("click", function () {
      const category = $(this).data("filter");
      $(".chip").removeClass("active");
      $(this).addClass("active");
  
      if (category === "all") {
        $("#skill-list li").fadeIn(150);
      } else {
        $("#skill-list li").hide();
        $(`#skill-list li[data-cat="${category}"]`).fadeIn(150);
      }
    });
  
    // Print handler
    $("#print-page").on("click", function () {
      window.print();
    });
  });   