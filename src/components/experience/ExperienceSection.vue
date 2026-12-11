<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import ExperienceTimeline from "./ExperienceTimeline.vue";
import { experience } from "../../data/experience";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedExperience = useLocalizedItems(experience, "content.experience", [
  "title",
  "role",
  "period",
  "duration",
  "points",
]);
</script>

<template>
  <section id="experience" class="section">
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.experience.eyebrow')"
        :title="$t('sections.experience.title')"
        :accent="$t('sections.experience.accent')"
        :subtitle="$t('sections.experience.subtitle')"
      />
      <ExperienceTimeline :experience="localizedExperience" />
    </div>
  </section>
</template>
