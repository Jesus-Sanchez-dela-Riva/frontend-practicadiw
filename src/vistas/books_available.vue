<script setup lang="ts">
  import { onMounted, ref } from 'vue'
  import { getBooksAvailable} from '@/action/admin.action'

  const books = ref<any[]>([])
  onMounted(async () => {
    try {
      books.value = await getBooksAvailable()
    } catch (error) {
      console.error(error)
    }
  })
</script>

<template>
  <div class="container mt-5">
    <div class="row justify-content-center g-4">

      <div class="col-12 col-md-6 col-lg-4" v-for="book in books" :key="book.id">
        <div class="card h-100 shadow-sm">
          <div class="card-header bg-dark text-white text-center">
            <strong>{{ book.titulo }}</strong>
          </div>
          <div class="card-body">
            <p><strong>ID:</strong> {{ book.id }}</p>
            <p><strong>Autor:</strong> {{ book.autor }}</p>
            <p><strong>ISBN:</strong> {{ book.isbn }}</p>
            <p><strong>Año:</strong> {{ book.anioPublicacion }}</p>
            <p><strong>Editorial:</strong> {{ book.editorial }}</p>
            <p>
              <strong>Estado:</strong>
              <span class="badge" :class="{
                    'bg-success': book.estadoLibro === 'DISPONIBLE'
                  }"
              >
                {{ book.estadoLibro }}
              </span>
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>

</style>