const BASE_URL = 'http://localhost:8080/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('book_tracker_token');
  
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (response.status === 204) {
    return {} as T;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data as T;
}

export interface User {
  id?: string;
  username: string;
  email: string;
}

export interface BookDetail {
  id: string;
  title: string;
  authors: string[];
  description: string;
  coverUrl: string;
  publisher: string;
  publishedDate: string;
  pageCount: number;
  categories: string[];
  averageRating: number;
}

export interface UserBook {
  id?: string;
  bookId: string;
  title: string;
  authors: string[];
  coverUrl: string;
  status: 'WANT_TO_READ' | 'READING' | 'COMPLETED';
  currentPage: number;
  totalPages: number;
  favorite: boolean;
  rating: number;
  notes: string;
  lastUpdated?: string;
}

export const api = {
  auth: {
    login: (credentials: Record<string, string>) => 
      request<{ token: string; username: string; email: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
      
    register: (userData: Record<string, string>) => 
      request<User>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      }),
      
    me: () => request<User>('/auth/me'),
  },
  
  books: {
    search: (query: string) => 
      request<BookDetail[]>(`/books/search?query=${encodeURIComponent(query)}`),
      
    details: (bookId: string) => 
      request<BookDetail>(`/books/details/${bookId}`),
  },
  
  userBooks: {
    list: () => request<UserBook[]>('/user-books'),
    
    favorites: () => request<UserBook[]>('/user-books/favorites'),
    
    track: (trackingData: Partial<UserBook>) => 
      request<UserBook>('/user-books/track', {
        method: 'POST',
        body: JSON.stringify(trackingData),
      }),
      
    untrack: (bookId: string) => 
      request<void>(`/user-books/track/${bookId}`, {
        method: 'DELETE',
      }),
  },
};
