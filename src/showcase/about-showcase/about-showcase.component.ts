import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupComponent } from '../../components/group/group.component';

@Component({
  selector: 'crsx-about-showcase',
  templateUrl: './about-showcase.component.html',
  styleUrls: ['./about-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, GroupComponent]
})
export class AboutShowcaseComponent {

}
