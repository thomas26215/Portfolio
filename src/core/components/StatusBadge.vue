<template>
  <span class="status" :class="`status-${status}`">
    <span class="status-dot" aria-hidden="true"></span>
    {{ statusLabels[status] }}
  </span>
</template>

<script setup>
import { statusLabels } from '@/data'

defineProps({ status: { type: String, required: true } })
</script>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: var(--fs-xs);
  font-weight: 600;
  white-space: nowrap;
}
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px solid currentColor;
}
/* En production : menthe plein · En cours : menthe évidé · Terminé : neutre */
.status-prod { color: var(--accent); }
.status-prod .status-dot { background: currentColor; }
.status-wip  { color: var(--text-1); }
.status-wip  .status-dot { border-color: var(--accent); }
.status-done { color: var(--text-3); }
.status-done .status-dot { background: currentColor; }
</style>
