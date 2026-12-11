import { computed } from "vue";
import { useI18n } from "vue-i18n";

function useTranslator() {
  const { t, te } = useI18n({ useScope: "global" });

  function translate(key, fallback) {
    if (Array.isArray(fallback)) {
      return fallback.map((value, index) => translate(`${key}.${index}`, value));
    }

    return te(key) ? t(key) : fallback;
  }

  return translate;
}

export function useLocalizedRecord(record, namespace, fields) {
  const translate = useTranslator();

  return computed(() => {
    const localized = { ...record };
    for (const field of fields) {
      localized[field] = translate(`${namespace}.${field}`, record[field]);
    }
    return localized;
  });
}

export function useLocalizedItems(records, namespace, fields) {
  const translate = useTranslator();

  return computed(() =>
    records.map((record, index) => {
      const key = record.id ?? index;
      const localized = { ...record };
      for (const field of fields) {
        localized[field] = translate(`${namespace}.${key}.${field}`, record[field]);
      }
      return localized;
    }),
  );
}
