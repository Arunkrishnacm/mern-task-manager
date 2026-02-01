require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");

const app = express();

app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI;
if (!mongoUri || (!mongoUri.startsWith("mongodb://") && !mongoUri.startsWith("mongodb+srv://"))) {
	console.error(
		'Invalid or missing MONGO_URI in .env. It must start with "mongodb://" or "mongodb+srv://"'
	);
	process.exit(1);
}

mongoose.connect(mongoUri)
	.then(() => console.log("Mongo Connected"))
	.catch((err) => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.listen(5000, () => console.log("Server running on 5000"));
