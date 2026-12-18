<script setup>
import { ref } from 'vue'

const factorsNumber = ref('')
const factorsResult = ref('')
const factorsError = ref('')

// ограничение, чтобы цикл не подвесил страницу
const MAX_NUMBER = 1000000000000

function findFactors() {
  factorsResult.value = ''
  factorsError.value = ''

  // только цифры: без минуса, точки и букв
  const reg = /^\d+$/

  if (!reg.test(factorsNumber.value)) {
    factorsError.value = 'Ошибка: введите целое положительное число'
    return
  }

  const n = Number(factorsNumber.value)

  if (n === 0) {
    factorsError.value = 'Ошибка: число должно быть больше нуля'
    return
  }

  if (n > MAX_NUMBER) {
    factorsError.value = 'Ошибка: число не должно быть больше 1 000 000 000 000'
    return
  }

  const factors = []

  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      factors.push(i)

      if (i !== n / i) {
        factors.push(n / i)
      }
    }
  }

  factors.sort((x, y) => x - y)
  factorsResult.value = factors.join(', ')
}
</script>

<template>
  <section class="card">
    <h2>Разложение числа на множители</h2>

    <label>Число <input type="text" v-model.trim="factorsNumber" @keyup.enter="findFactors" /></label>

    <button @click="findFactors">Найти множители</button>

    <p v-if="factorsError" class="error">{{ factorsError }}</p>
    <p v-else-if="factorsResult" class="result">Множители: {{ factorsResult }}</p>
  </section>
</template>
