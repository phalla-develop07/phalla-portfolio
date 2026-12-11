<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import HobbyCard from "./HobbyCard.vue";
import { hobbies } from "../../data/hobbies";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const localizedHobbies = useLocalizedItems(hobbies, "content.hobbies", ["name", "description"]);
</script>

<template>
  <section id="hobbies" class="section section-alt">
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.hobbies.eyebrow')"
        :title="$t('sections.hobbies.title')"
        :accent="$t('sections.hobbies.accent')"
      />
      <div class="row g-4">
        <div v-for="(hobby, i) in localizedHobbies" :key="i" class="col-md-4">
          <HobbyCard :hobby="hobby" :delay="i * 0.08" />
        </div>
      </div>
    </div>
  </section>
</template>
