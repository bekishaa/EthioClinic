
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
       <style jsx global>{`
        @media print {
            body * {
                visibility: hidden;
            }
            .printable-area, .printable-area * {
                visibility: visible;
            }
            .printable-area {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                height: auto;
                margin: 0;
                padding: 20px;
                border: none;
                box-shadow: none;
                color: black;
            }
            .print-hidden {
                display: none;
            }
            .lab-request-form {
              background-color: white !important;
            }
        }
    `}</style>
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

  const patient = patients.find(p => p.id === selectedPatientId);

  const handleTestSelection = (test: LabTestItem, checked: boolean | string) => {
    if (checked) {
      setSelectedTests(prev => [...prev, test]);
    } else {
      setSelectedTests(prev => prev.filter(t => t.name !== test.name));
    }
  };
  
  const handleSubmit = () => {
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
  
  const handlePrint = () => {
    window.print();
  };

  const isTestSelected = (testName: string) => {
    return selectedTests.some(t => t.name === testName);
  };

  const TestCategory = ({ title, testNames }: { title: string; testNames: string[] }) => {
    const allTestsInCategory = labTestCategories.find(c => c.title === title)?.tests || [];
    
    return (
        <div className="border border-black p-2 break-inside-avoid-page">
            <h3 className="font-bold text-center border-b border-black mb-2 text-sm">{title.toUpperCase()}</h3>
            <div className="space-y-1">
                {testNames.map(testName => {
                    const test = allTestsInCategory.find(t => t.name === testName);
                    if (!test) return null;
                    return (
                        <div key={test.name} className="flex items-center space-x-2">
                            <Checkbox 
                                id={test.name} 
                                onCheckedChange={(checked) => handleTestSelection(test, checked)}
                                checked={isTestSelected(test.name)}
                                className="w-3 h-3 rounded-none border-black"
                            />
                            <label htmlFor={test.name} className="text-xs leading-tight">{test.name}</label>
                        </div>
                    );
                })}
            </div>
        </div>
    );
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
      <DialogContent className="max-w-4xl print-hidden">
          <DialogHeader>
            <DialogTitle>New Lab Order</DialogTitle>
            <DialogDescription>
              Select a patient and the required tests, then send to billing or print.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-5 gap-4">
              <div className="col-span-2 space-y-4">
                 <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="patient">Patient</Label>
                    <Select name="patientId" onValueChange={setSelectedPatientId} value={selectedPatientId}>
                        <SelectTrigger>
                        <SelectValue placeholder="Select a patient" />
                        </SelectTrigger>
                        <SelectContent>
                        {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.name} ({p.patientId})</SelectItem>)}
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <h3 className="font-semibold text-sm">Selected Tests ({selectedTests.length})</h3>
                    <ScrollArea className="h-96 border rounded-md p-2">
                        {selectedTests.length > 0 ? (
                             <ul className="list-disc list-inside text-sm">
                                {selectedTests.map(t => <li key={t.name}>{t.name}</li>)}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground text-center pt-4">No tests selected.</p>
                        )}
                    </ScrollArea>
                 </div>
              </div>
              <div className="col-span-3">
                 <div className="lab-request-form printable-area bg-white text-black p-4 border rounded-md shadow-lg">
                    {/* Header */}
                    <div className="text-center border-b-2 border-black pb-2">
                        <h2 className="text-sm font-bold">KILINIIKAA GIDDU-GALEESSA ARAADA</h2>
                        <h2 className="text-sm font-bold">አራዳ መካከለኛ ክሊኒክ</h2>
                        <h2 className="text-sm font-bold">ARADA MEDIUM CLINIC</h2>
                        <p className="text-xs">+251911747608(Shashemene)</p>
                        <h3 className="text-lg font-bold tracking-wider mt-2">LABORATORY REQUEST FORM</h3>
                    </div>
                    {/* Patient Info */}
                    <div className="grid grid-cols-4 gap-x-2 gap-y-1 text-xs mt-2 border-b border-black pb-2">
                        <div className="col-span-2"><strong>Name:</strong> {patient?.name || '................................'}</div>
                        <div><strong>Age:</strong> {patient?.age || '........'}</div>
                        <div><strong>Sex:</strong> {patient?.gender || '........'}</div>
                        <div className="col-span-2"><strong>Card No:</strong> {patient?.patientId || '................'}</div>
                        <div className="col-span-2"><strong>Date:</strong> {format(new Date(), 'PPP')}</div>
                    </div>
                     {/* Test Sections */}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="space-y-2">
                            <TestCategory title="Hematology" testNames={["B/F", "WBCs total", "Diff. Count", "Hgb", "Hct", "ESR", "B/G & RB", "CBC"]} />
                            <TestCategory title="Serology" testNames={["Widal test", "Weil-Felix test", "Rheumatoid", "ASO", "VDRL/RPR", "Preg test", "H Pylori", "HBsAg", "PIHCT", "HCV", "HIV", "UIS", "EKG", "X-ray", "X-HBV"]} />
                        </div>
                        <div className="space-y-2">
                             <TestCategory title="Urinalysis" testNames={["Glucose", "Protein", "Urobilinogen", "Bilirubin", "Ketone", "PH", "SP.Gravity", "Nitrate", "Color", "V-DU"]} />
                             <TestCategory title="Microscopy" testNames={["WBCs", "RBCs", "Bacteria", "Others"]} />
                             <TestCategory title="Bacterology" testNames={["AFB", "Gram Stain"]} />
                             <TestCategory title="Mycology" testNames={["Wet Smear/Mount", "KOH"]} />
                        </div>
                    </div>
                     {/* Footer */}
                    <div className="flex justify-between items-end mt-4 text-xs">
                        <div>
                            <strong>Requested by:</strong> {currentUser?.name || '............................'}
                        </div>
                         <div>
                            <strong>Reported:</strong> ............................
                        </div>
                        <div>
                            <strong>Sign:</strong> ............................
                        </div>
                    </div>
                 </div>
              </div>
          </div>
          
          <DialogFooter className="print-hidden">
            <Button type="button" variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> Print Request
            </Button>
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
  
  const getAge = (age: number | undefined) => {
    if (age === undefined) return "N/A";
    return age;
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
                    <div className="font-medium text-muted-foreground">Age</div>
                    <div>{getAge(patient.age)} years</div>
                </div>
                <div>
                    <div className="font-medium text-muted-foreground">Gender</div>
                    <div>{patient.gender || "N/A"}</div>
                </div>
                <div>
                    <div className="font-medium text-muted-foreground">Phone</div>
                    <div>{patient.phone || "N/A"}</div>
                </div>
                <div>
                    <div className="font-medium text-muted-foreground">Address</div>
                    <div>{patient.address || "N/A"}</div>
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
                         <div className="font-semibold">{format(new Date(app.time), "PPP, p")}</div>
                         <div className="text-muted-foreground">Doctor: {app.doctor.name}</div>
                         <div className="text-muted-foreground">Status: <Badge variant={app.status === 'Completed' ? 'default' : 'outline'}>{app.status}</Badge></div>
                       </div>
                    ))}
                  </div>
                ) : (
                   <div className="text-sm text-muted-foreground text-center py-4">No visit history found.</div>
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
