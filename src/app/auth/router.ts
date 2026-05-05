import express  from "express";
import AuthenticationController from "./controller.js";

const authenticationController = new AuthenticationController

export const authRouter = express.Router()


authRouter.post(
  '/sign-up',
  authenticationController.handleSignUp.bind(authenticationController),
);
authRouter.post(
  '/sign-in',
  authenticationController.handlSignIn.bind(authenticationController),
);
