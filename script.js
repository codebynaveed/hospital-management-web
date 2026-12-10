// Simple state stored in browser localStorage
const DB_KEY = "simple_hms_data";
let isLoggedIn = false;

const defaultData = {
  patients: [
    {
      id: 1,
      name: "Ali Khan",
      address: "Quetta",
      phone: "03001112233",
      age: 30,
      sex: "Male",
      illness: "Fever",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      address: "Lahore",
      phone: "03214445566",
      age: 25,
      sex: "Female",
      illness: "Checkup",
    },
  ],
  doctors: [
    {
      id: 1,
      name: "Dr. Vivek",
      specialisation: "Psychiatry",
      address: "Block A",
      phone: "03009998877",
    },
    {
      id: 2,
      name: "Dr. Sreeram",
      specialisation: "Medicine",
      address: "Block B",
      phone: "03112223344",
    },
  ],
  bills: [{ patientId: 1, item: "Consultation", amount: 50 }],
  contacts: [],
};

function loadData() {
  const saved = localStorage.getItem(DB_KEY);
  if (!saved) {
    localStorage.setItem(DB_KEY, JSON.stringify(defaultData));
    return JSON.parse(JSON.stringify(defaultData));
  }
  return JSON.parse(saved);
}

function saveData(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}

// Navigation between sections
function showSection(sectionId) {
  if (sectionId === "menuSection" && !isLoggedIn) {
    alert("Pehle Home page par admin / admin se login karein.");
    sectionId = "homeSection";
  }

  document
    .querySelectorAll(".section")
    .forEach((sec) => sec.classList.remove("active"));
  document.getElementById(sectionId).classList.add("active");

  if (sectionId === "menuSection") {
    renderPatients();
    renderDoctors();
    renderBillPatientOptions();
    renderBill();
  }
  if (sectionId === "contactSection") {
    renderContacts();
  }
}

// Tabs inside Menu
function showTab(tabId) {
  document
    .querySelectorAll(".tab-content")
    .forEach((tab) => tab.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");

  if (tabId === "patientsTab") renderPatients();
  if (tabId === "doctorsTab") renderDoctors();
  if (tabId === "billingTab") {
    renderBillPatientOptions();
    renderBill();
  }
}

// Login / Logout (admin / admin)
function loginAdmin() {
  const u = document.getElementById("loginUser").value.trim();
  const p = document.getElementById("loginPass").value.trim();
  const msg = document.getElementById("loginMsg");

  if (u === "admin" && p === "admin") {
    isLoggedIn = true;
    msg.textContent = "Login successful!";
    showSection("menuSection");
  } else {
    msg.textContent = "Wrong credentials! Use admin and admin.";
  }
}

function logoutAdmin() {
  isLoggedIn = false;
  showSection("homeSection");
}

// Add Outpatient
function addPatient() {
  const name = document.getElementById("pName").value.trim();
  const address = document.getElementById("pAddress").value.trim();
  const phone = document.getElementById("pPhone").value.trim();
  const age = document.getElementById("pAge").value.trim();
  const sex = document.getElementById("pSex").value.trim();
  const illness = document.getElementById("pIllness").value.trim();

  if (!name || !address || !phone || !age || !sex || !illness) {
    document.getElementById("patientMsg").textContent =
      "Sab fields fill karein.";
    return;
  }

  const data = loadData();
  const nextId = data.patients.length
    ? Math.max(...data.patients.map((x) => x.id)) + 1
    : 1;
  data.patients.push({ id: nextId, name, address, phone, age, sex, illness });
  saveData(data);

  document.getElementById("patientMsg").textContent =
    "Patient saved! ID: " + nextId;
  ["pName", "pAddress", "pPhone", "pAge", "pSex", "pIllness"].forEach((id) => {
    document.getElementById(id).value = "";
  });
}

// Render & Edit Patients
function renderPatients() {
  const data = loadData();
  const tbody = document.getElementById("patientsTableBody");
  tbody.innerHTML = "";

  data.patients.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.address}</td>
      <td>${p.phone}</td>
      <td>${p.age}</td>
      <td>${p.sex}</td>
      <td>${p.illness}</td>
      <td><button onclick="openEditPatient(${p.id})">Edit</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function openEditPatient(id) {
  const data = loadData();
  const p = data.patients.find((x) => x.id === id);
  if (!p) return;

  document.getElementById("editPId").textContent = p.id;
  document.getElementById("editPName").value = p.name;
  document.getElementById("editPAddress").value = p.address;
  document.getElementById("editPPhone").value = p.phone;
  document.getElementById("editPAge").value = p.age;
  document.getElementById("editPSex").value = p.sex;
  document.getElementById("editPIllness").value = p.illness;
  document.getElementById("editPatientBox").classList.remove("hidden");
}

function savePatientEdit() {
  const id = Number(document.getElementById("editPId").textContent);
  const data = loadData();
  const p = data.patients.find((x) => x.id === id);
  if (!p) return;

  p.name = document.getElementById("editPName").value.trim();
  p.address = document.getElementById("editPAddress").value.trim();
  p.phone = document.getElementById("editPPhone").value.trim();
  p.age = document.getElementById("editPAge").value.trim();
  p.sex = document.getElementById("editPSex").value.trim();
  p.illness = document.getElementById("editPIllness").value.trim();

  saveData(data);
  document.getElementById("editPatientBox").classList.add("hidden");
  renderPatients();
}

function cancelPatientEdit() {
  document.getElementById("editPatientBox").classList.add("hidden");
}

// Add, Render & Edit Doctors
function addDoctor() {
  const name = document.getElementById("dName").value.trim();
  const specialisation = document.getElementById("dSpec").value.trim();
  const address = document.getElementById("dAddress").value.trim();
  const phone = document.getElementById("dPhone").value.trim();

  if (!name || !specialisation || !address || !phone) return;

  const data = loadData();
  const nextId = data.doctors.length
    ? Math.max(...data.doctors.map((x) => x.id)) + 1
    : 1;
  data.doctors.push({ id: nextId, name, specialisation, address, phone });
  saveData(data);

  ["dName", "dSpec", "dAddress", "dPhone"].forEach((id) => {
    document.getElementById(id).value = "";
  });
  renderDoctors();
}

function renderDoctors() {
  const data = loadData();
  const tbody = document.getElementById("doctorsTableBody");
  tbody.innerHTML = "";

  data.doctors.forEach((d) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${d.id}</td>
      <td>${d.name}</td>
      <td>${d.specialisation}</td>
      <td>${d.address}</td>
      <td>${d.phone}</td>
      <td><button onclick="openEditDoctor(${d.id})">Edit</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function openEditDoctor(id) {
  const data = loadData();
  const d = data.doctors.find((x) => x.id === id);
  if (!d) return;

  document.getElementById("editDId").textContent = d.id;
  document.getElementById("editDName").value = d.name;
  document.getElementById("editDSpec").value = d.specialisation;
  document.getElementById("editDAddress").value = d.address;
  document.getElementById("editDPhone").value = d.phone;
  document.getElementById("editDoctorBox").classList.remove("hidden");
}

function saveDoctorEdit() {
  const id = Number(document.getElementById("editDId").textContent);
  const data = loadData();
  const d = data.doctors.find((x) => x.id === id);
  if (!d) return;

  d.name = document.getElementById("editDName").value.trim();
  d.specialisation = document.getElementById("editDSpec").value.trim();
  d.address = document.getElementById("editDAddress").value.trim();
  d.phone = document.getElementById("editDPhone").value.trim();

  saveData(data);
  document.getElementById("editDoctorBox").classList.add("hidden");
  renderDoctors();
}

function cancelDoctorEdit() {
  document.getElementById("editDoctorBox").classList.add("hidden");
}

// Billing
function renderBillPatientOptions() {
  const data = loadData();
  const select = document.getElementById("billPatientSelect");
  select.innerHTML = "";
  data.patients.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `#${p.id} - ${p.name}`;
    select.appendChild(opt);
  });
}

function addBillItem() {
  const patientId = Number(document.getElementById("billPatientSelect").value);
  const item = document.getElementById("billItem").value.trim();
  const amount = Number(document.getElementById("billAmount").value);

  if (!patientId || !item || amount <= 0) return;

  const data = loadData();
  data.bills.push({ patientId, item, amount });
  saveData(data);

  document.getElementById("billItem").value = "";
  document.getElementById("billAmount").value = "";
  renderBill();
}

function renderBill() {
  const patientId = Number(document.getElementById("billPatientSelect").value);
  const data = loadData();
  const tbody = document.getElementById("billTableBody");
  tbody.innerHTML = "";

  let total = 0;
  data.bills
    .filter((b) => b.patientId === patientId)
    .forEach((b) => {
      total += Number(b.amount);
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${b.item}</td><td>$${b.amount}</td>`;
      tbody.appendChild(tr);
    });

  document.getElementById("billTotal").textContent = `Total Payable: $${total}`;
}

// Contact Us
function sendContact() {
  const email = document.getElementById("cEmail").value.trim();
  const comments = document.getElementById("cComments").value.trim();
  if (!email || !comments) return;

  const data = loadData();
  data.contacts.push({ email, comments });
  saveData(data);

  document.getElementById("cEmail").value = "";
  document.getElementById("cComments").value = "";
  document.getElementById("contactMsg").textContent = "Message submitted!";
  renderContacts();
}

function renderContacts() {
  const data = loadData();
  const list = document.getElementById("contactList");
  list.innerHTML = "";
  data.contacts.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = `${c.email}: ${c.comments}`;
    list.appendChild(li);
  });
}
