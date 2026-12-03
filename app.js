const requests = [
  { id: "REQ-001", employee: "Maya Patel", equipment: "27-inch monitor", priority: "High", status: "Pending" },
  { id: "REQ-002", employee: "Jordan Lee", equipment: "USB-C docking station", priority: "Medium", status: "Approved" },
  { id: "REQ-003", employee: "Sofia Ramirez", equipment: "Wireless keyboard", priority: "Low", status: "Fulfilled" },
  { id: "REQ-004", employee: "Ethan Brooks", equipment: "Business laptop", priority: "High", status: "Approved" },
  { id: "REQ-005", employee: "Amara Okafor", equipment: "Noise-canceling headset", priority: "Medium", status: "Pending" },
  { id: "REQ-006", employee: "Noah Kim", equipment: "Adjustable laptop stand", priority: "Low", status: "Fulfilled" },
];

const rows = document.querySelector("#request-rows");

for (const { id, employee, equipment, priority, status } of requests) {
  const row = rows.insertRow();
  const requestId = document.createElement("th");
  requestId.scope = "row";
  requestId.textContent = id;
  row.append(requestId);

  row.insertCell().textContent = employee;
  row.insertCell().textContent = equipment;

  for (const label of [priority, status]) {
    const badge = document.createElement("span");
    badge.classList.add("badge", label.toLowerCase());
    badge.textContent = label;
    row.insertCell().append(badge);
  }
}

document.querySelector("#request-count").textContent = `${requests.length} sample requests`;
