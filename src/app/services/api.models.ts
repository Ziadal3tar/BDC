export interface ArticleSummary {
  _id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  image?: string;
  createdAt: string;
}

export interface ArticleSection {
  title: string;
  description: string;
  image?: string;
}

export interface Article extends ArticleSummary {
  paragraphs: ArticleSection[];
}

export interface Category {
  _id: string;
  category: string;
}

export interface Admin {
  _id: string;
  adminName: string;
}

export interface InquiryDraft {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface Inquiry extends InquiryDraft {
  _id: string;
  createdAt: string;
}

export interface MessageResult {
  message: string;
}

export function errorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === 'object' && 'error' in error) {
    const response = error.error;
    if (response && typeof response === 'object' && 'message' in response && typeof response.message === 'string') {
      return response.message;
    }
  }
  return fallback;
}
