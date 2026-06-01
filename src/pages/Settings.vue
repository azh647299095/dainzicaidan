<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '../stores/settings'

const settings = useSettingsStore()
const exportText = ref('')
const importText = ref('')
const showExport = ref(false)
const showImport = ref(false)
const importMsg = ref('')

const presets = [
  { name: '心动粉', color: '#FF6B9D' },
  { name: '薰衣草', color: '#9B7ED8' },
  { name: '薄荷绿', color: '#6BCB9B' },
  { name: '日落橙', color: '#F5A623' },
  { name: '天空蓝', color: '#5BA0E8' },
  { name: '樱花粉', color: '#FFB7C5' },
]

const bgPresets = [
  { name: '无', value: '' },
  { name: '渐变粉', value: 'linear-gradient(135deg, #FFF5F7 0%, #FFE4EC 100%)' },
  { name: '渐变紫', value: 'linear-gradient(135deg, #F5F0FF 0%, #E8DEFF 100%)' },
  { name: '渐变蓝', value: 'linear-gradient(135deg, #F0F5FF 0%, #DEE8FF 100%)' },
  { name: '渐变暖', value: 'linear-gradient(135deg, #FFF8F0 0%, #FFEED6 100%)' },
]

function setColor(color: string) {
  settings.updateSetting('primaryColor', color)
}

function setBg(bg: string) {
  settings.updateSetting('bgImage', bg)
}

function doExport() {
  exportText.value = settings.exportData()
  showExport.value = true
}

function copyExport() {
  navigator.clipboard.writeText(exportText.value)
    .then(() => { /* 复制成功 */ })
    .catch(() => { /* fallback */ })
}

function doImport() {
  const success = settings.importData(importText.value)
  importMsg.value = success ? '✅ 导入成功！' : '❌ 数据格式错误，请检查'
  setTimeout(() => { importMsg.value = '' }, 3000)
}

function resetAll() {
  if (confirm('确定恢复默认设置吗？')) {
    settings.resetSettings()
    // 需要手动 reload 所有数据？
    location.reload()
  }
}

function handleFileUpload(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    importText.value = reader.result as string
  }
  reader.readAsText(file)
}

// 触发文件选择
const fileInput = ref<HTMLInputElement>()
function triggerFileInput() {
  fileInput.value?.click()
}
</script>

<template>
  <div class="settings-page">
    <div class="page-header">
      <h2>⚙️ 个性化设置</h2>
    </div>

    <!-- 菜单名称 -->
    <section class="setting-section">
      <label class="setting-label">菜单名称</label>
      <input
        class="setting-input"
        :value="settings.settings.menuName"
        @input="settings.updateSetting('menuName', ($event.target as HTMLInputElement).value)"
        placeholder="我们的菜单"
        maxlength="20"
      />
    </section>

    <!-- 昵称 -->
    <section class="setting-section">
      <label class="setting-label">昵称</label>
      <div class="nickname-group">
        <div class="nickname-field">
          <span class="nickname-icon">👦</span>
          <input
            class="setting-input small"
            :value="settings.settings.nickname.him"
            @input="settings.updateSetting('nickname', { ...settings.settings.nickname, him: ($event.target as HTMLInputElement).value })"
            maxlength="10"
          />
        </div>
        <div class="nickname-field">
          <span class="nickname-icon">👧</span>
          <input
            class="setting-input small"
            :value="settings.settings.nickname.her"
            @input="settings.updateSetting('nickname', { ...settings.settings.nickname, her: ($event.target as HTMLInputElement).value })"
            maxlength="10"
          />
        </div>
      </div>
    </section>

    <!-- 主题色 -->
    <section class="setting-section">
      <label class="setting-label">主题色</label>
      <div class="color-picker">
        <button
          v-for="p in presets"
          :key="p.color"
          class="color-dot"
          :class="{ active: settings.settings.primaryColor === p.color }"
          :style="{ background: p.color }"
          :title="p.name"
          @click="setColor(p.color)"
        />
        <div class="custom-color">
          <input
            type="color"
            :value="settings.settings.primaryColor"
            @input="setColor(($event.target as HTMLInputElement).value)"
            class="color-input"
          />
        </div>
      </div>
    </section>

    <!-- 背景风格 -->
    <section class="setting-section">
      <label class="setting-label">背景风格</label>
      <div class="bg-picker">
        <button
          v-for="bg in bgPresets"
          :key="bg.name"
          class="bg-option"
          :class="{ active: settings.settings.bgImage === bg.value }"
          :style="bg.value ? { background: bg.value } : {}"
          @click="setBg(bg.value)"
        >
          {{ bg.value ? '' : '无' }}
        </button>
      </div>
    </section>

    <!-- 暗色模式 -->
    <section class="setting-section row">
      <label class="setting-label">暗色模式</label>
      <label class="toggle">
        <input
          type="checkbox"
          :checked="settings.settings.darkMode"
          @change="settings.updateSetting('darkMode', ($event.target as HTMLInputElement).checked)"
        />
        <span class="toggle-slider" />
      </label>
    </section>

    <!-- 字体 -->
    <section class="setting-section">
      <label class="setting-label">字体</label>
      <select
        class="setting-select"
        :value="settings.settings.fontFamily"
        @change="settings.updateSetting('fontFamily', ($event.target as HTMLSelectElement).value)"
      >
        <option value="'Noto Sans SC', system-ui, sans-serif">默认无衬线</option>
        <option value="'Noto Serif SC', serif">衬线体</option>
        <option value="system-ui, -apple-system, sans-serif">系统字体</option>
      </select>
    </section>

    <!-- 分隔 -->
    <div class="section-divider" />

    <!-- 数据管理 -->
    <section class="setting-section">
      <label class="setting-label">数据管理</label>
      <div class="data-actions">
        <button class="action-btn" @click="doExport">📤 导出数据</button>
        <button class="action-btn" @click="showImport = !showImport">📥 导入数据</button>
        <input
          ref="fileInput"
          type="file"
          accept=".json"
          style="display:none"
          @change="handleFileUpload"
        />
        <button class="action-btn" @click="triggerFileInput">📂 从文件导入</button>
        <button class="action-btn danger" @click="resetAll">🔄 重置所有</button>
      </div>

      <!-- 导出面板 -->
      <div v-if="showExport" class="data-panel">
        <textarea class="data-textarea" :value="exportText" readonly rows="5" />
        <button class="action-btn small" @click="copyExport">📋 复制</button>
        <button class="action-btn small" @click="showExport = false">关闭</button>
      </div>

      <!-- 导入面板 -->
      <div v-if="showImport" class="data-panel">
        <textarea
          v-model="importText"
          class="data-textarea"
          placeholder="粘贴 JSON 数据..."
          rows="5"
        />
        <button class="action-btn small" @click="doImport">导入</button>
        <button class="action-btn small" @click="showImport = false">关闭</button>
        <p v-if="importMsg" class="import-msg">{{ importMsg }}</p>
      </div>
    </section>

    <div class="bottom-spacer" />

    <!-- 版本信息 -->
    <div class="footer-info">
      <p>情侣电子菜单 v1.0</p>
      <p class="footer-heart">💕 用爱烹饪，用心记录</p>
    </div>
  </div>
</template>

<style scoped>
.settings-page {
  padding: 0 0 40px;
}
.page-header {
  padding: 16px 20px 8px;
}
.page-header h2 { margin: 0; font-size: 20px; }

.setting-section {
  padding: 12px 20px;
}
.setting-section.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.setting-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}
.setting-section.row .setting-label {
  margin-bottom: 0;
}
.setting-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  font-size: 15px;
  background: var(--color-bg-card);
  color: var(--color-text-primary);
  outline: none;
  font-family: var(--font-family);
  transition: border-color 0.2s;
}
.setting-input:focus {
  border-color: var(--color-primary);
}
.setting-input.small {
  width: auto;
  flex: 1;
}
.nickname-group {
  display: flex;
  gap: 12px;
}
.nickname-field {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}
.nickname-icon { font-size: 22px; }

.color-picker {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}
.color-dot {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.color-dot.active {
  border-color: var(--color-text-primary);
  transform: scale(1.15);
}
.color-dot:active {
  transform: scale(0.9);
}
.custom-color {
  position: relative;
}
.color-input {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
}
.color-input::-webkit-color-swatch-wrapper {
  padding: 0;
}
.color-input::-webkit-color-swatch {
  border: 2px solid rgba(0,0,0,0.1);
  border-radius: 50%;
}

.bg-picker {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.bg-option {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  border: 2px solid transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--color-text-muted);
  transition: all 0.2s;
  background: var(--color-bg-card);
}
.bg-option.active {
  border-color: var(--color-primary);
  transform: scale(1.05);
}

.toggle {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 26px;
}
.toggle input {
  opacity: 0;
  width: 0; height: 0;
}
.toggle-slider {
  position: absolute;
  inset: 0;
  background: #ccc;
  border-radius: 26px;
  cursor: pointer;
  transition: 0.3s;
}
.toggle-slider::before {
  content: '';
  position: absolute;
  width: 20px; height: 20px;
  left: 3px; top: 3px;
  background: white;
  border-radius: 50%;
  transition: 0.3s;
}
.toggle input:checked + .toggle-slider {
  background: var(--color-primary);
}
.toggle input:checked + .toggle-slider::before {
  transform: translateX(22px);
}

.setting-select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  font-size: 15px;
  background: var(--color-bg-card);
  color: var(--color-text-primary);
  font-family: var(--font-family);
  outline: none;
}

.section-divider {
  height: 1px;
  background: rgba(0,0,0,0.06);
  margin: 8px 20px;
}

.data-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.action-btn {
  padding: 8px 16px;
  background: var(--color-bg-card);
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  font-size: 13px;
  cursor: pointer;
  font-family: var(--font-family);
  color: var(--color-text-primary);
  transition: all 0.2s;
}
.action-btn:active { transform: scale(0.96); }
.action-btn.danger { color: #e74c3c; border-color: #e74c3c; }
.action-btn.small { padding: 6px 12px; font-size: 12px; }
.data-panel {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.data-textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 8px;
  font-size: 12px;
  font-family: monospace;
  background: var(--color-bg-page);
  color: var(--color-text-primary);
  resize: vertical;
}
.import-msg {
  font-size: 13px;
  font-weight: 600;
  margin: 4px 0 0;
}

.footer-info {
  text-align: center;
  padding: 20px;
  color: var(--color-text-muted);
  font-size: 12px;
}
.footer-info p { margin: 2px 0; }
.footer-heart { color: var(--color-primary); }

.bottom-spacer {
  height: 80px;
}
</style>
