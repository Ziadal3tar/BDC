import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  open = false;
  readonly links = [
    { label: 'Programs', section: 'services' },
    { label: 'Who we help', section: 'can-we-help' },
    { label: 'About', section: 'about' },
    { label: 'Journal', section: 'blogs' }
  ];

  @HostListener('document:keydown.escape')
  closeMenu() { this.open = false; }

  navigate(section?: string) {
    this.closeMenu();
    requestAnimationFrame(() => {
      if (section) document.getElementById(section)?.scrollIntoView();
      else window.scrollTo({ top: 0 });
    });
  }
}
