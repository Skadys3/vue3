<script setup>
import { ref } from 'vue'

const convNumber = ref('')
const fromBase = ref('')
const toBase = ref('')
const convResult = ref('')
const convError = ref('')

// позиция символа в строке = значение цифры
const DIGITS = '0123456789ABCDEF'

function convert() {
  convResult.value = ''
  convError.value = ''

  if (fromBase.value === '' || toBase.value === '') {
    convError.value = 'Ошибка: выберите обе системы счисления'
    return
  }

  const from = Number(fromBase.value)
  const to = Number(toBase.value)
  let text = convNumber.value.toUpperCase()

  if (text === '') {
    convError.value = 'Ошибка: введите число'
    return
  }

  if (text.includes('.') || text.includes(',')) {
    convError.value = 'Ошибка: число должно быть целым'
    return
  }

  // отделяем минус от самого числа
  const isNegative = text[0] === '-'
  if (isNegative) {
    text = text.slice(1)
  }

  if (text === '') {
    convError.value = 'Ошибка: после минуса нужно ввести число'
    return
  }

  // переводим в десятичную систему
  let decimal = 0

  for (let i = 0; i < text.length; i++) {
    const value = DIGITS.indexOf(text[i])

    if (value === -1 || value >= from) {
      convError.value = `Ошибка: символа «${text[i]}» нет в системе с основанием ${from}`
      return
    }

    decimal = decimal * from + value

    if (decimal > Number.MAX_SAFE_INTEGER) {
      convError.value = 'Ошибка: слишком большое число'
      return
    }
  }

  // из десятичной переводим в нужную делением с остатком
  let converted = ''

  do {
    converted = DIGITS[decimal % to] + converted
    decimal = Math.floor(decimal / to)
  } while (decimal > 0)

  // «минус ноль» не пишем
  if (isNegative && converted !== '0') {
    converted = '-' + converted
  }

  convResult.value = converted
}
</script>

<template>
  <section class="card">
    <h2>Перевод между системами счисления</h2>

    <label>Число <input type="text" v-model.trim="convNumber" @keyup.enter="convert" /></label>

    <label>
      Из системы
      <select v-model="fromBase">
        <option value="" disabled>Выберите основание</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
        <option value="11">11</option>
        <option value="12">12</option>
        <option value="13">13</option>
        <option value="14">14</option>
        <option value="15">15</option>
        <option value="16">16</option>
      </select>
    </label>

    <label>
      В систему
      <select v-model="toBase">
        <option value="" disabled>Выберите основание</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
        <option value="11">11</option>
        <option value="12">12</option>
        <option value="13">13</option>
        <option value="14">14</option>
        <option value="15">15</option>
        <option value="16">16</option>
      </select>
    </label>

    <button @click="convert">Перевести</button>

    <p v-if="convError" class="error">{{ convError }}</p>
    <p v-else-if="convResult" class="result">Результат: {{ convResult }}</p>
  </section>
</template>
