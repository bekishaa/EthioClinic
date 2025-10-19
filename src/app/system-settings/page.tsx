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
      <h1 className="text-3xl font-bold font-headline">Super Admin Dashboard</h1>
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl font-headline flex items-center gap-2">
                <Shield className="text-primary" />
                Super Admin Role
              </CardTitle>
              <CardDescription>
                System Owner / Platform Controller
              </CardDescription>
            </div>
            <Badge variant="default" className="bg-primary/80 text-primary-foreground">
              Full System Access
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Main Objective</h3>
              <p className="text-muted-foreground">
                Full governance and configuration control over the entire system.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Star className="text-amber-500" /> Core Responsibilities
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Create, update, suspend, or delete all user accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Assign departments & roles: Doctor, Receptionist, Lab Tech, Stock Manager</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Configure system settings (Language, Timezone, Modules)</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Manage clinic branches or sub-clinics (if multi-site)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Set permissions and access levels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Monitor activity logs, security, and audit trails</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Manage data backup, restore, and cloud sync</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>View all operational reports (patients, billing, stock, lab, appointments)</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Zap className="text-blue-500" /> Advanced Access
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Supervision over all modules and users</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Can impersonate or switch roles to test system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Access to data export (PDF/Excel)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 mt-1 text-green-500 shrink-0" />
                    <span>Offline mode control (PWA settings)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(SystemSettingsPage, ["Super Admin"]);
