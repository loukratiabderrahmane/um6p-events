<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";

const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);
const router = useRouter();

const register = async () => {
  error.value = "";

  // Verifier le domaine universitaire
  const userEmail = email.value.trim().toLowerCase();

  if (!email.value.trim().toLowerCase().endsWith("@uca.ac.ma")) {
    error.value = "Utilisez votre adresse universitaire UCA.";
    return;
  }

  loading.value = true;

  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value,
    );

    await sendEmailVerification(result.user);
    await signOut(auth);

    alert("Compte cree ! Verifiez votre boîte mail.");
    router.push("/login");
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="auth-container">
    <form class="auth-card" @submit.prevent="register">
      <h1>Inscription</h1>
      <p>Bienvenue sur UM6P Events</p>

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
        placeholder="Minimum 6 caractères"
        minlength="6"
        required
      />

      <p v-if="error" class="error">{{ error }}</p>

      <button type="submit" :disabled="loading">
        {{ loading ? "Chargement..." : "S'inscrire" }}
      </button>

      <p>
        Dejà un compte ?
        <router-link to="/login">Se connecter</router-link>
      </p>
    </form>
  </div>
</template>
