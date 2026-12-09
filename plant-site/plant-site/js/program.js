/* Страница программы: читает data/program.json */
const initials = n => n.split(" ").map(w => w[0]).slice(0, 2).join("");
const link = (u, t) => u
  ? `<a href="${u}" target="_blank">${t}</a>`
  : `<span class="text-muted">${t}: ссылка будет добавлена</span>`;
const personCard = p => `
  <div class="card person">
    <div class="ava" style="background-image:url('${p.photo}')">${initials(p.name)}</div>
    <div>
      <h6 class="mb-0">${p.name}</h6>
      <div class="text-muted">${p.role}</div>
      <div>✉ <a href="mailto:${p.email}">${p.email}</a></div>
      <div>${p.links.map(l => link(l.url, l.title)).join(" · ")}</div>
    </div>
  </div>`;

getJSON("data/program.json", "program-data")
  .then(d => {
    $("program-title").textContent = d.title;
    $("program-description").textContent = d.description;
    $("program-details").textContent = d.details;
    $("programUrl").href = d.url;
    $("people-list").innerHTML = d.people.map(personCard).join("");
  })
  .catch(() => fail("people-list"));
