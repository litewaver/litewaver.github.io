
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    const submitButton = document.getElementById("newsletterSubmit");
    const message = document.getElementById("newsletterMessage");

    newsletterForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const firstName = document.getElementById("newsletterName").value.trim();
        const email = document.getElementById("newsletterEmail").value.trim();
        const consentGiven = document.getElementById("newsletterConsent").checked;

        if (!consentGiven) {
            message.textContent = "Please provide consent before subscribing.";
            message.classList.add("error");
            return;
        }

        submitButton.disabled = true;
        submitButton.querySelector("span").textContent = "CONNECTING...";
        message.textContent = "";
        message.classList.remove("error");

        try {

            const response = await fetch(
                "https://litewaver.runasp.net/api/newsletter/subscribe",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        firstName,
                        email,
                        consentGiven
                    })
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to process subscription."
                );
            }

            message.textContent =
                result.message || "Check your inbox to confirm your subscription!";

            newsletterForm.reset();

        } catch (error) {

            console.error("Newsletter error:", error);

            message.textContent =
                error.message || "Connection failed. Please try again.";

            message.classList.add("error");

        } finally {

            submitButton.disabled = false;

            submitButton.querySelector("span").textContent =
                "INITIALIZE SUBSCRIPTION";

        }

    });

}
