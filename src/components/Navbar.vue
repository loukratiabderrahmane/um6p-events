
<script setup>
import { auth } from '../firebase'
import { signOut } from 'firebase/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = auth.currentUser?.email

const logout = async () => {
  await signOut(auth)
  router.push('/login')
}
</script>

<template>
  <nav class="navbar">
    <h2>UM6P Events</h2>

    <div class="nav-user">
      <span>{{ email }}</span>
      <button @click="logout">
        Déconnexion
      </button>
    </div>
  </nav>
</template>
