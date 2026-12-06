import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Inquiry, InquiryDraft, MessageResult } from './api.models';

@Injectable({ providedIn: 'root' })
export class InquiryService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/inquiries';

  send(data: InquiryDraft) { return this.http.post<MessageResult>(this.url, data); }
  list(page: number) { return this.http.get<{ inquiries: Inquiry[]; hasMore: boolean }>(this.url, { params: { page } }); }
  remove(id: string) { return this.http.delete<MessageResult>(`${this.url}/${id}`); }
}
