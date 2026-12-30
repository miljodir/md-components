# Struktur

For å bruke CSS-en for `MdSelect` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur. Merk at denne komponenten er bygget på [Ariakit select](https://ariakit.org/components/select), så å implementere den utenfor React kan være utfordrende på grunn av den komplekse funksjonaliteten knyttet til tilgjengelighet. 

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-select md-select--[large|medium|small] [md-select--has-error]">
  <!-- Label section with optional help button -->
  <div class="md-select__label-wrapper">
    <div class="md-select__label">
      <Ariakit.SelectLabel>{label}</Ariakit.SelectLabel>
      <div class="md-select__help-button">
        <!-- Help button component -->
      </div>
    </div>

    <div class="md-select__help-text [md-select__help-text--open]">
      <!-- Help text component -->
    </div>
  </div>

  <!-- Button wrapper -->
  <div class="md-select__button-wrapper">
    <Ariakit.Select class="md-select__button">
      Selected value text
      <div class="md-select__button-right">
        <div>
          <!-- Counter for multi-select: +{count} -->
        </div>
        <!-- Reset button - displayed when allowReset is true and there's a value -->
        <button class="md-select__reset" aria-label="Nullstill">
          <!-- Close/clear icon -->
        </button>
        <!-- Dropdown arrow button -->
        <button class="md-select__button-icon">
          <!-- Chevron down icon -->
        </button>
      </div>
    </Ariakit.Select>
  </div>

  <!-- Dropdown/popover -->
  <Ariakit.SelectPopover class="md-select__popover">
    <!-- For regular options -->
    <Ariakit.SelectItem class="md-select__item">
      <!-- For single select: just text -->
      Option text

      <!-- For multi-select: checkbox -->
      <MdCheckbox label="Option text" />
    </Ariakit.SelectItem>
  </Ariakit.SelectPopover>

  <!-- Error text -->
  <div class="md-select__error">{errorText}</div>
</div>
```

## Tilgjengelighet

MdSelect-komponenten bruker Ariakits Select-komponent, som håndterer flere tilgjengelighetsattributter, blant annet:
- Tastaturnavigasjon
- Fokushåndtering
- Varsler fra skjermlesere
- Korrekte ARIA-roller og -attributter (`aria-controls`, `aria-expanded`, `aria-pressed`, osv.)

Ved implementering av komponenten utenfor React må disse tilgjengelighetshensynene håndteres manuelt.