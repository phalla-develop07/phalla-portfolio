<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import SectionTitle from "../ui/SectionTitle.vue";
import ProjectFilter from "./ProjectFilter.vue";
import ProjectCard from "./ProjectCard.vue";
import { projects, projectFilters } from "../../data/projects";
import { usePortfolioStore } from "../../store/portfolioStore";
import { useScrollAnimation } from "../../composables/useScrollAnimation";
import { useI18n } from "vue-i18n";
import { useLocalizedItems } from "../../composables/useLocalizedContent";

const store = usePortfolioStore();
const { activeProjectFilter } = storeToRefs(store);
const { refreshObserver } = useScrollAnimation();
const { t } = useI18n({ useScope: "global" });
const localizedProjects = useLocalizedItems(projects, "content.projects", ["title", "category", "description"]);
const localizedFilters = computed(() => projectFilters.map((filter) => t(`content.projectFilters.${filter}`)));

const filtered = computed(() => {
  if (activeProjectFilter.value === "All") return localizedProjects.value;
  return localizedProjects.value.filter(
    (project) => projects.find((item) => item.id === project.id)?.category === activeProjectFilter.value,
  );
});

function setFilter(filter) {
  const index = localizedFilters.value.indexOf(filter);
  store.setProjectFilter(projectFilters[index] ?? "All");
  requestAnimationFrame(() => setTimeout(refreshObserver, 50));
}
</script>

<template>
  <section id="projects" class="section section-alt">
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.projects.eyebrow')"
        :title="$t('sections.projects.title')"
        :accent="$t('sections.projects.accent')"
        :subtitle="$t('sections.projects.subtitle')"
      />
      <ProjectFilter :filters="localizedFilters" :active="t(`content.projectFilters.${activeProjectFilter}`)" @update:active="setFilter" />

      <div class="row g-4">
        <div v-for="(project, i) in filtered" :key="project.id" class="col-md-6 col-lg-4">
          <ProjectCard :project="project" :delay="i * 0.08" />
        </div>
      </div>
    </div>
  </section>
</template>
