function alignGroup(group) {
    const tables = group.querySelectorAll("table");
    const widths = [];

    tables.forEach((table) => {
        table.querySelector(":scope > colgroup.aligned")?.remove();
        table.style.tableLayout = "";
        table.style.width = "max-content";
    });

    tables.forEach((table) => {
        [...table.rows].forEach((row) => {
            [...row.cells].slice(0, -1).forEach((cell, i) => {
                widths[i] = Math.max(widths[i] ?? 0, Math.ceil(cell.getBoundingClientRect().width));
            });
        });
    });

    const total = widths.reduce((a, b) => a + b, 0);

    tables.forEach((table) => {
        const colgroup = document.createElement("colgroup");
        colgroup.className = "aligned";
        widths.forEach((width) => {
            const col = document.createElement("col");
            col.style.width = `${width}px`;
            colgroup.append(col);
        });
        colgroup.append(document.createElement("col"));
        table.prepend(colgroup);
        table.style.tableLayout = "fixed";
        table.style.width = `max(100%, ${total}px)`;
    });
}

function alignAll() {
    document.querySelectorAll(".align-tables").forEach((group) => alignGroup(group));
}

window.addEventListener("load", () => document.fonts.ready.then(alignAll));

let frame;
window.addEventListener("resize", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(alignAll);
});
