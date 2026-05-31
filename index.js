const currencyFirst = document.getElementById("currency-first");
const currencySecond = document.getElementById("currency-second");
const priceFirst = document.getElementById("price-first");
const priceSecond = document.getElementById("price-second");
const exchangeRate = document.getElementById("exchange-rate");

const updatePriceRate = () => {
    fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${currencyFirst.value}`)
    .then((res) => res.json())
    .then((data) => {
        const rate = data.conversion_rates[currencySecond.value];
        exchangeRate.innerText = `1 ${currencyFirst.value} = ${rate + " " + currencySecond.value}`;

        priceSecond.value = (priceFirst.value * rate).toFixed(2);
    })
    .catch((error) => {
        console.error(error);
        exchangeRate.innerText = "Error loading rates.";
    });
};

updatePriceRate();

currencyFirst.addEventListener("change", updatePriceRate);
currencySecond.addEventListener("change", updatePriceRate);
priceFirst.addEventListener("input", updatePriceRate);