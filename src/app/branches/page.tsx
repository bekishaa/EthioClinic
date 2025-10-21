
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { Building } from "lucide-react";

function BranchesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Building className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Manage Branches</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Branch Management</CardTitle>
          <CardDescription>
            Manage all clinic branches from this central location.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Branch management functionality will be displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(BranchesPage, ["Super Admin"]);
