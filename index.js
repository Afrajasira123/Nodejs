// import { writeFile } from "node:fs";
// const data = "Hello nodejs!!";
// writeFile("message.txt", data, (err) => {
//   if (err) throw err;
//   console.log("The file has been created");
// });

// import { readFile } from "node:fs";
// readFile("message.txt", "utf8", (err, data) => {
//   if (err) throw err;
//   console.log(data);
// });
import generateName from "sillyname";
const sillyname = generateName();
console.log(sillyname);
