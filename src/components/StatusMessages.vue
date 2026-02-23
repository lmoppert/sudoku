<script setup>
import { useBoardState } from "../composables/useBoardState";
const { board, selection } = useBoardState();
</script>

<template>
  <article class="message is-size-6">
    <div class="message-header">
      <p>Auswahl</p>
    </div>
    <div class="message-body">
      <p class="mb-3">Anzahl Zellen: {{ selection.length }}</p>
      <table class="table is-narrow">
        <thead>
          <tr>
            <th>Zelle</th>
            <th>Lö</th>
            <th>Kd</th>
            <th>Eck</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(sel, index) in selection" :key="index">
            <td>({{ sel.row }}|{{ sel.col }})</td>
            <td>{{ board[sel.row][sel.col].value }}</td>
            <td>{{ board[sel.row][sel.col].hints.join("") }}</td>
            <td>{{ board[sel.row][sel.col].edges.join("") }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </article>
</template>
