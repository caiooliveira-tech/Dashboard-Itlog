export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string;
    total?: number;
    page?: number;
    pageSize?: number;
}

export interface PaginationParams {
    page: number;
    pageSize: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
