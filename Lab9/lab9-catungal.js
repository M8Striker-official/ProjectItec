document.addEventListener("DOMContentLoaded", function() {

    const thumbnails = document.querySelectorAll("#thumbBox img");
    const figureImg = document.querySelector("#imgManipulated img");

    thumbnails.forEach(function(thumb) {
        thumb.addEventListener("click", function() {
            const newSrc = thumb.getAttribute("src").replace("small", "medium");
            figureImg.setAttribute("src", newSrc);

            const paintingTitle = thumb.getAttribute("alt");
            const artistInfo = thumb.getAttribute("title");

            const figcaption = document.querySelector("#imgManipulated figcaption");
            figcaption.innerHTML = "<em>" + paintingTitle + "</em><br><span>" + artistInfo + "</span>";
        });
    });

    const sliderBox = document.querySelector("#sliderBox");

    sliderBox.addEventListener("input", function(event) {
        const target = event.target;

        if (target.type !== "range") return;

        if (target.id === "sliderOpacity") {
            document.querySelector("#numOpacity").textContent = target.value;
        } else if (target.id === "sliderSaturation") {
            document.querySelector("#numSaturation").textContent = target.value;
        } else if (target.id === "sliderBrightness") {
            document.querySelector("#numBrightness").textContent = target.value;
        } else if (target.id === "sliderHue") {
            document.querySelector("#numHue").textContent = target.value;
        } else if (target.id === "sliderGray") {
            document.querySelector("#numGray").textContent = target.value;
        } else if (target.id === "sliderBlur") {
            document.querySelector("#numBlur").textContent = target.value;
        }

        const opacity    = document.querySelector("#sliderOpacity").value;
        const saturation = document.querySelector("#sliderSaturation").value;
        const brightness = document.querySelector("#sliderBrightness").value;
        const hue        = document.querySelector("#sliderHue").value;
        const gray       = document.querySelector("#sliderGray").value;
        const blur       = document.querySelector("#sliderBlur").value;

        const filterString =
            "opacity("  + opacity    + "%) " +
            "saturate(" + saturation + "%) " +
            "brightness("+ brightness + "%) " +
            "hue-rotate("+ hue       + "deg) " +
            "grayscale(" + gray       + "%) " +
            "blur("      + blur       + "px)";

        figureImg.style.filter = filterString;
    });

    const resetButton = document.querySelector("#resetFilters");

    resetButton.addEventListener("click", function() {
        figureImg.style.filter = "none";

        document.querySelector("#sliderOpacity").value    = 100;
        document.querySelector("#sliderSaturation").value = 100;
        document.querySelector("#sliderBrightness").value = 100;
        document.querySelector("#sliderHue").value        = 0;
        document.querySelector("#sliderGray").value       = 0;
        document.querySelector("#sliderBlur").value       = 0;

        document.querySelector("#numOpacity").textContent    = 100;
        document.querySelector("#numSaturation").textContent = 100;
        document.querySelector("#numBrightness").textContent = 100;
        document.querySelector("#numHue").textContent        = 0;
        document.querySelector("#numGray").textContent       = 0;
        document.querySelector("#numBlur").textContent       = 0;
    });

});