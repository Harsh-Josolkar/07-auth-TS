import type { Request, Response } from 'express';
import { signUpPayloadModel, signInPayloadModel } from './models.js';
import { db } from '../../db/index.js';
import { userTable } from '../../db/schema.js';
import { eq } from 'drizzle-orm';
import { createHmac, randomBytes } from 'node:crypto';
import { createUserToken } from './utils/token.js';
import type { UserTokenPayload } from './utils/token.js';

class AuthenticationController {
  public async handleSignUp(req: Request, res: Response) {
    const validationResult = await signUpPayloadModel.safeParseAsync(req.body);

    if (validationResult.error)
      return res.status(400).json({
        message: 'body validation failed',
        error: validationResult.error.issues,
      });

    const { email, firstName, lastName, password } = validationResult.data;

    const userEmailCheck = await db
      .select()
      .from(userTable)
      .where(eq(userTable.email, email));

    if (userEmailCheck.length > 0)
      return res
        .status(400)
        .json({
          error: 'duplicate email entry',
          message: `user with ${email} already exits`,
        });

    const salt = randomBytes(32).toString('hex');

    const hash = createHmac('sha256', salt).update(password).digest('hex');

    const [result] = await db
      .insert(userTable)
      .values({
        firstName,
        LastName: lastName,
        email,
        password: hash,
        salt,
      })
      .returning({ id: userTable.id });

    return res.status(201).json({ message: 'User Registered sucessfully,', data: { id: result?.id } })
  }

  public async handlSignIn(req: Request, res: Response){
    const validationResult = await signInPayloadModel.safeParseAsync(req.body);

    if (validationResult.error)
      return res.status(400).json({
        message: 'body validation failed',
        error: validationResult.error.issues,
      });

    const { email, password } = validationResult.data;

    const [userSelect] = await db.select().from(userTable).where(eq(userTable.email, email))

    if(!userSelect) return res.status(404).json({error: 'User Does not exits', message: `The user with ${email} email does not exits, pleae register`})

    const salt = userSelect.salt!

    const hash = createHmac('sha256', salt).update(password).digest('hex');

    if(userSelect.password !== hash) return res.status(400).json({ message: `Invalid Credentials` })

    const token = createUserToken({id: userSelect.id})

    return res.json({ message: "Sign-In Success", data: { token } })
  }

  public async handleMe(req: Request, res: Response) {
        // @ts-ignore
        const { id } = req.user! as UserTokenPayload

        const [userResult] = await db.select().from(userTable).where(eq(userTable.id, id))

        return res.json({
            firstName: userResult?.firstName,
            lastName: userResult?.LastName,
            email: userResult?.email
        })
    }

}

export default AuthenticationController;
