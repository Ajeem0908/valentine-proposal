const openBtn = document.getElementById("openBtn");
const story = document.getElementById("story");
const quote = document.getElementById("quote");
const img = document.getElementById("storyImg");
const caption = document.getElementById("caption");
const nextBtn = document.getElementById("nextBtn");

const proposal = document.getElementById("proposal");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const gallery = document.getElementById("gallery");

let step = 0;

const steps = [
  {
    quote: "Every love story is beautiful… but ours is my favorite ❤️",
    img: "",
    caption: ""
  },
  {
    quote: "",
    img: "20250831_150032.jpg",
    caption: "This was the moment I knew you were special 💕"
  },
  {
    quote: "",
    img: "20260107_155234.jpg",
    caption: "With you, every day feels like home 🏡"
  },
  {
    quote: "",
    img: "IMG-20250121-WA0010.jpg",
    caption: "I want a lifetime of memories with you ✨"
  }
];

openBtn.onclick = () => {
  openBtn.style.display = "none";
  story.classList.remove("hidden");
  showStep();
};

nextBtn.onclick = () => {
  step++;
  showStep();
};

function showStep() {
  if (step < steps.length) {
    quote.innerText = steps[step].quote;
    caption.innerText = steps[step].caption;

    if (steps[step].img) {
      img.src = steps[step].img;
      img.classList.remove("hidden");
    } else {
      img.classList.add("hidden");
    }
  } else {
    nextBtn.style.display = "none";
    proposal.classList.remove("hidden");
  }
}

yesBtn.onclick = () => {
  gallery.classList.remove("hidden");
  yesBtn.innerText = "I Love You ❤️";
};

noBtn.onmouseover = () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
};
