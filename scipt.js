document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("btn");

  button.addEventListener("click", function () {
    const input = document.getElementById("name").value.trim().toLowerCase();
    const result = document.getElementById("result");

    if (input === "yes po baby") {
      result.textContent = "Yay! Good job, proud ako sa'yo bibi koh MWAAAAA 😘😘😘";
    } else if (input === "no po baby") {
      result.textContent = "Kumain ka na please, love. Ayaw ko mag-alala 😢👊💥";
    } else {
      result.textContent = "Wala yan sa choices bibi koh 🥺🥺🥺";
    }
  });
});
