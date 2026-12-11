<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import { whyHireMe } from "../../data/whyHireMe";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedReasons = useLocalizedItems(whyHireMe, "content.whyHireMe", ["title", "description"]);
</script>

<template>
  <section id="why-hire-me" class="section section-alt">
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.hire.eyebrow')"
        :title="$t('sections.hire.title')"
        :accent="$t('sections.hire.accent')"
        :subtitle="$t('sections.hire.subtitle')"
      />
      <div class="row g-4">
        <div v-for="(item, i) in localizedReasons" :key="i" class="col-md-6 col-lg-4">
          <div class="hire-card glass-card reveal" :style="{ transitionDelay: `${i * 0.06}s` }">
            <div class="hire-icon-badge">
              <i class="fa-solid" :class="item.icon"></i>
            </div>
            <h4 style="font-size:1.05rem;margin-bottom:.4rem;">{{ item.title }}</h4>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
