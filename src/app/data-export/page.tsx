
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withAuth } from "@/hocs/with-auth";
import { FileText } from "lucide-react";

function DataExportPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <FileText className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Data Export</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Export System Data</CardTitle>
          <CardDescription>
            Export data in various formats like CSV or PDF.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Data export options will be displayed here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default withAuth(DataExportPage, ["Super Admin"]);
