import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-can-we-help',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './can-we-help.component.html'
})
export class CanWeHelpComponent {
  readonly audiences = [
    { title: 'Children', url: 'help3', description: 'Support for attention and learning as children build new skills.' },
    { title: 'Students', url: 'help1', description: 'Practical ways to organize study and develop learning habits.' },
    { title: 'Professionals', url: 'help2', description: 'Coaching around focus and the demands of working life.' },
    { title: 'Parents', url: 'help4', description: 'Guidance for supporting learning and communication at home.' },
    { title: 'Individuals', url: 'help5', description: 'Personal goals for attention, organization, and everyday routines.' }
  ];
}
