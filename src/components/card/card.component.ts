import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';

@Component({
  selector: 'crsx-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  loading = input<boolean>(false);
  padding = input<string>();
  title = input<string>();
  subtitle = input<string>();

  showHeader = computed(() => !!this.title() || !!this.subtitle());
}
