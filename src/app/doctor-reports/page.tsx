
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
import { FileHeart, Users, ScrollText } from "lucide-react";


function DoctorReportsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <FileHeart className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Doctor Reports</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Reports</CardTitle>
                    <CardDescription>Generate reports related to clinical activities.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><FileHeart className="mr-2" /> Daily Consultations</Button>
                    <Button variant="outline"><Users className="mr-2" /> Patient Load</Button>
                    <Button variant="outline"><ScrollText className="mr-2" /> Prescription History</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(DoctorReportsPage, ["Super Admin", "Doctor"]);

    