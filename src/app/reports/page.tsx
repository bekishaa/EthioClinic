
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { BarChart3 } from "lucide-react";

function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BarChart3 className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">View All Reports</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Comprehensive Reports</CardTitle>
          <CardDescription>
            Access all financial, clinical, and administrative reports.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            A dashboard of all available system reports will be displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(ReportsPage, ["Super Admin"]);
