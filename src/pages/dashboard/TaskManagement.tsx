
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
import { Search, Filter, MoreVertical, CheckCircle, Clock, AlertCircle, PlusCircle } from "lucide-react";

const TaskManagement = () => {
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
        <h1 className="text-2xl font-bold">Task Management</h1>
        <Button className="bg-brand-500 hover:bg-brand-600">
          <PlusCircle className="h-4 w-4 mr-2" />
          Create New Task
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Tasks</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search tasks..."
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
              <TabsTrigger value="all">All Tasks</TabsTrigger>
              <TabsTrigger value="assigned">Assigned to Me</TabsTrigger>
              <TabsTrigger value="created">Created by Me</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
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
                        <TableHead>Task</TableHead>
                        <TableHead>Assignee</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          title: "Conduct voter survey in Ward 7",
                          assignee: "Surya Prakash",
                          role: "Ward Member",
                          location: "Katheru, Rajahmundry Rural",
                          dueDate: "2025-04-15",
                          status: "In Progress"
                        },
                        {
                          title: "Organize community meeting for water issue",
                          assignee: "Lakshmi Devi",
                          role: "Village Leader",
                          location: "Vemagiri, Rajahmundry Rural",
                          dueDate: "2025-04-18",
                          status: "Not Started"
                        },
                        {
                          title: "Distribute party pamphlets",
                          assignee: "Ramesh Kumar",
                          role: "Mandal Coordinator",
                          location: "Rajahmundry Rural",
                          dueDate: "2025-04-12",
                          status: "Completed"
                        },
                        {
                          title: "Update voter contact details",
                          assignee: "Anita Reddy",
                          role: "Village Leader",
                          location: "Konthamuru, Rajahmundry Rural",
                          dueDate: "2025-04-20",
                          status: "In Progress"
                        },
                        {
                          title: "Follow up on drainage issue complaint",
                          assignee: "Kiran Kumar",
                          role: "Ward Member",
                          location: "Ward 3, Katheru",
                          dueDate: "2025-04-14",
                          status: "Overdue"
                        }
                      ].map((task, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{task.title}</TableCell>
                          <TableCell>
                            <div>{task.assignee}</div>
                            <div className="text-xs text-muted-foreground">{task.role}</div>
                          </TableCell>
                          <TableCell>{task.location}</TableCell>
                          <TableCell>{new Date(task.dueDate).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              task.status === 'Completed' 
                                ? 'bg-green-100 text-green-700' 
                                : task.status === 'In Progress' 
                                  ? 'bg-blue-100 text-blue-700'
                                  : task.status === 'Not Started'
                                    ? 'bg-gray-100 text-gray-700'
                                    : 'bg-red-100 text-red-700'
                            }`}>
                              {task.status === 'In Progress' && <Clock className="mr-1 h-3 w-3" />}
                              {task.status === 'Completed' && <CheckCircle className="mr-1 h-3 w-3" />}
                              {task.status === 'Overdue' && <AlertCircle className="mr-1 h-3 w-3" />}
                              {task.status}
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
                                <DropdownMenuItem>Edit Task</DropdownMenuItem>
                                {task.status !== 'Completed' && (
                                  <DropdownMenuItem>Mark Complete</DropdownMenuItem>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  Delete Task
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
            
            <TabsContent value="assigned">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Tasks assigned to you
              </div>
            </TabsContent>
            
            <TabsContent value="created">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Tasks created by you
              </div>
            </TabsContent>
            
            <TabsContent value="completed">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Completed tasks
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default TaskManagement;
