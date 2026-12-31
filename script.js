
let selectedCategory = "All";

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}

function chooseCategory(category, button) {
  selectedCategory = category;

  document.querySelectorAll(".category").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");
  filterProviders();

  document.getElementById("providers").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function filterProviders() {
  const search = document.getElementById("searchInput")
    .value.trim().toLowerCase();

  let visible = 0;

  document.querySelectorAll(".provider").forEach(card => {
    const category = card.dataset.category || "";
    const keywords = card.innerText.toLowerCase();

    const categoryMatch =
      selectedCategory === "All" ||
      category === selectedCategory;

    const searchMatch = keywords.includes(search);

    const show = categoryMatch && searchMatch;

    card.style.display = show ? "flex" : "none";

    if (show) visible++;
  });

  let empty = document.getElementById("emptyMessage");

  if (visible === 0) {
    if (!empty) {
      empty = document.createElement("div");
      empty.id = "emptyMessage";
      empty.className = "empty";
      empty.textContent =
        "अभी इस Service की Listing नहीं मिली। दूसरी Service खोजें।";

      document.getElementById("providers").appendChild(empty);
    }
  } else if (empty) {
    empty.remove();
  }
}

function openBooking(provider, service) {
  document.getElementById("bookingProvider").value = provider;
  document.getElementById("bookingService").value = service;

  document.getElementById("bookingModal").classList.add("show");
}

function openVendor() {
  document.getElementById("vendorModal").classList.add("show");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("show");
    }
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal").forEach(modal => {
      modal.classList.remove("show");
    });
  }
});

function getSavedData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveData(key, item) {
  try {
    const data = getSavedData(key);
    data.push(item);
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    showToast("Browser में Data सेव नहीं हो पाया।");
    return false;
  }
}

function validMobile(number) {
  return /^[6-9][0-9]{9}$/.test(number);
}

document.getElementById("bookingForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const mobile = document.getElementById("customerMobile")
      .value.trim();

    if (!validMobile(mobile)) {
      showToast("कृपया सही 10 अंकों का मोबाइल नंबर डालें।");
      return;
    }

    const booking = {
      id: "BOOK-" + Date.now(),
      provider: document.getElementById("bookingProvider").value,
      service: document.getElementById("bookingService").value,
      name: document.getElementById("customerName").value.trim(),
      mobile: mobile,
      village: document.getElementById("customerVillage").value.trim(),
      date: document.getElementById("eventDate").value,
      address: document.getElementById("eventAddress").value.trim(),
      notes: document.getElementById("eventNotes").value.trim(),
      createdAt: new Date().toISOString(),
      status: "Demo Request"
    };

    if (saveData("apnaEventBookings", booking)) {
      this.reset();
      closeModal("bookingModal");
      showToast("Booking Request सेव हो गई ❤️");
    }
  }
);

document.getElementById("vendorForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const mobile = document.getElementById("vendorMobile")
      .value.trim();

    if (!validMobile(mobile)) {
      showToast("सही 10 अंकों का मोबाइल नंबर डालें।");
      return;
    }

    const vendor = {
      id: "VENDOR-" + Date.now(),
      name: document.getElementById("vendorName").value.trim(),
      mobile: mobile,
      village: document.getElementById("vendorVillage").value.trim(),
      service: document.getElementById("vendorService").value,
      price: document.getElementById("vendorPrice").value,
      area: document.getElementById("vendorArea").value.trim(),
      status: "Pending Demo",
      createdAt: new Date().toISOString()
    };

    if (saveData("apnaEventVendors", vendor)) {
      this.reset();
      closeModal("vendorModal");
      showToast("Registration Request सेव हो गई ❤️");
    }
  }
);

const dateInput = document.getElementById("eventDate");
dateInput.min = new Date().toISOString().split("T")[0];
