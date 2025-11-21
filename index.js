const mongoose = require("mongoose");

main()
  .then(() => {
    console.log("connection succesful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
  rollno: Number,
  name: String,
  branch: String,
});

const User = mongoose.model("User", userSchema);
// const Emplyee = mongoose.model("Employee", userSchema);

User.updateMany({ name: "Abhishek" }, { branch: "CS" })
  .then((res) => {
    console.log(res);
  })
  .catch((e) => {
    console.log(e);
  });

User.find({})
  .then((res) => {
    console.log(res);
  })
  .catch((e) => {
    console.log(e);
  });

// User.insertMany([
//   { rollno: 101, name: "Saloni", branch: "CS" },
//   { rollno: 102, name: "Abhishek", branch: "AI" },
//   { rollno: 103, name: "Nikhil", branch: "EC" },
//   { rollno: 104, name: "Aashi", branch: "CIVIL" },
//   { rollno: 105, name: "Jahnvi", branch: "MECHENICAL" },
// ]).then((res) => {
//   console.log(res);
// });

// User.find({branch:"CS"})
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((e) => {
//     console.log(e);
//   });
// const user1 = new User({
//   rollno: 101,
//   name: "Aryan",
//   branch: "Ai",
// });
// user1.save();

// const user2 = new User({
//   rollno: 102,
//   name: "Riya",
//   branch: "CS",
// });

// user2
//   .save()
//   .then((res) => console.log(res))
//   .catch((e) => {
//     console.log(e);
//   });
