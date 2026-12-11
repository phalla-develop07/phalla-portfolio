<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import LanguageCard from "./LanguageCard.vue";
import { languages } from "../../data/languages";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedLanguages = useLocalizedItems(languages, "content.languages", ["name", "level"]);
</script>

<template>
  <section id="languages" class="section section-alt">
    <div class="container-xl">
      <SectionTitle :eyebrow="$t('sections.languages.eyebrow')" :title="$t('sections.languages.title')" />
      <div class="row g-4 justify-content-center">
        <div v-for="(lang, i) in localizedLanguages" :key="i" class="col-6 col-md-3">
          <LanguageCard :lang="lang" :delay="i * 0.1" />
        </div>
      </div>
    </div>
  </section>
</template>
