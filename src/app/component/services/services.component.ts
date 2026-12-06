import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export const programs = [
  { title: 'Brain Training', url: 'BrainTraining', description: 'Practice attention, memory, and problem-solving with structured exercises.', icon: '◎', tone: 'mint' },
  { title: 'Autism Program', url: 'AutismProgram', description: 'Explore the seven ARIS learning areas, from communication to daily routines.', icon: '✿', tone: 'lilac' },
  { title: 'Family Program', url: 'FamilyProgram', description: 'Build communication habits and practical routines that fit your family.', icon: '◇', tone: 'peach' },
  { title: 'PASS Programs', url: 'PASSPrograms', description: 'Explore planning, attention, and the ways you take in and organize information.', icon: '✦', tone: 'mint' },
  { title: 'Assessments', url: 'Assessments', description: 'Understand learning strengths and identify areas where support may help.', icon: '⊞', tone: 'lilac' }
] as const;

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html'
})
export class ServicesComponent {
  readonly services = programs;
}
