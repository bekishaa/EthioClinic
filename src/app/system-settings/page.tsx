"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { CheckCircle, Shield, Star, Zap } from "lucide-react";

function SystemSettingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">System Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
          <CardDescription>Manage system-wide settings.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">System configuration options will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(SystemSettingsPage, ["Super Admin"]);
