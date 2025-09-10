const apiURL = "https://64f0f41c8a8b66ecf778fd12.mockapi.io/contacts"; 
const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("search");

async function getContacts() {
  try {
    const res = await fetch(apiURL);
    const data = await res.json();
    displayContacts(data);
  } catch (err) {
    console.error("Error fetching contacts:", err);
  }
}

function displayContacts(contacts) {
  contactList.innerHTML = "";
  contacts.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${contact.name}</strong> - ${contact.phone}
      <button onclick="deleteContact(${contact.id})">❌</button>
      <button onclick="updateContact(${contact.id}, '${contact.name}', '${contact.phone}')">✏️</button>
    `;
    contactList.appendChild(li);
  });
}

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  try {
    await fetch(apiURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone })
    });
    getContacts();
    contactForm.reset();
  } catch (err) {
    console.error("Error adding contact:", err);
  }
});

async function deleteContact(id) {
  try {
    await fetch(`${apiURL}/${id}`, { method: "DELETE" });
    getContacts();
  } catch (err) {
    console.error("Error deleting contact:", err);
  }
}

async function updateContact(id, oldName, oldPhone) {
  const name = prompt("Enter new name:", oldName);
  const phone = prompt("Enter new phone:", oldPhone);

  if (name && phone) {
    try {
      await fetch(`${apiURL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone })
      });
      getContacts();
    } catch (err) {
      console.error("Error updating contact:", err);
    }
  }
}

searchInput.addEventListener("input", async () => {
  const searchValue = searchInput.value.toLowerCase();
  try {
    const res = await fetch(apiURL);
    const data = await res.json();
    const filtered = data.filter(c =>
      c.name.toLowerCase().includes(searchValue) ||
      c.phone.includes(searchValue)
    );
    displayContacts(filtered);
  } catch (err) {
    console.error("Error searching contact:", err);
  }
});

getContacts();
