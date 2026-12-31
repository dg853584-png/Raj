
function book(service) {
  const name = prompt("आपका नाम लिखें:");
  if (!name || !name.trim()) return;

  const mobile = prompt("अपना मोबाइल नंबर लिखें:");
  if (!mobile || !/^[6-9]\d{9}$/.test(mobile.trim())) {
    alert("सही 10 अंकों का मोबाइल नंबर डालें।");
    return;
  }

  const village = prompt("अपने गाँव का नाम लिखें:");
  if (!village || !village.trim()) return;

  const date = prompt("कार्यक्रम की तारीख लिखें (DD-MM-YYYY):");
  if (!date || !date.trim()) return;

  const booking = {
    service,
    name: name.trim(),
    mobile: mobile.trim(),
    village: village.trim(),
    date: date.trim(),
    status: "Demo request"
  };

  const bookings = JSON.parse(
    localStorage.getItem("apnaEventBookings") || "[]"
  );

  bookings.push(booking);

  localStorage.setItem(
    "apnaEventBookings",
    JSON.stringify(bookings)
  );

  alert("आपकी Booking Request सेव हो गई है! ❤️");
}

function choose(service) {
  document.getElementById("search").value = service;
  searchServices();
}

function searchServices() {
  const value = document
    .getElementById("search")
    .value.toLowerCase();

  document.querySelectorAll(".provider").forEach(item => {
    item.style.display = item.innerText
      .toLowerCase()
      .includes(value) ? "flex" : "none";
  });
}
