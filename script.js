const fromCurrency = document.querySelector("#from-currency");
const toCurrency = document.querySelector("#to-currency");
const result = document.querySelector("#result");
const btn = document.querySelector("#convert");

const fromFlag = document.querySelector("#from-flag");
const toFlag = document.querySelector("#to-flag");


// Populate dropdown

for (let code in countryList) {

    let option1 = document.createElement("option");
    option1.value = code;
    option1.innerText = code;
    fromCurrency.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = code;
    option2.innerText = code;
    toCurrency.appendChild(option2);
}

fromCurrency.value = "USD";
toCurrency.value = "INR";

// Update flag

function updateFlag(currency, img) {

    let countryCode = countryList[currency];

    img.src = `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`;

}

updateFlag(fromCurrency.value, fromFlag);
updateFlag(toCurrency.value, toFlag);

// change flag on dropdown change

fromCurrency.addEventListener("change", () => {
    updateFlag(fromCurrency.value, fromFlag);
});

toCurrency.addEventListener("change", () => {
    updateFlag(toCurrency.value, toFlag);
});


// Convert currency

btn.addEventListener("click", async () => {
    let amount = document.querySelector("#amount").value;

    if (amount === "" || amount <= 0) {
        amount = 1;
    }

    const url = `https://open.er-api.com/v6/latest/${fromCurrency.value}`;

    let response = await fetch(url);

    let data = await response.json();

    let rate = data.rates[toCurrency.value];

    let finalAmount = (amount * rate).toFixed(2);

    result.innerText = `${amount} ${fromCurrency.value} = ${finalAmount} ${toCurrency.value}`;
});

const swapBtn = document.querySelector("#swap");

swapBtn.addEventListener("click", () => {
    let temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    updateFlag(fromCurrency.value, fromFlag);
    updateFlag(toCurrency.value, toFlag);
});
