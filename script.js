const questions = [
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Tabular Main Line"], a: 0 },
    { q: "Which CSS property changes text color?", options: ["font-style", "color", "background-color", "text-fill"], a: 1 },
    { q: "Inside which HTML element do we put JavaScript?", options: ["<js>", "<javascript>", "<script>", "<link>"], a: 2 },
    { q: "Which tag is used for a large heading?", options: ["<h6>", "<head>", "<heading>", "<h1>"], a: 3 },
    { q: "How do you make text bold in CSS?", options: ["font-weight: bold", "text-style: bold", "font: bold"], a: 0 },
    { q: "Which HTML attribute is used to define inline styles?", options: ["class", "styles", "style", "font"], a: 2 },
    { q: "What is the correct way to write a JS array?", options: ["var colors = 'red', 'blue'", "var colors = ['red', 'blue']", "var colors = (1:'red')"], a: 1 },
    { q: "Which CSS property controls the text size?", options: ["text-style", "font-size", "text-size", "font-style"], a: 1 },
    { q: "How do you add a background color in CSS?", options: ["color: yellow", "bg-color: yellow", "background-color: yellow"], a: 2 },
    { q: "Which event occurs when a user clicks on an HTML element?", options: ["onmouseclick", "onchange", "onclick", "onmouseover"], a: 2 },
    { q: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()"], a: 0 },
    { q: "How do you call a function named 'myFunction'?", options: ["call myFunction()", "myFunction()", "call function myFunction()"], a: 1 },
    { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Colorful Style Sheets", "Creative Style Sheets"], a: 0 },
    { q: "Which HTML tag is used to define an internal style sheet?", options: ["<css>", "<script>", "<style>"], a: 2 },
    { q: "Which character is used to indicate an end tag?", options: ["*", "<", "/", "^"], a: 2 },
    { q: "Which property is used to change the left margin of an element?", options: ["padding-left", "margin-left", "indent"], a: 1 },
    { q: "How do you select an element with id 'demo' in CSS?", options: [".demo", "demo", "#demo", "*demo"], a: 2 },
    { q: "How do you select elements with class name 'test' in CSS?", options: ["#test", ".test", "test", "*test"], a: 1 },
    { q: "Is JavaScript the same as Java?", options: ["Yes", "No"], a: 1 },
    { q: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World')", "alert('Hello World')", "console.log('Hello World')"], a: 1 }
    { q: "Which property is used to change the font of an element?", options: ["font-style", "font-weight", "font-family"], a: 2 },
    { q: "How do you make a list that lists the items with numbers?", options: ["<ul>", "<ol>", "<list>", "<dl>"], a: 1 },
    { q: "What is the correct HTML for making a checkbox?", options: ["<check>", "<input type='checkbox'>", "<checkbox>", "<input type='check'>"], a: 1 },
    { q: "What is the correct HTML for making a text input field?", options: ["<input type='textfield'>", "<textinput>", "<input type='text'>"], a: 2 },
    { q: "Which HTML element is used to specify a footer for a document?", options: ["<bottom>", "<footer>", "<section>"], a: 1 },
    { q: "In CSS, how do you make the text italic?", options: ["font-style: italic", "text-decoration: italic", "font: italic"], a: 0 },
    { q: "Which attribute is used to provide an image as a link?", options: ["src", "href", "alt"], a: 1 },
    { q: "What is the default value of the position property in CSS?", options: ["relative", "fixed", "absolute", "static"], a: 3 },
    { q: "How do you display hyperlinks without an underline?", options: ["text-decoration: none", "decoration: no-underline", "text-style: no-underline"], a: 0 },
    { q: "Which CSS property is used to create space between the element's border and inner content?", options: ["margin", "spacing", "padding"], a: 2 },
    { q: "How do you insert a comment in an HTML file?", options: ["// this is a comment", "/* this is a comment */", ""], a: 2 },
    { q: "Which operator is used to assign a value to a variable in JS?", options: ["*", "-", "=", "x"], a: 2 },
    { q: "How do you write an IF statement in JavaScript?", options: ["if i = 5 then", "if (i == 5)", "if i == 5 then"], a: 1 },
    { q: "How does a WHILE loop start?", options: ["while i = 1 to 10", "while (i <= 10)", "while (i <= 10; i++)"], a: 1 },
    { q: "How can you add a comment in a JavaScript?", options: ["' comment", "", "// comment"], a: 2 },
    { q: "What is the correct way to write a JavaScript array?", options: ["var colors = 1 = ('red'), 2 = ('blue')", "var colors = ['red', 'blue']", "var colors = 'red', 'blue'"], a: 1 },
    { q: "How do you round the number 7.25 to the nearest integer?", options: ["Math.rnd(7.25)", "round(7.25)", "Math.round(7.25)"], a: 2 },
    { q: "Which CSS property is used to change the left margin of an element?", options: ["padding-left", "margin-left", "indent"], a: 1 },
    { q: "Which HTML element defines navigation links?", options: ["<nav>", "<navigate>", "<bar>"], a: 0 },
    { q: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color"], a: 2 },
    { q: "How do you make a list with bullet points?", options: ["<ol>", "<ul>", "<list>"], a: 1 },
    { q: "Which HTML element is used to display a scalar measurement within a range?", options: ["<range>", "<measure>", "<meter>"], a: 2 },
    { q: "What is the correct HTML for inserting a background image?", options: ["<body bg='img.jpg'>", "<body style='background-image:url(img.jpg)'>", "<background img='img.jpg'>"], a: 1 },
    { q: "How do you group selectors in CSS?", options: ["Separate each selector with a plus sign", "Separate each selector with a comma", "Separate each selector with a space"], a: 1 },
    { q: "What is the correct CSS syntax?", options: ["body {color: black;}", "{body:color=black;}", "body:color=black;"], a: 0 },
    { q: "How do you select an element with id 'header'?", options: [".header", "header", "#header"], a: 2 },
    { q: "Which HTML tag is used to define an image?", options: ["<img>", "<image>", "<pic>"], a: 0 },
    { q: "What is the correct HTML for inserting a line break?", options: ["<lb>", "<break>", "<br>"], a: 2 },
    { q: "Which CSS property controls the order of flexible items?", options: ["order", "flex-order", "z-index"], a: 0 },
    { q: "What is the use of the Alt attribute in images?", options: ["Alternative text for screen readers", "To change image size", "To make image colorful"], a: 0 },
    { q: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?", options: ["title", "src", "alt", "longdesc"], a: 2 },
    { q: "Which doctype is correct for HTML5?", options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE HTML PUBLIC>"], a: 0 },
    { q: "What is the correct CSS property for making rounded corners?", options: ["border-radius", "corner-style", "border-round"], a: 0 },
    { q: "Which JS method is used to write on the browser's console?", options: ["console.print()", "console.log()", "console.write()"], a: 1 },
    { q: "What is the correct way to start a FOR loop?", options: ["for (i = 0; i <= 5)", "for (i = 0; i <= 5; i++)", "for i = 1 to 5"], a: 1 },
    { q: "Which property is used to change the stack order of an element?", options: ["z-index", "stack", "order"], a: 0 },
    { q: "Which HTML element is used to specify a header for a document or section?", options: ["<head>", "<top>", "<header>"], a: 2 },
    { q: "Which property is used to align text?", options: ["text-align", "align-text", "font-align"], a: 0 },
    { q: "How do you declare a JavaScript variable?", options: ["v carName;", "var carName;", "variable carName;"], a: 1 },
    { q: "Which tag is used to define a table row?", options: ["<td>", "<tr>", "<th>"], a: 1 }
];
];

let currentQ = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);
let time = 3600; // 1 hour in seconds

function updateTimer() {
    let mins = Math.floor(time / 60);
    let secs = time % 60;
    document.getElementById('timer').innerHTML = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    if (time <= 0) showResults();
    time--;
}
setInterval(updateTimer, 1000);

function loadQ() {
    const qData = questions[currentQ];
    document.getElementById('q-count').innerText = `Question ${currentQ + 1} of ${questions.length}`;
    document.getElementById('question-text').innerText = qData.q;
    const list = document.getElementById('options-list');
    list.innerHTML = "";

    qData.options.forEach((opt, i) => {
        const div = document.createElement('div');
        div.innerText = opt;
        div.className = 'option' + (userAnswers[currentQ] === i ? ' selected' : '');
        div.onclick = () => { userAnswers[currentQ] = i; loadQ(); };
        list.appendChild(div);
    });

    document.getElementById('prev-btn').disabled = currentQ === 0;
    document.getElementById('next-btn').style.display = currentQ === questions.length - 1 ? 'none' : 'block';
    document.getElementById('submit-btn').style.display = currentQ === questions.length - 1 ? 'block' : 'none';
}

function goNext() { if (currentQ < questions.length - 1) { currentQ++; loadQ(); } }
function goBack() { if (currentQ > 0) { currentQ--; loadQ(); } }

function showResults() {
    score = userAnswers.reduce((total, ans, i) => total + (ans === questions[i].a ? 1 : 0), 0);
    document.getElementById('exam-container').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    document.getElementById('final-score').innerText = `Your Score: ${score} / ${questions.length}`;
}

loadQ();