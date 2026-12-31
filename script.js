
"use strict";

let selectedCategory = "All";

function chooseCategory(category, button) {
  selectedCategory = category;

  // Sabhi category buttons se purana selected border hatao
  document.querySelectorAll(".category").forEach(function (item) {
    item.classList.remove("active");
  });

  // Sirf click kiye hue button par blue border lagao
  if (button) {
    button.classList.add("active");
  } else {
    const selectedButton = document.querySelector(
      '.category[data-category="' + category + '"]'
    );
    if (selectedButton) selectedButton.classList.add("active");
  }

  filterProviders();
}

function filterProviders() {
  const searchInput = document.getElementById("searchInput");
  const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const providers = document.querySelectorAll(".provider");
  let visibleCount = 0;

  providers.forEach(function (provider) {
    const category = provider.dataset.category;
    const text = provider.textContent.toLowerCase();

    const categoryMatch =
      selectedCategory === "All" || category === selectedCategory;

    const searchMatch = text.includes(searchText);
    const show = categoryMatch && searchMatch;

    provider.style.display = show ? "" : "none";

    if (show) visibleCount++;
  });

  let emptyMessage = document.getElementById("noResults");

  if (visibleCount === 0) {
    if (!emptyMessage) {
      emptyMessage = document.createElement("div");
      emptyMessage.id = "noResults";
      emptyMessage.className = "empty";
      emptyMessage.textContent =
        "Maaf kijiye, is category mein koi service nahi mili.";
      document.getElementById("providers").appendChild(emptyMessage);
    }
  } else if (emptyMessage) {
    emptyMessage.remove();
  }
}

function openBooking(provider, service) {
  document.getElementById("bookingProvider").value = provider;
  document.getElementById("bookingService").value = service;
  document.getElementById("bookingModal").classList.add("show");
  document.body.style.overflow = "hidden";
}

function openVendor() {
  document.getElementById("vendorModal").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("show");

  if (!document.querySelector(".modal.show")) {
    document.body.style.overflow = "";
  }
}

function modalBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

function getSavedData(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
}

function saveData(key, record) {
  const records = getSavedData(key);
  records.push(record);
  localStorage.setItem(key, JSON.stringify(records));
}

document.addEventListener("DOMContentLoaded", function () {
  // Event date mein aaj se pehle ki date select nahi hogi
  const dateInput = document.getElementById("eventDate");
  if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    dateInput.min = year + "-" + month + "-" + day;
  }

  // Booking form
  const bookingForm = document.getElementById("bookingForm");

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const formData = new FormData(bookingForm);
    const booking = {
      provider: document.getElementById("bookingProvider").value,
      service: document.getElementById("bookingService").value,
      customerName: formData.get("customerName").trim(),
      customerMobile: formData.get("customerMobile").trim(),
      customerVillage: formData.get("customerVillage").trim(),
      eventDate: formData.get("eventDate"),
      eventAddress: formData.get("eventAddress").trim(),
      eventNotes: formData.get("eventNotes").trim(),
      createdAt: new Date().toISOString()
    };

    try {
      saveData("apnaEventBookings", booking);
      bookingForm.reset();
      closeModal("bookingModal");
      showToast("Booking request is browser mein save ho gayi!");
    } catch (error) {
      showToast("Booking save nahi ho payi. Browser storage check karein.");
    }
  });

  // Vendor registration form
  const vendorForm = document.getElementById("vendorForm");

  vendorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!vendorForm.reportValidity()) return;

    const formData = new FormData(vendorForm);
    const vendor = {
      vendorName: formData.get("vendorName").trim(),
      vendorMobile: formData.get("vendorMobile").trim(),
      vendorVillage: formData.get("vendorVillage").trim(),
      vendorService: formData.get("vendorService"),
      vendorPrice: formData.get("vendorPrice"),
      vendorArea: formData.get("vendorArea").trim(),
      createdAt: new Date().toISOString()
    };

    try {
      saveData("apnaEventVendors", vendor);
      vendorForm.reset();
      closeModal("vendorModal");
      showToast("Vendor details browser mein save ho gayi!");
    } catch (error) {
      showToast("Details save nahi hui. Browser storage check karein.");
    }
  });

  // Escape button se modal band hoga
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.show").forEach(function (modal) {
        closeModal(modal.id);
      });
    }
  });

  // Starting par All Services selected rahega
  chooseCategory("All");
});
