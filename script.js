
// ======================================
// MUSICBLAST 2027 - MAIN JAVASCRIPT
// ======================================

// FESTIVAL DATE
const eventDate = new Date("2027-03-20T17:00:00+05:30").getTime();


// ======================================
// 1. COUNTDOWN TIMER
// ======================================

function updateCountdown() {

    const now = Date.now();
    const difference = eventDate - now;

    const elements = {
        days: document.getElementById("days"),
        hours: document.getElementById("hours"),
        minutes: document.getElementById("minutes"),
        seconds: document.getElementById("seconds")
    };

    if (difference <= 0) {
        Object.values(elements).forEach(el => el.textContent = "00");

        document.getElementById("eventMessage").textContent =
            "🎉 MusicBlast has started!";

        return;
    }

    elements.days.textContent =
        Math.floor(difference / 86400000);

    elements.hours.textContent =
        Math.floor((difference / 3600000) % 24);

    elements.minutes.textContent =
        Math.floor((difference / 60000) % 60);

    elements.seconds.textContent =
        Math.floor((difference / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ======================================
// 2. DARK AND LIGHT THEME
// ======================================

const themeToggle = document.getElementById("themeToggle");

// Restore saved theme
const savedTheme = localStorage.getItem("musicBlastTheme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    localStorage.setItem(
        "musicBlastTheme",
        isLight ? "light" : "dark"
    );
});


// ======================================
// 3. MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    menuToggle.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});


// ======================================
// 4. GALLERY IMAGE PREVIEW
// ======================================

const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.getElementById("lightbox");
const previewImage = document.getElementById("previewImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        previewImage.src = img.src;
        previewImage.alt = img.alt;

        lightbox.classList.add("active");
    });

});

function hideLightbox() {
    lightbox.classList.remove("active");
    previewImage.src = "";
}

closeLightbox.addEventListener("click", hideLightbox);

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        hideLightbox();
    }

});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideLightbox();
    }
});


// ======================================
// 5. TICKET PRICE CALCULATOR
// ======================================

const calcTicket = document.getElementById("calcTicket");
const calcQuantity = document.getElementById("calcQuantity");
const totalPrice = document.getElementById("totalPrice");

const ticketPrices = {
    Regular: 499,
    VIP: 999,
    Premium: 1499
};

function calculatePrice() {

    const price = Number(calcTicket.value);
    const quantity = Number(calcQuantity.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
        totalPrice.textContent = "Invalid quantity";
        return;
    }

    const total = price * quantity;

    totalPrice.textContent = "₹" + total.toLocaleString("en-IN");
}

calcTicket.addEventListener("change", calculatePrice);
calcQuantity.addEventListener("input", calculatePrice);

calculatePrice();


// ======================================
// 6. SELECT TICKET BUTTONS
// ======================================

const selectButtons = document.querySelectorAll(".select-ticket");
const formTicket = document.getElementById("ticket");
const formQuantity = document.getElementById("quantity");

selectButtons.forEach(button => {

    button.addEventListener("click", () => {

        formTicket.value = button.dataset.ticket;

        calcTicket.value = ticketPrices[button.dataset.ticket];

        calculatePrice();
        updateFormTotal();

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });

    });

});

document.getElementById("bookTicket").addEventListener("click", () => {

    const quantity = Number(calcQuantity.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
        alert("Please enter between 1 and 5 tickets.");
        return;
    }

    formTicket.value = Object.keys(ticketPrices).find(
        key => ticketPrices[key] === Number(calcTicket.value)
    );

    formQuantity.value = quantity;

    updateFormTotal();

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });

});


// ======================================
// 7. REGISTRATION TOTAL
// ======================================

const form = document.getElementById("registrationForm");

const formTotal = document.getElementById("formTotal");

function updateFormTotal() {

    const type = formTicket.value;
    const quantity = Number(formQuantity.value);

    const price = ticketPrices[type] || 0;

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
        formTotal.textContent = "Invalid quantity";
        return;
    }

    formTotal.textContent =
        "₹" + (price * quantity).toLocaleString("en-IN");
}

formTicket.addEventListener("change", updateFormTotal);
formQuantity.addEventListener("input", updateFormTotal);

const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

const bookingDate = document.getElementById("bookingDate");

bookingDate.min = localToday;
bookingDate.max = "2027-03-20";


// ======================================
// 8. REGISTRATION VALIDATION
// ======================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const error = document.getElementById("errorMessage");

    error.textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    const ticket = formTicket.value;
    const quantity = Number(formQuantity.value);
    const date = bookingDate.value;

    const terms = document.getElementById("terms").checked;

    // Name
    if (name.length < 3) {
        error.textContent = "Enter a valid full name.";
        return;
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        error.textContent = "Enter a valid email address.";
        return;
    }

    // Phone
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        error.textContent = "Enter a valid 10-digit Indian mobile number.";
        return;
    }

    // Ticket
    if (!ticketPrices[ticket]) {
        error.textContent = "Please select a ticket.";
        return;
    }

    // Quantity
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
        error.textContent = "Book between 1 and 5 tickets.";
        return;
    }

    // Date
    if (!date || date < localToday || date > "2027-03-20") {
        error.textContent = "Select a valid booking date before the festival.";
        return;
    }

    // Terms
    if (!terms) {
        error.textContent = "Please accept the terms and conditions.";
        return;
    }

    const total = ticketPrices[ticket] * quantity;

    // Generate unique demo ticket number
    const ticketID = "MB" + Date.now().toString().slice(-9);

    const registration = {
        name,
        email,
        phone,
        ticket,
        quantity,
        date,
        total,
        ticketID,
        event: "MusicBlast 2027",
        eventDate: "20 March 2027"
    };

    try {

        localStorage.setItem(
            "musicBlastRegistration",
            JSON.stringify(registration)
        );

        // Redirect after successful registration
        window.location.href = "confirmation.html";

    } catch (err) {

        error.textContent =
            "Unable to save registration. Please check browser storage.";

    }

});


// ======================================
// 9. BACK TO TOP BUTTON
// ======================================

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
