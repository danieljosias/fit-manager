// services/auth.ts

import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  
} from "firebase/auth";

import { auth } from "../firebase/auth";
import { signOut } from "firebase/auth";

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

export async function signIn(
  email: string,
  password: string
) {
  return signInWithEmailAndPassword(
    auth,
    email,
    password
  );
}

export async function logout() {
  await signOut(auth);
}