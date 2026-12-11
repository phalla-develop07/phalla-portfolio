<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import EducationCard from "./EducationCard.vue";
import { education } from "../../data/education";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedEducation = useLocalizedItems(education, "content.education", ["degree", "period", "description"]);
</script>

<template>
  <section id="education" class="section">
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.education.eyebrow')"
        :title="$t('sections.education.title')"
        :accent="$t('sections.education.accent')"
      />
      <div class="row justify-content-center">
        <div class="col-lg-9">
          <EducationCard v-for="item in localizedEducation" :key="item.id" :item="item" />
        </div>
      </div>
    </div>
  </section>
</template>
