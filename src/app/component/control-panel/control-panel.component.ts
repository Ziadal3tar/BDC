import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize, forkJoin, Observable } from 'rxjs';
import { AdminService } from '../../services/admin.service';
import { Admin, ArticleSummary, Category, errorMessage, Inquiry, MessageResult } from '../../services/api.models';
import { BlogService } from '../../services/blog.service';
import { CategoryService } from '../../services/category.service';
import { InquiryService } from '../../services/inquiry.service';

type Tab = 'Articles' | 'Categories' | 'Inquiries' | 'Administrators';
interface DraftSection { title: string; description: string; image?: File; }
interface DraftArticle extends DraftSection { category: string; sections: DraftSection[]; }
const blankArticle = (): DraftArticle => ({ title: '', description: '', category: '', sections: [] });

@Component({
  selector: 'app-control-panel',
  standalone: true,
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './control-panel.component.html'
})
export class ControlPanelComponent implements OnInit {
  private readonly admin = inject(AdminService);
  private readonly blog = inject(BlogService);
  private readonly category = inject(CategoryService);
  private readonly inquiry = inject(InquiryService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroy = inject(DestroyRef);
  readonly tabs: Tab[] = ['Articles', 'Categories', 'Inquiries', 'Administrators'];
  readonly username = this.route.snapshot.paramMap.get('adminName');
  tab: Tab = 'Articles';
  loading = false;
  saving = false;
  error = '';
  notice = '';
  draft = blankArticle();
  composing = false;
  categories: Category[] = [];
  articles: ArticleSummary[] = [];
  inquiries: Inquiry[] = [];
  admins: Admin[] = [];
  newCategory = '';
  credentials = { adminName: '', adminPassword: '' };
  page = 1;
  hasMore = false;

  ngOnInit() { this.load(); }

  selectTab(tab: Tab) {
    if (this.saving || this.loading || tab === this.tab) return;
    this.tab = tab;
    this.page = 1;
    this.notice = '';
    this.load();
  }

  load(page = this.page) {
    this.page = page;
    this.loading = true;
    this.error = '';
    this.hasMore = false;

    switch (this.tab) {
      case 'Articles':
        this.read(forkJoin({ articles: this.blog.allBlogs(page), categories: this.category.allCategories() }), result => {
          this.articles = result.articles.allBlogs;
          this.categories = result.categories.allCategories;
          this.hasMore = result.articles.hasMore;
        });
        break;
      case 'Categories':
        this.read(this.category.allCategories(), result => { this.categories = result.allCategories; });
        break;
      case 'Inquiries':
        this.read(this.inquiry.list(page), result => {
          this.inquiries = result.inquiries;
          this.hasMore = result.hasMore;
        });
        break;
      case 'Administrators':
        this.read(this.admin.allAdmins(), result => { this.admins = result.allUser; });
        break;
    }
  }

  private read<T>(request: Observable<T>, apply: (data: T) => void) {
    request.pipe(
      takeUntilDestroyed(this.destroy), finalize(() => { this.loading = false; })
    ).subscribe({
      next: apply,
      error: error => this.onError(error, 'Unable to load this section.')
    });
  }

  private mutate(request: Observable<MessageResult>, onSuccess: () => void = () => {}, reloadPage = this.page) {
    if (this.saving) return;
    this.saving = true;
    this.error = '';
    this.notice = '';
    request.pipe(
      takeUntilDestroyed(this.destroy), finalize(() => { this.saving = false; })
    ).subscribe({
      next: ({ message }) => {
        this.notice = message;
        onSuccess();
        this.load(reloadPage);
      },
      error: error => this.onError(error, 'Unable to save this change. Please try again.')
    });
  }

  private onError(error: { status?: number }, fallback: string) {
    if (error.status === 401) {
      void this.router.navigate(['/admin']);
      return;
    }
    this.error = errorMessage(error, fallback);
  }

  signOut() {
    if (this.saving) return;
    this.saving = true;
    this.error = '';
    this.admin.signOut().pipe(
      takeUntilDestroyed(this.destroy), finalize(() => { this.saving = false; })
    ).subscribe({
      next: () => this.finishSignOut(),
      error: error => error.status === 401 ? this.finishSignOut() : this.onError(error, 'Sign-out failed. Please try again.')
    });
  }

  private finishSignOut() {
    this.admin.clearSession();
    void this.router.navigate(['/admin']);
  }

  createCategory(form: NgForm) {
    if (form.invalid) return;
    this.mutate(this.category.addCategory(this.newCategory), () => { this.newCategory = ''; form.resetForm(); });
  }

  createAdmin(form: NgForm) {
    if (form.invalid) return;
    this.mutate(this.admin.addAdmin(this.credentials), () => {
      this.credentials = { adminName: '', adminPassword: '' };
      form.resetForm(this.credentials);
    });
  }

  addSection() {
    if (this.draft.sections.length < 8) this.draft.sections.push({ title: '', description: '' });
  }

  setImage(event: Event, entry: DraftSection) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file && (file.size > 2 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type))) {
      this.error = 'Choose a JPEG, PNG, WebP, or AVIF image up to 2 MB.';
      input.value = '';
      entry.image = undefined;
      return;
    }
    this.error = '';
    entry.image = file;
  }

  publish(form: NgForm) {
    if (form.invalid || this.saving) return;
    const body = new FormData();
    body.set('blogTitle', this.draft.title);
    body.set('blogDescription', this.draft.description);
    body.set('category', this.draft.category);
    body.set('numberOfParagraph', String(this.draft.sections.length));
    if (this.draft.image) body.set('blogImage', this.draft.image);
    this.draft.sections.forEach((section, index) => {
      const field = `paragraph${index + 1}`;
      body.set(`${field}Title`, section.title);
      body.set(`${field}Description`, section.description);
      if (section.image) body.set(`${field}image`, section.image);
    });
    this.mutate(this.blog.addBlog(body), () => { this.draft = blankArticle(); this.composing = false; }, 1);
  }

  removeArticle(article: ArticleSummary) {
    if (window.confirm(`Delete “${article.title}”?`)) {
      this.mutate(this.blog.removeBlog(article._id), undefined, this.articles.length === 1 ? Math.max(1, this.page - 1) : this.page);
    }
  }

  removeCategory(category: Category) {
    if (window.confirm(`Delete “${category.category}”?`)) this.mutate(this.category.removeCategory(category._id));
  }

  removeInquiry(inquiry: Inquiry) {
    if (window.confirm(`Delete the message from ${inquiry.name}?`)) {
      this.mutate(this.inquiry.remove(inquiry._id), undefined, this.inquiries.length === 1 ? Math.max(1, this.page - 1) : this.page);
    }
  }

  removeAdmin(admin: Admin) {
    if (window.confirm(`Remove ${admin.adminName}?`)) this.mutate(this.admin.removeAdmin(admin._id));
  }
}
