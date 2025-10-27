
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
  User,
  FileClock,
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
import type { LabOrder, Patient, Doctor, LabTestResult } from "@/lib/types";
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
import { Separator } from "@/components/ui/separator";

function LabTestsPage() {
  const { labOrders, updateLabOrderStatus, updateLabOrderResult } = useData();
  const { currentUser } = useAuth();
  const router = useRouter();

  const isDoctor = currentUser?.role === "Doctor";
  const isLabTech = currentUser?.role === "Lab Tech";

  const handleStatusChange = (orderId: string, newStatus: LabOrder["status"]) => {
    updateLabOrderStatus(orderId, newStatus);
  };
  
  const handlePaymentRedirect = (patientId: string, orderId: string) => {
    router.push(`/billing?patientId=${patientId}&orderId=${orderId}`);
  };

  const getStatusVariant = (status: LabOrder["status"]) => {
    switch (status) {
      case "Pending": return "outline";
      case "Processing": return "secondary";
      case "Completed": return "default";
      case "Cancelled": return "destructive";
      default: return "outline";
    }
  };
  
  const getPaymentStatusVariant = (status: LabOrder["paymentStatus"]) => {
    return status === 'Paid' ? 'default' : 'destructive';
  }

  // Lab techs only see paid and active tests
  const filteredLabOrders = isLabTech 
    ? labOrders.filter(order => order.paymentStatus === 'Paid' && (order.status === 'Pending' || order.status === 'Processing'))
    : labOrders;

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
                <TableHead>Tests Ordered</TableHead>
                <TableHead>Sample ID</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLabOrders.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                      {isLabTech ? "No paid lab orders waiting for processing." : "No lab orders found."}
                    </TableCell>
                </TableRow>
              )}
              {filteredLabOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">
                     <PatientDetailDialog patient={order.patient}>
                        <span className="cursor-pointer hover:underline">{order.patient.name}</span>
                    </PatientDetailDialog>
                  </TableCell>
                  <TableCell>
                    <ul className="list-disc list-inside">
                      {order.tests.map(t => <li key={t.name} className="text-xs">{t.name}</li>)}
                    </ul>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{order.sampleId}</TableCell>
                  <TableCell>
                      <Badge variant={getPaymentStatusVariant(order.paymentStatus)}>
                        {order.paymentStatus}
                      </Badge>
                  </TableCell>
                  <TableCell>
                     <Select
                        value={order.status}
                        onValueChange={(value: LabOrder["status"]) => handleStatusChange(order.id, value)}
                        disabled={!isDoctor && !isLabTech}
                      >
                        <SelectTrigger className="w-[120px]">
                          <SelectValue>
                             <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {isLabTech && <SelectItem value="Pending">Pending</SelectItem>}
                          {isLabTech && <SelectItem value="Processing">Collect Sample</SelectItem>}
                          {(isDoctor || currentUser?.role === 'Super Admin') && <SelectItem value="Pending">Pending</SelectItem>}
                          {(isDoctor || currentUser?.role === 'Super Admin') && <SelectItem value="Cancelled">Cancelled</SelectItem>}
                        </SelectContent>
                      </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    {order.paymentStatus === 'Pending' && !isLabTech && (
                       <Button variant="outline" size="sm" onClick={() => handlePaymentRedirect(order.patient.id, order.id)}>
                         <DollarSign className="mr-2 h-4 w-4" /> Go to Payment
                       </Button>
                    )}
                    {isLabTech && order.status === 'Pending' && (
                        <Button variant="outline" size="sm" className="mr-2" onClick={() => handleStatusChange(order.id, "Processing")}>
                            <TestTube className="mr-2 h-4 w-4" /> Collect Sample
                        </Button>
                    )}
                    {isLabTech && order.status === 'Processing' && (
                        <UploadResultDialog order={order} onResultSubmit={updateLabOrderResult} />
                    )}
                    {order.status === 'Completed' && isDoctor && (
                       <ViewResultDialog order={order} />
                    )}
                     {order.status === 'Completed' && (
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
  const { patients, doctors, addLabOrder } = useData();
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
    
    const newOrder = addLabOrder({ patient, doctor, tests: selectedTests.map(t => ({name: t.name, price: t.price})) });

    toast({
      title: "Lab Order Created",
      description: `Order with ${selectedTests.length} test(s) for patient ${patient.name} has been created. Please direct the patient to the cashier for payment.`,
    });

    // Reset form state
    setSelectedPatientId("");
    setSelectedTests([]);
    closeRef.current?.click();

    // Redirect to billing for the patient
    router.push(`/billing?patientId=${patient.id}&orderId=${newOrder.id}`);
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

function UploadResultDialog({ order, onResultSubmit }: { order: LabOrder; onResultSubmit: (orderId: string, results: LabTestResult[], finalComment: string) => void; }) {
  const [results, setResults] = React.useState<LabTestResult[]>(() => order.tests.map(test => ({ testName: test.name, result: '' })));
  const [finalComment, setFinalComment] = React.useState('');
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const { toast } = useToast();

  const handleResultChange = (testName: string, value: string) => {
    setResults(prev => prev.map(r => r.testName === testName ? { ...r, result: value } : r));
  };

  const handleSubmit = () => {
    const allResultsEntered = results.every(r => r.result.trim() !== '');
    if (!allResultsEntered) {
        toast({ variant: "destructive", title: "Submission Failed", description: "Please enter a result for every test." });
        return;
    }
    onResultSubmit(order.id, results, finalComment);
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
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload Lab Result for Order {order.sampleId}</DialogTitle>
          <DialogDescription>Enter the findings for each test in this order. The results will be sent to the ordering doctor.</DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {results.map((res, index) => (
             <div key={index} className="space-y-2">
                <Label htmlFor={`result-${index}`} className="font-semibold">{res.testName}</Label>
                <Textarea 
                  id={`result-${index}`}
                  placeholder={`Enter findings for ${res.testName}...`}
                  rows={3} 
                  value={res.result}
                  onChange={(e) => handleResultChange(res.testName, e.target.value)}
                />
            </div>
          ))}
          <div className="space-y-2">
            <Label htmlFor="final-comment" className="font-semibold">Final Summary / Comment</Label>
            <Textarea
              id="final-comment"
              placeholder="Enter any overall summary or comments for the entire order..."
              rows={4}
              value={finalComment}
              onChange={(e) => setFinalComment(e.target.value)}
            />
          </div>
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

function ViewResultDialog({ order }: { order: LabOrder }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="mr-2">
          <FileText className="mr-2 h-4 w-4" /> View Result
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Lab Result for Order {order.sampleId}</DialogTitle>
          <DialogDescription>
            Patient: {order.patient.name} ({order.patient.patientId}) | Ordered by: Dr. {order.doctor.name}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {order.results && order.results.length > 0 ? (
            order.results.map((res, index) => (
              <div key={index} className="space-y-1">
                <h4 className="font-semibold text-sm">{res.testName}</h4>
                <pre className="text-sm p-3 bg-muted rounded-md whitespace-pre-wrap font-sans">
                  {res.result}
                </pre>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">No results have been entered for this order yet.</p>
          )}

          {order.finalComment && (
             <div className="space-y-1 pt-4 border-t">
                <h4 className="font-semibold text-sm">Final Summary</h4>
                <pre className="text-sm p-3 bg-muted rounded-md whitespace-pre-wrap font-sans">
                  {order.finalComment}
                </pre>              </div>
          )}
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
  const { appointments } = useData();
  
  const getAge = (dob: string | undefined) => {
    if (!dob) return "N/A";
    return differenceInYears(new Date(), new Date(dob));
  };
  
  const patientHistory = appointments.filter(app => app.patient.id === patient.id).sort((a,b) => b.time.getTime() - a.time.getTime());

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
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
        <div className="py-4 space-y-6">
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
            <Separator />
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2"><FileClock className="w-5 h-5"/> Visit History</h3>
              <ScrollArea className="h-48">
                {patientHistory.length > 0 ? (
                  <div className="space-y-4 pr-4">
                    {patientHistory.map(app => (
                       <div key={app.id} className="text-sm p-3 bg-muted rounded-md">
                         <p className="font-semibold">{format(new Date(app.time), "PPP, p")}</p>
                         <p className="text-muted-foreground">Doctor: {app.doctor.name}</p>
                         <p className="text-muted-foreground">Status: <Badge variant={app.status === 'Completed' ? 'default' : 'outline'}>{app.status}</Badge></p>
                       </div>
                    ))}
                  </div>
                ) : (
                   <p className="text-sm text-muted-foreground text-center py-4">No visit history found.</p>
                )}
              </ScrollArea>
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
