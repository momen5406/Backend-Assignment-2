// Question 1
const path = require("node:path");
function question1() {
  console.log({
    File: path.normalize(__filename).replace(/\\/g, "/"),
    Dir: path.normalize(__dirname).replace(/\\/g, "/"),
  });
}
question1();

// Question 2
function question2(filePath) {
  console.log(path.basename(filePath));
}
question2("/user/files/report.pdf");

// Question 3
function question3(fileObject) {
  const filename = fileObject.name + fileObject.ext;
  const filepath = path.join(fileObject.dir, filename);
  console.log(filepath.replace(/\\/g, "/"));
}
question3({ dir: "/folder", name: "app", ext: ".js" });

// Question 4
function question4(filePath) {
  console.log(path.extname(filePath));
}
question4("/docs/readme.md");

// Question 5
function question5(filePath) {
  const fileName = path.basename(filePath);
  const fileExt = path.extname(filePath);
  console.log({ Name: fileName, Ext: fileExt });
}
question5("/home/app/main.js");

// Question 6
function question6(filePath) {
  path.isAbsolute(filePath) ? console.log(true) : console.log(false);
}
question6("/home/user/file.txt");

// Question 7
function question7(...segments) {
  console.log(path.join(...segments));
}
question7("src", "components", "App.js");

// Question 8
function question8(filePath) {
  console.log(path.resolve(filePath));
}
question8("./index.js");

// Question 9
function question9(path1, path2) {
  console.log(path.join(path1, path2).replace(/\\/g, "/"));
}
question9("/folder1", "folder2/file.txt");

// Question 10
const fs = require("node:fs");
function question10(filePath) {
  fs.unlink(filePath, (err) => {
    err ? console.log("Error: ", err) : console.log("Deleted Successfully");
  });
}

// Question 11
function question11() {
  fs.mkdirSync("test/", { recursive: true });
  console.log("Success");
}
question11();

// Question 12
const EventEmitter = require("node:events");
const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

// Question 13
emitter.on("login", (name) => {
  console.log("User Logged In:", name);
});
emitter.emit("login", "Momen");

// Question 14
fs.readFile("./notes.txt", { encoding: "utf-8" }, (err, data) => {
  if (err) console.log(err);
  data && console.log(data);
});

// Question 15
fs.writeFileSync("./notes.txt", "Async save", { flag: "a" }, (err) => {
  err ? console.log(err) : console.log("File Write successfully");
});

// Question 16
console.log(fs.existsSync("./notes.txt"));

// Question 17
