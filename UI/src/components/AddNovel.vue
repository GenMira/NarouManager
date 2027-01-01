<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  close: []
  submit: [ncode: string]
}>()

const ncodeInput = ref('')
const urlInput = ref('')
const validationError = ref('')

function extractNcode(): string | null {
  const rawNcode = ncodeInput.value.trim().toLowerCase()
  if (rawNcode) return rawNcode

  const match = urlInput.value.trim().match(/ncode\.syosetu\.com\/(n[0-9a-z]+)/i)
  return match ? match[1].toLowerCase() : null
}

function handleSubmit() {
  const ncode = extractNcode()
  if (!ncode) {
    validationError.value = 'NコードまたはなろうのURLを入力してください'
    return
  }
  validationError.value = ''
  emit('submit', ncode)
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal-card">
      <div class="modal-header">
        <span>小説を追加</span>
        <button type="button" class="close-btn" @click="emit('close')">×</button>
      </div>

      <form class="modal-body" @submit.prevent="handleSubmit">
        <label class="field">
          <span>Nコード</span>
          <input v-model="ncodeInput" type="text" placeholder="例: n9736gn" />
        </label>

        <label class="field">
          <span>もしくはURL</span>
          <input v-model="urlInput" type="url" placeholder="https://ncode.syosetu.com/n9736gn/" />
        </label>

        <p v-if="validationError" class="error">{{ validationError }}</p>

        <div class="actions">
          <button type="submit" class="submit-btn">追加</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
}
.modal-card {
  width: min(600px, 92vw);
  max-height: calc(100dvh - 32px);
  background: #ffffff;
  border-radius: 4px;
  overflow: auto;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}
.modal-header {
  background: var(--narou-theme);
  color: #ffffff;
  padding: 16px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
}
.close-btn {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 3px;
  background: transparent;
  color: inherit;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}
.close-btn:hover {
  background: var(--narou-theme-hover);
}
.modal-body {
  padding: 36px 48px 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--narou-text);
  font-size: 15px;
  font-weight: 700;
}
.field input {
  width: calc(100% - 28px);
  height: 40px;
  margin-left: 28px;
  padding: 8px 10px;
  border: 1px solid #333333;
  border-radius: 2px;
  background: #ffffff;
  color: var(--narou-text);
  font-size: 16px;
  font-weight: 400;
}
.field input:focus {
  border-color: var(--narou-theme);
  outline: 2px solid rgb(24 183 205 / 22%);
}
.actions {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}
.submit-btn {
  min-width: 104px;
  padding: 10px 28px;
  border: none;
  border-radius: 3px;
  background: var(--narou-theme);
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 150ms ease;
}
.submit-btn:hover {
  background: var(--narou-theme-hover);
}
.error {
  color: #d32f2f;
  margin: 0;
  font-size: 14px;
}

@media (max-width: 599px) {
  .modal-header {
    padding: 12px 20px;
  }

  .modal-body {
    gap: 20px;
    padding: 24px 20px;
  }

  .field input {
    width: 100%;
    margin-left: 0;
  }
}
</style>
