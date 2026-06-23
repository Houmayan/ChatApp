import express from "express";
import { login, logout, signup } from "../controller/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

export default router;

// This is the auth route file that defines the routes for user authentication. It imports the necessary functions from the auth controller and sets up the routes for signup, login, and logout. Each route is associated with its corresponding controller function to handle the request and response.
