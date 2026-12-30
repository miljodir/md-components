# Struktur

For å bruke CSS-en for `Pagination` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-pagination [md-pagination--compact]">
  <button class="md-pagination__nav" aria-label="Forrige">
    <span class="md-pagination__nav-icon">{chevronBackwardIcon}</span>
    <span class="md-pagination__nav-label">Forrige</span>
  </button>

  <div class="md-pagination__pages">
    <div class="md-pagination__pages-desktop">
      <button class="md-pagination__page">1</button>
      <span class="md-pagination__page md-pagination__page--active" aria-current="page">2</span>
      <button class="md-pagination__page">3</button>
      <span class="md-pagination__ellipsis">...</span>
      <button class="md-pagination__page">10</button>
    </div>

    <div class="md-pagination__pages-compact [md-pagination__pages-compact--force]">
      <button class="md-pagination__page">1</button>
      <span class="md-pagination__page md-pagination__page--active" aria-current="page">2</span>
      <button class="md-pagination__page">3</button>
    </div>
  </div>

  <button class="md-pagination__nav" aria-label="Neste">
    <span class="md-pagination__nav-label">Neste</span>
    <span class="md-pagination__nav-icon">{chevronForwardIcon}</span>
  </button>
</div>
```
