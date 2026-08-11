/* =========================
   UPDATE CLOCK
========================= */

function updateClock() {

    // Get current date and time
    const now = new Date();


    // Get hours, minutes and seconds
    let hours = now.getHours();

    let minutes = now.getMinutes();

    let seconds = now.getSeconds();


    // =========================
    // AM / PM
    // =========================

    const ampm =
        hours >= 12
            ? "PM"
            : "AM";


    // =========================
    // 12 HOUR FORMAT
    // =========================

    hours = hours % 12;

    if (hours === 0) {
        hours = 12;
    }


    // =========================
    // ADD ZERO
    // =========================

    hours =
        String(hours)
        .padStart(2, "0");

    minutes =
        String(minutes)
        .padStart(2, "0");

    seconds =
        String(seconds)
        .padStart(2, "0");


    // =========================
    // DISPLAY TIME
    // =========================

    document
        .getElementById("time")
        .textContent =
        `${hours}:${minutes}:${seconds} ${ampm}`;


    // =========================
    // DISPLAY DATE
    // =========================

    const options = {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric"

    };


    document
        .getElementById("date")
        .textContent =
        now.toLocaleDateString(
            "en-US",
            options
        );


    // =========================
    // AUTOMATIC DAY / NIGHT
    // =========================

    const currentHour =
        now.getHours();


    /*
        DAY:
        6:00 AM → 5:59 PM

        NIGHT:
        6:00 PM → 5:59 AM
    */

    if (
        currentHour >= 6 &&
        currentHour < 18
    ) {

        document
            .body
            .classList
            .add("day");

    } else {

        document
            .body
            .classList
            .remove("day");

    }

}


/* =========================
   START CLOCK
========================= */

updateClock();


/* =========================
   UPDATE EVERY SECOND
========================= */

setInterval(
    updateClock,
    1000
);