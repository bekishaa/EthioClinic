
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { CloudCog } from "lucide-react";

function DataBackupPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <CloudCog className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Data & Backup</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Database Management</CardTitle>
          <CardDescription>
            Manage backups and restore points for the system database.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Data backup and restoration options will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(DataBackupPage, ["Super Admin"]);
