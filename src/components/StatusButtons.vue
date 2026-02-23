<script setup>
import { useBoardState } from "../composables/useBoardState";
import { useValueHandler } from "../composables/useValuehandler";
import {
  IconSquareLetterV,
  IconSquareLetterC,
  IconSquareLetterX,
  IconSquareRoundedNumber1,
  IconSquareRoundedNumber2,
  IconSquareRoundedNumber3,
  IconSquareRoundedNumber4,
  IconSquareRoundedNumber5,
  IconSquareRoundedNumber6,
  IconSquareRoundedNumber7,
  IconSquareRoundedNumber8,
  IconSquareRoundedNumber9,
  IconBox,
} from "@tabler/icons-vue";

const { handleCellInput } = useValueHandler();
const { currentMode, setMode } = useBoardState();
</script>

<template>
  <article class="message is-size-6">
    <div class="message-header">
      <p>Eingaben</p>
    </div>
    <div class="message-body">
      <button
        @click="setMode('solution')"
        class="button is-fullwidth has-text-left mb-3"
        :class="{ 'is-primary': currentMode === 'solution' }"
      >
        <IconSquareLetterV class="icon" /><span class="ml-1">Lösung</span>
      </button>
      <button
        @click="setMode('edge')"
        class="button is-fullwidth has-text-left mb-3"
        :class="{ 'is-primary': currentMode === 'edge' }"
      >
        <IconSquareLetterC class="icon" /><span class="ml-1">Eck-Notizen</span>
      </button>
      <button
        @click="setMode('hints')"
        class="button is-fullwidth has-text-left mb-3"
        :class="{ 'is-primary': currentMode === 'hints' }"
      >
        <IconSquareLetterX class="icon" /><span class="ml-1">Kandidaten</span>
      </button>
      <div class="box has-text-centered">
        <span @click="handleCellInput('1')" class="button">
          <i class="icon"><IconSquareRoundedNumber1 /></i>
        </span>
        <span @click="handleCellInput('2')" class="button">
          <i class="icon"><IconSquareRoundedNumber2 /></i>
        </span>
        <span @click="handleCellInput('3')" class="button">
          <i class="icon"><IconSquareRoundedNumber3 /></i>
        </span>
        <br />
        <span @click="handleCellInput('4')" class="button">
          <i class="icon"><IconSquareRoundedNumber4 /></i>
        </span>
        <span @click="handleCellInput('5')" class="button">
          <i class="icon"><IconSquareRoundedNumber5 /></i>
        </span>
        <span @click="handleCellInput('6')" class="button">
          <i class="icon"><IconSquareRoundedNumber6 /></i>
        </span>
        <br />
        <span @click="handleCellInput('7')" class="button">
          <i class="icon"><IconSquareRoundedNumber7 /></i>
        </span>
        <span @click="handleCellInput('8')" class="button">
          <i class="icon"><IconSquareRoundedNumber8 /></i>
        </span>
        <span @click="handleCellInput('9')" class="button">
          <i class="icon"><IconSquareRoundedNumber9 /></i>
        </span>
      </div>
    </div>
  </article>
  <article class="message is-size-6">
    <div class="message-header">
      <p>Markierungen</p>
    </div>
    <div class="message-body">
      <div class="box has-text-centered">
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #aec6cf"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #ffb7b2"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #b2e2f2"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #fff9c4"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #e1bee7"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #ffcc99"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #b2dfdb"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #f8bbd0"></i>
        </span>
        <span @click="handleCellInput(null)" class="button">
          <i class="icon" style="background-color: #dcedc8"></i>
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.status-buttons {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}
.status-buttons button {
  margin-right: 10px;
  padding: 10px 20px;
  font-size: 1em;
  cursor: pointer;
}
.button.is-fullwidth.has-text-left {
  justify-content: flex-start;
}
</style>
