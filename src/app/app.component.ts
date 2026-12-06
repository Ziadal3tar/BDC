import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NavComponent } from './component/nav/nav.component';
import { FooterComponent } from './component/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NavComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  constructor() {
    inject(ViewportScroller).setOffset(() => {
      const header = document.querySelector('.site-header');
      return [0, (header?.getBoundingClientRect().height ?? 0) + 9];
    });
  }
  skipToContent(event: Event) {
    event.preventDefault();
    document.getElementById('main')?.focus();
  }
}
