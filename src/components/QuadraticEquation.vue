<script setup>
import { ref } from 'vue'
import { parseNumber, formatNumber } from '../utils/numbers.js'

const quadA = ref('')
const quadB = ref('')
const quadC = ref('')
const quadResult = ref('')
const quadError = ref('')

function solveQuadratic() {
  quadResult.value = ''
  quadError.value = ''

  const numA = parseNumber(quadA.value)
  const numB = parseNumber(quadB.value)
  const numC = parseNumber(quadC.value)

  if (numA === null || numB === null || numC === null) {
    quadError.value = 'Ошибка: во все три поля нужно ввести числа'
    return
  }

  if (numA === 0) {
    quadError.value = 'Ошибка: a не может быть равно 0, иначе уравнение не квадратное'
    return
  }

  let d = numB * numB - 4 * numA * numC

  if (!Number.isFinite(d)) {
    quadError.value = 'Ошибка: числа слишком большие'
    return
  }

  // из-за погрешности дробных чисел вместо 0 может получиться очень маленькое число
  const limit = 4 * Number.EPSILON * Math.max(numB * numB, Math.abs(4 * numA * numC))
  if (Math.abs(d) <= limit) {
    d = 0
  }

  if (d < 0) {
    quadResult.value = 'Действительных корней нет (D < 0)'
  } else if (d === 0) {
    const x = -numB / (2 * numA)
    quadResult.value = 'D = 0, один корень: x = ' + formatNumber(x)
  } else {
    const x1 = (-numB + Math.sqrt(d)) / (2 * numA)
    const x2 = (-numB - Math.sqrt(d)) / (2 * numA)
    quadResult.value =
      'D = ' + formatNumber(d) + ', x₁ = ' + formatNumber(x1) + ', x₂ = ' + formatNumber(x2)
  }
}
</script>

<template>
  <section class="card">
    <h2>Квадратное уравнение ax² + bx + c = 0</h2>

    <label>a <input type="text" v-model.trim="quadA" @keyup.enter="solveQuadratic" /></label>
    <label>b <input type="text" v-model.trim="quadB" @keyup.enter="solveQuadratic" /></label>
    <label>c <input type="text" v-model.trim="quadC" @keyup.enter="solveQuadratic" /></label>

    <button @click="solveQuadratic">Решить</button>

    <p v-if="quadError" class="error">{{ quadError }}</p>
    <p v-else-if="quadResult" class="result">{{ quadResult }}</p>
  </section>
</template>
