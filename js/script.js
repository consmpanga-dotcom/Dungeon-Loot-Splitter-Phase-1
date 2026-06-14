// Array to store loot objects
let lootArray = [];

// Add Loot Function
function addLoot() {

    let name = document.getElementById("lootName").value;
    let value = document.getElementById("lootValue").value;

    let error = document.getElementById("lootError");

    error.textContent = "";

    // Validation
    if (name === "") {
        error.textContent = "Loot name cannot be empty.";
        return;
    }

    if (value === "" || isNaN(value)) {
        error.textContent = "Loot value must be a number.";
        return;
    }

    value = parseFloat(value);

    if (value < 0) {
        error.textContent = "Loot value cannot be negative.";
        return;
    }

    // Store object in array
    lootArray.push({
        name: name,
        value: value
    });

    // Clear inputs
    document.getElementById("lootName").value = "";
    document.getElementById("lootValue").value = "";

    renderLoot();
}

// Render Loot List + Total
function renderLoot() {

    let list = document.getElementById("lootList");
    let totalDisplay = document.getElementById("totalLoot");

    list.innerHTML = "";

    let total = 0;

    // Loop through array
    for (let i = 0; i < lootArray.length; i++) {

        let li = document.createElement("li");
        li.textContent = lootArray[i].name + " - $" + lootArray[i].value.toFixed(2);

        list.appendChild(li);

        total += lootArray[i].value;
    }

    totalDisplay.textContent = total.toFixed(2);
}

// Split Loot Function
function splitLoot() {

    let partySize = document.getElementById("partySize").value;
    let error = document.getElementById("partyError");
    let splitError = document.getElementById("splitError");

    error.textContent = "";
    splitError.textContent = "";

    partySize = parseInt(partySize);

    // Validation
    if (isNaN(partySize) || partySize < 1) {
        error.textContent = "Party size must be at least 1.";
        return;
    }

    if (lootArray.length === 0) {
        splitError.textContent = "No loot available to split.";
        return;
    }

    // Calculate total
    let total = 0;

    for (let i = 0; i < lootArray.length; i++) {
        total += lootArray[i].value;
    }

    let perMember = total / partySize;

    // Display results
    document.getElementById("finalTotal").textContent = total.toFixed(2);
    document.getElementById("perMember").textContent = perMember.toFixed(2);
}