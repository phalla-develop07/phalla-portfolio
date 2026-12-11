<script setup>
import { profile } from "../../data/profile";
import { useI18n } from "vue-i18n";

const { t } = useI18n({ useScope: "global" });
const items = [
  { icon: "fa-envelope", label: "contactInfo.email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "fa-phone", label: "contactInfo.phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
  { icon: "fa-location-dot", label: "contactInfo.location", value: profile.location, href: "" },
  { icon: "fa-brands fa-linkedin-in", label: "contactInfo.LinkedIn", value: "phalla-suong", href: profile.linkedin },
  { icon: "fa-brands fa-github", label: "contactInfo.GitHub", value: "phalla-develop07", href: profile.github },
  { icon: "fa-globe", label: "contactInfo.Portfolio", value: "phallaportfolio.vercel.app", href: profile.portfolio },
];
</script>

<template>
  <div>
    <a
      v-for="item in items"
      :key="item.label"
      :href="item.href || undefined"
      :target="item.href ? '_blank' : undefined"
      rel="noopener"
      class="contact-info-item glass-card reveal-left"
      :class="{ 'pe-none': !item.href }"
    >
      <div class="contact-info-icon">
        <i :class="item.icon.includes('fa-brands') ? item.icon : ['fa-solid', item.icon]"></i>
      </div>
      <div>
        <div style="font-size:.78rem;color:var(--text-light);font-weight:600;">{{ t(item.label) }}</div>
        <div style="font-weight:700;">{{ item.value }}</div>
      </div>
    </a>
  </div>
</template>
