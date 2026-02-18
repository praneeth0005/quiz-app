const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

let questions = [
    {
        id: 1,
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Lisbon"],
        answer: "Paris"
    },
    {
        id: 2,
        question: "Which language is used for web apps?",
        options: ["PHP", "Python", "JavaScript", "All of the above"],
        answer: "All of the above"
    }
];

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/create', (req, res) => {
    res.render('create');
});

app.post('/create', (req, res) => {
    const { question, optionA, optionB, optionC, optionD, answer } = req.body;
    const newQuestion = {
        id: questions.length + 1,
        question,
        options: [optionA, optionB, optionC, optionD],
        answer
    };
    questions.push(newQuestion);
    res.redirect('/');
});

app.get('/quiz', (req, res) => {
    try {
        console.log('Rendering quiz with questions:', questions);
        res.render('quiz', { questions });
    } catch (error) {
        console.error('Error rendering quiz:', error);
        res.status(500).send(error.toString());
    }
});

app.post('/submit', (req, res) => {
    let score = 0;
    const userAnswers = req.body;

    questions.forEach(q => {
        if (userAnswers[`q${q.id}`] === q.answer) {
            score++;
        }
    });

    res.render('result', { score, total: questions.length });
});

app.get('/api/questions', (req, res) => {
    res.json(questions);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
