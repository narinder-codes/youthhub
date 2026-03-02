export interface ITenant {
    id: number;
    tenantName: string;
    description: string;
    tenantId: string;
}

export interface TenantListProps {
    access: string;
}

export interface AddTenantFormData {
    tenantName: string;
    description: string;
}
