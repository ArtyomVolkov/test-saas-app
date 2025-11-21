const API_URI = 'https://4y6vut7106.execute-api.us-east-1.amazonaws.com/v1/pipelines';

type Tenant = {
    tenantId: string;
    name: string;
    createdAt: string;
    isActive: boolean;
};

type ResponseData<T> = {
    hasError?: boolean;
    message?: string;
    data?: T;
};

export const getTenants = async (): Promise<ResponseData<Tenant[]>> => {
    try {
        const res = await fetch(API_URI);
        const data = await res.json();

        return {
            hasError: false,
            data: data,
        };
    } catch (error) {
        return {
            hasError: true,
            message: 'Failed to fetch tenants',
        };
    }
};

export const getTenant = async (id: string): Promise<ResponseData<Tenant[]>> => {
    try {
        const res = await fetch(`${API_URI}?tenantId=${id}`);
        const data = await res.json();

        return {
            hasError: false,
            data: data,
        };
    } catch (error) {
        return {
            hasError: true,
            message: 'Failed to fetch tenant',
        };
    }
};