


    window.onload = function() {
      var magicButton = document.getElementById("purpleGif");

      var normalButton ="resumeButton"
      var purpleGif = "./assets/star-sticker-holographic.gif";

      magicButton.addEventListener("mouseover", function () {
        magicButton.src = purpleGif;
      });

      magicButton.addEventListener("mouseout", function () {
        magicButton.src = normalButton;
      });
    };

    
    //counter
      // Get the current count from localStorage
  let count = localStorage.getItem("visitCount");

  // If no count, start from 0
  if (count === null) {
    count = 1;
  } else {
    count = parseInt(count) + 1;
  }

  // Save the updated count
  localStorage.setItem("visitCount", count);

  // Show it on the page
  document.getElementById("visit-count").innerText = count;

    fetch("visit-counter.php")
    .then(res => res.text())
    .then(count => {
      document.getElementById("global-count").innerText = count;
    });

    
    //contact form

// 1. Find the contact form
const contactForm = document.getElementById("contactForm");

// 2. Find the status message
const statusMessage = document.getElementById("statusMessage");

// 3. Find the submit button
const submitButton = document.getElementById("submitButton");

// 4. Listen for form submissions
contactForm.addEventListener("submit", async function (event) {

    // Stop the browser from refreshing the page
    event.preventDefault();

    // 5. Collect the form information
    const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    // 6. Disable the button while sending
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    statusMessage.textContent = "Sending your message...";

    try {

        // 7. Send information to the C# backend
        const response = await fetch(
            "http://localhost:5091/contact",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)
            }
        );

        // 8. Read the backend response
        const result = await response.text();

        // 9. Check whether the request succeeded
        if (!response.ok) {
            throw new Error(result || "Unable to send message.");
        }

        // 10. Display success
        statusMessage.textContent =
            "Your message was sent successfully!";

        statusMessage.style.color = "green";

        // Clear the form
        contactForm.reset();

    } catch (error) {

        // Display an error if something goes wrong
        console.error("Contact form error:", error);

        statusMessage.textContent =
            error.message || "Something went wrong. Please try again.";

        statusMessage.style.color = "red";

    } finally {

        // Re-enable the button
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";

    }

});


function toggleLiteMode() {

    // Get the body element
    const body = document.body;

    // Get the button icon
    const icon = document.getElementById("modeIcon");

    // Toggle light mode
    body.classList.toggle("light-mode");

    // Check if light mode is active
    const isLightMode = body.classList.contains("light-mode");

    // Change icon
    if (isLightMode) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    } else {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
}

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = menuToggle.querySelector("i");

// Toggle mobile menu
menuToggle.addEventListener("click", () => {

    const isOpening = mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");

    menuIcon.classList.toggle("fa-bars", !isOpening);
    menuIcon.classList.toggle("fa-xmark", isOpening);

    menuToggle.setAttribute("aria-expanded", isOpening);
    menuToggle.setAttribute(
        "aria-label",
        isOpening ? "Close navigation" : "Open navigation"
    );
});

// Close menu after clicking a link
mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");

        menuIcon.classList.replace("fa-xmark", "fa-bars");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    });
});

// Close menu when resizing to desktop
window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
        mobileMenu.classList.add("hidden");
        menuIcon.classList.replace("fa-xmark", "fa-bars");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }
});



<section id="comments" class="max-w-3xl mx-auto p-6">

    <h2 class="text-3xl font-bold text-emerald-400 mb-2">
        Community Comments
    </h2>

    <p class="text-gray-400 mb-6">
        Leave a message and connect with other visitors.
    </p>

    <form id="commentForm" class="space-y-4">

        <input
            id="commentName"
            type="text"
            placeholder="Your name"
            maxlength="50"
            required
            class="w-full p-3 rounded-lg bg-gray-900
                   border border-gray-700 text-white"
        />

        <textarea
            id="commentMessage"
            placeholder="Write a comment..."
            maxlength="1000"
            required
            class="w-full p-3 rounded-lg bg-gray-900
                   border border-gray-700 text-white"
        ></textarea>

        <button
            type="submit"
            class="bg-emerald-500 hover:bg-emerald-600
                   text-white px-6 py-3 rounded-lg"
        >
            Post Comment
        </button>

    </form>

    <div id="commentFeed" class="mt-8 space-y-4">
        /*Comments appear here */
    </div>

</section>

const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let runId = 0;                                   // bumped on every restart so the old loop stops

  async function bootUp(btn, flickers = 8) {
    const run = ++runId;
    const alive = () => run === runId;
    btn.style.setProperty('--glow', 0);              // start dead
    if (reduceMotion) { btn.style.setProperty('--glow', 1); return; }

    await sleep(400);                                // a beat of darkness first

    for (let i = 0; i < flickers; i++) {
      const progress = i / flickers;                 // 0 → 1 as we stabilize

      // lit pulse: brighter and longer the further along we are
      btn.style.setProperty('--glow', 0.35 + Math.random() * 0.4 + progress * 0.25);
      await sleep(25 + Math.random() * 60 + progress * 120);
      if (!alive()) return;

      // dropout: sometimes fully dead, sometimes just dim
      btn.style.setProperty('--glow', Math.random() < 0.5 ? 0 : 0.15);
      await sleep(40 + Math.random() * 140 * (1 - progress));
      if (!alive()) return;
    }

    btn.style.setProperty('--glow', 1);              // settle fully on
    await sleep(1200);

    // Idle loop: stay lit, then glitch briefly, forever (until a restart)
    while (alive()) {
      const dips = 1 + Math.floor(Math.random() * 3);   // 1–3 quick dips per burst
      for (let i = 0; i < dips && alive(); i++) {
        btn.style.setProperty('--glow', Math.random() < 0.4 ? 0 : 0.2 + Math.random() * 0.3);
        await sleep(30 + Math.random() * 90);
        btn.style.setProperty('--glow', 0.8 + Math.random() * 0.2);
        await sleep(30 + Math.random() * 80);
      }
      if (alive()) btn.style.setProperty('--glow', 1);
      await sleep(900 + Math.random() * 3500);          // calm stretch before the next burst
    }
  }

  const btn = document.getElementById('power');
  document.getElementById('replay').addEventListener('click', () => bootUp(btn));
  bootUp(btn);


  document.getElementById("float-btn").addEventListener("click", () => {
  document.getElementById("contact-form").scrollIntoView({ behavior: "smooth" });
});

const trigger = document.getElementById('trigger');
const popup = document.getElementById('popup');


const greetingText = document.getElementById("greeting");

function updateGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greetingText.textContent = "Good morning!";
  } else if (hour < 18) {
    greetingText.textContent = "Good afternoon!";
  } else {
    greetingText.textContent = "Good evening!";
  }
}

updateGreeting();
setInterval(updateGreeting, 60000);