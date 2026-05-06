import express  from "express";
import AuthenticationController from "./controller.js";
import { restrictToAuthenticatedUser } from "../middleware/auth.middleware.js";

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

authRouter.get(
  '/me',
  restrictToAuthenticatedUser(),
  authenticationController.handleMe.bind(authenticationController),
);
