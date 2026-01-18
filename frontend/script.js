const form = document.getElementById("uploadForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        message.innerText = "Please select a file";
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
        const res = await fetch("http://localhost:5000/api/files/upload", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        message.innerText = data.message;

    } catch (err) {
        message.innerText = "Upload failed";
    }
});
