const experiences = [
    {
        title: "UI Designer",
        company: "Projek Website Belajar",
        year: "2025 - Sekarang"
    }
];

const container = document.getElementById("experience-list");

experiences.forEach(exp => {
    const div = document.createElement("div");

    div.classList.add("item");

    div.innerHTML = `
        <div>
            <h3>${exp.title}</h3>
            <p>${exp.company}</p>
        </div>
        <div class="right">
            ${exp.year}
        </div>
    `;

    container.appendChild(div);
});