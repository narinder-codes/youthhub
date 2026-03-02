export interface IProject {
    id: number;
    projectId: string;
    projectName: string;
    description: string;
}

export interface TenantDetailsProps {
    access: string;
}

export interface AddProjectFormData {
    projectId: string;
    projectName: string;
    description: string;
}
