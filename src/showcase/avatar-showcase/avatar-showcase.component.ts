import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { AvatarComponent } from '../../components/avatar/avatar.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-avatar-showcase',
  templateUrl: './avatar-showcase.component.html',
  styleUrls: ['./avatar-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, AvatarComponent, CodeComponent]
})
export class AvatarShowcaseComponent {
  avatarCodeExample = signal<string>(`<!-- Custom Colors -->
<crsx-avatar 
  label="Jane Doe" 
  backgroundColor="#a855f7" 
  textColor="#ffffff">
</crsx-avatar>`);
}
