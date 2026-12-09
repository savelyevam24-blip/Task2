/* Каталог: читает data/plants.json и строит карточки */
getJSON("data/plants.json", "plants-data")
  .then(list => {
    $("node_for_insert").innerHTML = list.map(x => `
      <div class="card">
        <div class="card-body">
          <h6 class="card-title">${x.name}</h6>
          <p class="card-text mb-1">Свет: ${x.light}</p>
          <p class="card-text mb-1">Полив: ${x.water}</p>
          <p class="card-text fw-bold">${x.price} ₽</p>
        </div>
      </div>`).join("");
  })
  .catch(() => fail("node_for_insert"));
