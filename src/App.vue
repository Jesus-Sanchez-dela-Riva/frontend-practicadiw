<script setup lang="ts">

</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">

        <a class="navbar-brand" href="#">
          <img src="./img/biblioteca.png" alt="" style="height: 100px; width: 150px;">
        </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarExample" aria-controls="navbarExample" aria-expanded="false"
                aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarExample">

          <ul class="navbar-nav me-auto mb-2 mb-lg-0">

            <li class="nav-item">
              <a class="nav-link" href="../index.html">Home</a>
            </li>

            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" id="adminDropdown" role="button"
                 data-bs-toggle="dropdown" aria-expanded="false">
                Admin
              </a>
              <ul class="dropdown-menu" aria-labelledby="adminDropdown">
                <li><router-link class="dropdown-item" to="/usuarios">Listar usuarios</router-link></li>
                <li><router-link class="dropdown-item" to="/usuarios/nuevo">Crear usuario</router-link></li>
                <li><router-link class="dropdown-item" to="/libros">Listar libros</router-link></li>
                <li><a class="dropdown-item" href="#">Crear libro</a></li>
                <li><a class="dropdown-item" href="#">Actualizar libro</a></li>
                <li><a class="dropdown-item" href="#">Eliminar libro</a></li>
              </ul>
            </li>

            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button"
                 data-bs-toggle="dropdown" aria-expanded="false">
                Usuario
              </a>
              <ul class="dropdown-menu" aria-labelledby="userDropdown">
                <li><a class="dropdown-item" href="#">Listar préstamos de usuario</a></li>
                <li><a class="dropdown-item" href="#">Listar libros disponibles</a></li>
                <li><a class="dropdown-item" href="#">Solicitar préstamo</a></li>
                <li><a class="dropdown-item" href="#">Devolver préstamo</a></li>
              </ul>
            </li>

          </ul>

          <div class="d-flex">
            <router-link class="btn btn-primary rounded-pill me-2" to="/login">
              Login
            </router-link>
            <a class="btn btn-secondary rounded-pill">
              Salir
            </a>
          </div>

        </div>
      </div>
    </nav>


  <router-view />
</template>

<style scoped>
</style>
