
"use client";

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MoreHorizontal, PlusCircle } from "lucide-react"
import Image from "next/image"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, UserRole } from "@/lib/types"
import { withAuth } from "@/hocs/with-auth"
import React from "react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"

function UsersPage() {
  const { users, currentUser, addUser, updateUserStatus, deleteUser } = useAuth();
  const { toast } = useToast();

  const handleStatusChange = (userId: string, currentStatus: "Active" | "Suspended") => {
    const newStatus = currentStatus === "Active" ? "Suspended" : "Active";
    updateUserStatus(userId, newStatus);
    toast({
      title: "User Status Updated",
      description: `User has been ${newStatus.toLowerCase()}.`,
    });
  };

  const handleDelete = (userId: string) => {
    if (currentUser?.id === userId) {
        toast({
            variant: "destructive",
            title: "Action Forbidden",
            description: "You cannot delete your own account.",
        });
        return;
    }
    deleteUser(userId);
    toast({
      variant: "destructive",
      title: "User Deleted",
      description: "The user has been permanently removed.",
    });
  };
  
  const displayedUsers = currentUser?.role === 'Super Admin' 
    ? users 
    : users.filter(user => user.id === currentUser?.id);


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">User Management</h1>
        {currentUser?.role === 'Super Admin' && <NewUserDialog onUserAdded={addUser}/>}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Users</CardTitle>
          <CardDescription>
            {currentUser?.role === 'Super Admin' 
              ? "Manage all user accounts in the system."
              : "View your user account details."
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayedUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Image
                        alt="User avatar"
                        className="rounded-full"
                        height="32"
                        src={user.avatarUrl}
                        style={{
                          aspectRatio: "32/32",
                          objectFit: "cover",
                        }}
                        width="32"
                      />
                      <div className="grid">
                        <span>{user.name}</span>
                        <span className="text-sm text-muted-foreground">{user.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                        {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {currentUser?.role === 'Super Admin' ? (
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost" disabled={user.id === currentUser.id}>
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(user.id, user.status)}>
                            {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(user.id)}>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                       <Button variant="outline" size="sm" disabled>No Actions</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function NewUserDialog({ onUserAdded }: { onUserAdded: (user: any) => User }) {
  const roles: UserRole[] = ["Doctor", "Receptionist + Cashier", "Lab Tech", "Stock Manager", "Stock Manager + Pharmacist"];
  const { toast } = useToast();
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (!data.name || !data.email || !data.role || !data.phone) {
      toast({
        variant: "destructive",
        title: "Creation Failed",
        description: "Please fill in all required fields.",
      });
      return;
    }

    const newUser = onUserAdded({
      name: data.name as string,
      email: data.email as string,
      phone: data.phone as string,
      role: data.role as UserRole,
      department: data.department as string,
    });
    
    toast({
      title: "User Created",
      description: `User ${newUser.name} has been created with the role ${newUser.role}.`,
    });

    event.currentTarget.reset();
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Create a new user account and assign a role.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Full Name
              </Label>
              <Input id="name" name="name" className="col-span-3" placeholder="Full name" required />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">
                Phone Number
              </Label>
              <Input id="phone" name="phone" type="tel" className="col-span-3" placeholder="+251 91 123 4567" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input id="email" name="email" type="email" className="col-span-3" placeholder="user@clinic.com" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role" className="text-right">
                Role
              </Label>
              <Select name="role" required>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department" className="text-right">
                Department
              </Label>
              <Input id="department" name="department" className="col-span-3" placeholder="e.g. Cardiology" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Create User</Button>
          </DialogFooter>
           <DialogClose ref={closeRef} className="hidden" />
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default withAuth(UsersPage, ["Super Admin", "Doctor", "Receptionist + Cashier", "Lab Tech", "Stock Manager", "Stock Manager + Pharmacist"]);
