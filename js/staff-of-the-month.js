(() => {
  const main = document.querySelector(".som");
  if (!main) return;
  const buttons = [...main.querySelectorAll("[data-filter]")];
  const search = main.querySelector("#som-search");
  const empty = main.querySelector("#som-empty");
  const status = main.querySelector("#som-status");
  const dialog = main.querySelector("#som-dialog");
  const dialogTitle = dialog.querySelector("h2");
  const dialogImage = dialog.querySelector("img");
  const normalize = v => v.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const cards = [...main.querySelectorAll(".som-card")].map(node => ({node, text:normalize(node.dataset.query)}));
  let filter = "all";
  function update() {
    const tokens = normalize(search.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const {node,text} of cards) {
      const {kind,year}=node.dataset;
      const match=filter==="all" || (filter==="annual" ? kind==="annual" : kind==="monthly" && year===filter);
      node.hidden=!(match && tokens.every(t=>text.includes(t)));
      if (!node.hidden) visible++;
    }
    empty.hidden=visible!==0;
    status.textContent=visible===1?"1 poster":visible+" posters";
    buttons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.filter===filter)));
  }
  buttons.forEach(button=>button.addEventListener("click",()=>{filter=button.dataset.filter;update();}));
  search.addEventListener("input",update);
  main.querySelector(".som-grid").addEventListener("click",event=>{
    const button=event.target.closest(".som-poster");
    if (!button) return;
    const poster=button.querySelector("img");
    dialogTitle.textContent=button.closest(".som-card").querySelector("h2").textContent;
    dialogImage.src=poster.src;
    dialogImage.alt=poster.alt;
    dialog.showModal();
  });
  dialog.addEventListener("click",ev=>{if(ev.target===dialog)dialog.close();});
  update();
})();
