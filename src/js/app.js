const btcPrice = document.querySelector('.btcPrice');
const ethPrice = document.querySelector('.ethPrice');
const solPrice = document.querySelector('.solPrice');
const bnbPrice = document.querySelector('.bnbPrice');


const showPriceUpdate = (values)=> {
    btcPrice.innerText = `BTC: $${values['BTC']}`;
    ethPrice.innerText = `ETH: $${values['ETH']}`;
    solPrice.innerText = `SOL: $${values['SOL']}`;
    bnbPrice.innerText = `BNB: $${values['BNB']}`;
}


const fetchCryptoPrices = async(sym, retries = 10)=> {
    const url = `https://api.binance.com/api/v3/ticker/price?symbol=${sym}USDT`;
    for (let i=0; i<retries; ++i) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                const data = await response.json();
                return data;
            }
        } catch (err) {
            alert('Something went wrong! Refresh.')
        }
    }
    alert('Something went wrong! Please try again.');
};

let intervalId = null;
let isRunning = false;

const priceUpdater = async()=> {
    const currency = ['BTC', 'ETH', 'SOL', 'BNB'];

    const normalized = {};
    try {
        for (const sym of currency) {
            const raw = await fetchCryptoPrices(sym);
            normalized[sym] = parseFloat(raw.price);
        }
        showPriceUpdate(normalized);
    } catch (err) {
        alert(`Something went wrong\n${err}`);
    }
};

const startButton = document.querySelector('.start');
const stopButton = document.querySelector('.stop');


startButton.addEventListener('click', ()=> {
    if (!isRunning) {
        isRunning = true;
        startButton.disabled = true
        stopButton.disabled = false

        priceUpdater();

        intervalId = setInterval(priceUpdater,1500);
    }
});

stopButton.addEventListener('click', ()=> {
    if (isRunning) {
        isRunning = false;
        clearInterval(intervalId);
        intervalId = null;
        startButton.disabled = false
        stopButton.disabled = true
    }
});

stopButton.disabled = 'true';
