function measureColumns(tables) {
    const combined = tables[0].cloneNode(false);
    combined.removeAttribute("id");
    combined.removeAttribute("style");
    const sections = tables
        .flatMap((table) => [table.tHead, ...table.tBodies, table.tFoot])
        .filter((section) => section)
        .map((section) => section.cloneNode(true));

    combined.append(...sections);

    tables[0].before(combined);
    const tableWidth = combined.getBoundingClientRect().width;
    const columnWidths = [...combined.rows[0].cells].map((cell) => cell.getBoundingClientRect().width);
    combined.remove();

    return { tableWidth, columnWidths };
}

function applyColumns(table, { tableWidth, columnWidths }) {
    table.querySelector(":scope > colgroup")?.remove();

    const colgroup = document.createElement("colgroup");
    columnWidths.forEach((width) => {
        const col = document.createElement("col");
        col.style.width = `${width}px`;
        colgroup.append(col);
    });

    if (table.caption) {
        table.caption.after(colgroup);
    } else {
        table.prepend(colgroup);
    }

    table.style.tableLayout = "fixed";
    table.style.width = `${tableWidth}px`;
}

function align(container) {
    if (container.clientWidth === 0) {
        return;
    }
    const tables = [...container.querySelectorAll("table")];
    const measured = measureColumns(tables);
    tables.forEach((table) => applyColumns(table, measured));
}

function init() {
    const containers = document.querySelectorAll(".align-tables");

    const lastWidths = new Map();
    const observer = new ResizeObserver((entries) => {
        entries.forEach(({ target, contentRect }) => {
            if (lastWidths.get(target) === contentRect.width) {
                return;
            }

            lastWidths.set(target, contentRect.width);
            align(target);
        });
    });
    containers.forEach((container) => observer.observe(container));

    document.fonts.ready.then(() => containers.forEach(align));
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
