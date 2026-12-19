function toggleOption(option, groupOptions, buttons) {
    groupOptions.forEach((other) => {
        document
            .querySelectorAll(`[data-group=${other}]`)
            .forEach((elem) => elem.classList.toggle("hidden", other != option));
    });

    buttons.forEach((button) => {
        button.dataset["active"] = button.dataset["shows"] == option;
    });
}

document.querySelectorAll(".option-group").forEach((group) => {
    optionButtons = group.querySelectorAll("button");
    options = [...optionButtons].map((button) => button.dataset["shows"]);
    const defaultSelection = group.dataset["default"] ?? options[0];

    toggleOption(defaultSelection, options, optionButtons);

    optionButtons.forEach((button) => {
        button.addEventListener("click", () => {
            toggleOption(button.dataset["shows"], options, optionButtons);
        });
    });
});
