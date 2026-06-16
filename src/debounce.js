export default function debounce(func) {
  let timeout;

  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), 4000)
  }
}