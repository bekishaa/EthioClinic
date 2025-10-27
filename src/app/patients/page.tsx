
"use client"

import * as React from "react"
import { format, differenceInDays } from "date-fns"
import { Calendar as CalendarIcon, PlusCircle, User, Search, Repeat } from "lucide-react"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { withAuth } from "@/hocs/with-auth"
import { useToast } from "@/hooks/use-toast"
import { useData } from "@/contexts/auth-context"
import type { Patient } from "@/lib/types"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

function PatientRegistrationPage() {
  const [date, setDate] = React.useState<Date>()
  const [mode, setMode] = React.useState<'new' | 'returning'>('new');
  const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(null);

  const { toast } = useToast();
  const { addPatient, patients } = useData();
  const router = useRouter();

  const handleReturningPatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setMode('returning');
  };

  const handleProcessReturningPatient = () => {
    if (!selectedPatient) return;
    
    const lastVisitDate = selectedPatient.lastVisit ? new Date(selectedPatient.lastVisit) : null;
    const daysSinceLastVisit = lastVisitDate ? differenceInDays(new Date(), lastVisitDate) : Infinity;

    if (daysSinceLastVisit > 30) {
      toast({
        title: "Registration Fee Required",
        description: `Last visit was over a month ago. Redirecting to billing for ${selectedPatient.name}.`,
      });
      router.push(`/billing?patientId=${selectedPatient.id}&newRegistration=true`);
    } else {
      toast({
        title: "Welcome Back!",
        description: `Proceeding to book an appointment for ${selectedPatient.name}.`,
      });
      router.push(`/appointments`);
    }
  };


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newPatientData = Object.fromEntries(formData.entries()) as Omit<Patient, 'id' | 'patientId'> & {dob?: string; gender?: string; address?: string};
    
    if (!newPatientData.name || !newPatientData.phone) {
       toast({
        variant: "destructive",
        title: "Registration Failed",
        description: "Full Name and Phone Number are required fields.",
      });
      return;
    }
    
    const newPatient = addPatient({ 
      name: newPatientData.name,
      phone: newPatientData.phone,
      address: newPatientData.address,
      dob: date ? format(date, 'yyyy-MM-dd') : undefined,
      gender: newPatientData.gender,
    });
    
    toast({
      title: "Patient Registered",
      description: `${newPatient.name} has been registered. Proceeding to billing for registration fee.`,
    });
    
    event.currentTarget.reset();
    setDate(undefined);
    router.push(`/billing?patientId=${newPatient.id}&newRegistration=true`);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Patient Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Register or Find a Patient</CardTitle>
          <CardDescription>
            Register a new patient or find a returning patient to check them in.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2 mb-6 border-b pb-4">
              <Button variant={mode === 'new' ? 'default' : 'outline'} onClick={() => { setMode('new'); setSelectedPatient(null); }}>
                  <PlusCircle className="mr-2" /> New Patient
              </Button>
              <Button variant={mode === 'returning' ? 'default' : 'outline'} onClick={() => setMode('returning')}>
                  <Repeat className="mr-2" /> Returning Patient
              </Button>
          </div>

          {mode === 'returning' && (
            <div className="space-y-6">
              <div className="w-full md:w-1/2">
                <Label>Search for Patient (Name, ID, Phone)</Label>
                <PatientSearchCombobox patients={patients} onSelect={handleReturningPatientSelect} />
              </div>
              {selectedPatient && (
                <Card className="bg-secondary">
                  <CardHeader>
                    <CardTitle>Confirm Patient: {selectedPatient.name}</CardTitle>
                    <CardDescription>Patient ID: {selectedPatient.patientId}</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <p className="text-sm">Last Visit: {selectedPatient.lastVisit ? format(new Date(selectedPatient.lastVisit), "PPP") : "N/A"}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {selectedPatient.lastVisit && differenceInDays(new Date(), new Date(selectedPatient.lastVisit)) <= 30
                          ? "Patient is eligible for a free follow-up."
                          : "Patient requires re-registration payment."}
                      </p>
                  </CardContent>
                  <CardContent>
                     <Button onClick={handleProcessReturningPatient}>Process Patient Check-in</Button>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {mode === 'new' && (
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="flex items-center space-x-6">
                  <div className="shrink-0">
                      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                        <User className="w-12 h-12 text-muted-foreground" />
                      </div>
                  </div>
                  <div className="flex-1 space-y-1">
                      <Label htmlFor="picture">Patient Photo</Label>
                      <Input id="picture" name="picture" type="file" />
                      <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                  </div>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input id="fullName" name="name" placeholder="e.g. Abebe Kebede" required />
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Popover>
                          <PopoverTrigger asChild>
                          <Button
                              variant={"outline"}
                              className={cn(
                              "w-full justify-start text-left font-normal",
                              !date && "text-muted-foreground"
                              )}
                          >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP") : <span>Pick a date</span>}
                          </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                          <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                              captionLayout="dropdown-buttons"
                              fromYear={1930}
                              toYear={new Date().getFullYear()}
                          />
                          </PopoverContent>
                      </Popover>
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select name="gender">
                          <SelectTrigger id="gender">
                          <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                      </Select>
                  </div>
                   <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" placeholder="+251 91 123 4567" required />
                  </div>
                   <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="address">Address</Label>
                      <Textarea id="address" name="address" placeholder="Patient's current address" />
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="idType">ID Type</Label>
                       <Select name="idType">
                          <SelectTrigger id="idType">
                          <SelectValue placeholder="Select ID type" />
                          </SelectTrigger>
                          <SelectContent>
                          <SelectItem value="national_id">National ID</SelectItem>
                          <SelectItem value="passport">Passport</SelectItem>
                          <SelectItem value="driving_license">Driving License</SelectItem>
                          </SelectContent>
                      </Select>
                  </div>
                  <div className="space-y-2">
                      <Label htmlFor="idNumber">ID Number</Label>
                      <Input id="idNumber" name="idNumber" placeholder="Enter ID number" />
                  </div>
              </div>
              <div className="flex justify-end pt-4">
                  <Button type="submit" size="lg">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Register Patient & Proceed to Billing
                  </Button>
              </div>
            </form>
          )}
        </CardContent>
       </Card>
    </div>
  )
}

function PatientSearchCombobox({ patients, onSelect }: { patients: Patient[], onSelect: (patient: Patient) => void }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          Search patient...
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Search by name, ID, or phone..." />
          <CommandList>
            <CommandEmpty>No patient found.</CommandEmpty>
            <CommandGroup>
              {patients.map((patient) => (
                <CommandItem
                  key={patient.id}
                  value={`${patient.name} ${patient.patientId} ${patient.phone || ''}`}
                  onSelect={() => {
                    onSelect(patient);
                    setOpen(false);
                  }}
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{patient.name}</span>
                    <span className="text-xs text-muted-foreground">{patient.patientId} | {patient.phone}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default withAuth(PatientRegistrationPage, ["Super Admin", "Receptionist + Cashier", "Doctor"]);
