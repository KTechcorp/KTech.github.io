
const partyButton = document.getElementById("partyButton");

if (partyButton) {
    partyButton.addEventListener("click", () => {
        document.body.classList.toggle("party-mode");

        partyButton.textContent =
            document.body.classList.contains("party-mode")
                ? "🛑 STOP PARTY"
                : "🪩 ACTIVATE PARTY";
    });
}

function spawnShrimp() {
    const shrimp = document.createElement("span");

    shrimp.className = "floating";
    shrimp.textContent = "🦐";
    shrimp.style.left = Math.random() * 100 + "vw";
    shrimp.style.fontSize = (20 + Math.random() * 25) + "px";
    shrimp.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(shrimp);

    setTimeout(() => shrimp.remove(), 10000);
}

setInterval(spawnShrimp, 900);

document.querySelectorAll("form[data-demo]").forEach(form => {
    form.addEventListener("submit", event => {
        event.preventDefault();

        const message = form.querySelector(".message");
        message.textContent =
            "🦐 Shrimp received your request! This is a demo form.";
    });
});
