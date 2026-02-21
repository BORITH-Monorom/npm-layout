// projects/layout/src/lib/stack/stack.component.ts

import { Component, Input } from '@angular/core';

@Component({
  selector: 'ng-stack',
  template: `
    <div class="l-stack" [style.--stack-gap]="gap">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .l-stack {
      display: flex;
      flex-direction: column;
      gap: var(--stack-gap, 1rem);
    }
  `]
})
export class StackComponent {
  @Input() gap = '1rem';
}
