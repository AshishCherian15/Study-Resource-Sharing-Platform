document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-resource-form]');
  if (!form) {
    return;
  }

  const fileSection = form.querySelector('[data-file-section]');
  const linkSection = form.querySelector('[data-link-section]');
  const fileInput = form.querySelector('input[name="resourceFile"]');
  const linkInput = form.querySelector('input[name="linkUrl"]');
  const radios = form.querySelectorAll('[data-resource-type]');

  const syncSections = () => {
    const selectedType = form.querySelector('input[name="resourceType"]:checked')?.value || 'file';
    const showFile = selectedType === 'file';

    fileSection.classList.toggle('hidden', !showFile);
    linkSection.classList.toggle('hidden', showFile);

    fileInput.required = showFile;
    linkInput.required = !showFile;
  };

  radios.forEach((radio) => radio.addEventListener('change', syncSections));
  syncSections();
});
