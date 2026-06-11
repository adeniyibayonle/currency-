function convertcurrency(){
    console.log('converting...');
    const amount= parseFloat(document.getElementById('amount').value);
    const fromcurrency = document.getElementById('fromcurrency').value;
    const tocurrency = document.getElementById('tocurrency').value;
// define exchange rate
const exchangeRates={
    USD:{
        EUR:0.85,
        GBP:0.72,
        NGN:1500.0,
    },
    EUR:{
        USD: 1.18,
        GBP:0.86,
        NGN: 482.28,
    },
    GBP:{
        USD: 1.39,
        EUR:1.16,
        NGN:567.34,
    },
    NGN:{
        USD:0.0024,
        EUR:0.0021,
        GBP:0.0018,
    },
};
// Check if the seleted currencies are valid
if(
    isNaN(amount)||
    !exchangeRates[fromcurrency]||
    !exchangeRates[fromcurrency][tocurrency]
){
    alert('invalid input or currencies');
    return;
}
// perform the conversion
const result = amount* exchangeRates[fromcurrency][tocurrency];
// display the result
const resultElement = document.getElementById('result');
resultElement.textContent = `${amount} ${fromcurrency} is equal
 to ${result.toFixed(2)}${tocurrency}`;
}
