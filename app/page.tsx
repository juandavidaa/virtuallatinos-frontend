"use client"

import { useState, useEffect } from "react"
import { Plus, Briefcase } from "lucide-react"
import { JobHeader } from "@/components/job-management/job-header"
import { JobGrid } from "@/components/job-management/job-grid"
import { EditJobDialog } from "@/components/job-management/edit-job-dialog"
import { ApplicantsDialog } from "@/components/job-management/applicants-dialog"
import type { JobPost } from "@/types/job"


import type { Applicant } from "@/types/job"
//import type { Candidate as ApiCandidate } from "@/types/api"
import { Button } from "@/components/ui/button"

export default function JobManagementApp() {
    const [jobPosts, setJobPosts] = useState<JobPost[]>([])
    const [selectedJob, setSelectedJob] = useState<JobPost | null>(null)
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
    const [isApplicantsDialogOpen, setIsApplicantsDialogOpen] = useState(false)
    const [isLoadingJobs, setIsLoadingJobs] = useState(true)
    const [applicantsByJob, setApplicantsByJob] = useState<Record<string, Applicant[]>>({})

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        department: "",
        status: "Active" as "Active" | "Inactive",
    })

    const handleCreateJob = async () => {
        try {
            const created = {
                title: formData.title,
                description: formData.description,
                department: formData.department || undefined,
                status: formData.status,
            }
            setJobPosts([...jobPosts, created as JobPost])
            setFormData({ title: "", description: "", department: "", status: "Active" })
            setIsCreateDialogOpen(false)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        let mounted = true
        const load = async () => {
            try {
                const jobs: [] = [];
                if (mounted) setJobPosts(jobs)
            } catch (err) {
                console.error(err)
            } finally {
                if (mounted) setIsLoadingJobs(false)
            }
        }
        load()
        return () => {
            mounted = false
        }
    }, [])

    const handleEditJob = async () => {
        if (!selectedJob) return
        try {
            const updated = {
                id: selectedJob.id,
                title: formData.title,
                description: formData.description,
                department: formData.department || undefined,
                status: formData.status,
            }
            setJobPosts(jobPosts.map((job) => (job.id === updated.id ? updated as JobPost : job)))
            setIsEditDialogOpen(false)
            setSelectedJob(null)
        } catch (err) {
            console.error(err)
        }
    }

    const handleDeleteJob = async (jobId: string) => {
        try {
            setJobPosts(jobPosts.filter((job) => job.id !== jobId))
        } catch (err) {
            console.error(err)
        }
    }

    const openEditDialog = (job: JobPost) => {
        setSelectedJob(job)
        setFormData({
            title: job.title,
            description: job.description,
            department: job.department || "",
            status: job.status,
        })
        setIsEditDialogOpen(true)
    }

    const openApplicantsDialog = async (job: JobPost) => {
        setSelectedJob(job)
        try {

            const mapped: Applicant[] = [];
            setApplicantsByJob((prev) => ({ ...prev, [job.id]: mapped }))
        } catch (err) {
            console.error(err)
            setApplicantsByJob((prev) => ({ ...prev, [job.id]: [] }))
        } finally {
            setIsApplicantsDialogOpen(true)
        }
    }

    return (
        <div className="min-h-screen bg-background">
            <JobHeader
                onOpenCreate={() => setIsCreateDialogOpen(true)}
                isCreateOpen={isCreateDialogOpen}
                setIsCreateOpen={setIsCreateDialogOpen}
                formData={formData}
                setFormData={setFormData}
                onCreate={handleCreateJob}
            />

            {/* Main Content */}
            <main className="container mx-auto px-6 py-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-2">Job Posts</h2>
                    <p className="text-muted-foreground text-lg">Manage your job postings and track applications</p>
                </div>

                {isLoadingJobs ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="rounded-xl border border-border/50 bg-card/80 p-4 animate-pulse">
                                <div className="h-6 bg-muted rounded w-2/3 mb-4"></div>
                                <div className="h-4 bg-muted rounded w-full mb-2"></div>
                                <div className="h-4 bg-muted rounded w-5/6 mb-2"></div>
                                <div className="h-4 bg-muted rounded w-4/6"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <>
                        <JobGrid
                            jobs={jobPosts}
                            onOpenApplicants={openApplicantsDialog}
                            onOpenEdit={openEditDialog}
                            onDelete={handleDeleteJob}
                        />

                        {jobPosts.length === 0 && (
                            <div className="text-center py-16">
                                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl mx-auto mb-6">
                                    <Briefcase className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-3">No job posts yet</h3>
                                <p className="text-muted-foreground text-lg mb-6 max-w-md mx-auto">
                                    Create your first job post to start managing your recruitment process
                                </p>
                                <Button
                                    onClick={() => setIsCreateDialogOpen(true)}
                                    className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Create Job Post
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </main>

            <EditJobDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                formData={formData}
                setFormData={setFormData}
                onSave={handleEditJob}
            />

            <ApplicantsDialog
                open={isApplicantsDialogOpen}
                onOpenChange={setIsApplicantsDialogOpen}
                selectedJob={selectedJob}
                applicantsByJob={applicantsByJob}
            />
        </div>
    )
}
