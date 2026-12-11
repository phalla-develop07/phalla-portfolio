<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import ReferenceCard from "./ReferenceCard.vue";
import { references } from "../../data/references";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedReferences = useLocalizedItems(references, "content.references", ["position"]);
</script>

<template>
  <section id="references" class="section">
    <div class="container-xl">
      <SectionTitle :eyebrow="$t('sections.references.eyebrow')" :title="$t('sections.references.title')" />
      <div class="row g-4 justify-content-center">
        <div v-for="(ref, i) in localizedReferences" :key="ref.id" class="col-md-6 col-lg-4">
          <ReferenceCard :reference="ref" :delay="i * 0.08" />
        </div>
      </div>
    </div>
  </section>
</template>
