let quote = document.querySelector('.quote');
let author = document.querySelector('.author');
const btn = document.querySelector('.button button:nth-child(1)');
const share = document.querySelector('.button button:nth-child(2)');

const getQuotes = (data) => {
    quote.innerText = `“${data.quote}”`;
    author.innerText = `~${data.author}`;
}

const shareTweet = () => {
    window.open("https://twitter.com/intent/tweet?text=" + quote.innerText + " " + author.innerText, "Share Tweet", "width=auto, height=auto" );
}

const generateQuotesData = async () => {
    const URL = 'https://random-quotes-freeapi.vercel.app/api/random';
    let response = await fetch(URL);
    let data = await response.json();
    getQuotes(data);
}

generateQuotesData();
btn.addEventListener('click', generateQuotesData);

share.addEventListener('click', shareTweet);