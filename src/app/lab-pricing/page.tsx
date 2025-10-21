
"use client";

import React, { useState } from 'react';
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tag, FilePenLine, Check, X, PlusCircle } from "lucide-react";
import { withAuth } from "@/hocs/with-auth";
import { useData } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import type { LabTestItem, LabTestCategory } from '@/lib/lab-test-data';

function LabPricingPage() {
  const { labTestCategories, updateLabTestPrice, addLabTestItem } = useData();
  const [editingPrice, setEditingPrice] = useState<{ testName: string; price: number } | null>(null);
  const { toast } = useToast();

  const allTests = labTestCategories.flatMap(category => 
    category.tests.map(test => ({ ...test, category: category.title }))
  );

  const handleEditClick = (test: LabTestItem) => {
    setEditingPrice({ testName: test.name, price: test.price });
  };

  const handleCancelClick = () => {
    setEditingPrice(null);
  };

  const handleSaveClick = () => {
    if (editingPrice) {
      updateLabTestPrice(editingPrice.testName, editingPrice.price);
      toast({
        title: "Price Updated",
        description: `The price for ${editingPrice.testName} has been updated.`,
      });
      setEditingPrice(null);
    }
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (editingPrice) {
      const newPrice = parseFloat(e.target.value);
      setEditingPrice({ ...editingPrice, price: isNaN(newPrice) ? 0 : newPrice });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Tag className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Manage Lab Pricing</h1>
        </div>
        <NewLabTestDialog categories={labTestCategories} onAddTest={addLabTestItem} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Lab Test Price List</CardTitle>
          <CardDescription>
            View and edit the prices for all lab tests offered by the clinic.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="w-[250px]">Price (ETB)</TableHead>
                <TableHead className="w-[150px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allTests.map((test) => (
                <TableRow key={test.name}>
                  <TableCell className="font-medium">{test.name}</TableCell>
                  <TableCell>{test.category}</TableCell>
                  <TableCell>
                    {editingPrice?.testName === test.name ? (
                      <Input 
                        type="number"
                        value={editingPrice.price}
                        onChange={handlePriceChange}
                        className="w-24"
                      />
                    ) : (
                      <span>{test.price.toFixed(2)}</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {editingPrice?.testName === test.name ? (
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="icon" onClick={handleSaveClick}>
                          <Check className="w-4 h-4 text-green-600" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={handleCancelClick}>
                          <X className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => handleEditClick(test)}>
                        <FilePenLine className="mr-2 h-4 w-4" /> Edit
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

function NewLabTestDialog({ categories, onAddTest }: { categories: LabTestCategory[], onAddTest: (categoryTitle: string, test: LabTestItem) => void }) {
  const { toast } = useToast();
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    const { name, description, price, category } = data;

    if (!name || !description || !price || !category) {
      toast({
        variant: "destructive",
        title: "Creation Failed",
        description: "Please fill out all fields.",
      });
      return;
    }
    
    const newTest: LabTestItem = {
      name: name as string,
      description: description as string,
      price: parseFloat(price as string),
    };

    onAddTest(category as string, newTest);

    toast({
      title: "Lab Test Added",
      description: `The test "${name}" has been added successfully.`,
    });

    event.currentTarget.reset();
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Test
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Lab Test</DialogTitle>
            <DialogDescription>
              Enter the details for a new lab test to add it to the system.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Test Name
              </Label>
              <Input id="name" name="name" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select name="category">
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => <SelectItem key={cat.title} value={cat.title}>{cat.title}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
             <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="description" className="text-right pt-2">
                Description
              </Label>
              <Textarea id="description" name="description" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">
                Price
              </Label>
              <Input id="price" name="price" type="number" step="0.01" className="col-span-3" required />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild ref={closeRef}>
              <Button type="button" variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add Test</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default withAuth(LabPricingPage, ["Super Admin"]);

    