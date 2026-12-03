<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";

const email = ref("");
const password = ref("");
const error = ref("");
const router = useRouter();

const checkUser = async (user) => {
  if (!user.email?.toLowerCase().endsWith("@uca.ac.ma")) {
    await signOut(auth);
    error.value = "Adresse universitaire UCA obligatoire.";
    return;
  }

  if (!user.emailVerified) {
    await signOut(auth);
    error.value = "Veuillez vérifier votre adresse email.";
    return;
  }

  router.push("/events");
};

const login = async () => {
  error.value = "";

  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value,
    );

    await checkUser(result.user);
  } catch (err) {
    error.value = err.message;
  }
};

const loginGoogle = async () => {
  error.value = "";

  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    await checkUser(result.user);
  } catch (err) {
    error.value = err.message;
  }
};
</script>

<template>
  <div class="auth-container">
    <form class="auth-card" @submit.prevent="login">
      <h1>Connexion</h1>
      <p>UM6P Events</p>

      <label for="email">Adresse universitaire</label>
      <input
        id="email"
        v-model="email"
        type="email"
        placeholder="etudiant@uca.ac.ma"
        required
      />

      <label for="password">Mot de passe</label>
      <input
        id="password"
        v-model="password"
        type="password"
        placeholder="Votre mot de passe"
        required
      />

      <p v-if="error" class="error">{{ error }}</p>

      <button type="submit">Se connecter</button>

      <button type="button" class="google-btn" @click="loginGoogle">
        Continuer avec Google
      </button>

      <p>
        Pas encore de compte ?
        <router-link to="/register"> S'inscrire </router-link>
      </p>
    </form>
  </div>
</template>
