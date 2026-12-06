import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { errorMessage, InquiryDraft } from '../../services/api.models';
import { InquiryService } from '../../services/inquiry.service';

const emptyDraft = (): InquiryDraft => ({ name: '', email: '', topic: '', message: '' });

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html'
})
export class ContactComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);
  private readonly service = inject(InquiryService);
  private readonly route = inject(ActivatedRoute);
  readonly topics = ['Brain Training', 'Autism Program', 'Family Program', 'PASS Programs', 'Assessments', 'General inquiry'];
  draft = emptyDraft();
  pending = false;
  feedback = '';
  sent = false;

  ngOnInit() {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroy)).subscribe(values => {
      const topic = values.get('topic');
      if (topic && this.topics.includes(topic) && !this.pending) this.draft.topic = topic;
    });
  }

  submit(form: NgForm) {
    if (form.invalid || this.pending) return;
    this.pending = true;
    this.feedback = '';
    this.sent = false;
    this.service.send(this.draft).pipe(
      takeUntilDestroyed(this.destroy), finalize(() => { this.pending = false; })
    ).subscribe({
      next: ({ message }) => {
        this.sent = true;
        this.feedback = message;
        this.draft = emptyDraft();
        form.resetForm(this.draft);
      },
      error: error => { this.feedback = errorMessage(error, 'Your message could not be sent. Please try again.'); }
    });
  }
}
