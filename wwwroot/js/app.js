// ELEMENT REFERENCES
const leftDoor = document.querySelector('.door.left');
const rightDoor = document.querySelector('.door.right');
const oButton = document.getElementById("oButton");
const gaugeContainer = document.getElementById('gaugeContainer');
const gaugeProgress = document.getElementById('gaugeProgress');
const gaugeText = document.getElementById('gaugeText');
const statusLabel = document.getElementById("statusLabel");

// When O button is clicked
oButton.addEventListener("click", () => {

    // After doors slide open
    setTimeout(() => {
        document.getElementById("leftPanel").style.opacity = "1";
        document.getElementById("rightPanel").style.opacity = "1";
        document.getElementById("leftPanel").style.pointerEvents = "auto";
        document.getElementById("rightPanel").style.pointerEvents = "auto";
    }, 1500); // Sync with door open animation duration

});

// DOOR + GAUGE ACTIVATION
oButton.addEventListener('click', () => {

    // Disable button after 1 click
    oButton.style.pointerEvents = 'none';

    // Fade out button
    gsap.to(oButton, { opacity: 0, duration: 0.6 });

    // Open doors smoothly
    gsap.to(leftDoor, { x: "-100%", duration: 1.5, ease: "power4.out" });
    gsap.to(rightDoor, { x: "100%", duration: 1.5, ease: "power4.out", onComplete: showGauge });
});

// AFTER DOORS OPEN
function showGauge() {

    // Show gauge
    gaugeContainer.style.display = "block";
    gsap.from(gaugeContainer, { opacity: 0, scale: 0.7, duration: 1, ease: "back.out" });

    // Initial animation from 0 to 100
    let integrity = { value: 0 };
    gsap.to(integrity, {
        value: 100,
        duration: 2.5,
        ease: "power2.out",
        onUpdate: () => updateGaugeDisplay(integrity.value),
        onComplete: startFluctuations
    });
}

// UPDATE GAUGE DISPLAY
function updateGaugeDisplay(value) {
    const circumference = 565;
    const offset = circumference - (value / 100) * circumference;
    gaugeProgress.style.strokeDashoffset = offset;
    gaugeText.innerText = `${Math.round(value)}%`;

    gaugeContainer.classList.remove("gauge-stable", "gauge-warning", "gauge-critical");

    if (value >= 80) gaugeContainer.classList.add("gauge-stable");
    else if (value >= 50) gaugeContainer.classList.add("gauge-warning");
    else gaugeContainer.classList.add("gauge-critical");

}

// RANDOM SHIELD FLUCTUATIONS
function startFluctuations() {
    setInterval(() => {
        const min = 70;
        const max = 100;
        const randomValue = Math.floor(Math.random() * (max - min + 1) + min);

        gsap.to({ val: 100 }, {
            val: randomValue,
            duration: 1.5,
            onUpdate: function () {
                updateGaugeDisplay(this.targets()[0].val);
            }
        });

        // Update Status Label based on fluctuation
        if (randomValue >= 80) statusLabel.innerText = "SHIELD STABLE";
        else if (randomValue >= 50) statusLabel.innerText = "FIELD FLUCTUATION";
        else statusLabel.innerText = "CRITICAL BREACH DETECTED";

    }, 3000);
}