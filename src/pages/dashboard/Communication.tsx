
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Send, MessageSquare, Users, BellRing, Mail, MailOpen, Clock } from "lucide-react";

const Communication = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [messageType, setMessageType] = useState("broadcast");
  const [recipient, setRecipient] = useState("");
  const [messageContent, setMessageContent] = useState("");

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Communication</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Send Message</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Message Type</label>
                  <Tabs defaultValue="broadcast" onValueChange={setMessageType} className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="broadcast" className="flex-1">
                        <Users className="mr-2 h-4 w-4" />
                        Broadcast
                      </TabsTrigger>
                      <TabsTrigger value="announcement" className="flex-1">
                        <BellRing className="mr-2 h-4 w-4" />
                        Announcement
                      </TabsTrigger>
                      <TabsTrigger value="direct" className="flex-1">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Direct Message
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Recipients</label>
                  <Select value={recipient} onValueChange={setRecipient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipient group" />
                    </SelectTrigger>
                    <SelectContent>
                      {user?.role === "mla" && [
                        <SelectItem key="all-cadre" value="all-cadre">All Cadre Members</SelectItem>,
                        <SelectItem key="mandal-coordinators" value="mandal-coordinators">Mandal Coordinators</SelectItem>,
                        <SelectItem key="village-leaders" value="village-leaders">Village Leaders</SelectItem>,
                        <SelectItem key="rajahmundry-rural" value="rajahmundry-rural">Rajahmundry Rural Mandal</SelectItem>,
                        <SelectItem key="kadiyam" value="kadiyam">Kadiyam Mandal</SelectItem>
                      ]}
                      
                      {user?.role === "mandal_coordinator" && [
                        <SelectItem key="all-villages" value="all-villages">All Village Leaders</SelectItem>,
                        <SelectItem key="katheru-village" value="katheru-village">Katheru Village</SelectItem>,
                        <SelectItem key="vemagiri-village" value="vemagiri-village">Vemagiri Village</SelectItem>,
                        <SelectItem key="ward-members" value="ward-members">All Ward Members</SelectItem>
                      ]}
                      
                      {user?.role === "village_leader" && [
                        <SelectItem key="all-wards" value="all-wards">All Ward Members</SelectItem>,
                        <SelectItem key="ward-1" value="ward-1">Ward 1</SelectItem>,
                        <SelectItem key="ward-2" value="ward-2">Ward 2</SelectItem>,
                        <SelectItem key="ward-3" value="ward-3">Ward 3</SelectItem>,
                        <SelectItem key="ward-4" value="ward-4">Ward 4</SelectItem>
                      ]}
                      
                      {user?.role === "ward_member" && [
                        <SelectItem key="all-voters" value="all-voters">All Voters in Ward</SelectItem>,
                        <SelectItem key="booth-agents" value="booth-agents">Booth Agents</SelectItem>,
                        <SelectItem key="volunteers" value="volunteers">Volunteers</SelectItem>
                      ]}
                      
                      {user?.role === "nri" && [
                        <SelectItem key="village-leaders" value="village-leaders">Village Leaders</SelectItem>,
                        <SelectItem key="other-nris" value="other-nris">Other NRI Contributors</SelectItem>
                      ]}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Message</label>
                  <Textarea 
                    placeholder="Type your message here..."
                    className="min-h-32"
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                  />
                </div>

                {messageType === "broadcast" && (
                  <div className="flex items-center">
                    <input type="checkbox" id="translate" className="mr-2" />
                    <label htmlFor="translate" className="text-sm">Auto-translate to Telugu</label>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button className="bg-brand-500 hover:bg-brand-600">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Communications</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {Array(4).fill(null).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="border rounded-md p-3">
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center">
                      <BellRing className="h-4 w-4 text-amber-500 mr-2" />
                      <span className="text-sm font-medium">Public Meeting Announcement</span>
                    </div>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Sent to: All Cadre Members</p>
                  <p className="text-sm">Public meeting scheduled on April 18 at Katheru main ground. All cadre members must attend.</p>
                </div>
                
                <div className="border rounded-md p-3">
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-blue-500 mr-2" />
                      <span className="text-sm font-medium">Task Updates Required</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Yesterday</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Sent to: Mandal Coordinators</p>
                  <p className="text-sm">Please send updates on ongoing tasks in your mandals by end of day today.</p>
                </div>
                
                <div className="border rounded-md p-3">
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-sm font-medium">Response to Water Issue</span>
                    </div>
                    <span className="text-xs text-muted-foreground">2 days ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">Sent to: Lakshmi Devi (Katheru Village)</p>
                  <p className="text-sm">Engineers will visit to inspect the water issue on Thursday. Please coordinate.</p>
                </div>
                
                <Separator className="my-2" />
                
                <Button variant="outline" className="w-full">
                  <Clock className="h-4 w-4 mr-2" />
                  View Message History
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Message Inbox</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {Array(5).fill(null).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-[100px]">Type</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      read: false,
                      subject: "Monthly Meeting Schedule",
                      from: "Raj Kumar (MLA)",
                      date: "2025-04-10T09:30:00",
                      type: "Announcement"
                    },
                    {
                      read: true,
                      subject: "Water Issue Resolution Status",
                      from: "Venkat Rao (Mandal Coordinator)",
                      date: "2025-04-09T14:15:00",
                      type: "Direct"
                    },
                    {
                      read: true,
                      subject: "Voter Registration Drive",
                      from: "Surya Prakash (Ward Member)",
                      date: "2025-04-08T10:45:00",
                      type: "Broadcast"
                    },
                    {
                      read: false,
                      subject: "School Renovation Project Update",
                      from: "Anil Reddy (NRI)",
                      date: "2025-04-07T16:20:00",
                      type: "Direct"
                    },
                    {
                      read: true,
                      subject: "Payment for Campaign Materials",
                      from: "Finance Department",
                      date: "2025-04-05T11:05:00",
                      type: "Broadcast"
                    }
                  ].map((message, index) => (
                    <TableRow key={index} className={!message.read ? "bg-muted/50 font-medium" : ""}>
                      <TableCell>
                        {message.read ? (
                          <MailOpen className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Mail className="h-4 w-4 text-brand-500" />
                        )}
                      </TableCell>
                      <TableCell>{message.subject}</TableCell>
                      <TableCell>{message.from}</TableCell>
                      <TableCell>
                        {new Date(message.date).toLocaleString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          message.type === 'Announcement' 
                            ? 'bg-amber-100 text-amber-700' 
                            : message.type === 'Broadcast' 
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-green-100 text-green-700'
                        }`}>
                          {message.type}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Communication;
