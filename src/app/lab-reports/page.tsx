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
import { BarChart3, FileText, FlaskConical, LineChart } from "lucide-react";


function LabReportsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <BarChart3 className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Lab Reports</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Reports</CardTitle>
                    <CardDescription>Generate and view lab-related reports.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><FileText className="mr-2" /> Test Logs</Button>
                    <Button variant="outline"><LineChart className="mr-2" /> Completed vs Pending</Button>
                    <Button variant="outline"><FlaskConical className="mr-2" /> Inventory Usage</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(LabReportsPage, ["Super Admin", "Lab Tech"]);
