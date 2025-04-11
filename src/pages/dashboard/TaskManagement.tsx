
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  PlusCircle,
  MapPin,
  User,
  Calendar,
  AlignLeft
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock data
const mockVillages = [
  { id: "v1", name: "Katheru", mandal: "Rajahmundry Rural" },
  { id: "v2", name: "Vemagiri", mandal: "Rajahmundry Rural" },
  { id: "v3", name: "Konthamuru", mandal: "Rajahmundry Rural" },
  { id: "v4", name: "Dowleswaram", mandal: "Rajahmundry Rural" },
  { id: "v5", name: "Korukonda", mandal: "Korukonda" }
];

const mockAssignees = [
  { id: "a1", name: "Ramesh Kumar", role: "Mandal Coordinator", location: "Rajahmundry Rural" },
  { id: "a2", name: "Lakshmi Devi", role: "Village Leader", location: "Vemagiri" },
  { id: "a3", name: "Surya Prakash", role: "Ward Member", location: "Ward 2, Katheru" },
  { id: "a4", name: "Anita Reddy", role: "Village Leader", location: "Katheru" },
  { id: "a5", name: "Kiran Kumar", role: "Ward Member", location: "Ward 3, Katheru" },
  { id: "a6", name: "Sanjay Gupta", role: "Mandal Coordinator", location: "Korukonda" },
  { id: "a7", name: "Priya Sharma", role: "Village Leader", location: "Dowleswaram" },
  { id: "a8", name: "Rajesh Patel", role: "Cadre Member", location: "Ward 1, Katheru" },
  { id: "a9", name: "Vijay Singh", role: "Cadre Member", location: "Ward 2, Vemagiri" },
  { id: "a10", name: "Sunita Sharma", role: "Cadre Member", location: "Ward 3, Dowleswaram" }
];

const mockTasks = [
  {
    id: "t1",
    title: "Conduct voter survey in Ward 7",
    description: "Complete house-to-house voter survey to update contact information and preferences.",
    assignee: "Surya Prakash",
    assigneeId: "a3",
    role: "Ward Member",
    location: "Katheru, Rajahmundry Rural",
    dueDate: "2025-04-15",
    status: "In Progress"
  },
  {
    id: "t2",
    title: "Organize community meeting for water issue",
    description: "Gather resident feedback on the ongoing water scarcity and document their concerns.",
    assignee: "Lakshmi Devi",
    assigneeId: "a2",
    role: "Village Leader",
    location: "Vemagiri, Rajahmundry Rural",
    dueDate: "2025-04-18",
    status: "Not Started"
  },
  {
    id: "t3",
    title: "Distribute party pamphlets",
    description: "Distribute the new party manifesto pamphlets in all major areas of the mandal.",
    assignee: "Ramesh Kumar",
    assigneeId: "a1",
    role: "Mandal Coordinator",
    location: "Rajahmundry Rural",
    dueDate: "2025-04-12",
    status: "Completed"
  },
  {
    id: "t4",
    title: "Update voter contact details",
    description: "Verify and update phone numbers and addresses for all voters in your area.",
    assignee: "Anita Reddy",
    assigneeId: "a4",
    role: "Village Leader",
    location: "Konthamuru, Rajahmundry Rural",
    dueDate: "2025-04-20",
    status: "In Progress"
  },
  {
    id: "t5",
    title: "Follow up on drainage issue complaint",
    description: "Visit the affected area, document the issue with photos, and suggest solutions.",
    assignee: "Kiran Kumar",
    assigneeId: "a5",
    role: "Ward Member",
    location: "Ward 3, Katheru",
    dueDate: "2025-04-14",
    status: "Overdue"
  },
  {
    id: "t6",
    title: "Distribute voter slips",
    description: "Distribute voter information slips to all households in assigned ward.",
    assignee: "Rajesh Patel",
    assigneeId: "a8",
    role: "Cadre Member",
    location: "Ward 1, Katheru",
    dueDate: "2025-04-16",
    status: "Not Started"
  },
  {
    id: "t7",
    title: "Conduct door-to-door campaign",
    description: "Visit all houses in the ward to promote party candidate and policies.",
    assignee: "Vijay Singh",
    assigneeId: "a9",
    role: "Cadre Member",
    location: "Ward 2, Vemagiri",
    dueDate: "2025-04-13",
    status: "In Progress"
  }
];

const TaskManagement = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [tasks, setTasks] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>("");
  
  // New task form state
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assigneeId: "",
    dueDate: "",
    location: "",
  });
  
  // Selected location for filtering assignees
  const [selectedLocation, setSelectedLocation] = useState("");
  
  // Filtered assignees based on selected location
  const [filteredAssignees, setFilteredAssignees] = useState(mockAssignees);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setTasks(mockTasks);
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  // Filter tasks based on user role and location
  const getFilteredTasks = () => {
    let filtered = [...tasks];
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        task.assignee.toLowerCase().includes(query) ||
        task.location.toLowerCase().includes(query)
      );
    }
    
    // Filter by role if selected
    if (selectedRoleFilter) {
      filtered = filtered.filter(task => task.role === selectedRoleFilter);
    }
    
    // For ward members, only show tasks in their ward or assigned to them
    if (user?.role === "ward_member" && user.ward) {
      filtered = filtered.filter(task => 
        task.location.includes(user.ward) || 
        task.assignee === user.name
      );
    }
    
    return filtered;
  };

  // Handle location change to filter assignees
  const handleLocationChange = (value: string) => {
    setSelectedLocation(value);
    
    if (!value) {
      setFilteredAssignees(mockAssignees);
    } else {
      // Filter assignees based on selected location (village/mandal)
      const selectedVillage = mockVillages.find(v => v.id === value);
      if (selectedVillage) {
        // For ward members, only show cadre members in their ward
        if (user?.role === "ward_member") {
          setFilteredAssignees(
            mockAssignees.filter(a => 
              a.role === "Cadre Member" && 
              a.location.includes(user.ward || "")
            )
          );
        } else {
          setFilteredAssignees(
            mockAssignees.filter(a => 
              a.location.includes(selectedVillage.name) || 
              a.location.includes(selectedVillage.mandal)
            )
          );
        }
      }
    }
    
    // Reset assignee selection
    setNewTask(prev => ({ ...prev, assigneeId: "" }));
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setNewTask(prev => ({ ...prev, [field]: value }));
  };

  // Create a new task
  const handleCreateTask = () => {
    // Validate form
    if (!newTask.title || !newTask.assigneeId || !newTask.dueDate) {
      toast({
        title: "Missing information",
        description: "Please fill all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    // Find selected assignee
    const assignee = mockAssignees.find(a => a.id === newTask.assigneeId);
    if (!assignee) return;
    
    // Create new task
    const task = {
      id: `t${tasks.length + 1}`,
      title: newTask.title,
      description: newTask.description,
      assignee: assignee.name,
      assigneeId: assignee.id,
      role: assignee.role,
      location: newTask.location || assignee.location,
      dueDate: newTask.dueDate,
      status: "Not Started"
    };
    
    // Add task to list
    setTasks([...tasks, task]);
    
    // Reset form and close dialog
    setNewTask({
      title: "",
      description: "",
      assigneeId: "",
      dueDate: "",
      location: "",
    });
    setDialogOpen(false);
    
    toast({
      title: "Task created",
      description: `Task assigned to ${assignee.name} (${assignee.role})`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Task Management</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-brand-500 hover:bg-brand-600">
              <PlusCircle className="h-4 w-4 mr-2" />
              Create New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
              <DialogDescription>
                Assign a task to a cadre member, village leader, or mandal coordinator.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Task Title
                </label>
                <Input
                  id="title"
                  value={newTask.title}
                  onChange={e => handleInputChange("title", e.target.value)}
                  placeholder="Enter task title"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Task Description
                </label>
                <textarea
                  id="description"
                  className="min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  value={newTask.description}
                  onChange={e => handleInputChange("description", e.target.value)}
                  placeholder="Enter detailed description of the task"
                />
              </div>
              
              <div className="grid gap-2">
                <label className="text-sm font-medium">
                  Select Location
                </label>
                <Select onValueChange={handleLocationChange} value={selectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location first" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Locations</SelectItem>
                    {mockVillages.map(village => (
                      <SelectItem key={village.id} value={village.id}>
                        {village.name} ({village.mandal})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid gap-2">
                <label className="text-sm font-medium">
                  Assign To
                </label>
                <Select onValueChange={v => handleInputChange("assigneeId", v)} value={newTask.assigneeId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredAssignees.map(assignee => (
                      <SelectItem key={assignee.id} value={assignee.id}>
                        {assignee.name} - {assignee.role} ({assignee.location})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid gap-2">
                <label htmlFor="dueDate" className="text-sm font-medium">
                  Due Date
                </label>
                <Input
                  id="dueDate"
                  type="date"
                  value={newTask.dueDate}
                  onChange={e => handleInputChange("dueDate", e.target.value)}
                />
              </div>
              
              <div className="grid gap-2">
                <label htmlFor="location" className="text-sm font-medium">
                  Specific Location (Optional)
                </label>
                <Input
                  id="location"
                  value={newTask.location}
                  onChange={e => handleInputChange("location", e.target.value)}
                  placeholder="Specific area or location for this task (if applicable)"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="button" onClick={handleCreateTask}>
                Create Task
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Filter by Role</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setSelectedRoleFilter("")}>
                    All Roles
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedRoleFilter("Mandal Coordinator")}>
                    Mandal Coordinators
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedRoleFilter("Village Leader")}>
                    Village Leaders
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedRoleFilter("Ward Member")}>
                    Ward Members
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedRoleFilter("Cadre Member")}>
                    Cadre Members
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Tasks</TabsTrigger>
              {user?.role !== "mla" && (
                <TabsTrigger value="assigned">Assigned to Me</TabsTrigger>
              )}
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
                      {getFilteredTasks().map((task) => (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">
                            <div>{task.title}</div>
                            {task.description && (
                              <div className="text-xs text-muted-foreground mt-1">{task.description}</div>
                            )}
                          </TableCell>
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
            
            {user?.role !== "mla" && (
              <TabsContent value="assigned">
                <div className="p-4 text-center text-muted-foreground">
                  Filter applied: Tasks assigned to you
                </div>
              </TabsContent>
            )}
            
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
