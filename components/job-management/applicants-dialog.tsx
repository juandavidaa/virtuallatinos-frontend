"use client"

import { Users } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { JobPost, Applicant } from "@/types/job"
import { formatDate } from "@/lib/utils"

function getApplicantStatusBadgeVariant(status: string) {
    switch (status) {
        case "Hired":
            return "default"
        case "Reviewed":
            return "secondary"
        case "Rejected":
            return "destructive"
        default:
            return "outline"
    }
}

interface ApplicantsDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    selectedJob: JobPost | null
    applicantsByJob: Record<string, Applicant[]>
}

export function ApplicantsDialog({ open, onOpenChange, selectedJob, applicantsByJob }: ApplicantsDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[700px]">
                <DialogHeader>
                    <DialogTitle>Applicants for {selectedJob?.title}</DialogTitle>
                    <DialogDescription>View and manage applicants for this job post.</DialogDescription>
                </DialogHeader>
                <div className="max-h-[400px] overflow-y-auto">
                    {selectedJob && applicantsByJob[selectedJob.id] ? (
                        <div className="space-y-3">
                            {applicantsByJob[selectedJob.id].map((applicant) => (
                                <div
                                    key={applicant.id}
                                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                                >
                                    <div className="space-y-1">
                                        <p className="font-medium text-foreground">{applicant.name}</p>
                                        <p className="text-sm text-muted-foreground">{applicant.email}</p>
                                        <p className="text-xs text-muted-foreground">Applied on {formatDate(applicant.appliedAt)}</p>
                                    </div>
                                    <Badge variant={getApplicantStatusBadgeVariant(applicant.status)}>{applicant.status}</Badge>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-muted-foreground">No applicants yet</p>
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}


