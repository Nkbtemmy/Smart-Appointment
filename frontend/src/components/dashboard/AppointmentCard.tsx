import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, CheckCircle, XCircle, Edit } from "lucide-react";

export interface Appointment {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  clientName: string;
  status: "pending" | "approved" | "rejected" | "completed";
}

interface AppointmentCardProps {
  appointment: Appointment;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onEdit?: (id: string) => void;
}

const statusColors = {
  pending: "bg-warning text-warning-foreground",
  approved: "bg-success text-success-foreground",
  rejected: "bg-destructive text-destructive-foreground",
  completed: "bg-muted text-muted-foreground",
};

const statusIcons = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle,
  completed: CheckCircle,
};

export const AppointmentCard = ({ 
  appointment, 
  onApprove, 
  onReject, 
  onEdit 
}: AppointmentCardProps) => {
  const StatusIcon = statusIcons[appointment.status];

  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{appointment.title}</CardTitle>
            <CardDescription>{appointment.description}</CardDescription>
          </div>
          <Badge className={statusColors[appointment.status]}>
            <StatusIcon className="w-3 h-3 mr-1" />
            {appointment.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-brand-primary" />
            <span>{appointment.date}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-brand-primary" />
            <span>{appointment.time}</span>
          </div>
          <div className="flex items-center space-x-2 col-span-2">
            <User className="w-4 h-4 text-brand-primary" />
            <span>{appointment.clientName}</span>
          </div>
        </div>
        
        {appointment.status === "pending" && (
          <div className="flex space-x-2 pt-2">
            <Button
              size="sm"
              variant="success"
              onClick={() => onApprove?.(appointment.id)}
              className="flex-1"
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => onReject?.(appointment.id)}
              className="flex-1"
            >
              <XCircle className="w-4 h-4 mr-1" />
              Reject
            </Button>
          </div>
        )}
        
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onEdit?.(appointment.id)}
          className="w-full"
        >
          <Edit className="w-4 h-4 mr-1" />
          Edit Details
        </Button>
      </CardContent>
    </Card>
  );
};