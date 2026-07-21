const pairInput = document.getElementById("pairInput");
const addButton = document.getElementById("addButton");
const pairList = document.getElementById("pairList");
const sortNameButton = document.getElementById("sortNameButton");
const sortValueButton = document.getElementById("sortValueButton");
const deleteButton = document.getElementById("deleteButton");
const errorMessage = document.getElementById("errorMessage");

let pairs = [];

function renderPairs() {
    pairList.innerText = "";

    pairs.forEach((pair) => {
        const option = document.createElement("option");
        option.value = pair.name;
        option.textContent = `${pair.name}=${pair.value}`;

        pairList.appendChild(option);
    })
}

addButton.addEventListener("click", () => {
    const inputValue = pairInput.value.trim();

    const regex = /^([A-Za-z0-9]+)\s*=\s*([A-Za-z0-9]+)$/;

    const match = inputValue.match(regex);

    if (!match) {
        errorMessage.textContent = "Incorrect format. Use Name=Value";
        return;
    }

    errorMessage.textContent = "";

    const name = match[1];
    const value = match[2];

    pairs.push({
        name,value
    });

    renderPairs();

    pairInput.value = "";
});
sortNameButton.addEventListener("click", () => {
    pairs.sort((a, b) => a.name.localeCompare(b.name));
    renderPairs();
});

sortValueButton.addEventListener("click", () => {
    pairs.sort((a,b) => a.value.localeCompare((b.value)));
    renderPairs();
})

deleteButton.addEventListener("click", () => {
    const selectedOptions = Array.from(pairList.selectedOptions);

    const selectedValues = selectedOptions.map(option => option.textContent);
    pairs = pairs.filter(pair => {
        return !selectedValues.includes(`${pair.name}=${pair.value}`);
    })
    renderPairs();
})