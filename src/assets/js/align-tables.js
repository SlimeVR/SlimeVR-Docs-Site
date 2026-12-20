function alignGroup(group) {
    const tables = group.querySelectorAll("table");
    const widths = [];

    tables.forEach((table) => {
        // table.style.width = "max-content";

        [...table.rows].forEach((row) => {
            [...row.cells].forEach((cell, i) => {
                widths[i] = Math.max(widths[i] ?? 0, Math.ceil(cell.getBoundingClientRect().width));
            });
        });
    });

    const total = widths.reduce((a, b) => a + b, 0);

    tables.forEach((table) => {
        const colgroup = document.createElement("colgroup");
        widths.forEach((width) => {
            const col = document.createElement("col");
            col.style.width = `${width}px`;
            colgroup.append(col);
        });
        table.prepend(colgroup);
        table.style.tableLayout = "fixed";
        table.style.width = `max(100%, ${total}px)`;
    });

    console.log(widths);
}

document.querySelectorAll(".align-tables").forEach((group) => alignGroup(group));
