<script setup>
import { ref, computed, queuePostFlushCb } from 'vue'
import LinearEquation from './components/LinearEquation.vue'
import QuadraticEquation from './components/QuadraticEquation.vue'
import NumberFactors from './components/NumberFactors.vue'
import BaseConverter from './components/BaseConverter.vue'

// какая часть сейчас выведена на экран
const activePart = ref('')
</script>

<template>
  <main class="container">
    <h1>Практическая работа</h1>

    <nav class="menu">
      <button @click="activePart = 'linear'">Линейное уравнение</button>
      <button @click="activePart = 'quadratic'">Квадратное уравнение</button>
      <button @click="activePart = 'factors'">Множители числа</button>
      <button @click="activePart = 'converter'">Системы счисления</button>
    </nav>

    <LinearEquation v-show="activePart === 'linear'"/>
    <QuadraticEquation v-show="activePart === 'quadratic'"/>
    <NumberFactors v-show="activePart === 'factors'"/>
    <BaseConverter v-show="activePart === 'converter'"/>

    <p v-if="!activeComponent" class="hint">Выберите задание в меню</p>
  </main>
</template>
