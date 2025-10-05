const stamps = document.querySelectorAll(".stamp");
const ackContainer = document.getElementById("ack-messages");

stamps.forEach((stamp) => {
  stamp.addEventListener("click", () => {
    stamp.classList.toggle("stamped");
    if (stamp.classList.contains("stamped")) {
      stamp.innerHTML = "✔<span>" + stamp.dataset.name + "</span>";
      const msg = document.createElement("p");
      msg.textContent = `${stamp.dataset.name} acknowledged!`;
      msg.className = "text-green-600 font-bold";
      msg.id = `msg-${stamp.dataset.name}`;
      ackContainer.appendChild(msg);
    } else {
      stamp.innerHTML = "STAMP <span>" + stamp.dataset.name + "</span>";
      const oldMsg = document.getElementById(`msg-${stamp.dataset.name}`);
      if (oldMsg) oldMsg.remove();
    }
  });
});
