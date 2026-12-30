const quotes = [
  "Shaping the future yourself is the surest way to know what it holds.",
  "Endurance through both wins and setbacks is what truly matters.",
  "Passion for your craft leads to your best output.",
  "Stay in constant motion, just like time itself.",
  "Consistent forward progress beats speed every time.",
  "You have to actively build your own chances for success.",
  "Chances you never try for automatically become missed ones.",
  "Every hard situation hides a potential advantage.",
  "Internal character outweighs both the past and the future.",
  "Greater effort makes the eventual reward feel even better.",
  "True achievement is measured by the positive impact you have on others.",
  "Set ambitious goals and embrace the risk of falling short.",
  "Don't let past events consume your present energy.",
  "Confidence in your aspirations shapes what lies ahead.",
  "Challenges look unbeatable right up until the moment you overcome them."
];


const button = document.querySelector('button');

const quote = document.querySelector('h1');
button.addEventListener('click' , ()=>{
    const index = Math.floor(Math.random()*15);
   
    quote.textContent = quotes[index];
})

