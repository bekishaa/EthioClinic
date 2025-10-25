
"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { Users } from "lucide-react";


function QueueManagementPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Users className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Patient Queue Management</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Live Patient Queue</CardTitle>
                    <CardDescription>Monitor and manage the flow of patients in real-time.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">The patient queue handling functionality will be displayed here. You can update patient status from the main appointments page.</p>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(QueueManagementPage, ["Super Admin", "Receptionist + Cashier"]);

    
