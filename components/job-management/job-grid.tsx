"use client"

import { Calendar, Users, Edit, Trash2, Building } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import type { JobPost } from "@/types/job"
import { formatDate } from "@/lib/utils"

function getStatusBadgeVariant(status: string) {
    return status === "Active" ? "default" : "secondary"
}

interface JobGridProps {
    jobs: JobPost[]
    onOpenApplicants: (job: JobPost) => void
    onOpenEdit: (job: JobPost) => void
    onDelete: (jobId: string) => void
}

export function JobGrid({ jobs, onOpenApplicants, onOpenEdit, onDelete }: JobGridProps) {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
                <Card
                    key={job.id}
                    className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm"
                >
                    <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                            <div className="space-y-2">
                                <CardTitle className="text-xl leading-tight text-foreground">{job.title}</CardTitle>
                                {job.department && (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Building className="w-4 h-4" />
                                        {job.department}
                                    </div>
                                )}
                            </div>
                            <Badge
                                variant={getStatusBadgeVariant(job.status)}
                                className={job.status === "Active" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
                            >
                                {job.status}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground line-clamp-3 leading-relaxed">{job.description}</p>

                        <div className="flex items-center justify-start text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Created {formatDate(job.createdAt)}
                            </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onOpenApplicants(job)}
                                className="flex-1 hover:bg-primary/10 hover:border-primary/50"
                            >
                                <Users className="w-4 h-4 mr-2" />
                                View Applicants
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onOpenEdit(job)}
                                className="hover:bg-accent/10 hover:border-accent/50"
                            >
                                <Edit className="w-4 h-4" />
                            </Button>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="hover:bg-destructive/10 hover:border-destructive/50 bg-transparent"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Delete Job Post</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Are you sure you want to delete "{job.title}"? This action cannot be undone.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => onDelete(job.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}


