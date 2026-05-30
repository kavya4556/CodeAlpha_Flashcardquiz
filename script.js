const questions = [
"Capital of India?",
"What is Java?",
"2 + 2 ?",
"HTML stands for?",
"CSS is used for?",
"Who invented Java?",
"What is the capital of Telangana?",
"Which tag creates a hyperlink?",
"What does CSS stand for?",
"What is JavaScript used for?"
];

const answers = [
"New Delhi",
"Programming Language",
"4",
"Hyper Text Markup Language",
"Styling Web Pages",
"James Gosling",
"Hyderabad",
"<a>",
"Cascading Style Sheets",
"Making Web Pages Interactive"
];

let current = 0;

document.getElementById("question").innerHTML =
questions[current];

function showAnswer(){
    document.getElementById("answer").innerHTML =
    answers[current];
}

function nextCard(){

    current++;

    if(current >= questions.length){
        current = 0;
    }

    document.getElementById("question").innerHTML =
    questions[current];

    document.getElementById("answer").innerHTML =
    "Click Show Answer";
}

function previousCard(){

    current--;

    if(current < 0){
        current = questions.length - 1;
    }

    document.getElementById("question").innerHTML =
    questions[current];

    document.getElementById("answer").innerHTML =
    "Click Show Answer";
}