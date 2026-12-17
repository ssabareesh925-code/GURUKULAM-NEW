
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

const wisdom = [
  {
    couplet: "அகர முதல எழுத்தெல்லாம் ஆதி\nபகவன் முதற்றே உலகு.",
    meaning: "எழுத்துகளுக்கு அகரம் முதன்மையானது; உலகிற்கு இறைவன் முதன்மையானவன்.",
    author: "திருவள்ளுவர் · திருக்குறள் 1"
  },
  {
    couplet: "கற்க கசடறக் கற்பவை கற்றபின்\nநிற்க அதற்குத் தக.",
    meaning: "கற்க வேண்டியவற்றைத் தெளிவாகக் கற்று, கற்ற நெறியில் வாழ வேண்டும்.",
    author: "திருவள்ளுவர் · திருக்குறள் 391"
  },
  {
    couplet: "தீயினால் சுட்ட புண் உள்ளாறும் ஆறாதே\nநாவினால் சுட்ட வடு.",
    meaning: "நெருப்பால் ஏற்பட்ட காயம் ஆறலாம்; ஆனால் கடுஞ்சொல் ஏற்படுத்திய மனக்காயம் எளிதில் ஆறாது.",
    author: "திருவள்ளுவர் · திருக்குறள் 129"
  },
  {
    couplet: "அன்பிற்கும் உண்டோ அடைக்குந்தாழ் ஆர்வலர்\nபுன்கணீர் பூசல் தரும்.",
    meaning: "அன்பை மறைத்துவைக்க முடியாது; அன்புடையோரின் உணர்வுகள் அதை வெளிப்படுத்திவிடும்.",
    author: "திருவள்ளுவர் · திருக்குறள் 71"
  }
];

let quoteIndex = 0;

document.getElementById("nextQuote").addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % wisdom.length;
  const quote = wisdom[quoteIndex];

  document.getElementById("dailyQuote").textContent = quote.couplet;
  document.getElementById("quoteMeaning").textContent = quote.meaning;
  document.querySelector(".quote-author").textContent = "— " + quote.author;
});
