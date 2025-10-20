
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
  Check,
  ChevronsUpDown,
  X,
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { labTestCategories, type LabTestItem } from "@/lib/lab-test-data";

function LabTestsPage() {
  const { labTests, updateLabTestStatus } = useData();
  const { currentUser } = useAuth();
  const isDoctor = currentUser?.role === "Doctor";
  const isLabTech = currentUser?.role === "Lab Tech";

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
                        disabled={!isDoctor && !isLabTech}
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
                    {isLabTech && test.status === 'Processing' && (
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
  const [selectedPatientId, setSelectedPatientId] = React.useState<string>("");
  const [selectedTests, setSelectedTests] = React.useState<LabTestItem[]>([]);

  const handleAddTest = (test: LabTestItem) => {
    if (!selectedTests.find(t => t.name === test.name)) {
      setSelectedTests(prev => [...prev, test]);
    }
  };

  const handleRemoveTest = (testName: string) => {
    setSelectedTests(prev => prev.filter(t => t.name !== testName));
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

    selectedTests.forEach(test => {
        addLabTest({
            patient,
            doctor,
            testName: test.name,
        });
    });

    toast({
      title: "Lab Order(s) Created",
      description: `${selectedTests.length} test(s) for patient ${patient.name} have been sent to the lab.`,
    });

    // Reset form state
    setSelectedPatientId("");
    setSelectedTests([]);
    closeRef.current?.click();
  };

  return (
    <Dialog onOpenChange={(open) => {
      // Reset state when dialog is closed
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
      <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>New Lab Order</DialogTitle>
            <DialogDescription>
              Create a new lab test order for a patient. Select one or more tests.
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
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="testName" className="text-right pt-2 self-start">
                Tests
              </Label>
               <div className="col-span-3 space-y-2">
                <LabTestCombobox onSelect={handleAddTest} />
                <div className="flex flex-wrap gap-2">
                    {selectedTests.map(test => (
                        <Badge key={test.name} variant="secondary" className="flex items-center gap-1">
                            {test.name}
                            <button onClick={() => handleRemoveTest(test.name)} className="rounded-full hover:bg-muted-foreground/20">
                                <X className="h-3 w-3"/>
                            </button>
                        </Badge>
                    ))}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild ref={closeRef}>
              <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="button" onClick={handleSubmit}>Send to Lab</Button>
          </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LabTestCombobox({ onSelect }: { onSelect: (test: LabTestItem) => void }) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          Search and add a test...
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Search test name..." />
          <CommandList>
            <CommandEmpty>No test found.</CommandEmpty>
            {labTestCategories.map(category => (
                 <CommandGroup key={category.title} heading={category.title}>
                    {category.tests.map((test) => (
                        <CommandItem
                        key={test.name}
                        value={test.name}
                        onSelect={() => {
                            onSelect(test);
                            setOpen(false);
                        }}
                        >
                        <Check
                            className={cn("mr-2 h-4 w-4", "opacity-0" )}
                        />
                        {test.name}
                        </CommandItem>
                    ))}
                 </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}


export default withAuth(LabTestsPage, ["Super Admin", "Doctor", "Lab Tech"]);
