// Проверяет строку и превращает её в число. Если ввод неверный, возвращает null
export function parseNumber(text) {
  const reg = /^-?\d+([.,]\d+)?$/

  if (!reg.test(text)) {
    return null
  }

  const number = Number(text.replace(',', '.'))

  // слишком длинное число превращается в Infinity
  if (!Number.isFinite(number)) {
    return null
  }

  return number
}

// Убирает "хвосты" вычислений,
export function formatNumber(number) {
  return String(Number(number.toPrecision(12)))
}
