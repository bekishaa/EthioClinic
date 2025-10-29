
"use client";

import * as React from "react";
import { format } from "date-fns";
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
  Boxes,
  PlusCircle,
  FilePenLine,
  Trash2,
  AlertCircle,
  MoreHorizontal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { withAuth } from "@/hocs/with-auth";
import type { Medicine } from "@/lib/types";
import { medicines as initialMedicines } from "@/lib/data";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

function StockControlPage() {
  const [medicines, setMedicines] = React.useState<Medicine[]>(initialMedicines);
  
  const getExpiryBadgeVariant = (expiryDate: Date) => {
    const today = new Date();
    const thirtyDaysFromNow = new Date(today.setDate(today.getDate() + 30));
    if (expiryDate < new Date()) return "destructive";
    if (expiryDate < thirtyDaysFromNow) return "secondary";
    return "outline";
  };
  
  const isLowStock = (stock: number) => stock < 50;


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Boxes className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Stock Control</h1>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Medicine
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Medicine Inventory</CardTitle>
          <CardDescription>
            Manage all medicines and supplies in the inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock Level</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {medicines.map((med) => (
                <TableRow key={med.id}>
                  <TableCell className="font-medium">{med.name}</TableCell>
                  <TableCell>{med.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        {isLowStock(med.stock) && <AlertCircle className="w-4 h-4 text-destructive" title="Low stock" />}
                        <span className={cn(isLowStock(med.stock) && "text-destructive font-bold")}>{med.stock}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                     <Badge variant={getExpiryBadgeVariant(med.expiryDate)}>
                        {format(med.expiryDate, "MM/yyyy")}
                     </Badge>
                  </TableCell>
                  <TableCell>{med.supplier}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><FilePenLine className="mr-2 h-4 w-4" />Update Stock</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" />Remove Item</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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

export default withAuth(StockControlPage, ["Super Admin", "Stock Manager"]);



    