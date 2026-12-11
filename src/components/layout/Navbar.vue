<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { RouterLink } from "vue-router";
import ThemeToggle from "./ThemeToggle.vue";
import { NAV_LINKS } from "../../utils/constants";
import { smoothScrollTo } from "../../utils/animations";
import { profile } from "../../data/profile";
import { useI18n } from "vue-i18n";

const scrolled = ref(false);
const mobileOpen = ref(false);
const { locale, t } = useI18n({ useScope: "global" });

function setLocale(value) {
  locale.value = value;
  localStorage.setItem("locale", value);
  document.documentElement.lang = value;
}

function handleScroll() {
  scrolled.value = window.scrollY > 40;
}

function navigate(id) {
  mobileOpen.value = false;
  smoothScrollTo(id);
}

onMounted(() => window.addEventListener("scroll", handleScroll, { passive: true }));
onBeforeUnmount(() => window.removeEventListener("scroll", handleScroll));
</script>

<template>
  <header class="app-navbar" :class="{ scrolled }">
    <div class="container-xl navbar-inner">
      <RouterLink to="/" class="brand-logo" @click="mobileOpen = false">
        {{ profile.firstName }}<span>.dev</span>
      </RouterLink>

      <nav>
        <ul class="nav-links" :class="{ open: mobileOpen }">
          <li v-for="link in NAV_LINKS" :key="link.to">
            <a href="#" @click.prevent="navigate(link.to)">{{ t(`nav.${link.to}`) }}</a>
          </li>
          <li>
            <RouterLink to="/resume" @click="mobileOpen = false">{{ t("nav.resume") }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div class="nav-actions">
        <div class="language-switch" role="group" :aria-label="t('language.label')">
          <button
            type="button"
            :class="{ active: locale === 'en' }"
            :aria-pressed="locale === 'en'"
            :aria-label="t('language.switchToEnglish')"
            @click="setLocale('en')"
          >EN</button>
          <button
            type="button"
            :class="{ active: locale === 'km' }"
            :aria-pressed="locale === 'km'"
            :aria-label="t('language.switchToKhmer')"
            @click="setLocale('km')"
          >ខ្មែរ</button>
        </div>
        <ThemeToggle />
        <button class="nav-burger" type="button" @click="mobileOpen = !mobileOpen" :aria-expanded="mobileOpen"
          :aria-label="t('ui.toggleNavigation')">
          <i class="fa-solid" :class="mobileOpen ? 'fa-xmark' : 'fa-bars'"></i>
        </button>
      </div>
    </div>
  </header>
</template>
