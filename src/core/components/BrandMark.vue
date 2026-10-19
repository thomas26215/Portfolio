<template>
  <svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect x="1.5" y="1.5" width="61" height="61" rx="17" class="bm-bg" />
    <path d="M14 21h18M23 21v23M34 21l8 23 8-23" class="bm-letters" />
  </svg>
</template>

<style scoped>
.bm-bg {
  fill: var(--accent-soft);
  stroke: var(--accent-border);
  stroke-width: 3;
}
.bm-letters {
  fill: none;
  stroke: var(--accent);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
