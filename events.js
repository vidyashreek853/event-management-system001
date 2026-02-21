// Fetch all events and display
async function fetchEvents() {
  const res = await fetch("/api/events");
  const events = await res.json();
  const list = document.getElementById("events-list");
  list.innerHTML = "";
  events.forEach(ev => {
    const div = document.createElement("div");
    div.innerHTML = `<h3>${ev.title}</h3><p>${ev.description}</p><p>${ev.location}</p><p>${new Date(ev.date).toLocaleDateString()}</p><hr>`;
    list.appendChild(div);
  });
}

// Add new event
document.getElementById("addEventForm").addEventListener("submit", async e => {
  e.preventDefault();
  const data = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    location: document.getElementById("location").value,
    date: document.getElementById("date").value
  };

  const res = await fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const ev = await res.json();
  if (res.ok) {
    // Show immediately on page
    const list = document.getElementById("events-list");
    const div = document.createElement("div");
    div.innerHTML = `<h3>${ev.title}</h3><p>${ev.description}</p><p>${ev.location}</p><p>${new Date(ev.date).toLocaleDateString()}</p><hr>`;
    list.appendChild(div);

    // Clear form
    document.getElementById("addEventForm").reset();
  } else {
    alert(ev.message);
  }
});

// Initial load
fetchEvents();