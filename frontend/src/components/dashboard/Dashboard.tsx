import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AppointmentCard, type Appointment } from "./AppointmentCard";
import { BookingForm } from "./BookingForm";
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  Plus, 
  LogOut,
  BarChart3
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DashboardProps {
  onLogout: () => void;
}

// Mock data for demonstration
const mockAppointments: Appointment[] = [
  {
    id: "1",
    title: "Medical Consultation",
    description: "Regular health checkup",
    date: "2024-09-26",
    time: "10:00",
    clientName: "John Smith",
    status: "pending"
  },
  {
    id: "2",
    title: "Business Meeting",
    description: "Quarterly review meeting",
    date: "2024-09-27",
    time: "14:30",
    clientName: "Sarah Johnson",
    status: "approved"
  },
  {
    id: "3",
    title: "Dental Appointment",
    description: "Teeth cleaning session",
    date: "2024-09-25",
    time: "09:15",
    clientName: "Mike Davis",
    status: "completed"
  }
];

export const Dashboard = ({ onLogout }: DashboardProps) => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    setAppointments(prev =>
      prev.map(apt => apt.id === id ? { ...apt, status: "approved" as const } : apt)
    );
    toast({
      title: "Appointment Approved",
      description: "The appointment has been approved successfully.",
    });
  };

  const handleReject = (id: string) => {
    setAppointments(prev =>
      prev.map(apt => apt.id === id ? { ...apt, status: "rejected" as const } : apt)
    );
    toast({
      title: "Appointment Rejected",
      description: "The appointment has been rejected.",
      variant: "destructive",
    });
  };

  const handleEdit = (id: string) => {
    toast({
      title: "Edit Feature",
      description: "Edit functionality would open here in a full implementation.",
    });
  };

  const handleBookingSuccess = () => {
    setShowBookingForm(false);
    // In a real app, we'd add the new appointment to the list
    toast({
      title: "Appointment Booked",
      description: "Your appointment has been added to the system.",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    onLogout();
  };

  if (showBookingForm) {
    return (
      <div className="min-h-screen bg-gradient-subtle p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center">
            <BookingForm
              onSuccess={handleBookingSuccess}
              onCancel={() => setShowBookingForm(false)}
            />
          </div>
        </div>
      </div>
    );
  }

  const stats = {
    total: appointments.length,
    pending: appointments.filter(apt => apt.status === "pending").length,
    approved: appointments.filter(apt => apt.status === "approved").length,
    completed: appointments.filter(apt => apt.status === "completed").length,
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Smart Appointment Manager
              </h1>
              <p className="text-muted-foreground">Manage your appointments efficiently</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="brand"
                onClick={() => setShowBookingForm(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Appointment
              </Button>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Appointments</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{stats.pending}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.approved}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completed}</div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Recent Appointments</span>
            </CardTitle>
            <CardDescription>
              Manage and track your appointment bookings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {appointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onEdit={handleEdit}
                />
              ))}
            </div>
            {appointments.length === 0 && (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No appointments scheduled yet.</p>
                <Button
                  variant="brand"
                  onClick={() => setShowBookingForm(true)}
                  className="mt-4"
                >
                  Book Your First Appointment
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};