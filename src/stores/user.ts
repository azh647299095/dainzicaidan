import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const currentRole = ref<'him' | 'her'>('him')

  const otherRole = computed(() =>
    currentRole.value === 'him' ? 'her' : 'him'
  )

  function toggleRole() {
    currentRole.value = currentRole.value === 'him' ? 'her' : 'him'
  }

  function setRole(role: 'him' | 'her') {
    currentRole.value = role
  }

  return {
    currentRole, otherRole,
    toggleRole, setRole,
  }
})
