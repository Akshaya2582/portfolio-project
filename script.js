let uploadedImage = "";

document.getElementById("photoUpload").addEventListener("change", function() {
    const reader = new FileReader();
    reader.onload = function() {
        uploadedImage = reader.result;
    };
    reader.readAsDataURL(this.files[0]);
});


function generatePortfolio() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let about = document.getElementById("about").value;
    let skills = document.getElementById("skills").value;
    let education = document.getElementById("education").value;
    let projects = document.getElementById("projects").value;
    let contact = document.getElementById("contact").value;

    let skillArray = skills.split(",").map(s => `<span class='skill'>${s.trim()}</span>`).join("");

    let html = `
        <div class="preview-box">
            ${uploadedImage ? `<img src="${uploadedImage}" class="profile-img">` : ""}
            <h2>${name}</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Contact:</strong> ${contact}</p>

            <h3>About Me</h3>
            <p>${about}</p>

            <h3>Skills</h3>
            <p>${skillArray}</p>

            <h3>Education</h3>
            <p>${education.replace(/\n/g, "<br>")}</p>

            <h3>Projects</h3>
            <p>${projects.replace(/\n/g, "<br>")}</p>
        </div>
    `;

    document.getElementById("portfolioPreview").innerHTML = html;
}



function downloadPDF() {
    let content = document.getElementById("portfolioPreview").innerHTML;

    let win = window.open("", "", "width=800,height=600");
    win.document.write(`
        <html>
            <head>
                <title>Portfolio</title>
            </head>
            <body>${content}</body>
        </html>
    `);
    win.print();
    win.close();
}


// 🌙 DARK MODE
document.getElementById("themeToggle").onclick = function() {
    document.body.classList.toggle("dark-mode");
};
