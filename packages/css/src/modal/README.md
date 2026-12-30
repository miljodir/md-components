# Struktur

For å bruke CSS-en for `Modal` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<!-- Modal overlay/backdrop -->
<div class="md-modal__overlay"></div>

<!-- Modal dialog -->
<div class="md-modal [md-modal--error]">
  <div class="md-modal__header-wrapper">
    <div class="md-modal__header">
      <div class="md-modal__header-content">
        <!-- Optional heading icon -->
        {headingIcon}
        <!-- Modal heading text -->
        {heading}
      </div>
      <!-- Close button -->
      <button type="button" class="md-modal__close-button" aria-label="Lukk">
        <!-- Use MdIconClose or icon from Material Symbols here -->
        <MdIconClose />
      </button>
    </div>
    <!-- Optional divider below header -->
    <div class="md-modal__header-divider"></div>
  </div>

  <!-- Modal content -->
  <div class="md-modal__content">
    <!-- Modal children/content goes here -->
  </div>

  <!-- Optional footer -->
  <div class="md-modal__footer-wrapper">
    <!-- Optional divider above footer -->
    <div class="md-modal__footer-divider"></div>
    <div class="md-modal__footer">
      <!-- Footer content goes here -->
    </div>
  </div>
</div>
```

## Z-index

Komponenten bruker z-index for å plassere seg som det øverste laget i visningsområdet. Standardverdiene for z-index er:
- `md-modal`: 900
- `md-modal__overlay`: 800
