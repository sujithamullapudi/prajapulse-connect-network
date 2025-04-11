
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Globe, Mail, Phone, MapPin, Building2, User, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock NRI data
const mockNRIData = {
  "1": {
    id: "1",
    name: "Vikram Reddy",
    email: "vikram.reddy@example.com",
    phone: "+1-555-123-4567",
    country: "United States",
    profession: "Software Engineer",
    city: "San Francisco",
    village: "Katheru",
    ward: "Ward 2",
    wardMember: "Surya Prakash",
    totalContributions: 325000,
    joinedDate: "2024-10-15",
    projects: [
      {
        id: "p1",
        title: "Primary School Renovation",
        description: "Complete renovation of the government primary school in Katheru village",
        location: "Katheru Village, Rajahmundry Rural",
        category: "Education",
        amount: 150000,
        date: "2025-03-10",
        status: "In Progress"
      },
      {
        id: "p2",
        title: "Clean Water Initiative",
        description: "Installation of water purification systems in Katheru village",
        location: "Katheru Village, Rajahmundry Rural",
        category: "Infrastructure",
        amount: 75000,
        date: "2025-02-28",
        status: "In Progress"
      },
      {
        id: "p3",
        title: "Digital Literacy Program",
        description: "Providing computers and internet access to schools",
        location: "Katheru Village, Rajahmundry Rural",
        category: "Education",
        amount: 100000,
        date: "2025-01-15",
        status: "Completed"
      }
    ]
  },
  "2": {
    id: "2",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+44-555-789-0123",
    country: "United Kingdom",
    profession: "Doctor",
    city: "London",
    village: "Vemagiri",
    ward: "Ward 1",
    wardMember: "Lakshmi Devi",
    totalContributions: 450000,
    joinedDate: "2024-08-22",
    projects: [
      {
        id: "p4",
        title: "Village Health Center",
        description: "Construction of a new health center with basic medical facilities",
        location: "Vemagiri Village, Rajahmundry Rural",
        category: "Healthcare",
        amount: 300000,
        date: "2025-01-05",
        status: "Near Completion"
      },
      {
        id: "p5",
        title: "Medical Camp Sponsorship",
        description: "Sponsoring quarterly medical camps in the village",
        location: "Vemagiri Village, Rajahmundry Rural",
        category: "Healthcare",
        amount: 150000,
        date: "2024-12-10",
        status: "Ongoing"
      }
    ]
  },
  "3": {
    id: "3",
    name: "Rahul Kapoor",
    email: "rahul.kapoor@example.com",
    phone: "+61-555-456-7890",
    country: "Australia",
    profession: "Business Owner",
    city: "Sydney",
    village: "Konthamuru",
    ward: "Ward 3",
    wardMember: "Venkat Rao",
    totalContributions: 600000,
    joinedDate: "2024-07-05",
    projects: [
      {
        id: "p6",
        title: "Community Hall Construction",
        description: "Building a multipurpose community hall for village gatherings",
        location: "Konthamuru Village, Rajahmundry Rural",
        category: "Social Welfare",
        amount: 400000,
        date: "2025-02-15",
        status: "In Progress"
      },
      {
        id: "p7",
        title: "Vocational Training Center",
        description: "Setting up a center to provide vocational skills to village youth",
        location: "Konthamuru Village, Rajahmundry Rural",
        category: "Education",
        amount: 200000,
        date: "2024-11-20",
        status: "Planning"
      }
    ]
  }
};

const NRIDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [nriData, setNriData] = useState<any>(null);

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      if (id && mockNRIData[id as keyof typeof mockNRIData]) {
        setNriData(mockNRIData[id as keyof typeof mockNRIData]);
      }
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [id]);

  const goBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={goBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Skeleton className="h-8 w-64" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full col-span-2" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!nriData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={goBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold">NRI Details</h1>
        </div>
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">NRI profile not found. The requested NRI might have been removed or you don't have access.</p>
            <Button className="mt-4" onClick={goBack}>Go Back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={goBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">NRI Profile</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card>
          <CardHeader className="text-center pb-2">
            <div className="mx-auto bg-brand-100 rounded-full w-24 h-24 flex items-center justify-center mb-2">
              <span className="text-3xl font-semibold text-brand-700">
                {nriData.name.split(" ").map((n: string) => n[0]).join("")}
              </span>
            </div>
            <CardTitle>{nriData.name}</CardTitle>
            <CardDescription>{nriData.profession}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mt-4">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span>{nriData.country}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span>{nriData.city}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>Village: {nriData.village}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>Ward: {nriData.ward} ({nriData.wardMember})</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${nriData.email}`} className="text-brand-600 hover:underline">{nriData.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href={`tel:${nriData.phone}`} className="text-brand-600 hover:underline">{nriData.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Joined: {new Date(nriData.joinedDate).toLocaleDateString()}</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-center pt-0">
            <div className="w-full space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Total Contributions</span>
                <span>₹{(nriData.totalContributions / 100000).toFixed(2)} Lakhs</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-medium">Projects Supported</span>
                <span>{nriData.projects.length}</span>
              </div>
            </div>
          </CardFooter>
        </Card>

        {/* Contribution Summary */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Contribution Summary</CardTitle>
            <CardDescription>Overview of all contributions made by {nriData.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted rounded-lg p-4 flex flex-col">
                  <span className="text-sm text-muted-foreground mb-1">Total Contributed</span>
                  <span className="text-2xl font-bold">₹{(nriData.totalContributions / 100000).toFixed(2)} Lakhs</span>
                </div>
                <div className="bg-muted rounded-lg p-4 flex flex-col">
                  <span className="text-sm text-muted-foreground mb-1">Projects Supported</span>
                  <span className="text-2xl font-bold">{nriData.projects.length}</span>
                </div>
                <div className="bg-muted rounded-lg p-4 flex flex-col">
                  <span className="text-sm text-muted-foreground mb-1">Project Status</span>
                  <div className="flex gap-2 mt-2">
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      {nriData.projects.filter((p: any) => p.status === "Completed").length} Completed
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      {nriData.projects.filter((p: any) => ["In Progress", "Near Completion", "Ongoing"].includes(p.status)).length} Active
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Contribution By Category</h3>
                <div className="space-y-3">
                  {(() => {
                    // Calculate contributions by category
                    const categories: Record<string, number> = {};
                    nriData.projects.forEach((project: any) => {
                      if (!categories[project.category]) {
                        categories[project.category] = 0;
                      }
                      categories[project.category] += project.amount;
                    });
                    
                    return Object.entries(categories).map(([category, amount]) => (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between">
                          <span>{category}</span>
                          <span>₹{(amount / 100000).toFixed(2)} Lakhs</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5">
                          <div 
                            className={`h-2.5 rounded-full ${
                              category === 'Education' ? 'bg-blue-500' :
                              category === 'Healthcare' ? 'bg-green-500' :
                              category === 'Infrastructure' ? 'bg-amber-500' :
                              'bg-brand-500'
                            }`} 
                            style={{ width: `${(amount / nriData.totalContributions) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects List */}
      <Card>
        <CardHeader>
          <CardTitle>Project Contributions</CardTitle>
          <CardDescription>Detailed list of all projects supported by {nriData.name}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Projects</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium">Project Name</th>
                      <th className="px-4 py-3 text-left font-medium">Category</th>
                      <th className="px-4 py-3 text-left font-medium">Location</th>
                      <th className="px-4 py-3 text-left font-medium">Amount</th>
                      <th className="px-4 py-3 text-left font-medium">Date</th>
                      <th className="px-4 py-3 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nriData.projects.map((project: any) => (
                      <tr key={project.id} className="border-b">
                        <td className="px-4 py-3">
                          <div className="font-medium">{project.title}</div>
                          <div className="text-xs text-muted-foreground mt-1">{project.description}</div>
                        </td>
                        <td className="px-4 py-3">{project.category}</td>
                        <td className="px-4 py-3">{project.location}</td>
                        <td className="px-4 py-3">₹{(project.amount / 100000).toFixed(2)} Lakhs</td>
                        <td className="px-4 py-3">{new Date(project.date).toLocaleDateString()}</td>
                        <td className="px-4 py-3">
                          <Badge variant={
                            project.status === "Completed" ? "default" :
                            project.status === "Near Completion" ? "outline" :
                            project.status === "In Progress" || project.status === "Ongoing" ? "secondary" : "destructive"
                          }>
                            {project.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            
            <TabsContent value="active">
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium">Project Name</th>
                      <th className="px-4 py-3 text-left font-medium">Category</th>
                      <th className="px-4 py-3 text-left font-medium">Location</th>
                      <th className="px-4 py-3 text-left font-medium">Amount</th>
                      <th className="px-4 py-3 text-left font-medium">Date</th>
                      <th className="px-4 py-3 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nriData.projects
                      .filter((p: any) => ["In Progress", "Near Completion", "Ongoing", "Planning"].includes(p.status))
                      .map((project: any) => (
                        <tr key={project.id} className="border-b">
                          <td className="px-4 py-3">
                            <div className="font-medium">{project.title}</div>
                            <div className="text-xs text-muted-foreground mt-1">{project.description}</div>
                          </td>
                          <td className="px-4 py-3">{project.category}</td>
                          <td className="px-4 py-3">{project.location}</td>
                          <td className="px-4 py-3">₹{(project.amount / 100000).toFixed(2)} Lakhs</td>
                          <td className="px-4 py-3">{new Date(project.date).toLocaleDateString()}</td>
                          <td className="px-4 py-3">
                            <Badge variant={
                              project.status === "Near Completion" ? "outline" :
                              project.status === "In Progress" || project.status === "Ongoing" ? "secondary" : "destructive"
                            }>
                              {project.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            
            <TabsContent value="completed">
              <div className="rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left font-medium">Project Name</th>
                      <th className="px-4 py-3 text-left font-medium">Category</th>
                      <th className="px-4 py-3 text-left font-medium">Location</th>
                      <th className="px-4 py-3 text-left font-medium">Amount</th>
                      <th className="px-4 py-3 text-left font-medium">Date</th>
                      <th className="px-4 py-3 text-left font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nriData.projects
                      .filter((p: any) => p.status === "Completed")
                      .map((project: any) => (
                        <tr key={project.id} className="border-b">
                          <td className="px-4 py-3">
                            <div className="font-medium">{project.title}</div>
                            <div className="text-xs text-muted-foreground mt-1">{project.description}</div>
                          </td>
                          <td className="px-4 py-3">{project.category}</td>
                          <td className="px-4 py-3">{project.location}</td>
                          <td className="px-4 py-3">₹{(project.amount / 100000).toFixed(2)} Lakhs</td>
                          <td className="px-4 py-3">{new Date(project.date).toLocaleDateString()}</td>
                          <td className="px-4 py-3">
                            <Badge>
                              {project.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default NRIDetails;
