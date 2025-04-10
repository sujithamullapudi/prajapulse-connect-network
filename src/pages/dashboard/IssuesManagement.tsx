
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Filter, MoreVertical, PlusCircle, AlertCircle, Clock, CheckCircle } from "lucide-react";

const IssuesManagement = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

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
        <h1 className="text-2xl font-bold">Issues & Projects</h1>
        <Button className="bg-brand-500 hover:bg-brand-600">
          <PlusCircle className="h-4 w-4 mr-2" />
          Report New Issue
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Issues Tracker</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search issues..."
                  className="pl-8 w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Issues</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="progress">In Progress</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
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
                        <TableHead>Issue</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Reported By</TableHead>
                        <TableHead>Reported On</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          title: "Water shortage in East Ward area",
                          type: "Infrastructure",
                          location: user?.role === "ward_member" 
                                    ? "East side, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          reportedBy: "Ramesh Kumar",
                          reportedOn: "2025-04-05",
                          status: "Pending"
                        },
                        {
                          title: "Damaged road near primary school",
                          type: "Infrastructure",
                          location: user?.role === "ward_member" 
                                    ? "Main Road, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          reportedBy: "Surya Prakash",
                          reportedOn: "2025-04-02",
                          status: "In Progress"
                        },
                        {
                          title: "Drainage issue causing water logging",
                          type: "Sanitation",
                          location: user?.role === "ward_member" 
                                    ? "Market Area, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          reportedBy: "Lakshmi Devi",
                          reportedOn: "2025-03-28",
                          status: "Resolved"
                        },
                        {
                          title: "Street lights not working",
                          type: "Infrastructure",
                          location: user?.role === "ward_member" 
                                    ? "Temple Street, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          reportedBy: "Anita Reddy",
                          reportedOn: "2025-04-01",
                          status: "In Progress"
                        },
                        {
                          title: "Stray dog menace near residential area",
                          type: "Public Safety",
                          location: user?.role === "ward_member" 
                                    ? "Housing Colony, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          reportedBy: "Kiran Kumar",
                          reportedOn: "2025-04-04",
                          status: "Pending"
                        }
                      ].map((issue, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{issue.title}</TableCell>
                          <TableCell>{issue.type}</TableCell>
                          <TableCell>{issue.location}</TableCell>
                          <TableCell>{issue.reportedBy}</TableCell>
                          <TableCell>{new Date(issue.reportedOn).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              issue.status === 'Resolved' 
                                ? 'bg-green-100 text-green-700' 
                                : issue.status === 'In Progress' 
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-amber-100 text-amber-700'
                            }`}>
                              {issue.status === 'In Progress' && <Clock className="mr-1 h-3 w-3" />}
                              {issue.status === 'Resolved' && <CheckCircle className="mr-1 h-3 w-3" />}
                              {issue.status === 'Pending' && <AlertCircle className="mr-1 h-3 w-3" />}
                              {issue.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Update Status</DropdownMenuItem>
                                <DropdownMenuItem>Assign Responsibility</DropdownMenuItem>
                                <DropdownMenuItem>Add Comment</DropdownMenuItem>
                                {issue.status !== 'Resolved' && (
                                  <DropdownMenuItem>Mark as Resolved</DropdownMenuItem>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  Delete Issue
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="pending">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Pending issues only
              </div>
            </TabsContent>
            
            <TabsContent value="progress">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Issues in progress
              </div>
            </TabsContent>
            
            <TabsContent value="resolved">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Resolved issues only
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default IssuesManagement;
