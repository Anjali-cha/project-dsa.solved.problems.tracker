let problems = JSON.parse(localStorage.getItem("problems")) || [];

function render() {
    const list = document.getElementById("list");
    const count = document.getElementById("count");

    list.innerHTML = "";
    let solvedCount = 0;

    problems.forEach((p, index) => {
        if (p.solved) solvedCount++;

        const li = document.createElement("li");
        li.className = p.solved ? "solved" : "";

        li.innerHTML = `
            <span>${p.name} (${p.topic})</span>
            <div>
                <button onclick="toggleSolved(${index})">
                    ${p.solved ? "↩ Undo" : "✔ Solved"}
                </button>
                <button onclick="removeProblem(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });

    count.innerText = solvedCount;
    localStorage.setItem("problems", JSON.stringify(problems));
}

function addProblem() {
    const name = document.getElementById("problem").value.trim();
    const topic = document.getElementById("topic").value.trim();

    if (!name || !topic) return;

    problems.push({
        name: name,
        topic: topic,
        solved: false
    });

    document.getElementById("problem").value = "";
    document.getElementById("topic").value = "";

    render();
}

function toggleSolved(index) {
    problems[index].solved = !problems[index].solved;
    render();
}

function removeProblem(index) {
    problems.splice(index, 1);
    render();
}

render();
