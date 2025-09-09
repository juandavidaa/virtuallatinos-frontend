export interface JobPost {
    id: string
    title: string
    description: string
    department?: string
    status: "Active" | "Inactive"
    createdAt: string
    updatedAt: string
    applicantCount: number
}

export interface Applicant {
    id: string
    name: string
    email: string
    appliedAt: string
    status: "Pending" | "Reviewed" | "Rejected" | "Hired"
}


