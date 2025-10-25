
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
import { FileBarChart, Banknote, FileWarning } from "lucide-react";


function ReceptionistReportsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <FileBarChart className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Daily Reports</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Front Desk Reports</CardTitle>
                    <CardDescription>Generate daily financial and patient activity reports.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><Banknote className="mr-2" /> Cash Collection Report</Button>
                    <Button variant="outline"><FileBarChart className="mr-2" /> Daily Revenue Summary</Button>
                    <Button variant="outline"><FileWarning className="mr-2" /> Pending Bills Report</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(ReceptionistReportsPage, ["Super Admin", "Receptionist + Cashier"]);

    
