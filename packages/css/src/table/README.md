# Structure

To use the `Table` css in `@miljodirektoratet/md-css` as a standalone, without the accompanying React components, please use the following HTML structure.

The primary theme is the default (shown as `md-table--primary` in the example). Use `md-table--secondary` for the secondary theme with less vibrant colors (`theme="secondary"` on `MdTable`), `md-table--striped` for zebra-striped body rows, and `md-table--bordered` for a border around the table.

The table header has a bottom border. Body rows and cells do not have borders.

Cells are left aligned by default. Add `md-table__cell--align-center` / `md-table__cell--align-right` or `md-table__header-cell--align-center` / `md-table__header-cell--align-right` to change alignment.

See [Storybook](https://miljodir.github.io/md-components) for examples and more info.

The container scrolls automatically in either direction when content overflows. Its maximum width defaults to `100%`; set `max-width` or `max-height` to change the limits. Add a visible title outside the scroll container and reference it from both the table and the focusable region with `aria-labelledby`:

```html
<div id="table-title" class="md-table__caption">
  Fylker
</div>
<div
  class="md-table-container"
  role="region"
  tabindex="0"
  aria-labelledby="table-title"
  style="max-height: 5rem"
>
  <table class="md-table md-table--primary md-table--striped md-table--bordered" aria-labelledby="table-title">
    <thead class="md-table__head md-table__head--sticky">
      <tr class="md-table__row">
        <th class="md-table__header-cell" scope="col">Fylke</th>
        <th class="md-table__header-cell md-table__header-cell--align-right" scope="col">Innbyggere</th>
      </tr>
    </thead>
    <tbody class="md-table__body">
      <tr class="md-table__row">
        <th class="md-table__header-cell" scope="row">Agder</th>
        <td class="md-table__cell md-table__cell--align-right">311 134</td>
      </tr>
      <tr class="md-table__row">
        <th class="md-table__header-cell" scope="row">Innlandet</th>
        <td class="md-table__cell md-table__cell--align-right">371 385</td>
      </tr>
    </tbody>
  </table>
</div>
```

Add `md-table__head--sticky` to the `thead` (`sticky` on `MdTableHead`) to keep it visible at the top of the scroll container. The visible title stays outside the container so it remains visible while scrolling.

A sortable column header wraps its content in a button with an icon. Set `aria-sort` to `ascending` or `descending` on the currently sorted header only.

```html
<th class="md-table__header-cell" scope="col" aria-sort="ascending">
  <button type="button" class="md-table__sort-button">
    Header
    <svg
      class="md-table__sort-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M454-212v-436.08L249.15-443.23 212-480l268-268 268 268-37.15 36.77L506-648.08V-212h-52Z" />
    </svg>
  </button>
</th>
```
