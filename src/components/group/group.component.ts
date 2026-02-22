import { Component, ChangeDetectionStrategy, input, model } from '@angular/core';

@Component({
  selector: 'crsx-group',
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GroupComponent {
  label = input<string>('');
  toggleable = input<boolean>(false);
  collapsed = model(false);

  toggle(): void {
    if (this.toggleable()) {
      this.collapsed.update(c => !c);
    }
  }
}
