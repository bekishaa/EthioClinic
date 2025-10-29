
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
  ShoppingCart,
  PlusCircle,
  Truck,
  CheckCircle,
  ThumbsUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { withAuth } from "@/hocs/with-auth";
import type { PurchaseOrder } from "@/lib/types";
import { purchaseOrders as initialPurchaseOrders } from "@/lib/data";
import { useAuth } from "@/contexts/auth-context";

function PurchaseOrdersPage() {
  const [purchaseOrders, setPurchaseOrders] = React.useState<PurchaseOrder[]>(initialPurchaseOrders);
  const { currentUser } = useAuth();

  const getStatusVariant = (status: PurchaseOrder["status"]) => {
    switch (status) {
      case "Pending": return "outline";
      case "Approved": return "secondary";
      case "Shipped": return "default";
      case "Completed": return "default";
      case "Cancelled": return "destructive";
      default: return "outline";
    }
  };

  const handleUpdateStatus = (poId: string, newStatus: PurchaseOrder['status']) => {
    setPurchaseOrders(prevOrders => prevOrders.map(po => po.id === poId ? { ...po, status: newStatus } : po));
  };
  
  const isSuperAdmin = currentUser?.role === 'Super Admin';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ShoppingCart className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Purchase Orders</h1>
        </div>
        {!isSuperAdmin && (
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Create New PO
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Purchase Orders</CardTitle>
          <CardDescription>
            Create, track, and receive purchase orders from suppliers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>Expected Delivery</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchaseOrders.map((po) => (
                <TableRow key={po.id}>
                  <TableCell className="font-medium">{po.id}</TableCell>
                  <TableCell>{po.supplier}</TableCell>
                  <TableCell>{format(po.orderDate, "MM-dd-yyyy")}</TableCell>
                  <TableCell>{format(po.expectedDelivery, "MM-dd-yyyy")}</TableCell>
                   <TableCell>ETB {po.total.toFixed(2)}</TableCell>
                  <TableCell>
                     <Badge variant={getStatusVariant(po.status)}>{po.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {isSuperAdmin && po.status === "Pending" && (
                        <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(po.id, 'Approved')}>
                            <ThumbsUp className="mr-2 h-4 w-4" /> Approve
                        </Button>
                    )}
                    {!isSuperAdmin && po.status === "Approved" && (
                         <span className="text-sm text-muted-foreground italic">Waiting for shipment</span>
                    )}
                    {po.status === "Shipped" && (
                        <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(po.id, 'Completed')}>
                            <Truck className="mr-2 h-4 w-4" /> Mark as Received
                        </Button>
                    )}
                     {po.status === "Completed" && (
                        <div className="flex justify-end items-center gap-2 text-green-600">
                           <CheckCircle className="h-4 w-4" /> Received
                        </div>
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

export default withAuth(PurchaseOrdersPage, ["Super Admin", "Stock Manager"]);

    

    