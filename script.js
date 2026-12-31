
function showMessage(message) {
  let toast = document.getElementById("apnaToast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "apnaToast";
    toast.style.cssText =
      "position:fixed;bottom:25px;left:5%;width:90%;" +
      "background:#32105e;color:white;padding:16px;" +
      "border-radius:14px;text-align:center;z-index:99999;" +
      "font-size:16px;box-shadow:0 5px 25px #0003";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(window.apnaToastTimer);
  window.apnaToastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}

// Service selection
function choose(service) {
  const search = document.getElementById("search");

  if (search) {
    search.value =
      service === "All" ? "" :
      service === "DJ Booking" ? "DJ" :
      service === "Tent House" ? "Tent" :
      service === "Mehndi" ? "Mehndi" : service;
  }

  searchServices();

  const providers = document.getElementById("providers");
  if (providers) {
    providers.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

// Search services
function searchServices() {
  const search = document.getElementById("search");
  if (!search) return;

  const value = search.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".provider");

  let count = 0;

  cards.forEach(card => {
    const text = (
      (card.dataset.name || "") + " " +
      card.innerText
    ).toLowerCase();

    const visible = text.includes(value);
    card.style.display = visible ? "flex" : "none";

    if (visible) count++;
  });

  let empty = document.getElementById("apnaEmpty");

  if (count === 0) {
    if (!empty) {
      empty = document.createElement("p");
      empty.id = "apnaEmpty";
      empty.style.cssText =
        "padding:25px;text-align:center;color:#777";
      empty.textContent = "अभी यह Service उपलब्ध नहीं है।";
      document.getElementById("providers")?.appendChild(empty);
    }
  } else {
    empty?.remove();
  }
}

// Booking popup
function book(service) {
  document.getElementById("apnaBookingModal")?.remove();

  const modal = document.createElement("div");
  modal.id = "apnaBookingModal";

  modal.style.cssText =
    "position:fixed;inset:0;background:#160c20cc;" +
    "display:flex;align-items:center;justify-content:center;" +
    "z-index:99998;padding:15px;";

  modal.innerHTML = `
    <div style="background:white;color:#25143b;width:100%;
    max-width:420px;border-radius:22px;padding:24px;
    max-height:90vh;overflow:auto;">

      <div style="display:flex;justify-content:space-between;
      align-items:center;">
        <h2 style="margin:0;color:#57218a;">Booking करें</h2>
        <button type="button" id="apnaClose"
        style="border:0;background:#eee;border-radius:50%;
        padding:9px 13px;font-size:20px;">×</button>
      </div>

      <p style="color:#777;">Service: ${service}</p>

      <form id="apnaBookingForm">
        <label>आपका नाम</label>
        <input name="name" required placeholder="अपना नाम लिखें"
        style="width:100%;padding:13px;margin:8px 0 15px;
        border:1px solid #ddd;border-radius:10px;">

        <label>मोबाइल नंबर</label>
        <input name="mobile" required type="tel"
        pattern="[6-9][0-9]{9}" maxlength="10"
        placeholder="10 अंकों का नंबर"
        style="width:100%;padding:13px;margin:8px 0 15px;
        border:1px solid #ddd;border-radius:10px;">

        <label>गाँव का नाम</label>
        <input name="village" required placeholder="अपना गाँव"
        style="width:100%;padding:13px;margin:8px 0 15px;
        border:1px solid #ddd;border-radius:10px;">

        <label>कार्यक्रम की तारीख</label>
        <input name="date" required type="date"
        style="width:100%;padding:13px;margin:8px 0 20px;
        border:1px solid #ddd;border-radius:10px;">

        <button type="submit"
        style="width:100%;padding:15px;background:#7027a5;
        color:white;border:0;border-radius:12px;
        font-size:17px;font-weight:bold;">
          Booking Request भेजें
        </button>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  const date = modal.querySelector('[name="date"]');
  date.min = new Date().toISOString().split("T")[0];

  modal.querySelector("#apnaClose").onclick = () => modal.remove();

  modal.onclick = event => {
    if (event.target === modal) modal.remove();
  };

  modal.querySelector("#apnaBookingForm").onsubmit = event => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(event.target));

    const booking = {
      ...data,
      service,
      id: "APNA-" + Date.now(),
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    try {
      const old = JSON.parse(
        localStorage.getItem("apnaEventBookings") || "[]"
      );

      if (!Array.isArray(old)) throw new Error("Invalid data");

      old.push(booking);
      localStorage.setItem(
        "apnaEventBookings",
        JSON.stringify(old)
      );

      modal.remove();
      showMessage("आपकी Booking Request सेव हो गई ❤️");
    } catch {
      showMessage("Booking सेव नहीं हुई। दोबारा कोशिश करें।");
    }
  };
};

// Search typing
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("search");

  if (search) {
    search.addEventListener("input", searchServices);
  }
});
