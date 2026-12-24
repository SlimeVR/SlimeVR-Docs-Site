# Option Groups

Sometimes it's useful to hide entire sections based on what the user selects, so only relevant information is shown. This PR adds a way to achieve this. An option group can be created as such:

```html
<div class="option-group">
  <label>Group Label</label>
  <button data-shows="option1">Option 1</button>
  <button data-shows="option2">Option 2</button>
  <button data-shows="option3">Option 3</button>
</div>
```

This creates the following element:

<img width="429" height="63" alt="image" src="https://github.com/user-attachments/assets/0bc6b227-a06f-4404-acd8-2f8d8c3ac1ca" />

The default selection is the first option, this can be overridden by adding a `data-default` attribute like so:

```html
<div class="option-group" data-default="option2">
  <label>Group Label</label>
  ...
</div>
```

Sections can be then hidden or shown based on the selection by wrapping them in
a `div` with the `data-group` attribute, or adding the `data-group` attribute
to an existing HTML element. Markdown can be included inside the div tags, but
**an extra newline is necessary before and after that content** for correct
parsing.

```md
<div data-group="option1">

This section will only be visible when "Option 1" is selected from above.

- Regular markdown formatting, like lists, codeblocks and the like will work inside these.

</div>

<ol data-group="option1">
  <li>Inline HTML can just have the tag added to it to hide it.</li>
</ol>
```

The grouped elements get completely hidden, with no excess spacing around them left over.

# Table Aligning

If a page has several tables with varying content, but shared columns, it might
look a lot better if their columns got aligned vertically. By wrapping them in
a div with class `align-tables`, this is possible. Remember to leave an empty
line between the div tags and the markdown content.

```md
<div class="align-tables">

Some text here

|Foo|Bar|Baz|
|---|---|---|
|1  |2  |3  |
|4  |5  |6  |

Some more text

|Foo|Bar|Baz|
|---|---|---|
|abc|bcd|cde|
|def|efg|fgh|

</div>
```
