<script setup>
import SudokuBoard from "./components/SudokuBoard.vue";
</script>

<template>
  <section class="section">
    <div class="container">
      <h1 class="title">Klassisches Sudoku</h1>
      <SudokuBoard />
    </div>
  </section>
</template>

<style scoped>
.title {
  text-align: center;
  margin-top: 20px;
  font-size: 4em;
}
</style>
