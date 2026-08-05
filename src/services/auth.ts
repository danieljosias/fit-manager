// services/auth.ts

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase/auth";

export async function signUp(
  name: string,
  email: string,
  password: string
) {

  const credential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  await updateProfile(
    credential.user,
    {
      displayName: name,
    }
  );

}