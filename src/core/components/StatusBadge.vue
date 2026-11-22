<template>
  <span class="status" :class="`status-${status}`">
    <span class="status-dot" aria-hidden="true"></span>{{ statusLabels[status] }}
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
  font-weight: 500;
  white-space: nowrap;
  color: var(--text-3);
}
.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1.5px solid currentColor;
}
/* En production : menthe plein · En cours : menthe évidé · Terminé : neutre plein · Prototype : neutre évidé */
.status-prod { color: var(--accent); }
.status-prod .status-dot { background: currentColor; box-shadow: 0 0 0 3px var(--accent-soft); }
.status-wip  { color: var(--text-2); }
.status-wip  .status-dot { border-color: var(--accent); }
.status-done .status-dot { background: currentColor; }
</style>
