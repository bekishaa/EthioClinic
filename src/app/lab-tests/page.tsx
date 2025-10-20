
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
  FlaskConical,
  PlusCircle,
  Printer,
  Upload,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { withAuth } from "@/hocs/with-auth";
import type { LabTest, Patient, Doctor } from "@/lib/types";
import { useAuth, useData } from "@/contexts/auth-context";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";


function LabTestsPage() {
  const { labTests, updateLabTestStatus } = useData();
  const { currentUser } = useAuth();
  const isDoctor = currentUser?.role === "Doctor";

  const handleStatusChange = (testId: string, newStatus: LabTest["status"]) => {
    updateLabTestStatus(testId, newStatus);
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
          <h1 className="text-3xl font-bold font-headline">Lab Test Orders</h1>
        </div>
        {isDoctor && <NewLabOrderDialog />}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Test Order Management</CardTitle>
          <CardDescription>
            {isDoctor ? "Review patient lab orders and results." : "Process and manage lab orders from doctors."}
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
              {labTests.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">No lab orders found.</TableCell>
                </TableRow>
              )}
              {labTests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell className="font-medium">{test.patient.name}</TableCell>
                  <TableCell>{test.testName}</TableCell>
                  <TableCell className="font-mono text-xs">{test.sampleId}</TableCell>
                  <TableCell>
                     <Select
                        value={test.status}
                        onValueChange={(value: LabTest["status"]) => handleStatusChange(test.id, value)}
                        disabled={!isDoctor && currentUser?.role !== 'Lab Tech'}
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
                    {currentUser?.role === 'Lab Tech' && test.status === 'Processing' && (
                        <Button variant="outline" size="sm" className="mr-2" onClick={() => handleStatusChange(test.id, "Completed")}>
                            <Upload className="mr-2 h-4 w-4" /> Upload Results
                        </Button>
                    )}
                    {test.status === 'Completed' && (
                        <Button variant="ghost" size="sm">
                            <Printer className="mr-2 h-4 w-4" /> Print
                        </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


function NewLabOrderDialog() {
  const { toast } = useToast();
  const { patients, doctors, addLabTest } = useData();
  const { currentUser } = useAuth();
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const patient = patients.find(p => p.id === data.patientId);
    const doctor = doctors.find(d => d.id === currentUser?.id);
    
    if (!patient || !doctor || !data.testName) {
      toast({
        variant: "destructive",
        title: "Order Failed",
        description: "Please select a patient and enter a test name.",
      });
      return;
    }

    addLabTest({
      patient,
      doctor,
      testName: data.testName as string,
    });

    toast({
      title: "Lab Order Created",
      description: `Order for ${data.testName} for patient ${patient.name} has been sent to the lab.`,
    });

    event.currentTarget.reset();
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Order
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>New Lab Order</DialogTitle>
            <DialogDescription>
              Create a new lab test order for a patient.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="patient" className="text-right">
                Patient
              </Label>
              <Select name="patientId">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="testName" className="text-right">
                Test Name
              </Label>
              <Input id="testName" name="testName" placeholder="e.g., Complete Blood Count" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild ref={closeRef}>
              <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Send to Lab</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}


export default withAuth(LabTestsPage, ["Super Admin", "Doctor", "Lab Tech"]);
