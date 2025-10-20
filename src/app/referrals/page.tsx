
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
import { Send, CalendarPlus } from "lucide-react";


function ReferralsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Send className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Follow-Up & Referrals</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Patient Follow-up and Referrals</CardTitle>
                    <CardDescription>Schedule follow-up appointments and refer patients to other specialists.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline"><CalendarPlus className="mr-2" /> Schedule Follow-up</Button>
                    <Button variant="outline"><Send className="mr-2" /> Refer to Specialist</Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default withAuth(ReferralsPage, ["Super Admin", "Doctor"]);

    