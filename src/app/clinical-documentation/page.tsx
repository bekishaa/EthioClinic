
"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { ClipboardPlus, FileUp, ListChecks, FilePenLine } from "lucide-react";


function ClinicalDocumentationPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <ClipboardPlus className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Clinical Documentation</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>EMR / EHR</CardTitle>
                    <CardDescription>Manage patient electronic medical records.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><FilePenLine className="mr-2" /> Enter SOAP Notes</Button>
                    <Button variant="outline"><ListChecks className="mr-2" /> Write Diagnosis</Button>
                    <Button variant="outline"><FileUp className="mr-2" /> Upload Attachments</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(ClinicalDocumentationPage, ["Super Admin", "Doctor"]);

    