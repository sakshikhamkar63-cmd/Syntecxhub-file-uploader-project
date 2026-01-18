const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

const uploadFolder = path.join(__dirname, "../uploads");

const storage = multer.diskStorage({
    destination: uploadFolder,
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

app.post("/api/files/upload", upload.single("file"), (req, res) => {
    res.json({ message: "File uploaded successfully!" });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});

