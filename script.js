// Проверка теста
function checkQuiz() {
    let score = 0;

    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');

    if (!q1 || !q2) {
        alert("Ответьте на все вопросы!");
        return;
    }

    if (q1.value === "2") score++; // Париж
    if (q2.value === "2") score++; // 4

    document.getElementById("result").innerText = "Вы набрали " + score + " из 2";
}

// Контактная форма (только локально)
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;

    document.getElementById("contactResult").innerText = 
        `Спасибо, ${name}! Мы получили ваше сообщение.`;
    this.reset();
});
function checkQuiz() {
    const answers = {
        q1: "H",
        q2: "18",
        q3: "CO2",
        q4: "H2SO4",
        q5: "NaOH",
        q6: "Железо",
        q7: "CO2",
        q8: "Ионная",
        q9: "Азот",
        q10: "7"
    };

    let score = 0;

    for (let i = 1; i <= 10; i++) {
        const q = document.querySelector(`input[name="q${i}"]:checked`);
        if (!q) {
            alert("Ответьте на все вопросы!");
            return;
        }

        if (q.value === answers[`q${i}`]) {
            q.parentElement.style.color = "green";
            score++;
        } else {
            q.parentElement.style.color = "red";
        }
    }

    document.getElementById("result").innerText = `Вы набрали ${score} из 10`;
}
