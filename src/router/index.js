
import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase'

import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Events from '../views/Events.vue'

const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    {
        path: '/events',
        component: Events,
        meta: { requiresAuth: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async (to) => {
    await auth.authStateReady()

    const user = auth.currentUser


    const authorized =
        user &&
        user.emailVerified &&
        user.email?.toLowerCase().endsWith('@uca.ac.ma')


    if (to.meta.requiresAuth && !authorized) {
        return '/login'
    }

    if (authorized && ['/login', '/register'].includes(to.path)) {
        return '/events'
    }
})

export default router
