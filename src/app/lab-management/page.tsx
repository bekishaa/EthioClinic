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
import { Ban, Clock, Database, Package, Tag } from "lucide-react";

function LabManagementPage() {

    return (
        <div className="space-y-8">
             <div className="flex items-center gap-4">
                <Database className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Lab Data Management</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Manage Lab Data</CardTitle>
                    <CardDescription>Manage tests, pricing, and turnaround times.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><Package className="mr-2" /> Add/Update Tests</Button>
                    <Button variant="outline"><Tag className="mr-2" /> Manage Price Lists</Button>
                    <Button variant="outline"><Clock className="mr-2" /> Set Turnaround Time</Button>
                    <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/5 hover:text-destructive"><Ban className="mr-2" /> Track Rejected Tests</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(LabManagementPage, ["Super Admin", "Lab Tech"]);
