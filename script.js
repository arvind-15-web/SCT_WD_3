const questions = [
  {
    type: "single",
    question: "Which planet is known as the Red Planet?",
    options: ["Jupiter", "Mars", "Venus", "Mercury"],
    correct: "Mars"
  },
  {
    type: "single",
    question: "What is the name of our galaxy?",
    options: ["Andromeda", "Whirlpool", "Milky Way", "Sombrero"],
    correct: "Milky Way"
  },
  {
    type: "multi",
    question: "Select the gas giants in our solar system.",
    options: ["Earth", "Jupiter", "Saturn", "Neptune"],
    correct: ["Jupiter","Saturn","Neptune"]
  },
  {
    type: "fill",
    question: "Fill in the blank: The Sun is a ___",
    correct: "star"
  },
  {
    type: "single",
    question: "Which planet has the most moons?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: "Jupiter"
  },
  {
    type: "single",
    question: "What is the nearest star to Earth (other than the Sun)?",
    options: ["Sirius", "Proxima Centauri", "Betelgeuse", "Vega"],
    correct: "Proxima Centauri"
  },
  {
    type: "fill",
    question: "Fill in the blank: A day on Earth is approximately ___ hours long.",
    correct: "24"
  },
  {
    type: "single",
    question: "Which planet has rings that are visible from Earth?",
    options: ["Mars", "Uranus", "Jupiter", "Saturn"],
    correct: "Saturn"
  },
  {
    type: "multi",
    question: "Select the dwarf planets.",
    options: ["Pluto", "Ceres", "Haumea", "Venus"],
    correct: ["Pluto","Ceres","Haumea"]
  },
  {
    type: "fill",
    question: "Fill in the blank: The largest planet in our solar system is ___",
    correct: "Jupiter"
  }
];

let index = 0;
let score = 0;

const questionBox = document.getElementById("question-box");
const resultBox = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  resultBox.innerHTML="";
  const q = questions[index];
  questionBox.innerHTML="";
  
  const qEl = document.createElement("div");
  qEl.classList.add("question");
  qEl.innerText = q.question;
  questionBox.appendChild(qEl);
  
  if(q.type === "single"){
    const opts = document.createElement("div");
    opts.classList.add("options");
    
    q.options.forEach(opt=>{
      const div = document.createElement("div");
      div.classList.add("opt");
      div.innerText=opt;
      div.onclick = ()=> {
        if(opt === q.correct) score++;
        next();
      };
      opts.appendChild(div);
    });

    questionBox.appendChild(opts);
  }
  
  else if(q.type === "multi"){
    const opts = document.createElement("div");
    opts.classList.add("options");
    
    q.options.forEach(opt=>{
      const lbl = document.createElement("label");
      lbl.classList.add("opt");
      lbl.innerHTML=`
        <input type="checkbox" value="${opt}"> ${opt}
      `;
      opts.appendChild(lbl);
    });
    
    questionBox.appendChild(opts);
  }
  
  else if(q.type === "fill"){
    const input = document.createElement("input");
    input.type="text";
    input.placeholder="Enter your answer";
    input.id="fillAns";
    questionBox.appendChild(input);
  }
}

function next(){
  index++;
  if(index<questions.length){
    loadQuestion();
  }else{
    finish();
  }
}

nextBtn.onclick = ()=>{
  const q = questions[index];

  if(q.type === "multi"){
    const selected = [...document.querySelectorAll("input[type='checkbox']:checked")].map(x=>x.value);
    if(JSON.stringify(selected.sort()) === JSON.stringify(q.correct.sort())) score++;
  }

  if(q.type === "fill"){
    const ans = document.getElementById("fillAns").value.trim();
    if(ans.toLowerCase() === q.correct.toLowerCase()) score++;
  }

  next();
};

function finish(){
  questionBox.innerHTML="";
  nextBtn.style.display="none";
  resultBox.innerHTML = `⭐ Final Score: ${score}/${questions.length} ⭐`;
}

loadQuestion();
