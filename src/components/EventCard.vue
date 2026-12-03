
<script setup>
import { computed } from 'vue'

import {
  CalendarDays,
  Wallet,
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  ImageIcon
} from 'lucide-vue-next'

const props = defineProps({
  event: Object,
  voted: String,
  busy: Boolean
})

defineEmits(['vote'])

const total = computed(() =>
  props.event.yesVotes + props.event.noVotes
)

const percentage = computed(() =>
  total.value === 0
    ? 0
    : Math.round(props.event.yesVotes / total.value * 100)
)

const formattedDate = computed(() =>
  props.event.date?.toDate().toLocaleString('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })
)
</script>

<template>
  <article class="event-card">

    <img
      v-if="event.img"
      :src="event.img"
      :alt="event.title"
      class="event-image"
    />

    <div v-else class="event-placeholder">
      <ImageIcon :size="48" />
    </div>

    <div class="event-content">

      <h2>{{ event.title }}</h2>

      <p class="event-description">
        {{ event.description }}
      </p>

      <p class="event-info">
        <CalendarDays :size="18" />
        {{ formattedDate }}
      </p>

      <p class="event-info">
        <Wallet :size="18" />
        {{ event.isFree ? 'Gratuit' : event.Price + ' DH' }}
      </p>

      <div class="vote-stats">
        <span>
          <ThumbsUp :size="17" />
          {{ event.yesVotes }} Yes
        </span>

        <span>
          <ThumbsDown :size="17" />
          {{ event.noVotes }} No
        </span>
      </div>

      <div
        class="vote-progress"
        :class="{ empty: total === 0 }"
      >
        <div
          class="vote-progress-yes"
          :style="{ width: percentage + '%' }"
        ></div>
      </div>

      <p class="vote-total">{{ total }} vote(s)</p>

      <div class="vote-buttons">
        <button
          class="yes-btn"
          :disabled="!!voted || busy"
          @click="$emit('vote', 'yes')"
        >
          <ThumbsUp :size="17" />
          Yes
        </button>

        <button
          class="no-btn"
          :disabled="!!voted || busy"
          @click="$emit('vote', 'no')"
        >
          <ThumbsDown :size="17" />
          No
        </button>
      </div>

      <p v-if="voted" class="voted-message">
        <CheckCircle2 :size="18" />
        Vous avez voté : {{ voted.toUpperCase() }}
      </p>

    </div>
  </article>
</template>
