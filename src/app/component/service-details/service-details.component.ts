import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, Subject, switchMap } from 'rxjs';
import { ArticleSection, ArticleSummary, errorMessage } from '../../services/api.models';
import { BlogService } from '../../services/blog.service';
import { services, audiences } from './detail-content';

interface Entry {
  title: string;
  description: string;
  paragraphs: ArticleSection[];
  category?: string;
  image?: string;
  createdAt?: string;
}

@Component({
  selector: 'app-service-details',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './service-details.component.html'
})
export class ServiceDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly blogs = inject(BlogService);
  private readonly destroy = inject(DestroyRef);
  private readonly retry = new Subject<void>();
  readonly kind: 'blog' | 'services' | 'help' = this.route.snapshot.data['kind'];
  entry: Entry | null = null;
  related: ArticleSummary[] = [];
  error = '';
  loading = true;
  missing = false;

  ngOnInit() {
    this.route.paramMap.pipe(
      switchMap(params => this.retry.pipe(
        startWith(undefined),
        switchMap(() => {
          const slug = params.get('slug') ?? '';
          this.loading = true;
          this.entry = null;
          this.related = [];
          this.error = '';
          this.missing = false;
          if (this.kind !== 'blog') {
            const entries = this.kind === 'services' ? services : audiences;
            const entry = entries.find(item => item.url === slug) ?? null;
            return of({ entry, related: [], error: '', missing: !entry });
          }
          return this.blogs.article(slug).pipe(
            map(({ article, related }) => ({ entry: article, related, error: '', missing: false })),
            catchError(error => of({
              entry: null, related: [], missing: error.status === 404,
              error: errorMessage(error, 'Could not load the article. Please try again.')
            }))
          );
        })
      )),
      takeUntilDestroyed(this.destroy)
    ).subscribe(({ entry, related, error, missing }) => {
      Object.assign(this, { entry, related, error, missing, loading: false });
    });
  }

  reload() { this.retry.next(); }
}
