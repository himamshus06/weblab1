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
      const isExpanded = $(this).attr("aria-expanded") === "true";
      $("#skill-filter-bar").stop(true, true).slideToggle(200);
      $(this)
        .attr("aria-expanded", String(!isExpanded))
        .text(isExpanded ? "Show Skill Filters" : "Hide Skill Filters");
    });
  
    // Filter skills by category
    $(".chip").on("click", function () {
      const category = $(this).data("filter");
      $(".chip").removeClass("active");
      $(this).addClass("active");
  
      $("#skill-list li").each(function () {
        const matches = category === "all" || $(this).data("cat") === category;
        $(this).stop(true, true)[matches ? "fadeIn" : "fadeOut"](150);
      });
    });
  
    // Print handler
    $("#print-page").on("click", function () {
      window.print();
    });
  });