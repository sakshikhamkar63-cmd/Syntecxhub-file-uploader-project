const mongoose = require("mongoose");
const Grid = require("gridfs-stream");

let gfs;

const conn = mongoose.connection;

conn.once("open", () => {
  gfs = Grid(conn.db, mongoose.mongo);
  gfs.collection("uploads");
});

// Upload file
exports.uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded");
  }

  const writeStream = gfs.createWriteStream({
    filename: req.file.originalname,
    content_type: req.file.mimetype,
  });

  writeStream.write(req.file.buffer);
  writeStream.end();

  res.send("File uploaded successfully");
};

// Get file
exports.getFile = (req, res) => {
  gfs.files.findOne({ filename: req.params.filename }, (err, file) => {
    if (!file) {
      return res.status(404).send("File not found");
    }

    const readStream = gfs.createReadStream(file.filename);
    readStream.pipe(res);
  });
};

// Delete file
exports.deleteFile = (req, res) => {
  gfs.remove({ filename: req.params.filename }, (err) => {
    if (err) return res.status(500).send(err);
    res.send("File deleted successfully");
  });
};
