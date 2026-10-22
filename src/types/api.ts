export interface ApiResponse<T> {
    status: number;
    message: string;
    data: T;
}

export type EndpointGroup = "main" | "error";

export interface Endpoint {
    id: string;
    group: EndpointGroup;
    badge?: string;
}
