<template>
  <button :class="['component-name', `component-name--${type}`]" @click="$emit('click')">
    <slot>{{ label }}</slot>
  </button>
</template>

<script>
export default {
  name: "ComponentName",
  props: {
    label: { type: String, default: "" },
    type: { type: String, default: "primary" }
  },
  emits: ['click']
};
</script>

<style scoped>
.component-name {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.component-name--primary {
  background: #3b82f6;
  color: #fff;
}

.component-name--primary:hover {
  background: #2563eb;
}

.component-name--secondary {
  background: #6b7280;
  color: #fff;
}

.component-name--secondary:hover {
  background: #4b5563;
}
</style>