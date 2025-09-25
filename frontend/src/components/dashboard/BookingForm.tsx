import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Clock, FileText, User } from "lucide-react";
import { appointmentService } from "@/services/appointments";

interface BookingFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const BookingForm = ({ onSuccess, onCancel }: BookingFormProps) => {
  const [formData, setFormData] = useState({
    doctorId: "",
    title: "",
    description: "",
    date: "",
    time: "",
    durationMinutes: 30,
  });
  const doctors = [
    { id: 1, name: "Dr. John Doe" },
    { id: 2, name: "Dr. Jane Smith" },
    { id: 3, name: "Dr. Emily Johnson" },
    { id: 4, name: "Dr. Michael Brown" },
    { id: 5, name: "Dr. Sarah Davis" },
    { id: 6, name: "Dr. William Wilson" },
    { id: 7, name: "Dr. Linda Martinez" },
    { id: 8, name: "Dr. Robert Anderson" },
    { id: 9, name: "Dr. Patricia Taylor" },
    { id: 10, name: "Dr. Charles Thomas" },
  ]; // Example doctor data; replace with real data as needed

  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "durationMinutes" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const { doctorId, title, description, date, time, durationMinutes } = formData;
    if (
      !doctorId ||
      !title.trim() ||
      !description.trim() ||
      !date.trim() ||
      !time.trim() ||
      !durationMinutes
    ) {
      toast({
        title: "Booking Failed",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Combine date and time into ISO string
      const startsAt = new Date(`${date}T${time}`).toISOString();

      await appointmentService.createAppointment({
        doctorId: Number(doctorId),
        title,
        description,
        startsAt,
        durationMinutes: Number(durationMinutes),
        status: "Scheduled",
        remindersSent: 0,
      });

      toast({
        title: "Appointment Booked",
        description: "Your appointment has been successfully scheduled and is pending approval.",
      });

      setFormData({
        doctorId: "",
        title: "",
        description: "",
        date: "",
        time: "",
        durationMinutes: 30,
      });

      onSuccess();
    } catch (error) {
      toast({
        title: "Booking Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to book appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Book New Appointment
        </CardTitle>
        <CardDescription>
          Fill in the details below to schedule your appointment
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="doctorId" className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Doctor</span>
              </Label>
              <select
                id="doctorId"
                name="doctorId"
                value={formData.doctorId}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Doctor</option>
                {/* Map through available doctors and create an option for each */}
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name}
                  </option>
                ))}
              </select>
              {/* <Input
                id="doctorId"
                name="doctorId"
                placeholder="Enter doctor ID"
                value={formData.doctorId}
                onChange={handleInputChange}
                required
                type="number"
                min={0}
              /> */}
            </div>
            <div className="space-y-2">
              <Label htmlFor="title" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Appointment Title</span>
              </Label>
              <Input
                id="title"
                name="title"
                placeholder="e.g., Medical Consultation"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Date</span>
              </Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleInputChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Time</span>
              </Label>
              <Input
                id="time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="durationMinutes">Duration (minutes)</Label>
            <Input
              id="durationMinutes"
              name="durationMinutes"
              type="number"
              min={1}
              value={formData.durationMinutes}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Provide additional details about the appointment"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              required
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <Button
              type="submit"
              variant="brand"
              className="flex-1"
              disabled={isLoading}
            >
              {isLoading ? "Booking..." : "Book Appointment"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};