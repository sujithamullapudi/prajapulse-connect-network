
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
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
  Search, 
  Filter, 
  MoreVertical, 
  PlusCircle, 
  GlobeIcon, 
  Building, 
  BookOpen, 
  Droplet, 
  Heart, 
  User,
  MapPin,
  Info
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock villages data
const mockVillages = [
  { id: "v1", name: "Katheru", mandal: "Rajahmundry Rural" },
  { id: "v2", name: "Vemagiri", mandal: "Rajahmundry Rural" },
  { id: "v3", name: "Konthamuru", mandal: "Rajahmundry Rural" },
  { id: "v4", name: "Burugupudi", mandal: "Kadiyam" },
  { id: "v5", name: "Gokavaram", mandal: "Gokavaram" }
];

// Enhanced mock NRI data
const mockNRIs = [
  {
    id: "1",
    name: "Vikram Reddy",
    country: "United States",
    constituency: "Rajahmundry Rural",
    village: "Katheru",
    ward: "Ward 2",
    wardLeader: "Surya Prakash",
    totalContributions: 325000,
    projectsSupported: 3,
    contributions: [
      { 
        projectName: "Primary School Renovation", 
        amount: 150000, 
        date: "2025-03-10", 
        status: "In Progress" 
      },
      { 
        projectName: "Clean Water Initiative", 
        amount: 75000, 
        date: "2025-02-28", 
        status: "In Progress" 
      },
      { 
        projectName: "Digital Literacy Program", 
        amount: 100000, 
        date: "2025-01-15", 
        status: "Completed" 
      }
    ]
  },
  {
    id: "2",
    name: "Priya Sharma",
    country: "United Kingdom",
    constituency: "Rajahmundry Rural",
    village: "Vemagiri",
    ward: "Ward 1",
    wardLeader: "Karuna Devi",
    totalContributions: 450000,
    projectsSupported: 2,
    contributions: [
      { 
        projectName: "Village Health Center", 
        amount: 300000, 
        date: "2025-02-20", 
        status: "Near Completion" 
      },
      { 
        projectName: "Community Hall Construction", 
        amount: 150000, 
        date: "2025-01-05", 
        status: "Fundraising" 
      }
    ]
  },
  {
    id: "3",
    name: "Rahul Kapoor",
    country: "Australia",
    constituency: "Rajahmundry Rural",
    village: "Konthamuru",
    ward: "Ward 3",
    wardLeader: "Rajesh Kumar",
    totalContributions: 600000,
    projectsSupported: 2,
    contributions: [
      { 
        projectName: "Rural Road Development", 
        amount: 400000, 
        date: "2025-03-15", 
        status: "In Progress" 
      },
      { 
        projectName: "Digital Literacy Program", 
        amount: 200000, 
        date: "2025-02-10", 
        status: "Completed" 
      }
    ]
  },
  {
    id: "4",
    name: "Anjali Patel",
    country: "Canada",
    constituency: "Rajahmundry Rural",
    village: "Katheru",
    ward: "Ward 4",
    wardLeader: "Sunil Sharma",
    totalContributions: 200000,
    projectsSupported: 1,
    contributions: [
      { 
        projectName: "Community Hall Construction", 
        amount: 200000, 
        date: "2025-02-25", 
        status: "Fundraising" 
      }
    ]
  },
  {
    id: "5",
    name: "Suresh Kumar",
    country: "Singapore",
    constituency: "Rajahmundry Rural",
    village: "Vemagiri",
    ward: "Ward 2",
    wardLeader: "Dilip Singh",
    totalContributions: 375000,
    projectsSupported: 2,
    contributions: [
      { 
        projectName: "Clean Water Initiative", 
        amount: 225000, 
        date: "2025-03-05", 
        status: "In Progress" 
      },
      { 
        projectName: "Village Health Center", 
        amount: 150000, 
        date: "2025-01-20", 
        status: "Near Completion" 
      }
    ]
  }
];

// Mock projects data
const mockProjects = [
  {
    id: "p1",
    title: "Primary School Renovation",
    description: "Complete renovation of the government primary school in Katheru village, including new classrooms, library, and computer lab.",
    location: "Katheru Village, Rajahmundry Rural",
    category: "Education",
    icon: BookOpen,
    fundingGoal: 2000000,
    fundingReceived: 1500000,
    contributors: 12,
    status: "In Progress"
  },
  {
    id: "p2",
    title: "Clean Water Initiative",
    description: "Installation of water purification systems in 5 villages to provide clean drinking water to residents.",
    location: "Multiple Villages, Rajahmundry Rural",
    category: "Infrastructure",
    icon: Droplet,
    fundingGoal: 1500000,
    fundingReceived: 850000,
    contributors: 8,
    status: "In Progress"
  },
  {
    id: "p3",
    title: "Village Health Center",
    description: "Construction of a new health center with basic medical facilities and equipment for Vemagiri village.",
    location: "Vemagiri Village, Rajahmundry Rural",
    category: "Healthcare",
    icon: Heart,
    fundingGoal: 3000000,
    fundingReceived: 2750000,
    contributors: 18,
    status: "Near Completion"
  },
  {
    id: "p4",
    title: "Community Hall Construction",
    description: "Building a multipurpose community hall for village gatherings, functions, and public events.",
    location: "Konthamuru Village, Rajahmundry Rural",
    category: "Social Welfare",
    icon: Building,
    fundingGoal: 1800000,
    fundingReceived: 600000,
    contributors: 5,
    status: "Fundraising"
  },
  {
    id: "p5",
    title: "Digital Literacy Program",
    description: "Providing computers and internet access to schools across the constituency with training programs.",
    location: "Multiple Villages, East Godavari",
    category: "Education",
    icon: BookOpen,
    fundingGoal: 1200000,
    fundingReceived: 1200000,
    contributors: 15,
    status: "Completed"
  },
  {
    id: "p6",
    title: "Rural Road Development",
    description: "Constructing and repairing roads connecting remote villages to main highways.",
    location: "Kadiyam Mandal, East Godavari",
    category: "Infrastructure",
    icon: GlobeIcon,
    fundingGoal: 4000000,
    fundingReceived: 1200000,
    contributors: 9,
    status: "In Progress"
  }
];

const NRIProjects = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [nris, setNRIs] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedVillage, setSelectedVillage] = useState<string>("all");
  const [selectedNRI, setSelectedNRI] = useState<any>(null);
  const [isNRIDialogOpen, setIsNRIDialogOpen] = useState(false);
  const [newProjectDialogOpen, setNewProjectDialogOpen] = useState(false);
  const [locationFilter, setLocationFilter] = useState<string>("all");

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setNRIs(mockNRIs);
      setProjects(mockProjects);
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  // Filter NRIs based on role, village, and ward
  const getFilteredNRIs = () => {
    let filtered = [...nris];
    
    // Apply role-based filtering
    if (user?.role === "village_leader" && user.village) {
      filtered = filtered.filter(nri => nri.village === user.village);
    } else if (user?.role === "ward_member" && user.ward) {
      filtered = filtered.filter(nri => nri.ward === user.ward);
    }
    
    // Apply village filter if selected
    if (selectedVillage !== "all") {
      filtered = filtered.filter(nri => nri.village === selectedVillage);
    }
    
    // Apply search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(nri => 
        nri.name.toLowerCase().includes(query) || 
        nri.country.toLowerCase().includes(query) || 
        nri.village.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  };

  // Filter projects based on role, village, and selected filters
  const getFilteredProjects = () => {
    let filtered = [...projects];
    
    // Apply role-based filtering
    if (user?.role === "village_leader" && user.village) {
      filtered = filtered.filter(project => project.location.includes(user.village));
    } else if (user?.role === "ward_member" && user.ward) {
      filtered = filtered.filter(project => project.location.includes(user.ward));
    } else if (user?.role === "nri") {
      // For NRIs - filter based on their location preference
      if (locationFilter === "village" && user.village) {
        filtered = filtered.filter(project => project.location.includes(user.village));
      } else if (locationFilter === "constituency" && user.constituency) {
        filtered = filtered.filter(project => project.location.includes(user.constituency));
      }
      // "all" filter shows all projects
    }
    
    return filtered;
  };

  // View NRI details
  const viewNRIDetails = (nri: any) => {
    setSelectedNRI(nri);
    setIsNRIDialogOpen(true);
  };

  // Make a contribution as NRI
  const makeContribution = (projectId: string) => {
    toast({
      title: "Contribution Process Started",
      description: "You'll be redirected to the payment page to complete your contribution.",
    });
  };

  // Get unique villages for filter
  const villages = [...new Set(nris.map(nri => nri.village))];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {user?.role === "nri" ? "My Contributions" : "NRI Projects"}
        </h1>
        {(user?.role === "mla" || user?.role === "mandal_coordinator") && (
          <Button 
            className="bg-brand-500 hover:bg-brand-600"
            onClick={() => setNewProjectDialogOpen(true)}
          >
            <PlusCircle className="h-4 w-4 mr-2" />
            Create New Project
          </Button>
        )}
      </div>

      {/* NRI List Section - Visible for MLA, Mandal Coordinator, Village Leader, Ward Member */}
      {user?.role !== "nri" && (
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>NRI Contributors {!isLoading && <Badge className="ml-2">{getFilteredNRIs().length} Total</Badge>}</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search NRIs..."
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
                    <DropdownMenuLabel>Filter by Village</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setSelectedVillage("all")}>
                      All Villages
                    </DropdownMenuItem>
                    {villages.map(village => (
                      <DropdownMenuItem key={village} onClick={() => setSelectedVillage(village)}>
                        {village} Village
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                {Array(5).fill(null).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium">Name</th>
                      <th className="px-4 py-3 text-left font-medium">Country</th>
                      <th className="px-4 py-3 text-left font-medium">Village</th>
                      <th className="px-4 py-3 text-left font-medium">Ward</th>
                      <th className="px-4 py-3 text-left font-medium">Contributions</th>
                      <th className="px-4 py-3 text-left font-medium">Projects</th>
                      <th className="px-4 py-3 text-center font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredNRIs().map((nri) => (
                      <tr key={nri.id} className="border-b">
                        <td className="px-4 py-3 font-medium">{nri.name}</td>
                        <td className="px-4 py-3">{nri.country}</td>
                        <td className="px-4 py-3">{nri.village}</td>
                        <td className="px-4 py-3">{nri.ward}</td>
                        <td className="px-4 py-3">₹{(nri.totalContributions / 100000).toFixed(2)} Lakhs</td>
                        <td className="px-4 py-3">{nri.projectsSupported}</td>
                        <td className="px-4 py-3 text-center">
                          <Button 
                            variant="ghost" 
                            className="text-brand-600 hover:text-brand-700 hover:bg-brand-50"
                            onClick={() => viewNRIDetails(nri)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* NRI Details Dialog */}
      {selectedNRI && (
        <Dialog open={isNRIDialogOpen} onOpenChange={setIsNRIDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>NRI Contributor Details</DialogTitle>
              <DialogDescription>
                Viewing contribution history and details for {selectedNRI.name}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{selectedNRI.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Country</p>
                  <p className="font-medium">{selectedNRI.country}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Village</p>
                  <p className="font-medium">{selectedNRI.village}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Ward</p>
                  <p className="font-medium">{selectedNRI.ward}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Ward Leader</p>
                  <p className="font-medium">{selectedNRI.wardLeader}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Contribution</p>
                  <p className="font-medium">₹{(selectedNRI.totalContributions / 100000).toFixed(2)} Lakhs</p>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-sm font-medium mb-2">Contribution History</h3>
                <div className="rounded-md border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="px-4 py-2 text-left font-medium">Project</th>
                        <th className="px-4 py-2 text-left font-medium">Amount</th>
                        <th className="px-4 py-2 text-left font-medium">Date</th>
                        <th className="px-4 py-2 text-left font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedNRI.contributions.map((contribution: any, index: number) => (
                        <tr key={index} className="border-b">
                          <td className="px-4 py-2">{contribution.projectName}</td>
                          <td className="px-4 py-2">₹{(contribution.amount / 100000).toFixed(2)} Lakhs</td>
                          <td className="px-4 py-2">{new Date(contribution.date).toLocaleDateString()}</td>
                          <td className="px-4 py-2">
                            <Badge variant={
                              contribution.status === "Completed" ? "default" :
                              contribution.status === "Near Completion" ? "outline" :
                              contribution.status === "In Progress" ? "secondary" : "destructive"
                            }>
                              {contribution.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsNRIDialogOpen(false)}>
                Close
              </Button>
              <Button 
                type="button"
                onClick={() => navigate(`/dashboard/nri/${selectedNRI.id}`)}
              >
                View Full Profile
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Project Filters - For NRIs, add location filtering */}
      <div className="flex items-center justify-between">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-4">
              <TabsList>
                <TabsTrigger value="all">All Projects</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="healthcare">Healthcare</TabsTrigger>
                <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
                <TabsTrigger value="social">Social Welfare</TabsTrigger>
              </TabsList>
              
              {user?.role === "nri" && (
                <Select 
                  value={locationFilter} 
                  onValueChange={setLocationFilter}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Projects</SelectItem>
                    <SelectItem value="constituency">My Constituency</SelectItem>
                    <SelectItem value="village">My Village</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
            
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search projects..."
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
          
          <TabsContent value="all">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array(6).fill(null).map((_, i) => (
                  <Skeleton key={i} className="h-64 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getFilteredProjects().map((project, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="bg-gradient-to-r from-brand-100 to-blue-50 p-2">
                      <div className="bg-white rounded-md p-2 inline-block">
                        <project.icon className="h-5 w-5 text-brand-500" />
                      </div>
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{project.title}</CardTitle>
                          <CardDescription className="text-xs mt-1">{project.location}</CardDescription>
                        </div>
                        <Badge variant={
                          project.status === "Completed" ? "default" :
                          project.status === "Near Completion" ? "outline" :
                          project.status === "In Progress" ? "secondary" : "destructive"
                        }>
                          {project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-4">{project.description}</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Funding Progress</span>
                          <span>{Math.round(project.fundingReceived / project.fundingGoal * 100)}%</span>
                        </div>
                        <Progress value={project.fundingReceived / project.fundingGoal * 100} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>₹{(project.fundingReceived / 100000).toFixed(1)} Lakhs raised</span>
                          <span>Goal: ₹{(project.fundingGoal / 100000).toFixed(1)} Lakhs</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="justify-between border-t pt-4">
                      <div className="text-xs text-muted-foreground">
                        {project.contributors} contributor{project.contributors !== 1 ? 's' : ''}
                      </div>
                      <div className="flex gap-2">
                        {user?.role === "nri" && project.status !== "Completed" && (
                          <Button 
                            size="sm" 
                            className="bg-brand-500 hover:bg-brand-600"
                            onClick={() => makeContribution(project.id)}
                          >
                            Contribute
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="education">
            <div className="p-4 text-center text-muted-foreground">
              Filter applied: Education projects
            </div>
          </TabsContent>
          
          <TabsContent value="healthcare">
            <div className="p-4 text-center text-muted-foreground">
              Filter applied: Healthcare projects
            </div>
          </TabsContent>
          
          <TabsContent value="infrastructure">
            <div className="p-4 text-center text-muted-foreground">
              Filter applied: Infrastructure projects
            </div>
          </TabsContent>
          
          <TabsContent value="social">
            <div className="p-4 text-center text-muted-foreground">
              Filter applied: Social welfare projects
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* NRI Contribution Summary - Only for NRI users */}
      {user?.role === "nri" && (
        <Card>
          <CardHeader>
            <CardTitle>My Contribution Summary</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-40 w-full" />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-muted rounded-lg p-4 flex flex-col">
                    <span className="text-sm text-muted-foreground mb-1">Total Contributed</span>
                    <span className="text-2xl font-bold">₹3,75,000</span>
                  </div>
                  <div className="bg-muted rounded-lg p-4 flex flex-col">
                    <span className="text-sm text-muted-foreground mb-1">Projects Supported</span>
                    <span className="text-2xl font-bold">4</span>
                  </div>
                  <div className="bg-muted rounded-lg p-4 flex flex-col">
                    <span className="text-sm text-muted-foreground mb-1">Projects Completed</span>
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <div className="bg-muted rounded-lg p-4 flex flex-col">
                    <span className="text-sm text-muted-foreground mb-1">Impact (People)</span>
                    <span className="text-2xl font-bold">~5,200</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium mb-3">My Recent Contributions</h3>
                  <div className="rounded-md border">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="px-4 py-2 text-left font-medium">Project</th>
                          <th className="px-4 py-2 text-left font-medium">Date</th>
                          <th className="px-4 py-2 text-left font-medium">Amount</th>
                          <th className="px-4 py-2 text-left font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="px-4 py-2">Primary School Renovation</td>
                          <td className="px-4 py-2">10 Mar 2025</td>
                          <td className="px-4 py-2">₹1,50,000</td>
                          <td className="px-4 py-2"><Badge>In Progress</Badge></td>
                        </tr>
                        <tr className="border-b">
                          <td className="px-4 py-2">Clean Water Initiative</td>
                          <td className="px-4 py-2">28 Feb 2025</td>
                          <td className="px-4 py-2">₹75,000</td>
                          <td className="px-4 py-2"><Badge>In Progress</Badge></td>
                        </tr>
                        <tr className="border-b">
                          <td className="px-4 py-2">Digital Literacy Program</td>
                          <td className="px-4 py-2">15 Jan 2025</td>
                          <td className="px-4 py-2">₹1,00,000</td>
                          <td className="px-4 py-2"><Badge>Completed</Badge></td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2">Village Health Center</td>
                          <td className="px-4 py-2">05 Jan 2025</td>
                          <td className="px-4 py-2">₹50,000</td>
                          <td className="px-4 py-2"><Badge variant="outline">Near Completion</Badge></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* New Project Dialog - For MLA and Mandal Coordinator */}
      <Dialog open={newProjectDialogOpen} onOpenChange={setNewProjectDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogDescription>
              Create a new project for NRI funding and contributions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="title" className="text-sm font-medium">Project Title</label>
              <Input id="title" placeholder="Enter project title" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="description" className="text-sm font-medium">Project Description</label>
              <textarea 
                id="description" 
                className="min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                placeholder="Enter project description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label htmlFor="category" className="text-sm font-medium">Category</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure</SelectItem>
                    <SelectItem value="social">Social Welfare</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="location" className="text-sm font-medium">Location</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockVillages.map(village => (
                      <SelectItem key={village.id} value={village.id}>
                        {village.name}, {village.mandal}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label htmlFor="fundingGoal" className="text-sm font-medium">Funding Goal (₹)</label>
                <Input id="fundingGoal" type="number" placeholder="Enter amount" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="deadline" className="text-sm font-medium">Deadline</label>
                <Input id="deadline" type="date" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setNewProjectDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={() => {
              toast({
                title: "Project Created",
                description: "New project has been created and is now available for contributions."
              });
              setNewProjectDialogOpen(false);
            }}>
              Create Project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default NRIProjects;
