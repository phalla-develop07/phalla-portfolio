<script setup>
import SectionTitle from "../ui/SectionTitle.vue";
import ContactInfo from "./ContactInfo.vue";
import ContactForm from "./ContactForm.vue";
</script>

<template>
  <section id="contact" class="section section-alt">
    <div class="mesh-bg" aria-hidden="true"></div>
    <div class="container-xl">
      <SectionTitle
        :eyebrow="$t('sections.contact.eyebrow')"
        :title="$t('sections.contact.title')"
        :accent="$t('sections.contact.accent')"
        :subtitle="$t('sections.contact.subtitle')"
      />
      <div class="row g-4">
        <div class="col-lg-5">
          <ContactInfo />
        </div>
        <div class="col-lg-7">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</template>
