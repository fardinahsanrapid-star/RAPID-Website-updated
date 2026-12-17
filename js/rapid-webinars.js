(() => {
    "use strict";
    const page = document.querySelector(".rw-page");
    if (!page) return;
    const filterBox = page.querySelector("#rw-filters");
    const form = page.querySelector("#rw-filter-form");
    const sort = page.querySelector("#rw-sort");
    const list = page.querySelector("#rw-list");
    const empty = page.querySelector("#rw-empty");
    const status = page.querySelector("#rw-status");
    const years = page.querySelector("#rw-years");
    const search = form.elements.query;
    const month = form.elements.month;
    const normalize = text => String(text || "").normalize("NFKD")
        .replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
    const cards = Array.from(list.querySelectorAll("[data-rw-event]"), node => ({
        node, date: node.dataset.date, kind: node.dataset.kind,
        searchText: normalize(node.querySelector(".rw-meta").textContent + " " + node.querySelector("h2").textContent)
    }));
    const allowedYears = [...new Set(cards.map(x => x.date.slice(0, 4)))].sort().reverse();
    for (const year of allowedYears) {
        const label = document.createElement("label");
        label.className = "rw-check";
        const box = document.createElement("input");
        box.type = "checkbox"; box.name = "year"; box.value = year;
        label.append(box, document.createTextNode(year));
        years.append(label);
    }
    if (matchMedia("(max-width: 820px)").matches) filterBox.open = false;
    filterBox.hidden = false;
    page.querySelector(".rw-toolbar").hidden = false;

    const controls = name => Array.from(form.querySelectorAll('input[name="' + name + '"]'));
    function enforceAll(name, changed) {
        const [all, ...choices] = controls(name);
        if (changed === all) {
            choices.forEach(x => { x.checked = false; });
            all.checked = true;
        } else {
            all.checked = choices.every(x => !x.checked);
        }
    }
    function selected(name) {
        const [all, ...choices] = controls(name);
        return all.checked ? [] : choices.filter(x => x.checked).map(x => x.value);
    }
    let currentSort;
    function showResults() {
        const filters = {
            years: selected("year"), kinds: selected("category"), month: month.value,
            words: normalize(search.value).split(/\s+/).filter(Boolean)
        };
        if (currentSort !== sort.value) {
            currentSort = sort.value;
            const order = currentSort === "oldest" ? 1 : -1;
            const sortedCards = [...cards].sort((a, b) => order * a.date.localeCompare(b.date));
            list.append(...sortedCards.map(item => item.node));
        }
        let count = 0;
        for (const x of cards) {
            const matched = (!filters.years.length || filters.years.includes(x.date.slice(0, 4)))
                && (!filters.kinds.length || filters.kinds.includes(x.kind))
                && (!filters.month || filters.month === x.date.slice(5, 7))
                && filters.words.every(word => x.searchText.includes(word));
            x.node.hidden = !matched;
            if (matched) count++;
        }
        empty.hidden = count !== 0;
        status.textContent = count === 1 ? "1 result." : count + " results.";
    }
    form.addEventListener("submit", event => event.preventDefault());
    search.addEventListener("input", showResults);
    form.addEventListener("change", event => {
        if (event.target.name === "year" || event.target.name === "category") {
            enforceAll(event.target.name, event.target);
        }
        showResults();
    });
    form.addEventListener("reset", () => {
        setTimeout(() => { search.value = ""; sort.value = "latest"; showResults(); }, 0);
    });
    showResults();
})();