// ^ Write your JavaScript code here

var themeToggleButton = document.getElementById("theme-toggle-button");
var htmlElement = document.documentElement;
var settingsButton = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsButton = document.getElementById("close-settings");
var fontOptions = document.querySelectorAll(".font-option");
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section[id]");
var themeColorsGrid = document.getElementById("theme-colors-grid");

var themeColors = [
    { primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
    { primary: "#ec4899", secondary: "#d946ef", accent: "#a855f7" },
    { primary: "#10b981", secondary: "#059669", accent: "#84cc16" },
    { primary: "#0ea5e9", secondary: "#06b6d4", accent: "#14b8a6" },
    { primary: "#ef4444", secondary: "#dc2626", accent: "#f97316" },
    { primary: "#f97316", secondary: "#ea580c", accent: "#ef4444" },
];

var resetSettingsButton = document.getElementById("reset-settings");

var portfolioFilters = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");


var testimonialsCarousel = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextTestimonialButton = document.getElementById("next-testimonial");
var prevTestimonialButton = document.getElementById("prev-testimonial");
var currentTestimonial = 0;
var totalTestimonials = testimonialCards.length;
var testimonialWidth = testimonialCards[0].offsetWidth;
var visibleTestimonials = Math.round(
    testimonialsCarousel.parentElement.clientWidth / testimonialWidth
);
var maxTestimonial = totalTestimonials - visibleTestimonials;
var testimonialIndicators = document.querySelectorAll(".carousel-indicator");

var scrollToTopButton = document.getElementById("scroll-to-top");


//light & dark mode 

themeToggleButton.addEventListener("click", function () {
    htmlElement.classList.toggle("dark");
});

// scroll position

window.addEventListener("scroll", function () {
    var current = "";

    sections.forEach(function (section) {
        var sectionTop = section.offsetTop;
        var sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});

//settings sidebar open & close

settingsButton.addEventListener("click", function () {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");
});
closeSettingsButton.addEventListener("click", function () {
    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.classList.add("translate-x-full");
});

// font selection

fontOptions.forEach(function (fontOption) {
    fontOption.addEventListener("click", function () {
        var selectedFont = fontOption.getAttribute("data-font");
        document.body.classList.remove(
            "font-alexandria",
            "font-tajawal",
            "font-cairo"
        );

        document.body.classList.add("font-" + selectedFont);
        document.body.className = "font-" + selectedFont;

    });
});

// theme color selection

themeColors.forEach(function (color, index) {
    themeColorsGrid.innerHTML += `
        <button
            class="w-10 h-10 rounded-full shadow-md"
            style="background-color: ${color.primary}"
            data-index="${index}"
            type="button"
        ></button>
    `;
});

var colorButtons = themeColorsGrid.querySelectorAll("button");

colorButtons.forEach(function (colorButton) {
    colorButton.addEventListener("click", function () {

        var selectedIndex = colorButton.getAttribute("data-index");
        var selectedColor = themeColors[selectedIndex];

        colorButtons.forEach(function (button) {
            button.classList.remove("ring-2", "ring-offset-2");
        });

        colorButton.classList.add("ring-2", "ring-offset-2");

        htmlElement.style.setProperty("--color-primary", selectedColor.primary);
        htmlElement.style.setProperty("--color-secondary", selectedColor.secondary);
        htmlElement.style.setProperty("--color-accent", selectedColor.accent);

    });
});

//reset settings button
resetSettingsButton.addEventListener("click", function () {

    htmlElement.style.setProperty("--color-primary", "#6366f1");
    htmlElement.style.setProperty("--color-secondary", "#8b5cf6");
    htmlElement.style.setProperty("--color-accent", "#ec4899");

    document.body.classList.remove(
        "font-alexandria",
        "font-tajawal",
        "font-cairo"
    );

    document.body.classList.add("font-alexandria");

});

//nav & tabs

portfolioFilters.forEach(function (filter) {
    filter.addEventListener("click", function () {
        var selectedFilter = filter.getAttribute("data-filter");
        portfolioItems.forEach(function (item) {
            var itemCategory = item.getAttribute("data-category");

            if (selectedFilter === "all" || selectedFilter === itemCategory) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });

        portfolioFilters.forEach(function (button) {
            button.classList.remove(
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            button.classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "border",
                "border-slate-300",
                "dark:border-slate-700"
            );
        });

        filter.classList.add(
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        filter.classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300",
            "border",
            "border-slate-300",
            "dark:border-slate-700"
        );
    });
});

//carousel section
function updateTestimonialCarousel() {
    var moveDistance = currentTestimonial * testimonialWidth;

    testimonialsCarousel.style.transform = "translateX(" + moveDistance + "px)";

    testimonialIndicators.forEach(function (indicator) {
    var indicatorIndex = Number(indicator.getAttribute("data-index"));

    if (indicatorIndex === currentTestimonial) {
        indicator.classList.add("bg-accent");
        indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
        indicator.classList.remove("bg-accent");
        indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
    }
});
}

nextTestimonialButton.addEventListener("click", function () {
    if (currentTestimonial < maxTestimonial) {
        currentTestimonial++;
    } else {
        currentTestimonial = 0;
    }

    updateTestimonialCarousel();
    
});

prevTestimonialButton.addEventListener("click", function () {
    if (currentTestimonial > 0) {
        currentTestimonial--;
    } else {
        currentTestimonial = maxTestimonial;
    }

    updateTestimonialCarousel();
});

testimonialIndicators.forEach(function (indicator) {
    indicator.addEventListener("click", function () {
        currentTestimonial = Number(indicator.getAttribute("data-index"));
        updateTestimonialCarousel();
    });
});


//scroll to top button

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollToTopButton.classList.remove("opacity-0", "invisible");
        scrollToTopButton.classList.add("opacity-100", "visible");
    } else {
        scrollToTopButton.classList.remove("opacity-100", "visible");
        scrollToTopButton.classList.add("opacity-0", "invisible");
    }
});


scrollToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});