const RATES = {
    USD: 86.50,
    EUR: 96.20,
    RUB: 0.97,
    TENGE: 0.18,
    yuan: 12.94
};

const somInput = document.getElementById('som-input');
const resultsBlock = document.getElementById('results-block');
const usdVal = document.getElementById('usd-val');
const eurVal = document.getElementById('eur-val');
const rubVal = document.getElementById('rub-val');
const tenVal = document.getElementById('ten-val');
const yuanVal = document.getElementById('yuan-val');

somInput.addEventListener('input', () => {
    const somValue = parseFloat(somInput.value);
    if (!somInput.value || isNaN(somValue) || somValue <= 0) {
        resultsBlock.classList.add('hidden');
        return;
    }
    resultsBlock.classList.remove('hidden');
    const usd = somValue / RATES.USD;
    const eur = somValue / RATES.EUR;
    const rub = somValue / RATES.RUB;
    const ten = somValue / RATES.TENGE;
    const yuan = somValue / RATES.yuan;

    usdVal.textContent = `${usd.toFixed(2)} $`;
    eurVal.textContent = `${eur.toFixed(2)} €`;
    rubVal.textContent = `${rub.toFixed(2)} ₽`;
    tenVal.textContent = `${ten.toFixed(2)} ₸`;
    yuanVal.textContent = `${yuan.toFixed(2)} ¥`;
});