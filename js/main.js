/* ==========================================================================
   Next U Coaching — Interactive Logic, Filtering & WhatsApp Conversion Flows
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. CENTRAL CONFIGURATION (Update placeholders marked with TODO)
  // ------------------------------------------------------------------------
  const INSTITUTE_CONFIG = {
    name: "Next U Coaching",
    tagline: "QUALITY | DISCIPLINE | CONSISTENCY",
    whatsappNumber: "919119801081", // +91 9119801081 (no '+' or spaces for wa.me)
    primaryPhone: "+91 9119801081",
    secondaryPhone: "+91 9119817007",
    email: "nextumanagement@gmail.com",
    socialLinks: {
      instagram: "https://www.instagram.com/nextu_munshipuliya?bqrl=azhhcGthZDlwaGd4",
      facebook: "https://www.facebook.com/share/1AXQimSypm/",
      youtube: "https://www.youtube.com/@NextU-Coaching",
    },
    // TODO: Optionally add a CRM / Google Apps Script webhook URL for lead storage
    leadWebhookUrl: "",
  };

  // Exact course schedule rules from Next U Coaching
  const COURSE_RULES = {
    "NEET (UG)": {
      timings: "9:00 AM – 8:00 PM",
      allowedBatches: ["Morning Batch", "Noon Batch", "Evening Batch"],
      hint: "NEET (UG) runs 9:00 AM – 8:00 PM with Morning, Noon & Evening batches.",
    },
    "IIT-JEE (Mains & Advanced)": {
      timings: "9:00 AM – 8:00 PM",
      allowedBatches: ["Morning Batch", "Noon Batch", "Evening Batch"],
      hint: "IIT-JEE runs 9:00 AM – 8:00 PM with Morning, Noon & Evening batches.",
    },
    "Class IX – XII (Board Exams & Foundation)": {
      timings: "4:00 PM – 8:00 PM",
      allowedBatches: ["Evening Batch"],
      hint: "Class IX – XII (Boards & Foundation) runs 4:00 PM – 8:00 PM (Evening Batch only).",
    },
    "B.Sc Nursing Entrance": {
      timings: "9:00 AM – 2:00 PM",
      allowedBatches: ["Morning Batch", "Noon Batch"],
      hint: "B.Sc Nursing Entrance runs 9:00 AM – 2:00 PM (Morning / Noon Batch).",
    },
  };

  // ------------------------------------------------------------------------
  // 2. NAVBAR SCROLL STATE, MOBILE DRAWER & ACTIVE SECTION HIGHLIGHT
  // ------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const updateNavbarScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });
  }

  // Footer current year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ------------------------------------------------------------------------
  // 3. COURSE & BATCH FILTERING
  // ------------------------------------------------------------------------
  const streamTabs = document.querySelectorAll("[data-filter-stream]");
  const batchPills = document.querySelectorAll("[data-filter-batch]");
  const courseCards = document.querySelectorAll(".course-card");
  const coursesEmpty = document.getElementById("coursesEmpty");
  const resetCourseFiltersBtn = document.getElementById("resetCourseFilters");

  let activeStream = "all";
  let activeBatch = "all";

  const applyCourseFilters = () => {
    let visibleCount = 0;

    courseCards.forEach((card) => {
      const cardStream = card.getAttribute("data-stream") || "";
      const cardBatches = (card.getAttribute("data-batches") || "").split(" ");

      const matchesStream = activeStream === "all" || cardStream === activeStream;
      const matchesBatch = activeBatch === "all" || cardBatches.includes(activeBatch);

      const isVisible = matchesStream && matchesBatch;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (coursesEmpty) {
      coursesEmpty.hidden = visibleCount > 0;
    }
  };

  streamTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeStream = tab.getAttribute("data-filter-stream") || "all";
      streamTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      applyCourseFilters();
    });
  });

  batchPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeBatch = pill.getAttribute("data-filter-batch") || "all";
      batchPills.forEach((item) => {
        item.classList.toggle("is-active", item === pill);
      });
      applyCourseFilters();
    });
  });

  if (resetCourseFiltersBtn) {
    resetCourseFiltersBtn.addEventListener("click", () => {
      activeStream = "all";
      activeBatch = "all";
      streamTabs.forEach((tab) => {
        const isAll = tab.getAttribute("data-filter-stream") === "all";
        tab.classList.toggle("is-active", isAll);
        tab.setAttribute("aria-selected", String(isAll));
      });
      batchPills.forEach((pill) => {
        pill.classList.toggle("is-active", pill.getAttribute("data-filter-batch") === "all");
      });
      applyCourseFilters();
    });
  }

  // ------------------------------------------------------------------------
  // 4. ENQUIRY MODAL & COURSE PRE-FILLING
  // ------------------------------------------------------------------------
  const enquiryModal = document.getElementById("enquiryModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalCourseSelect = document.getElementById("modal-course");
  const modalScholarshipCheckbox = document.getElementById("modal-scholarship");
  const modalTitle = document.getElementById("modalTitle");
  const modalBadge = document.getElementById("modalBadge");
  const modalNameInput = document.getElementById("modal-name");

  let lastFocusedTrigger = null;

  const syncBatchOptionsForForm = (form) => {
    const courseSelect = form.querySelector(".js-course-select");
    const batchSelect = form.querySelector(".js-batch-select");
    const hintEl = form.querySelector(".js-batch-hint");
    if (!courseSelect || !batchSelect) return;

    const selectedCourse = courseSelect.value;
    const rule = COURSE_RULES[selectedCourse];

    Array.from(batchSelect.options).forEach((opt) => {
      if (!opt.value) return;
      if (!rule) {
        opt.disabled = false;
      } else {
        opt.disabled = !rule.allowedBatches.includes(opt.value);
      }
    });

    if (rule) {
      // Auto-select if only one batch exists (e.g., Evening Batch for Class IX-XII)
      if (rule.allowedBatches.length === 1) {
        batchSelect.value = rule.allowedBatches[0];
      } else if (batchSelect.value && !rule.allowedBatches.includes(batchSelect.value)) {
        batchSelect.value = "";
      }

      if (hintEl) {
        hintEl.textContent = rule.hint;
        hintEl.classList.add("is-visible");
      }
    } else if (hintEl) {
      hintEl.textContent = "";
      hintEl.classList.remove("is-visible");
    }
  };

  const openEnquiryModal = ({ course = "", scholarship = false } = {}) => {
    if (!enquiryModal) return;
    lastFocusedTrigger = document.activeElement;

    if (modalCourseSelect) {
      modalCourseSelect.value = course;
      const modalForm = enquiryModal.querySelector(".js-enquiry-form");
      if (modalForm) syncBatchOptionsForForm(modalForm);
    }

    if (modalScholarshipCheckbox) {
      modalScholarshipCheckbox.checked = Boolean(scholarship);
    }

    if (modalTitle && modalBadge) {
      if (scholarship) {
        modalBadge.textContent = "Scholarship & Admission Test";
        modalTitle.textContent = "Register for Scholarship Test";
      } else if (course) {
        modalBadge.textContent = "Free Demo & Counselling";
        modalTitle.textContent = `Enquire for ${course}`;
      } else {
        modalBadge.textContent = "Free Demo & Admission Enquiry";
        modalTitle.textContent = "Enquire at Next U Coaching";
      }
    }

    enquiryModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalNameInput) {
      setTimeout(() => modalNameInput.focus(), 40);
    }
  };

  const closeEnquiryModal = () => {
    if (!enquiryModal || enquiryModal.hidden) return;
    enquiryModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll(".js-open-enquiry").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const course = trigger.getAttribute("data-course") || "";
      const scholarship = trigger.getAttribute("data-scholarship") === "true";
      openEnquiryModal({ course, scholarship });
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeEnquiryModal);
  }

  if (enquiryModal) {
    enquiryModal.addEventListener("click", (event) => {
      if (event.target === enquiryModal) {
        closeEnquiryModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeEnquiryModal();
    }
  });

  // ------------------------------------------------------------------------
  // 5. FORM VALIDATION, WHATSAPP MESSAGE BUILDER & CALLBACK HANDLER
  // ------------------------------------------------------------------------
  const sanitizeIndianPhone = (rawValue) => {
    const digits = rawValue.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith("0")) {
      return digits.slice(1);
    }
    return digits;
  };

  const setFormFeedback = (form, type, message) => {
    const feedbackEl = form.querySelector(".js-form-feedback");
    if (!feedbackEl) return;
    feedbackEl.className = "form-feedback js-form-feedback";
    if (type === "error") {
      feedbackEl.classList.add("is-error");
    } else if (type === "success") {
      feedbackEl.classList.add("is-success");
    }
    feedbackEl.textContent = message;
  };

  const collectAndValidateForm = (form) => {
    const nameInput = form.querySelector('[name="studentName"]');
    const phoneInput = form.querySelector('[name="phone"]');
    const courseSelect = form.querySelector('[name="course"]');
    const batchSelect = form.querySelector('[name="batch"]');
    const scholarshipBox = form.querySelector('[name="scholarshipInterest"]');

    const studentName = (nameInput?.value || "").trim();
    const cleanPhone = sanitizeIndianPhone(phoneInput?.value || "");
    const course = (courseSelect?.value || "").trim();
    const batch = (batchSelect?.value || "").trim();
    const scholarship = Boolean(scholarshipBox?.checked);

    if (studentName.length < 2) {
      setFormFeedback(form, "error", "Please enter the student's full name.");
      nameInput?.focus();
      return null;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setFormFeedback(form, "error", "Please enter a valid 10-digit Indian mobile number.");
      phoneInput?.focus();
      return null;
    }

    if (!course) {
      setFormFeedback(form, "error", "Please select a target course.");
      courseSelect?.focus();
      return null;
    }

    if (!batch) {
      setFormFeedback(form, "error", "Please select your preferred batch.");
      batchSelect?.focus();
      return null;
    }

    return {
      studentName,
      phone: `+91 ${cleanPhone}`,
      course,
      batch,
      scholarship,
      source: form.getAttribute("data-form-source") || "Website Form",
    };
  };

  const buildWhatsAppUrl = (data) => {
    const rule = COURSE_RULES[data.course];
    const lines = [
      `Hello ${INSTITUTE_CONFIG.name},`,
      `I would like to submit an Admission / Free Demo enquiry:`,
      ``,
      `*Student Name:* ${data.studentName}`,
      `*Phone:* ${data.phone}`,
      `*Target Course:* ${data.course}`,
      `*Preferred Batch:* ${data.batch}${rule ? ` (${rule.timings})` : ""}`,
    ];

    if (data.scholarship) {
      lines.push(`*Scholarship Test:* Yes, interested in registering`);
    }

    lines.push(`*Campus:* Munshipulia, Lucknow`);

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${INSTITUTE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
  };

  const handleEnquirySubmit = (form) => {
    const data = collectAndValidateForm(form);
    if (!data) return;

    // Optional future webhook hook (// TODO: Replace leadWebhookUrl in INSTITUTE_CONFIG if integrating backend/Sheets)
    if (INSTITUTE_CONFIG.leadWebhookUrl) {
      fetch(INSTITUTE_CONFIG.leadWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => {});
    }

    const waUrl = buildWhatsAppUrl(data);
    setFormFeedback(
      form,
      "success",
      `Opening WhatsApp for ${data.studentName} (${data.course} — ${data.batch}). If it does not open automatically, call ${INSTITUTE_CONFIG.primaryPhone}.`
    );
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  document.querySelectorAll(".js-enquiry-form").forEach((form) => {
    const courseSelect = form.querySelector(".js-course-select");
    if (courseSelect) {
      courseSelect.addEventListener("change", () => syncBatchOptionsForForm(form));
      syncBatchOptionsForForm(form);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      handleEnquirySubmit(form);
    });
  });
})();
