
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { KeyRound } from "lucide-react";

function PermissionsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <KeyRound className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Set Permissions</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Permission Settings</CardTitle>
          <CardDescription>
            Configure user roles and their permissions across the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Role-based access control (RBAC) settings will be displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(PermissionsPage, ["Super Admin"]);
