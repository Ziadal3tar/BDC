import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Article, ArticleSummary, MessageResult } from './api.models';

@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/blog';

  allBlogs(page = 1, search = '', category = '') {
    const params = new HttpParams({ fromObject: { page, q: search, category } });
    return this.http.get<{ allBlogs: ArticleSummary[]; hasMore: boolean }>(`${this.baseUrl}/allBlog`, { params });
  }

  article(slug: string) {
    return this.http.get<{ article: Article; related: ArticleSummary[] }>(`${this.baseUrl}/article/${encodeURIComponent(slug)}`);
  }

  addBlog(data: FormData) {
    return this.http.post<MessageResult & { url: string }>(`${this.baseUrl}/addBlog`, data);
  }

  removeBlog(id: string) { return this.http.delete<MessageResult>(`${this.baseUrl}/deleteBlog/${id}`); }
}
