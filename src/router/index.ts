import { createRouter, createWebHistory } from 'vue-router'
import UserList from '@/vistas/user_list.vue'
import Books_list from "@/vistas/books_list.vue";
import User_new from "@/vistas/user_new.vue";
import Login from "@/vistas/login.vue";

const routes = [
    {
        path: "/login",
        name: "login",
        component: Login,
        meta: { public: true },
    },
    {
        path: '/usuarios',
        name: 'usuarios',
        component: UserList
    },
    {
        path: '/libros',
        name: 'libros',
        component: Books_list
    },
    {
        path: '/usuarios/nuevo',
        name: 'usuarios-new',
        component: User_new
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
