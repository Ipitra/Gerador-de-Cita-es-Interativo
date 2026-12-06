import {quotes} from './quotes.js';


const quoteText = document.querySelector('#quote-text');
const newQuoteButton = document.querySelector('#new-quote-button');


newQuoteButton.addEventListener('click', async function(){
    Toastify({
        text: "Buscando uma nova citação...",
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)"
        }
    }).showToast();

    await mostrar();

});


function fetchQuoteRandom(){
    return new Promise((resolve)=>{
        let tamanho = quotes.length;
        let aleatorio = Math.random();
        let num = Math.floor(aleatorio*tamanho);
        setTimeout(()=>{
            resolve(quotes[num])
        }, 1500);
    });
};

async function mostrar(){
    const citacao = await fetchQuoteRandom();
    quoteText.textContent = citacao;

    gsap.from('#quote-text', {
        duration: 1,
        opacity: 0,
        y: 20
    });
};
