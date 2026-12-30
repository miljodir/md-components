# Struktur

For å bruke CSS-en for `Tooltip` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur. Merk at denne komponenten er bygget på [Ariakit Tooltip](https://ariakit.org/components/tooltip), så å implementere den utenfor React kan være utfordrende på grunn av den komplekse funksjonaliteten knyttet til tilgjengelighet. 

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<!-- Ariakit.TooltipProvider -->
<div>
  <!-- Ariakit.TooltipAnchor -->
  <div class="md-tooltip__anchor" aria-label="{tooltipContent}">{children}</div>

  <!-- Ariakit.Tooltip -->
  <div
    class="md-tooltip md-tooltip--[small|medium|large] [md-tooltip--top|bottom|right|left]"
    role="tooltip"
    aria-hidden="true"
  >
    {tooltipContent}
  </div>
</div>
```

## Tilgjengelighet

MdTooltip-komponenten bruker Ariakits Tooltip-komponent, som håndterer flere tilgjengelighetsattributter, blant annet:
- Tastaturnavigasjon
- Fokushåndtering
- Varsler fra skjermlesere
- Korrekte ARIA-roller og -attributter (`role="tooltip"`, `aria-describedby`, `aria-expanded`, `aria-hidden`, osv.)

Ved implementering av komponenten utenfor React må disse tilgjengelighetshensynene håndteres manuelt.