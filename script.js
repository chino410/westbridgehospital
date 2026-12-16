
document.addEventListener("DOMContentLoaded", function () {

    // AUTOMATIC FOOTER YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("active");

        menuToggle.textContent = navigation.classList.contains("active")
            ? "×"
            : "☰";
    });

    document.querySelectorAll(".navigation a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });

    // SET MINIMUM APPOINTMENT DATE TO TODAY
    const dateInput = document.getElementById("preferredDate");

    if (dateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }

    // APPOINTMENT ENQUIRY FORM
    const appointmentForm = document.getElementById("appointmentForm");

    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("patientName").value.trim();
        const email = document.getElementById("patientEmail").value.trim();
        const phone = document.getElementById("patientPhone").value.trim();
        const department = document.getElementById("department").value;
        const date = document.getElementById("preferredDate").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !department || !date) {
            alert("Please complete all required fields.");
            return;
        }

        const subject = encodeURIComponent("Appointment Enquiry - " + name);

        const body = encodeURIComponent(
            "APPOINTMENT ENQUIRY\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Department: " + department + "\n" +
            "Preferred Date: " + date + "\n\n" +
            "Additional Information:\n" + (message || "None")
        );

        const emailAddress = "westbridgehospital@protonmail.com";

        window.location.href =
            "mailto:" + emailAddress +
            "?subject=" + subject +
            "&body=" + body;

        document.getElementById("appointmentNotice").textContent =
            "Your email application should open with your enquiry. Your appointment is not confirmed until the hospital contacts you.";
    });

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subjectText = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subjectText || !message) {
            alert("Please complete all fields.");
            return;
        }

        const subject = encodeURIComponent(subjectText);

        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            message
        );

        window.location.href =
            "mailto:westbridgehospital@protonmail.com" +
            "?subject=" + subject +
            "&body=" + body;

        document.getElementById("contactNotice").textContent =
            "Your email application should open with your message.";
    });

    // BRIDGET CHAT ASSISTANT
    const chatLauncher = document.getElementById("chatLauncher");
    const chatWindow = document.getElementById("chatWindow");
    const chatClose = document.getElementById("chatClose");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    chatLauncher.addEventListener("click", function () {
        chatWindow.classList.toggle("active");
    });

    chatClose.addEventListener("click", function () {
        chatWindow.classList.remove("active");
    });

    function addChatMessage(message, type) {
        const messageElement = document.createElement("div");

        messageElement.className =
            type === "user" ? "user-message" : "bot-message";

        // textContent prevents user input from being interpreted as HTML.
        messageElement.textContent = message;

        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBridgetReply(message) {
        const text = message.toLowerCase();

        if (
            text.includes("chest pain") ||
            text.includes("can't breathe") ||
            text.includes("cannot breathe") ||
            text.includes("not breathing") ||
            text.includes("unconscious") ||
            text.includes("severe bleeding") ||
            text.includes("stroke")
        ) {
            return "This may be a medical emergency. Call 999 immediately or go to the nearest emergency department. Do not wait for an online response. I cannot assess symptoms or provide emergency treatment.";
        }

        if (text.includes("appointment") || text.includes("booking")) {
            return "You can send an appointment enquiry using the appointment form on this website. The hospital team must contact you to confirm availability.";
        }

        if (text.includes("doctor") || text.includes("team") || text.includes("staff")) {
            return "Our website currently lists Dr. Steven, Dr. Ken and Bill, as well as nursing team members Seraphine, Nancy, Oliver, Ulrich and Susan. Please contact the hospital to verify staff roles and availability.";
        }

        if (text.includes("service") || text.includes("department")) {
            return "Our website lists Cardiology, General Medicine, Surgery, Maternity Care, Paediatrics and Diagnostics. Contact the hospital to confirm which services are currently available.";
        }

        if (
            text.includes("price") ||
            text.includes("cost") ||
            text.includes("insurance")
        ) {
            return "For accurate treatment prices and insurance information, please contact westbridgehospital@protonmail.com. Pricing and insurance arrangements have not yet been verified.";
        }

        if (
            text.includes("address") ||
            text.includes("location") ||
            text.includes("where")
        ) {
            return "West Bridge Hospital is described on this website as being in West London. Its exact address has not yet been confirmed.";
        }

        if (text.includes("contact") || text.includes("email")) {
            return "You can contact the hospital by email at westbridgehospital@protonmail.com.";
        }

        if (text.includes("hello") || text.includes("hi ") || text === "hi") {
            return "Hello! Welcome to West Bridge Hospital. What information can I help you find?";
        }

        if (text.includes("thank")) {
            return "You're welcome! Thank you for visiting West Bridge Hospital.";
        }

        if (text.includes("emergency") || text.includes("urgent")) {
            return "If someone is in immediate danger or needs emergency medical attention, call 999. This chat is not monitored and cannot provide emergency assistance.";
        }

        return "Thank you for your message. I can help with general website information, services, appointment enquiries and contact details. For medical advice, please speak with a qualified healthcare professional.";
    }

    chatForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) {
            return;
        }

        addChatMessage(message, "user");

        chatInput.value = "";

        const reply = getBridgetReply(message);

        setTimeout(function () {
            addChatMessage(reply, "bot");
        }, 400);
    });

});
