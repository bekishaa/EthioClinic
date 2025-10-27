
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Calendar, Boxes, ScrollText, FlaskConical } from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { UserSwitcher } from "@/components/user-switcher";
import { useAuth, useData } from "@/contexts/auth-context";
import { format, isSameDay, isSameMonth, isSameWeek, startOfDay, subDays, startOfWeek, startOfMonth } from "date-fns";

function GeneralDashboard() {
  const { appointments, patients, labOrders } = useData();

  const today = startOfDay(new Date());

  const appointmentsToday = appointments.filter(app => isSameDay(new Date(app.time), today));
  const scheduledToday = appointmentsToday.filter(app => app.status === 'Scheduled').length;

  const newPatientsToday = patients.filter(p => p.lastVisit && isSameDay(new Date(p.lastVisit), today) && p.patientId.startsWith('P')).length;
  
  const todaysRevenue = 
    labOrders
      .filter(o => o.paymentStatus === 'Paid' && isSameDay(new Date(o.orderDate), today))
      .reduce((sum, o) => sum + o.totalPrice, 0)
    +
    appointments
      .filter(a => a.status === 'Completed' && isSameDay(new Date(a.time), today))
      .reduce((sum, a) => sum + (a.type === 'Walk-in' ? 15 : 100), 0);

  // For weekly revenue chart
  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(today, i)).reverse();
  const weeklyRevenueData = last7Days.map(day => {
    const dayRevenue = 
      labOrders
        .filter(o => o.paymentStatus === 'Paid' && isSameDay(new Date(o.orderDate), day))
        .reduce((sum, o) => sum + o.totalPrice, 0)
      +
      appointments
        .filter(a => a.status === 'Completed' && isSameDay(new Date(a.time), day))
        .reduce((sum, a) => sum + (a.type === 'Walk-in' ? 15 : 100), 0);
    return { day: format(day, "E"), revenue: dayRevenue };
  });

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
  };

  const recentActivities = [
    ...appointments.slice(0, 2).map(a => ({ type: 'appointment', data: a, date: new Date(a.time) })),
    ...labOrders.slice(0, 2).map(o => ({ type: 'lab', data: o, date: new Date(o.orderDate) })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());


  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Today's Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ETB {todaysRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Updated in real-time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              New Patients Today
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newPatientsToday}</div>
            <p className="text-xs text-muted-foreground">
              Registered today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointmentsToday.length}</div>
            <p className="text-xs text-muted-foreground">
              {scheduledToday} scheduled
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Nearing Expiry</CardTitle>
            <Boxes className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Within the next 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer>
                <BarChart data={weeklyRevenueData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `ETB ${value}`} />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity, index) => {
              if (activity.type === 'appointment') {
                const app = activity.data as any;
                return (
                  <div key={`act-app-${index}`} className="flex items-start gap-4">
                    <div className="p-2 bg-muted rounded-full">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="text-sm">
                      <p>Appointment for <span className="font-semibold">{app.patient.name}</span> with Dr. {app.doctor.name}.</p>
                      <p className="text-xs text-muted-foreground">{format(new Date(app.time), "PPP, p")}</p>
                    </div>
                  </div>
                )
              }
              if (activity.type === 'lab') {
                const order = activity.data as any;
                return (
                  <div key={`act-lab-${index}`} className="flex items-start gap-4">
                    <div className="p-2 bg-muted rounded-full">
                      <FlaskConical className="h-4 w-4" />
                    </div>
                    <div className="text-sm">
                      <p>Lab order created for <span className="font-semibold">{order.patient.name}</span> by Dr. {order.doctor.name}.</p>
                      <p className="text-xs text-muted-foreground">{format(new Date(order.orderDate), "PPP, p")}</p>
                    </div>
                  </div>
                )
              }
              return null;
            })}
             {recentActivities.length === 0 && <p className="text-sm text-muted-foreground">No recent activity.</p>}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function ReceptionistDashboard() {
  const { appointments, patients, labOrders } = useData();

  const today = startOfDay(new Date());

  const appointmentsToday = appointments.filter(app => isSameDay(new Date(app.time), today));
  const scheduledToday = appointmentsToday.filter(app => app.status === 'Scheduled').length;
  
  const getRevenueForPeriod = (startDate: Date, endDate: Date) => {
    return (
      labOrders
        .filter(o => o.paymentStatus === 'Paid' && new Date(o.orderDate) >= startDate && new Date(o.orderDate) <= endDate)
        .reduce((sum, o) => sum + o.totalPrice, 0)
      +
      appointments
        .filter(a => a.status === 'Completed' && new Date(a.time) >= startDate && new Date(a.time) <= endDate)
        .reduce((sum, a) => sum + (a.type === 'Walk-in' ? 15 : 100), 0)
    );
  };

  const todaysRevenue = getRevenueForPeriod(today, new Date());
  const weeklyRevenue = getRevenueForPeriod(subDays(today, 6), new Date());
  const monthStart = startOfMonth(today);
  const monthlyRevenue = getRevenueForPeriod(monthStart, new Date());

  const getNewPatientsForPeriod = (startDate: Date, endDate: Date) => {
     return patients.filter(p => {
        const registrationDate = p.lastVisit ? new Date(p.lastVisit) : null;
        // This logic assumes a new patient is one whose first visit (lastVisit) is within the period.
        // This might need refinement depending on the exact definition of "new patient".
        return registrationDate && registrationDate >= startDate && registrationDate <= endDate;
     }).length;
  };
  
  const newPatientsToday = getNewPatientsForPeriod(today, new Date());
  const weekStart = startOfWeek(today);
  const newPatientsWeekly = getNewPatientsForPeriod(weekStart, new Date());
  const newPatientsMonthly = getNewPatientsForPeriod(monthStart, new Date());

  // For weekly revenue chart
  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(today, i)).reverse();
  const weeklyRevenueData = last7Days.map(day => {
    const dayEnd = new Date(day.getTime() + 24 * 60 * 60 * 1000 - 1);
    const dayRevenue = getRevenueForPeriod(startOfDay(day), dayEnd); 
    return { day: format(day, "E"), revenue: dayRevenue };
  });

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
  };

  const recentActivities = [
    ...appointments.slice(0, 2).map(a => ({ type: 'appointment', data: a, date: new Date(a.time) })),
    ...labOrders.filter(o => o.paymentStatus === 'Paid').slice(0, 2).map(o => ({ type: 'payment', data: o, date: new Date(o.orderDate) })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());


  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ETB {todaysRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">From paid invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week's Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ETB {weeklyRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month's Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ETB {monthlyRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Since start of month</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointmentsToday.length}</div>
            <p className="text-xs text-muted-foreground">
              {scheduledToday} scheduled
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's New Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newPatientsToday}</div>
            <p className="text-xs text-muted-foreground">Registered today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly New Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newPatientsWeekly}</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly New Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newPatientsMonthly}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
       
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer>
                <BarChart data={weeklyRevenueData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `ETB ${value}`} />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {recentActivities.map((activity, index) => {
              if (activity.type === 'appointment') {
                const app = activity.data as any;
                return (
                  <div key={`act-app-${index}`} className="flex items-start gap-4">
                    <div className="p-2 bg-muted rounded-full">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="text-sm">
                      <p>New appointment for <span className="font-semibold">{app.patient.name}</span>.</p>
                      <p className="text-xs text-muted-foreground">{format(new Date(app.time), "PPP, p")}</p>
                    </div>
                  </div>
                )
              }
              if (activity.type === 'payment') {
                const order = activity.data as any;
                return (
                  <div key={`act-pay-${index}`} className="flex items-start gap-4">
                    <div className="p-2 bg-muted rounded-full">
                      <DollarSign className="h-4 w-4" />
                    </div>
                    <div className="text-sm">
                      <p>Payment of <span className="font-semibold">ETB {order.totalPrice.toFixed(2)}</span> received from <span className="font-semibold">{order.patient.name}</span>.</p>
                      <p className="text-xs text-muted-foreground">{format(new Date(order.orderDate), "PPP, p")}</p>
                    </div>
                  </div>
                )
              }
              return null;
            })}
            {recentActivities.length === 0 && <p className="text-sm text-muted-foreground">No recent activity.</p>}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default function Dashboard() {
  const { currentUser } = useAuth();

  const renderDashboard = () => {
    switch (currentUser?.role) {
      case 'Receptionist + Cashier':
        return <ReceptionistDashboard />;
      // Add other role-specific dashboards here
      // case 'Doctor':
      //   return <DoctorDashboard />;
      default:
        return <GeneralDashboard />;
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      <UserSwitcher />
      {renderDashboard()}
    </div>
  );
}

    