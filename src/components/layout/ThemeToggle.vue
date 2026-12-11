<script setup>
import { useTheme } from "../../composables/useTheme";
import { useI18n } from "vue-i18n";

const { isDark, toggleTheme } = useTheme();
const { t } = useI18n({ useScope: "global" });
</script>

<template>
  <button
    class="theme-toggle-btn"
    type="button"
    @click="toggleTheme"
    :aria-label="isDark ? t('ui.switchToLightMode') : t('ui.switchToDarkMode')"
  >
    <i class="fa-solid" :class="isDark ? 'fa-sun' : 'fa-moon'"></i>
  </button>
</template>
