// console.log("RUNNING THIS FILE:", __filename);
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { PlayerModel } = require("./db");
const cors = require("cors");  

const app = express();
app.use(cors()); 
app.use(express.json());

mongoose.connect("mongodb+srv://sideagleye_db_user:sidkvv20@cluster0.wbz7xye.mongodb.net/FlagIt!!!");
const JWT_SECRET = "sid123";

app.post("/signin", async function (req, res) {
  try {
    const { email, password } = req.body;
    const player = await PlayerModel.findOne({ email });

    if (player) {
      if (player.password !== password) {
        return res.status(401).json({
          message: "Wrong password",
        });
      }

      const token = jwt.sign(
        { id: player._id.toString() },
        JWT_SECRET
      );

      return res.json({
        token,
        message: "Signed in",
      });
    }

    const newplayer = await PlayerModel.create({
      email,
      password,
    });

    const token = jwt.sign(
      { id: newplayer._id.toString() },
      JWT_SECRET
    );

    res.json({
      token,
      message: "Signed up & signed in",
    });
    
} catch (err) {
    res.status(500).json({ message: "Server error" });
}
});

app.listen(3000);
// app.post("/signin", async function (req, res) {
//     const email = req.body.email;
//     const password = req.body.password;

//     const player = await PlayerModel.findOne({
//         email: req.body.email, 
//     });
    
//     if (player) {
//         if(password!=player.password){
//             res.json({
//                 message:"Wrong Password",
//             })
//         }
//         const token = jwt.sign({
//             id: player._id.toString(),
//         },
//             JWT_SECRET
//         );

//         res.json({
//             token: token,
//             message: "You are signed in!",
//         });

//     } else {
//            const newplayer= await PlayerModel.create({
//                 email: email,
//                 password: password,
//             });
//         const token = jwt.sign({
//             id: newplayer._id.toString(),
//         },
//             JWT_SECRET
//         );
//         res.json({
//             token: token,
//             message: "You are signed in!",
//         });

//     }
// });


// const express = require("express");
// const jwt = require("jsonwebtoken");
// const mongoose = require("mongoose");
// const { PlayerModel } = require("./db");

// const app = express();
// app.use(express.json());

// mongoose.connect(
//   "mongodb+srv://sideagleye_db_user:sidkvv20@cluster0.wbz7xye.mongodb.net/FlagIt!!!"
// );

// const JWT_SECRET = "sid123";

// app.post("/signin", async function (req, res) {
//   try {
//     const { email, password } = req.body;

//     // 🔹 find by email ONLY
//     const player = await PlayerModel.findOne({ email });

//     // 🔹 If user exists
//     if (player) {
//       if (player.password !== password) {
//         return res.status(401).json({
//           message: "Wrong password",
//         });
//       }

//       const token = jwt.sign(
//         { id: player._id.toString() },
//         JWT_SECRET
//       );

//       return res.json({
//         token,
//         message: "Signed in",
//       });
//     }

//     // 🔹 If user does NOT exist → create
//     const newplayer = await PlayerModel.create({
//       email,
//       password,
//     });

//     const token = jwt.sign(
//       { id: newplayer._id.toString() },
//       JWT_SECRET
//     );

//     res.json({
//       token,
//       message: "Signed up & signed in",
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// app.listen(3000);
