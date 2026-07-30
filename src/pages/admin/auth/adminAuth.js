import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../services/firebase";
import { signOut } from "firebase/auth";

export async function signInToFirebase(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { user: userCredential };
    } catch (e) {
        return {"error": e.message};
    }
}

export function signOutFirebase() {
    try {
        signOut(auth);
        return {"success": "logged out success"}
    } catch (e) {
        return {"error": e.message}
    }
}