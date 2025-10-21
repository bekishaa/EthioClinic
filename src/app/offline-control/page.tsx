
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { ToggleLeft } from "lucide-react";

function OfflineControlPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <ToggleLeft className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Offline Mode Control</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Offline Functionality</CardTitle>
          <CardDescription>
            Manage settings for offline data synchronization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Controls for managing offline mode will be displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(OfflineControlPage, ["Super Admin"]);
