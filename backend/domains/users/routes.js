import express from "express";
import { Router } from "express";
import { connectDb } from "../../config/db.js";
import User from "./model.js";
import brcrypt from "bcrypt";

const router = Router();

const bcrypt = brcrypt.genSaltSync();
const saltRounds = 10;

//ENDPOINT TIPO GET
router.get("/", async (req, res) => {
  connectDb();

  try {
    const userDoc = await User.find();
    res.json(userDoc);
  } catch (error) {
    res.status(500).json(error);
  }
});

//ENDPOINT TIPO POST
router.post("/", async (req, res) => {
  connectDb();

  const { name, email, password } = req.body;
  const encryptedPassword = brcrypt.hashSync(password, saltRounds);

  try {
    const newUserDoc = await User.create({
      name,
      email,
      password: encryptedPassword,
    });
    res.json(newUserDoc);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.post("/login", async (req, res) => {
  connectDb();

  const { email, password } = req.body;

  try {
    const userDoc = await User.findOne({ email });

    if (userDoc) {
      const passwordCorrect = brcrypt.compareSync(password, userDoc.password);
      const { name, _id } = userDoc;

      passwordCorrect
        ? res.json({ name, email, _id })
        : res.status(400).json("Usuário ou senha inválida");
    } else {
      res.status(400).json("Usuário não encontrado");
    }

    console.log(`Status 200 - return ${userDoc}`);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.post("/solicitacao", async (req, res) => {});

export default router;
