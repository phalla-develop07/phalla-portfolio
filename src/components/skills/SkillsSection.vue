<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import SkillCard from "./SkillCard.vue";
import { skillCategories, softSkills } from "../../data/skills";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedCategories = useLocalizedItems(skillCategories, "content.skills", ["title"]);
const localizedSoftSkills = useLocalizedItems(softSkills, "content.skills.softSkills", ["name"]);
</script>

<template>
  <section id="skills" class="section section-alt">
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.skills.eyebrow')"
        :title="$t('sections.skills.title')"
        :accent="$t('sections.skills.accent')"
        :subtitle="$t('sections.skills.subtitle')"
      />

      <div class="row g-4 mb-5">
        <div v-for="(cat, i) in localizedCategories" :key="cat.id" class="col-md-4">
          <SkillCard :category="cat" :delay="i * 0.1" />
        </div>
      </div>

      <h3 class="text-center mb-4 reveal" style="font-size:1.3rem;">{{ $t("sections.skills.softSkills") }}</h3>
      <div class="d-flex flex-wrap justify-content-center gap-3">
        <div
          v-for="(s, i) in localizedSoftSkills"
          :key="i"
          class="glass-card reveal d-flex align-items-center gap-2"
          :style="{ padding: '0.8rem 1.3rem', transitionDelay: `${i * 0.05}s` }"
        >
          <i class="fa-solid" :class="s.icon" style="color:var(--color-primary)"></i>
          <span style="font-weight:600;font-size:.92rem;">{{ s.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
