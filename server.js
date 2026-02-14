const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE = "capsule.json";

// Create capsule
app.post("/create", (req, res) => {

    const { message, unlockDate } = req.body;

    if (!message || !unlockDate) {
        return res.send("Please provide message and unlockDate");
    }

    const capsule = {
        message: message,
        unlockDate: unlockDate
    };

    fs.writeFileSync(FILE, JSON.stringify(capsule));

    res.send("Capsule saved successfully!");
});


// Open capsule
app.get("/open", (req, res) => {

    if (!fs.existsSync(FILE)) {
        return res.send("No capsule found.");
    }

    const data = JSON.parse(fs.readFileSync(FILE, "utf8"));

    const currentDate = new Date();
    const unlockDate = new Date(data.unlockDate);

    if (currentDate >= unlockDate) {
        res.send(data.message);
    } else {
        res.send("Message is locked 🔒");
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});   