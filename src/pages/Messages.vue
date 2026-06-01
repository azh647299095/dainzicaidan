<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { useMessagesStore } from '../stores/messages'
import { useUserStore } from '../stores/user'
import { useSettingsStore } from '../stores/settings'

const messages = useMessagesStore()
const user = useUserStore()
const settings = useSettingsStore()
const inputText = ref('')
const messageList = ref<HTMLElement | null>(null)

onMounted(() => {
  scrollToBottom()
  messages.markAllRead()
})

function scrollToBottom() {
  nextTick(() => {
    if (messageList.value) {
      messageList.value.scrollTop = messageList.value.scrollHeight
    }
  })
}

async function send() {
  const text = inputText.value.trim()
  if (!text) return
  messages.send(text)
  inputText.value = ''
  scrollToBottom()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    send()
  }
}
</script>

<template>
  <div class="messages-page">
    <!-- 顶栏 -->
    <div class="msg-header">
      <h2>💌 留言板</h2>
      <span class="msg-count">{{ messages.messages.length }} 条留言</span>
    </div>

    <!-- 角色切换提示 -->
    <div class="role-hint">
      <span class="hint-label">当前发送身份：</span>
      <button class="role-badge" :class="user.currentRole" @click="user.toggleRole()">
        {{ user.currentRole === 'him' ? '👦' : '👧' }}
        {{ settings.settings.nickname[user.currentRole] }}
        <span class="tap-hint">点击切换</span>
      </button>
    </div>

    <!-- 留言列表 -->
    <div ref="messageList" class="msg-list">
      <div v-if="messages.displayMessages.length === 0" class="msg-empty">
        <span class="empty-icon">💌</span>
        <p>还没有留言，说点什么吧～</p>
      </div>

      <div
        v-for="msg in messages.displayMessages"
        :key="msg.id"
        class="msg-bubble-wrapper"
        :class="{ mine: msg.isMine }"
      >
        <div class="msg-bubble" :class="{ him: msg.role === 'him', her: msg.role === 'her' }">
          <div class="bubble-role">
            {{ msg.role === 'him' ? '👦' : '👧' }}
            {{ settings.settings.nickname[msg.role] }}
          </div>
          <div class="bubble-content">{{ msg.content }}</div>
          <div class="bubble-time">{{ msg.time }}</div>
        </div>
      </div>
    </div>

    <!-- 输入区 -->
    <div class="msg-input-area">
      <div class="input-wrapper">
        <input
          v-model="inputText"
          class="msg-input"
          placeholder="输入留言..."
          maxlength="200"
          @keydown="onKeydown"
        />
        <button class="send-btn" :disabled="!inputText.trim()" @click="send">
          发送
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.messages-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.msg-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: var(--color-bg-card);
  position: sticky;
  top: 0;
  z-index: 10;
}
.msg-header h2 { margin: 0; font-size: 18px; }
.msg-count { font-size: 12px; color: var(--color-text-muted); }

.role-hint {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--color-bg-page);
  font-size: 13px;
}
.hint-label { color: var(--color-text-secondary); }
.role-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px 4px 8px;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  font-family: var(--font-family);
  transition: all 0.2s;
}
.role-badge.him { background: var(--color-bubble-him); color: white; }
.role-badge.her { background: var(--color-bubble-her); color: white; }
.tap-hint {
  font-size: 10px;
  opacity: 0.7;
  font-weight: 400;
}

.msg-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.msg-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 8px;
}
.msg-empty .empty-icon { font-size: 48px; }
.msg-empty p { font-size: 14px; color: var(--color-text-muted); }

.msg-bubble-wrapper {
  display: flex;
}
.msg-bubble-wrapper.mine {
  justify-content: flex-end;
}
.msg-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 16px;
  animation: slideUp 0.25s ease-out;
}
.msg-bubble.him {
  background: var(--color-bubble-him);
  color: white;
  border-bottom-left-radius: 4px;
}
.msg-bubble.her {
  background: var(--color-bubble-her);
  color: white;
  border-bottom-right-radius: 4px;
}
.bubble-role {
  font-size: 11px;
  opacity: 0.8;
  margin-bottom: 4px;
}
.bubble-content {
  font-size: 15px;
  line-height: 1.5;
  word-break: break-word;
}
.bubble-time {
  font-size: 10px;
  opacity: 0.6;
  text-align: right;
  margin-top: 4px;
}

.msg-input-area {
  padding: 12px 16px;
  padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  background: var(--color-bg-card);
  border-top: 1px solid rgba(0,0,0,0.05);
  position: sticky;
  bottom: 0;
}
.input-wrapper {
  display: flex;
  gap: 10px;
  align-items: center;
}
.msg-input {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 22px;
  font-size: 15px;
  background: var(--color-bg-page);
  color: var(--color-text-primary);
  outline: none;
  font-family: var(--font-family);
  transition: border-color 0.2s;
}
.msg-input:focus {
  border-color: var(--color-primary);
}
.send-btn {
  padding: 10px 20px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 22px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-family);
  transition: all 0.2s;
  white-space: nowrap;
}
.send-btn:active { transform: scale(0.95); }
.send-btn:disabled { opacity: 0.4; }

@keyframes slideUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
