import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, debounceTime, map, of, startWith, Subject, switchMap } from 'rxjs';
import { ArticleSummary, errorMessage } from '../../services/api.models';
import { BlogService } from '../../services/blog.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [DatePipe, RouterLink, FormsModule],
  templateUrl: './blogs.component.html'
})
export class BlogsComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);
  private readonly service = inject(BlogService);
  private readonly categoriesService = inject(CategoryService);
  private readonly request = new Subject<void>();
  articles: ArticleSummary[] = [];
  categories: string[] = [];
  query = '';
  category = '';
  page = 1;
  hasMore = false;
  loading = true;
  error = '';

  ngOnInit() {
    this.loadCategories();
    this.request.pipe(
      debounceTime(220),
      startWith(undefined),
      switchMap(() => {
        this.loading = true;
        this.error = '';
        return this.service.allBlogs(this.page, this.query, this.category).pipe(
          map(response => ({ response, error: '' })),
          catchError(error => of({ response: null, error: errorMessage(error, 'The journal could not be loaded. Please try again.') }))
        );
      }),
      takeUntilDestroyed(this.destroy)
    ).subscribe(({ response, error }) => {
      this.error = error;
      this.articles = response?.allBlogs ?? [];
      this.hasMore = response?.hasMore ?? false;
      this.loading = false;
    });
  }

  private loadCategories() {
    this.categoriesService.allCategories().pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: response => { this.categories = response.publishedCategories; },
      error: () => { this.categories = []; }
    });
  }

  retry() {
    this.loadCategories();
    this.refresh(this.page);
  }

  refresh(page = 1) {
    this.page = page;
    this.request.next();
  }
}
