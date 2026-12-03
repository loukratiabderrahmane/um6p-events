<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

import {
  collection,
  doc,
  query,
  where,
  onSnapshot,
  runTransaction,
  serverTimestamp
} from 'firebase/firestore'

import { db, auth } from '../firebase'

import Navbar from '../components/Navbar.vue'
import EventCard from '../components/EventCard.vue'

const events = ref([])
const votes = ref({})
const pending = ref({})
const loading = ref(true)
const votesReady = ref(false)
const error = ref('')

let unsubscribeEvents
let unsubscribeVotes

// Recuperation des evenements en temps reel
onMounted(() => {

  unsubscribeEvents = onSnapshot(
    collection(db, 'Events'),

    (snapshot) => {
      events.value = snapshot.docs.map(document => ({
        ...document.data(),
        id: document.id
      }))

      loading.value = false
    },

    (err) => {
      error.value = err.message
      loading.value = false
    }
  )

  // Recuperation des votes de l'utilisateur connecte
  const user = auth.currentUser

  if (user) {
    const votesQuery = query(
      collection(db, 'Votes'),
      where('userId', '==', user.uid)
    )

    unsubscribeVotes = onSnapshot(
      votesQuery,
      (snapshot) => {
        const userVotes = {}

        snapshot.forEach(document => {
          const data = document.data()
          userVotes[data.eventId] = data.vote
        })

        votes.value = userVotes
        votesReady.value = true
      },
      (err) => {
        error.value = err.message
        votesReady.value = false
      }
    )
  }
})

// Enregistrement d'un vote
const vote = async (eventId, choice) => {

  const user = auth.currentUser

  if (!user || !votesReady.value ||
      votes.value[eventId] || pending.value[eventId]) return

  if (!['yes', 'no'].includes(choice)) return

  error.value = ''
  pending.value[eventId] = true

  const eventRef = doc(db, 'Events', eventId)

  const voteRef = doc(
    db,
    'Votes',
    `${eventId}_${user.uid}`
  )

  try {

    await runTransaction(db, async (transaction) => {

      const voteDoc = await transaction.get(voteRef)
      const eventDoc = await transaction.get(eventRef)

      if (voteDoc.exists()) {
        throw new Error('Vous avez dejà vote.')
      }

      if (!eventDoc.exists()) {
        throw new Error('evenement introuvable.')
      }

      const data = eventDoc.data()

      transaction.set(voteRef, {
        eventId: eventId,
        userId: user.uid,
        vote: choice,
        createdAt: serverTimestamp()
      })

      transaction.update(eventRef, {
        yesVotes: data.yesVotes + (choice === 'yes' ? 1 : 0),
        noVotes: data.noVotes + (choice === 'no' ? 1 : 0),
        updatedAt: serverTimestamp()
      })

    })

    votes.value[eventId] = choice

  } catch (err) {
    error.value = err.message
  } finally {
    pending.value[eventId] = false
  }
}

// Arreter les ecouteurs en quittant la page
onUnmounted(() => {
  unsubscribeEvents?.()
  unsubscribeVotes?.()
})
</script>

<template>

  <Navbar />

  <main class="events-container">

    <section class="hero">
      <h1>Votre campus, votre voix.</h1>
      <p>
        Decouvrez les prochains evenements
        et votez pour ceux qui vous interessent.
      </p>
    </section>

    <h2>Les evenements disponibles</h2>

    <p v-if="error" class="error">{{ error }}</p>

    <p v-if="loading">Chargement des evenements...</p>

    <p v-else-if="events.length === 0">
      Aucun evenement disponible.
    </p>

    <div v-else class="events-grid">

      <EventCard
        v-for="event in events"
        :key="event.id"
        :event="event"
        :voted="votes[event.id]"
        :busy="!votesReady || !!pending[event.id]"
        @vote="vote(event.id, $event)"
      />

    </div>

  </main>

</template>
