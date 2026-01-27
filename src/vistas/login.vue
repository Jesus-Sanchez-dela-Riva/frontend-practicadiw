<script setup lang="ts">

</script>

<template>
  <section class="login-session">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 col-md-6 col-lg-4">

          <div class="card shadow-lg p-4 mt-5">
            <h3 class="text-center mb-2">Login</h3>
            <p class="text-center text-muted mb-4">Por favor inicia sesión</p>

            <form>
              <div class="mb-3">
                <input
                    type="text"
                    class="form-control form-control-lg"
                    placeholder="Usuario"
                >
              </div>

              <div class="mb-3">
                <input
                    type="password"
                    class="form-control form-control-lg"
                    placeholder="Contraseña"
                >
              </div>

              <button class="btn btn-info btn-lg w-100">
                Enviar <i class="fa fa-sign-in"></i>
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  </section>

</template>

<style scoped>

</style>