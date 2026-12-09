/* Общие функции для всех страниц */
const $ = id => document.getElementById(id);

/* Читает JSON-файл. Если не вышло (например, страница открыта двойным кликом),
   берёт запасную копию из блока script type="application/json" на этой же странице. */
const getJSON = (url, backupId) =>
  fetch(url)
    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .catch(err => {
      const box = $(backupId);
      if (!box) throw err;
      return JSON.parse(box.textContent);
    });

/* Сообщение об ошибке вместо пустого блока */
const fail = id => { $(id).innerHTML = '<div class="alert alert-warning">Не удалось загрузить данные.</div>'; };
