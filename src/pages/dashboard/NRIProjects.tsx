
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
  MapPin 
} from "lucide-react";

// Mock NRI data
const mockNRIs = [
  {
    id: "1",
    name: "Vikram Reddy",
    country: "United States",
    village: "Katheru",
    ward: "Ward 2",
    totalContributions: 325000,
    projectsSupported: 3
  },
  {
    id: "2",
    name: "Priya Sharma",
    country: "United Kingdom",
    village: "Vemagiri",
    ward: "Ward 1",
    totalContributions: 450000,
    projectsSupported: 2
  },
  {
    id: "3",
    name: "Rahul Kapoor",
    country: "Australia",
    village: "Konthamuru",
    ward: "Ward 3",
    totalContributions: 600000,
    projectsSupported: 2
  },
  {
    id: "4",
    name: "Anjali Patel",
    country: "Canada",
    village: "Katheru",
    ward: "Ward 4",
    totalContributions: 200000,
    projectsSupported: 1
  },
  {
    id: "5",
    name: "Suresh Kumar",
    country: "Singapore",
    village: "Vemagiri",
    ward: "Ward 2",
    totalContributions: 375000,
    projectsSupported: 2
  }
];

const NRIProjects = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [nris, setNRIs] = useState<any[]>([]);
  const [selectedVillage, setSelectedVillage] = useState<string>("all");

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setNRIs(mockNRIs);
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  // Filter NRIs based on village if user is village leader or ward member
  const filteredNRIs = nris.filter(nri => {
    if (user?.role === "village_leader" && user.village && nri.village !== user.village) {
      return false;
    }
    if (user?.role === "ward_member" && user.ward && nri.ward !== user.ward) {
      return false;
    }
    if (selectedVillage !== "all" && nri.village !== selectedVillage) {
      return false;
    }
    return true;
  });

  const viewNRIDetails = (id: string) => {
    navigate(`/dashboard/nri/${id}`);
  };

  // Get unique villages for filter
  const villages = [...new Set(nris.map(nri => nri.village))];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {user?.role === "nri" ? "My Contributions" : "NRI Projects"}
        </h1>
        {user?.role !== "nri" && (
          <Button className="bg-brand-500 hover:bg-brand-600">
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
              <CardTitle>NRI Contributors</CardTitle>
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
                    {filteredNRIs.map((nri) => (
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
                            onClick={() => viewNRIDetails(nri.id)}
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

      <div className="flex items-center justify-between">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="all">All Projects</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="healthcare">Healthcare</TabsTrigger>
              <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
              <TabsTrigger value="social">Social Welfare</TabsTrigger>
            </TabsList>
            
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
                {[
                  {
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
                ].map((project, index) => (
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
                          <Button size="sm" className="bg-brand-500 hover:bg-brand-600">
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
    </div>
  );
};

export default NRIProjects;
