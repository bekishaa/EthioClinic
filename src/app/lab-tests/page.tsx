
"use client";

import * as React from "react";
import { format, differenceInYears } from "date-fns";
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
  DollarSign,
  TestTube,
  FileText,
  User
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
import { Label } from "@/components/ui/label";
import { withAuth } from "@/hocs/with-auth";
import type { LabTest, Patient, Doctor } from "@/lib/types";
import { useAuth, useData } from "@/contexts/auth-context";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { labTestCategories, type LabTestItem } from "@/lib/lab-test-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useRouter } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function LabTestsPage() {
  const { labTests, updateLabTestStatus, updateLabTestResult } = useData();
  const { currentUser } = useAuth();
  const router = useRouter();

  const isDoctor = currentUser?.role === "Doctor";
  const isLabTech = currentUser?.role === "Lab Tech";

  const handleStatusChange = (testId: string, newStatus: LabTest["status"]) => {
    updateLabTestStatus(testId, newStatus);
  };
  
  const handlePaymentRedirect = (patientId: string) => {
    router.push(`/billing?patientId=${patientId}`);
  };

  const getStatusVariant = (status: LabTest["status"]) => {
    switch (status) {
      case "Pending": return "outline";
      case "Processing": return "secondary";
      case "Completed": return "default";
      case "Cancelled": return "destructive";
      default: return "outline";
    }
  };
  
  const getPaymentStatusVariant = (status: LabTest["paymentStatus"]) => {
    return status === 'Paid' ? 'default' : 'destructive';
  }

  // Lab techs only see paid and active tests
  const filteredLabTests = isLabTech 
    ? labTests.filter(test => test.paymentStatus === 'Paid' && (test.status === 'Pending' || test.status === 'Processing'))
    : labTests;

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
            {isDoctor && "Review patient lab orders and results."}
            {isLabTech && "Process paid lab orders from doctors."}
            {!isDoctor && !isLabTech && "View all lab orders in the system."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Test Name</TableHead>
                <TableHead>Sample ID</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLabTests.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                      {isLabTech ? "No paid lab orders waiting for processing." : "No lab orders found."}
                    </TableCell>
                </TableRow>
              )}
              {filteredLabTests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell className="font-medium">
                     <PatientDetailDialog patient={test.patient}>
                        <span className="cursor-pointer hover:underline">{test.patient.name}</span>
                    </PatientDetailDialog>
                  </TableCell>
                  <TableCell>{test.testName}</TableCell>
                  <TableCell className="font-mono text-xs">{test.sampleId}</TableCell>
                  <TableCell>
                      <Badge variant={getPaymentStatusVariant(test.paymentStatus)}>
                        {test.paymentStatus}
                      </Badge>
                  </TableCell>
                  <TableCell>
                     <Select
                        value={test.status}
                        onValueChange={(value: LabTest["status"]) => handleStatusChange(test.id, value)}
                        disabled={!isDoctor && !isLabTech}
                      >
                        <SelectTrigger className="w-[120px]">
                          <SelectValue>
                             <Badge variant={getStatusVariant(test.status)}>{test.status}</Badge>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {isLabTech && <SelectItem value="Pending">Pending</SelectItem>}
                          {isLabTech && <SelectItem value="Processing">Collect Sample</SelectItem>}
                          {/* Completed is now handled via the result dialog */}
                          {(isDoctor || currentUser?.role === 'Super Admin') && <SelectItem value="Pending">Pending</SelectItem>}
                          {(isDoctor || currentUser?.role === 'Super Admin') && <SelectItem value="Cancelled">Cancelled</SelectItem>}
                        </SelectContent>
                      </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    {test.paymentStatus === 'Pending' && !isLabTech && (
                       <Button variant="outline" size="sm" onClick={() => handlePaymentRedirect(test.patient.id)}>
                         <DollarSign className="mr-2 h-4 w-4" /> Go to Payment
                       </Button>
                    )}
                    {isLabTech && test.status === 'Pending' && (
                        <Button variant="outline" size="sm" className="mr-2" onClick={() => handleStatusChange(test.id, "Processing")}>
                            <TestTube className="mr-2 h-4 w-4" /> Collect Sample
                        </Button>
                    )}
                    {isLabTech && test.status === 'Processing' && (
                        <UploadResultDialog testId={test.id} onResultSubmit={updateLabTestResult} />
                    )}
                    {test.status === 'Completed' && isDoctor && (
                       <ViewResultDialog test={test} />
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
  const [selectedPatientId, setSelectedPatientId] = React.useState<string>("");
  const [selectedTests, setSelectedTests] = React.useState<LabTestItem[]>([]);
  const router = useRouter();

  const handleTestSelection = (test: LabTestItem, checked: boolean | string) => {
    if (checked) {
      setSelectedTests(prev => [...prev, test]);
    } else {
      setSelectedTests(prev => prev.filter(t => t.name !== test.name));
    }
  };
  
  const handleSubmit = () => {
    const patient = patients.find(p => p.id === selectedPatientId);
    const doctor = doctors.find(d => d.id === currentUser?.id);
    
    if (!patient || !doctor || selectedTests.length === 0) {
      toast({
        variant: "destructive",
        title: "Order Failed",
        description: "Please select a patient and at least one test.",
      });
      return;
    }
    
    const allTests = labTestCategories.flatMap(c => c.tests);

    selectedTests.forEach(selectedTest => {
        const testDetails = allTests.find(t => t.name === selectedTest.name);
        if (testDetails) {
            addLabTest({ patient, doctor, testName: selectedTest.name }, testDetails);
        }
    });

    toast({
      title: "Lab Order(s) Created",
      description: `${selectedTests.length} test(s) for patient ${patient.name} have been ordered. Please direct the patient to the cashier for payment.`,
    });

    // Reset form state
    setSelectedPatientId("");
    setSelectedTests([]);
    closeRef.current?.click();

    // Redirect to billing for the patient
    router.push(`/billing?patientId=${patient.id}`);
  };

  const isTestSelected = (test: LabTestItem) => {
    return selectedTests.some(t => t.name === test.name);
  };

  return (
    <Dialog onOpenChange={(open) => {
      if (!open) {
        setSelectedPatientId("");
        setSelectedTests([]);
      }
    }}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Order
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>New Lab Order</DialogTitle>
            <DialogDescription>
              Create a new lab test order for a patient. The patient will be directed to the cashier for payment.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="patient" className="text-right">
                Patient
              </Label>
              <Select name="patientId" onValueChange={setSelectedPatientId} value={selectedPatientId}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a patient" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="testName" className="text-right pt-2">
                Tests
              </Label>
              <div className="col-span-3">
                <Card>
                  <CardContent className="p-2">
                    <ScrollArea className="h-64">
                    <Accordion type="multiple" className="w-full">
                      {labTestCategories.map(category => (
                        <AccordionItem value={category.title} key={category.title}>
                          <AccordionTrigger>{category.title}</AccordionTrigger>
                          <AccordionContent>
                            <div className="flex flex-col gap-2 p-2">
                              {category.tests.map(test => (
                                <div key={test.name} className="flex items-center justify-between space-x-2">
                                  <div className="flex items-center space-x-2">
                                    <Checkbox 
                                      id={test.name} 
                                      checked={isTestSelected(test)}
                                      onCheckedChange={(checked) => handleTestSelection(test, checked)}
                                    />
                                    <label
                                      htmlFor={test.name}
                                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                      {test.name}
                                    </label>
                                  </div>
                                  <span className="text-xs font-mono text-muted-foreground">ETB {test.price.toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                    </ScrollArea>
                  </CardContent>
                </Card>
                 {selectedTests.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-sm mb-2">Selected Tests ({selectedTests.length}):</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                      {selectedTests.map(t => <li key={t.name}>{t.name}</li>)}
                    </ul>
                  </div>
                 )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild ref={closeRef}>
              <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={handleSubmit}>Send {selectedTests.length > 0 && `(${selectedTests.length})`} to Billing</Button>
          </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function UploadResultDialog({ testId, onResultSubmit }: { testId: string; onResultSubmit: (testId: string, result: string) => void; }) {
  const [result, setResult] = React.useState("");
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!result.trim()) {
        toast({ variant: "destructive", title: "Submission Failed", description: "Result cannot be empty." });
        return;
    }
    onResultSubmit(testId, result);
    toast({ title: "Result Submitted", description: "The lab result has been submitted and sent to the doctor." });
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Upload className="mr-2 h-4 w-4" /> Upload Results
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload Lab Result</DialogTitle>
          <DialogDescription>Enter the findings for this lab test. The results will be sent to the ordering doctor.</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Textarea 
            placeholder="Enter lab results, findings, and notes here..." 
            rows={10} 
            value={result}
            onChange={(e) => setResult(e.target.value)}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild ref={closeRef}>
            <Button type="button" variant="ghost">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSubmit}>Submit Result</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ViewResultDialog({ test }: { test: LabTest }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="mr-2">
          <FileText className="mr-2 h-4 w-4" /> View Result
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Lab Result for {test.testName}</DialogTitle>
          <DialogDescription>
            Patient: {test.patient.name} ({test.patient.patientId}) | Ordered by: Dr. {test.doctor.name}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <pre className="text-sm p-4 bg-muted rounded-md whitespace-pre-wrap font-sans">
            {test.result || "No result has been entered for this test."}
          </pre>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


function PatientDetailDialog({ patient, children }: { patient: Patient, children: React.ReactNode }) {
  const getAge = (dob: string | undefined) => {
    if (!dob) return "N/A";
    return differenceInYears(new Date(), new Date(dob));
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
             <Avatar className="w-16 h-16">
                <AvatarFallback><User className="w-8 h-8" /></AvatarFallback>
            </Avatar>
            <div>
                {patient.name}
                <DialogDescription>Patient ID: {patient.patientId}</DialogDescription>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="font-medium text-muted-foreground">Age</p>
                    <p>{getAge(patient.dob)} years</p>
                </div>
                <div>
                    <p className="font-medium text-muted-foreground">Gender</p>
                    <p>{patient.gender || "N/A"}</p>
                </div>
                <div>
                    <p className="font-medium text-muted-foreground">Phone</p>
                    <p>{patient.phone || "N/A"}</p>
                </div>
                <div>
                    <p className="font-medium text-muted-foreground">Address</p>
                    <p>{patient.address || "N/A"}</p>
                </div>
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default withAuth(LabTestsPage, ["Super Admin", "Doctor", "Lab Tech"]);

    
