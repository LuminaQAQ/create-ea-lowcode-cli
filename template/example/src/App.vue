<script setup>
import { ref } from "vue";
const count = ref(0);
function onClick() {
  count.value++;
}
</script>

<template>
  <div style="padding: 24px">
    <h1>ComponentName Example</h1>
    <ComponentName @click="onClick">点击我</ComponentName>
    <ComponentName type="secondary" style="margin-left: 8px">
      次要按钮
    </ComponentName>
    <p style="margin-top: 12px">点击次数：{{ count }}</p>
  </div>
</template>