import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminService } from '../../services/admin.service';
import { errorMessage } from '../../services/api.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private readonly service = inject(AdminService);
  private readonly router = inject(Router);
  private readonly destroy = inject(DestroyRef);
  credentials = { adminName: '', adminPassword: '' };
  pending = false;
  error = '';

  submit(form: NgForm) {
    if (form.invalid || this.pending) return;
    this.pending = true;
    this.error = '';
    this.service.logIn(this.credentials).pipe(
      takeUntilDestroyed(this.destroy), finalize(() => { this.pending = false; })
    ).subscribe({
      next: session => { void this.router.navigate(['/admin', session.adminName]); },
      error: error => { this.error = errorMessage(error, 'Sign-in is unavailable. Please try again.'); }
    });
  }
}
