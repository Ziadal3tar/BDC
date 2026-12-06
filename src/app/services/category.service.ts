import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Category, MessageResult } from './api.models';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/category';

  addCategory(category: string) { return this.http.post<MessageResult>(`${this.baseUrl}/addCategory`, { category }); }
  removeCategory(id: string) { return this.http.delete<MessageResult>(`${this.baseUrl}/removeCategory/${id}`); }
  allCategories() { return this.http.get<{ allCategories: Category[]; publishedCategories: string[] }>(`${this.baseUrl}/allCategory`); }
}
