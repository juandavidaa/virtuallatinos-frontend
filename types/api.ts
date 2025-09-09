export interface JwtResponse {
    access_token: string
    token_type: string
    expires_in: number
}

export interface LoginRequest {
    email: string
    password: string
}

export interface CreateJobRequest {
    title: string
    description: string
    department?: string
    status: "active" | "inactive" | "Active" | "Inactive"
}

export interface UpdateJobRequest {
    title: string
    description: string
    department?: string
    status: "active" | "inactive" | "Active" | "Inactive"
}

export interface Candidate {
    id: string
    name: string
    email: string
    appliedAt?: string
    created_at?: string
    status?: "Pending" | "Reviewed" | "Rejected" | "Hired"
}

export interface CreateCandidateRequest {
    name: string
    email: string
    jobId: string
}

export interface UpdateCandidateRequest {
    name?: string
    email?: string
    status?: "Pending" | "Reviewed" | "Rejected" | "Hired"
}



