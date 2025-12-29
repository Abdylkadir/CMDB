// Общие типы для CI
export interface ConfigurationItem {
  id: string;
  name: string;
  type: string;
  owner: string;
  status: string;
  ip?: string;
  mac?: string;
  os?: string;
  createdAt: string;
  updatedAt: string;
}

// Типы для истории изменений
export interface HistoryItem {
  id: string;
  action: string;
  responsible: string;
  date: string;
  details?: string;
}

// Общие типы для API ответов
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
}
