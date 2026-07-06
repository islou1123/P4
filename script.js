// ===== GREETING =====

const greet = document.getElementById("greeting");
const liveTime = document.getElementById("liveTime");

if (greet) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greet.textContent = "Good Morning ☀️";
    } else if (hour < 18) {
        greet.textContent = "Good Afternoon 🌤️";
    } else {
        greet.textContent = "Good Evening 🌙";
    }
}

function updateLiveTime() {
    if (!liveTime) return;

    const now = new Date();
    const dateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    const timeOptions = { hour: "numeric", minute: "2-digit", second: "2-digit" };

    liveTime.textContent = `${now.toLocaleDateString("en-US", dateOptions)} • ${now.toLocaleTimeString("en-US", timeOptions)}`;
}

if (liveTime) {
    updateLiveTime();
    setInterval(updateLiveTime, 1000);
}

// ===== CONTACT FORM VALIDATION =====

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;
        const msg = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            msg.textContent = "Please fill all fields.";
            msg.style.color = "red";
        } else {
            msg.textContent = "Message sent successfully!";
            msg.style.color = "green";
            form.reset();
        }
    });
}