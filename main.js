/*fetch("https://www.cc.puv.fi/~hmh/fed/fedApi/bikes/")*/

fetch("./data.json")
  .then((res) => res.json())
  .then((data) => {
    const container = document.getElementById("card-container");

    data.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${item.img_url}" width="100%">
        <h3>${item.model}</h3>
      `;

      // 👇 click event
      card.addEventListener("click", () => {
        openModal(item);
      });

      container.appendChild(card);
    });
  });

// Modal functionality
const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");

function openModal(item) {
  body.innerHTML = `
    <h2>${item.model}</h2><br>
    <p><strong>Manufacturer:</strong> ${item.manuf}</p><br>
    <p><strong>Gear:</strong> ${item.gear}</p><br>
    <p><strong>Gear Manufacturer:</strong> ${item.gear_manuf}</p><br>
    <p><strong>Details:</strong> ${item.details}</p><br>
    <p><strong>Size:</strong> ${item.size}</p><br>
    <img src="${item.img_url}" width="100%"><br>
  `;

  modal.classList.remove("hidden");
}

document.getElementById("close-btn").onclick = () => {
  modal.classList.add("hidden");
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.add("hidden");
  }
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});
