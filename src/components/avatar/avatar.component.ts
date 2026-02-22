import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';

@Component({
  selector: 'crsx-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvatarComponent {
  src = input<string>();
  label = input<string>();
  icon = input<string>('fa-solid fa-user');
  size = input<'small' | 'medium' | 'large'>('medium');
  shape = input<'circle' | 'square'>('circle');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  backgroundColor = input<string>();
  textColor = input<string>();

  initials = computed(() => {
    const label = this.label();
    if (!label) {
      return '';
    }
    const words = label.split(' ').filter(Boolean);
    if (words.length > 1) {
      return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
    }
    if (words.length === 1 && words[0].length > 1) {
      return words[0].substring(0, 2).toUpperCase();
    }
    return label.toUpperCase();
  });
}
