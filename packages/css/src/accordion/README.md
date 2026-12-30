# Struktur

`MdAccordion`-komponenten er en wrapper for `MdAccordionItem`-komponenter. Dette lager en accordion som tillater at bare ett accordion-element er åpent om gangen. Props som settes på `MdAccordion` arves av `MdAccordionItem`-elementene.

For å overstyre props på children-elementer, setter du propen du vil overstyre direkte på child-elementet. Følgende eksempel setter theme for alle elementer, men blir overstyrt på siste child-element:

```html
<MdAccordion theme="secondary">
  <MdAccordionItem />
  <MdAccordionItem theme="add" />
</MdAccordion>
```

Når du bruker `MdAccordion`-wrapperen, kan følgende egenskaper overstyres for hvert `MdAccordionItem`-element:
`theme`, `disabled`, `hideCloseButton` og `rounded`.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-accordion">
  <MdAccordionItem />
  <MdAccordionItem />
  <MdAccordionItem />
</div>
```
