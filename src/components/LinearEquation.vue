<script setup>
import { ref } from 'vue'
import { parseNumber, formatNumber } from '../utils/numbers.js'

const linearA = ref('')
const linearB = ref('')
const linearResult = ref('')
const linearError = ref('')

function solveLinear() {
  linearResult.value = ''
  linearError.value = ''

  const numA = parseNumber(linearA.value)
  const numB = parseNumber(linearB.value)

  if (numA === null || numB === null) {
    linearError.value = 'Ошибка: в оба поля нужно ввести числа'
    return
  }

  if (numA === 0 && numB === 0) {
    linearResult.value = 'x — любое число'
  } else if (numA === 0) {
    linearResult.value = 'Решений нет'
  } else {
    const x = -numB / numA

    if (!Number.isFinite(x)) {
      linearError.value = 'Ошибка: результат слишком большой'
      return
    }

    linearResult.value = 'x = ' + formatNumber(x)
  }
}
</script>

<template>
  <section class="card">
    <h2>Линейное уравнение ax + b = 0</h2>

    <label>a <input type="text" v-model.trim="linearA" @keyup.enter="solveLinear" /></label>
    <label>b <input type="text" v-model.trim="linearB" @keyup.enter="solveLinear" /></label>

    <button @click="solveLinear">Решить</button>

    <p v-if="linearError" class="error">{{ linearError }}</p>
    <p v-else-if="linearResult" class="result">{{ linearResult }}</p>
  </section>
</template>
