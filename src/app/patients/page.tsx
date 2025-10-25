
"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, PlusCircle, User } from "lucide-react"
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

function PatientRegistrationPage() {
  const [date, setDate] = React.useState<Date>()
  const { toast } = useToast();
  const { addPatient } = useData();
  const router = useRouter();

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
    // Redirect to billing, flagging that this is a new registration
    router.push(`/billing?patientId=${newPatient.id}&newRegistration=true`);
  };

  return (
    <div className="space-y-8">
       <h1 className="text-3xl font-bold font-headline">Patient Management</h1>
       <Card>
        <CardHeader>
          <CardTitle>New Patient Registration</CardTitle>
          <CardDescription>
            Enter the details to register a new patient in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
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
        </CardContent>
       </Card>
    </div>
  )
}


export default withAuth(PatientRegistrationPage, ["Super Admin", "Receptionist + Cashier", "Doctor"]);
