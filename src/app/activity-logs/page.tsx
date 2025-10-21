
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { Shield } from "lucide-react";

function ActivityLogsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Shield className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Monitor Activity Logs</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>System Activity Logs</CardTitle>
          <CardDescription>
            Track all user activities and system events.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            A live feed of system activity logs will be displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(ActivityLogsPage, ["Super Admin"]);
