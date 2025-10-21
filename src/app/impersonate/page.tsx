
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { UserCheck } from "lucide-react";

function ImpersonatePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <UserCheck className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Impersonate Roles</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Role Impersonation</CardTitle>
          <CardDescription>
            Temporarily assume another user's role for testing or support.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            User impersonation functionality will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(ImpersonatePage, ["Super Admin"]);
