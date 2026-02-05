const express = require("express");
const path = require("node:path");
const indexRouter = require("./routes/indexRouter");

const app = express();
const PORT = 4000;

app.use(express.urlencoded({ extended: true }));


const pathName = path.join(__dirname, "public")
app.use(express.static(pathName));


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs")


app.use("/", indexRouter);


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});