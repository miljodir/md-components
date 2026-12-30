# Struktur

For å bruke CSS-en for `Stepper` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div>
  <div class="md-stepper__stepper-container">
    <div class="md-stepper__stepper-list">
      <!--  Start of step -->
      <div class="md-stepper__stepper-list-item">
        <div class="md-stepper__step-title">
          <div class="md-stepper__step-title-badge-outer-border [selected]">
            <div class="md-stepper__step-title-badge [completed, selected, disabled]">
              [<MdCheckIcon width="{18}" />, index+1]
              <!-- Icon for checkmark, or the current steps number -->
            </div>
          </div>
          <h4 class="md-stepper__completed">{step-title}</h4>
        </div>
        <div class="md-stepper__step-content-container">
          <div class="md-stepper__step-content-sideline"></div>
          <div class="md-stepper__step-content-children [completed, selected, disabled]">
            STEP CONTENT GOES HERE
            <!-- Choose what to show -->
          </div>
        </div>
      </div>
      <!--  End of step, add as many of these as you want -->
    </div>
  </div>
</div>
```
