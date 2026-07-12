import {
  resolveContactPrefill,
  validateContactForm,
} from "../lib/contactForm";

function hasFieldValue(field: Element) {
  if (field instanceof HTMLInputElement && field.type === "checkbox") {
    return field.checked;
  }

  if (
    field instanceof HTMLInputElement ||
    field instanceof HTMLSelectElement ||
    field instanceof HTMLTextAreaElement
  ) {
    return Boolean(field.value.trim());
  }

  return false;
}

function getSelectedLabel(select: HTMLSelectElement) {
  return select.options[select.selectedIndex]?.textContent?.trim() || "";
}

function syncEnhancedSelect(select: HTMLSelectElement) {
  const wrapper = select.closest<HTMLElement>("[data-enhanced-select]");
  if (!wrapper) return;

  const value = wrapper.querySelector("[data-select-value]");
  const options = wrapper.querySelectorAll("[data-select-option]");
  if (value) value.textContent = getSelectedLabel(select);
  wrapper.classList.toggle("is-placeholder", !select.value);

  options.forEach((option) => {
    const active = option instanceof HTMLElement && option.dataset.value === select.value;
    option.classList.toggle("is-active", active);
    option.setAttribute("aria-selected", String(active));
    if (option instanceof HTMLElement) {
      option.tabIndex = active ? 0 : -1;
    }
  });
}

function closeAllSelects(except?: Element | null) {
  document.querySelectorAll<HTMLElement>("[data-enhanced-select].is-open").forEach((wrapper) => {
    if (wrapper !== except) {
      wrapper.classList.remove("is-open");
      wrapper.querySelector("[data-select-list]")?.setAttribute("hidden", "");
      wrapper.querySelector("[data-select-button]")?.setAttribute("aria-expanded", "false");
    }
  });
}

function setSelectValue(select: HTMLSelectElement | null, value?: string) {
  if (!select || !value) return;

  const matchedOption = Array.from(select.options).find(
    (option) => option.value === value || option.textContent?.trim() === value,
  );

  if (!matchedOption) return;

  select.value = matchedOption.value;
  syncEnhancedSelect(select);
  select.dispatchEvent(new Event("input", { bubbles: true }));
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

function enhanceSelects(form: HTMLFormElement) {
  form.querySelectorAll("[data-enhance-select]").forEach((select) => {
    if (!(select instanceof HTMLSelectElement) || select.closest("[data-enhanced-select]")) return;

    const wrapper = document.createElement("div");
    wrapper.className = "form-select";
    wrapper.dataset.enhancedSelect = "";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "form-select__button";
    button.dataset.selectButton = "";
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-expanded", "false");
    button.innerHTML =
      '<span class="form-select__value" data-select-value></span><span class="form-select__chevron" aria-hidden="true">⌄</span>';

    const list = document.createElement("div");
    list.className = "form-select__list";
    list.dataset.selectList = "";
    list.setAttribute("role", "listbox");
    list.hidden = true;

    Array.from(select.options).forEach((nativeOption) => {
      if (nativeOption.disabled) return;

      const option = document.createElement("button");
      option.type = "button";
      option.className = "form-select__option";
      option.dataset.selectOption = "";
      option.dataset.value = nativeOption.value;
      option.setAttribute("role", "option");
      option.textContent = nativeOption.textContent || "";
      option.addEventListener("click", (event) => {
        event.stopPropagation();
        select.value = nativeOption.value;
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
        syncEnhancedSelect(select);
        closeAllSelects();
        button.focus();
      });
      list.appendChild(option);
    });

    select.parentNode?.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    wrapper.appendChild(button);
    wrapper.appendChild(list);
    syncEnhancedSelect(select);

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !wrapper.classList.contains("is-open");
      closeAllSelects(wrapper);
      wrapper.classList.toggle("is-open", willOpen);
      list.hidden = !willOpen;
      button.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        const selectedOption = list.querySelector<HTMLElement>("[aria-selected='true']");
        const firstOption = list.querySelector<HTMLElement>("[data-select-option]");
        (selectedOption ?? firstOption)?.focus();
      }
    });

    button.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "Enter", " "].includes(event.key)) return;
      event.preventDefault();
      button.click();
    });

    list.addEventListener("keydown", (event) => {
      const options = Array.from(list.querySelectorAll<HTMLElement>("[data-select-option]"));
      const currentIndex = Math.max(0, options.indexOf(document.activeElement as HTMLElement));
      if (event.key === "Escape") {
        closeAllSelects();
        button.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        options[(currentIndex + direction + options.length) % options.length]?.focus();
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.click();
        }
      }
    });

    select.addEventListener("change", () => syncEnhancedSelect(select));
  });
}

function applyContactPrefill(form: HTMLFormElement, params: URLSearchParams = new URLSearchParams(window.location.search)) {
  const prefill = resolveContactPrefill(params);
  const projectType = form.querySelector<HTMLSelectElement>("[data-project-type]");
  const serviceLane = form.querySelector<HTMLSelectElement>("[data-service-lane]");
  const inspirationSelect = form.querySelector<HTMLSelectElement>("[data-inspiration-select]");
  const timeline = form.querySelector<HTMLSelectElement>("#timeline");
  const sourceContext = form.querySelector<HTMLInputElement>("[data-source-context]");

  setSelectValue(projectType, prefill.projectType);
  setSelectValue(serviceLane, prefill.serviceLane);
  setSelectValue(inspirationSelect, prefill.inspiration);
  setSelectValue(timeline, prefill.timeline);

  if (sourceContext) {
    const parts = [
      prefill.serviceLane && `lane:${prefill.serviceLane}`,
      prefill.projectType && `service:${prefill.projectType}`,
      prefill.inspiration && `inspiration:${prefill.inspiration}`,
    ].filter(Boolean);
    if (parts.length) sourceContext.value = parts.join(" | ");
  }

  return prefill;
}

let documentListenersBound = false;

function bindDocumentListeners() {
  if (documentListenersBound) return;
  documentListenersBound = true;

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest("[data-enhanced-select]")) return;
    if (target instanceof Node && target.parentElement?.closest("[data-enhanced-select]")) return;
    closeAllSelects();
  });

  // Same-page lane/service/inspiration deep links: apply prefill without full reload
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest<HTMLAnchorElement>('a[href*="/contact/"]');
    if (!link) return;

    let url: URL;
    try {
      url = new URL(link.href, window.location.origin);
    } catch {
      return;
    }

    if (url.pathname.replace(/\/$/, "") !== "/contact") return;
    if (![...url.searchParams.keys()].some((key) => ["lane", "service", "inspiration", "template"].includes(key))) {
      return;
    }

    if (window.location.pathname.replace(/\/$/, "") !== "/contact") return;

    const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
    if (!form) return;

    event.preventDefault();
    const next = `${url.pathname}${url.search}${url.hash || "#project-inquiry"}`;
    history.replaceState(null, "", next);
    applyContactPrefill(form, url.searchParams);
    form.dispatchEvent(new Event("contact-prefill", { bubbles: true }));
    document.querySelector(url.hash || "#project-inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form || form.dataset.contactFormReady === "true") return;
  form.dataset.contactFormReady = "true";

  const formConfigured = form.dataset.formConfigured === "true";
  let googleFormFieldMap: Record<string, string> = {};
  try {
    googleFormFieldMap = JSON.parse(form.dataset.googleFieldMap || "{}") as Record<string, string>;
  } catch {
    googleFormFieldMap = {};
  }
  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const submitButton = form.querySelector<HTMLButtonElement>("[data-submit-button]");
  const params = new URLSearchParams(window.location.search);
  const sourceContext = form.querySelector<HTMLInputElement>("[data-source-context]");
  const progressFill = form.querySelector<HTMLElement>("[data-form-progress]");
  const progressLabel = form.querySelector<HTMLElement>("[data-form-progress-label]");

  const requiredFields = form.querySelectorAll(
    "input[required], select[required], textarea[required]",
  );

  const updateProgress = () => {
    const total = requiredFields.length;
    if (total === 0) {
      if (progressFill) progressFill.style.width = "0%";
      if (progressLabel) progressLabel.textContent = "0% complete";
      return;
    }
    let filled = 0;
    requiredFields.forEach((field) => {
      if (hasFieldValue(field)) filled++;
    });
    const pct = Math.round((filled / total) * 100);
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressLabel) progressLabel.textContent = `${pct}% complete`;
  };

  const clearFieldError = (input: HTMLElement) => {
    if (
      input instanceof HTMLInputElement ||
      input instanceof HTMLSelectElement ||
      input instanceof HTMLTextAreaElement
    ) {
      input.setCustomValidity("");
    }
    const field = input.closest<HTMLElement>(".field, .consent-field");
    field?.classList.remove("is-invalid");
    const errorEl = field?.querySelector<HTMLElement>("[data-field-error]");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  };

  form
    .querySelectorAll(".field input, .field select, .field textarea, .consent-field input")
    .forEach((input) => {
    const field = input.closest(".field");
    const sync = () => {
      const filled = hasFieldValue(input);
      if (field) {
        field.classList.toggle("is-filled", filled);
        field.classList.toggle("is-focused", document.activeElement === input);
      }
      if (input instanceof HTMLElement) clearFieldError(input);
      updateProgress();
    };
    input.addEventListener("focus", sync);
    input.addEventListener("blur", sync);
    input.addEventListener("input", sync);
    input.addEventListener("change", sync);
  });

  enhanceSelects(form);
  bindDocumentListeners();
  form.addEventListener("contact-prefill", () => updateProgress());

  applyContactPrefill(form, params);
  updateProgress();

  const showStatus = (message: string, state: "success" | "error") => {
    if (!status) return;
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = message;
  };

  if (params.get("sent") === "1") {
    showStatus("Thanks — your inquiry was sent. We will respond within one business day.", "success");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validateContactForm(form)) return;

    if (!formConfigured || !form.action) {
      showStatus("The inquiry form is not configured yet. Email info@geekhoppers.com directly.", "error");
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
    }

    showStatus("Sending your inquiry...", "success");

    try {
      const payload = new FormData(form);
      const googlePayload = new FormData();
      for (const [formName, entryId] of Object.entries(googleFormFieldMap)) {
        if (!entryId) continue;
        const value = payload.get(formName);
        if (value == null || value === "") continue;
        googlePayload.append(entryId, String(value));
      }
      googlePayload.append("submit", "Submit");
      googlePayload.append("fvv", "1");
      googlePayload.append("pageHistory", "0");

      if ([...googlePayload.keys()].length === 0) {
        throw new Error("Google Form field mapping is not configured");
      }

      await fetch(form.action, {
        method: "POST",
        mode: "no-cors",
        body: googlePayload,
      });

      form.reset();
      if (sourceContext) sourceContext.value = "";
      form.querySelectorAll("[data-enhance-select]").forEach((select) => {
        if (select instanceof HTMLSelectElement) syncEnhancedSelect(select);
      });
      updateProgress();
      showStatus("Thanks — your inquiry was sent. We will respond within one business day.", "success");
      history.replaceState(null, "", `${window.location.pathname}?sent=1#project-inquiry`);
    } catch {
      showStatus("We could not send your inquiry. Please try again or email info@geekhoppers.com.", "error");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
      }
    }
  });
}

initContactForm();
document.addEventListener("astro:page-load", initContactForm);