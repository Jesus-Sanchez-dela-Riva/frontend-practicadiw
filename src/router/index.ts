import { createRouter, createWebHistory } from 'vue-router'
import UserList from '@/vistas/user_list.vue'
import Books_list from "@/vistas/books_list.vue";
import User_new from "@/vistas/user_new.vue";
import Login from "@/vistas/login.vue";
import Home from "@/vistas/home.vue";
import Inicio from "@/vistas/inicio.vue";
import BooksNew from '@/vistas/books_new.vue'
import BooksAvailable from '@/vistas/books_available.vue'
import BooksIdUser from '@/vistas/books_byIdUser.vue'

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/inicio',
        name: 'inicio',
        component: Inicio
    },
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
    },
    {
        path: '/libros/nuevo',
        name: 'libros-nuevo',
        component: BooksNew
    },
    {
        path: '/home',
        name: 'home',
        component: Home
    },
    {
        path: '/librosDisponibles',
        name: 'librosDisponibles',
        component: BooksAvailable
    },
    {
        path: '/librosbyIdUser',
        name: 'librosByIdUser',
        component: BooksIdUser
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
