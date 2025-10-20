"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText,
  FlaskConical,
  LineChart,
  PlusCircle,
  Printer,
  Upload,
  Clock,
  Package,
  Tag,
  Ban,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { withAuth } from "@/hocs/with-auth";
import type { LabTest } from "@/lib/types";
import { labTests as initialLabTests } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

function LabTestsPage() {
  const [labTests, setLabTests] = React.useState<LabTest[]>(initialLabTests);

  const handleStatusChange = (testId: string, newStatus: LabTest["status"]) => {
    setLabTests(
      labTests.map((test) =>
        test.id === testId ? { ...test, status: newStatus } : test
      )
    );
  };

  const getStatusVariant = (status: LabTest["status"]) => {
    switch (status) {
      case "Pending":
        return "outline";
      case "Processing":
        return "secondary";
      case "Completed":
        return "default";
      case "Cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <FlaskConical className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Lab Test Management</h1>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Order
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Test Order Management</CardTitle>
          <CardDescription>
            Process and manage lab orders from doctors.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Test Name</TableHead>
                <TableHead>Sample ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {labTests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell className="font-medium">{test.patient.name}</TableCell>
                  <TableCell>{test.testName}</TableCell>
                  <TableCell className="font-mono text-xs">{test.sampleId}</TableCell>
                  <TableCell>
                     <Select
                        value={test.status}
                        onValueChange={(value: LabTest["status"]) => handleStatusChange(test.id, value)}
                      >
                        <SelectTrigger className="w-[120px]">
                          <SelectValue>
                             <Badge variant={getStatusVariant(test.status)}>{test.status}</Badge>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Processing">Processing</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                          <SelectItem value="Cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" className="mr-2">
                      <Upload className="mr-2 h-4 w-4" /> Upload Results
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Printer className="mr-2 h-4 w-4" /> Print
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
              <CardTitle>Lab Data Management</CardTitle>
              <CardDescription>Manage tests, pricing, and turnaround times.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <Button variant="outline"><Package className="mr-2" /> Add/Update Tests</Button>
              <Button variant="outline"><Tag className="mr-2" /> Manage Price Lists</Button>
              <Button variant="outline"><Clock className="mr-2" /> Set Turnaround Time</Button>
              <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/5 hover:text-destructive"><Ban className="mr-2" /> Track Rejected Tests</Button>
          </CardContent>
        </Card>

         <Card>
            <CardHeader>
                <CardTitle>Reports</CardTitle>
                <CardDescription>Generate and view lab-related reports.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <Button variant="outline"><FileText className="mr-2" /> Test Logs</Button>
                <Button variant="outline"><LineChart className="mr-2" /> Completed vs Pending</Button>
                <Button variant="outline"><FlaskConical className="mr-2" /> Inventory Usage</Button>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}

export default withAuth(LabTestsPage, ["Super Admin", "Doctor", "Lab Tech"]);
