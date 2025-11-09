import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomePage.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutPage.vue')
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/BlogPage.vue')
  },
  {
    path: '/blog/:id',
    name: 'BlogPost',
    component: () => import('../views/BlogPostPage.vue')
  },
  {
    path: '/users',
    name: 'Users',
    component: () => import('../views/UsersPage.vue')
  },
  {
    path: '/users/:id',
    name: 'UserDetail',
    component: () => import('../views/UserDetailPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
