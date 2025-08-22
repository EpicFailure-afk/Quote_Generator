const quotes = [
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", author: "Albert Einstein" },
  { text: "So many books, so little time.", author: "Frank Zappa" },
  { text: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" }
];

const colors = ["#6c5ce7", "#e17055", "#00b894", "#0984e3", "#d63031", "#fd79a8"];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const copyBtn = document.getElementById("copy");

let lastIndex = -1;

function getRandomQuote() {
  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === lastIndex);
  lastIndex = index;
  return quotes[index];
}

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

function showQuote() {
  const { text, author } = getRandomQuote();
  const color = getRandomColor();

  quoteElement.style.opacity = 0;
  authorElement.style.opacity = 0;

  setTimeout(() => {
    quoteElement.textContent = `"${text}"`;
    authorElement.textContent = `– ${author}`;
    document.body.style.background = color;
    quoteElement.style.opacity = 1;
    authorElement.style.opacity = 1;
  }, 300);
}

newQuoteBtn.addEventListener("click", showQuote);

copyBtn.addEventListener("click", () => {
  const textToCopy = `${quoteElement.textContent} ${authorElement.textContent}`;
  navigator.clipboard.writeText(textToCopy);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
});
