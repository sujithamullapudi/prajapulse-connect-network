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
import {
  Search,
  Filter,
  MoreVertical,
  UserPlus,
  Mail,
  Phone,
  ChevronRight,
  ChevronDown,
  Building2,
  MapPin,
  User,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data for villages
const mockVillages = [
  {
    id: "v1",
    name: "Katheru",
    leader: "Anita Reddy",
    leaderPhone: "9876543213",
    leaderEmail: "anita@example.com",
    wards: 5,
    population: 8500,
    voterCount: 5800,
    wardMembers: [
      {
        id: "wm1",
        name: "Kiran Kumar",
        phone: "9876543214",
        email: "kiran@example.com",
        ward: "Ward 1",
        cadreCount: 12,
        voterCount: 1200
      },
      {
        id: "wm2",
        name: "Surya Prakash",
        phone: "9876543212",
        email: "surya@example.com",
        ward: "Ward 2",
        cadreCount: 8,
        voterCount: 980
      },
      {
        id: "wm3",
        name: "Venkat Rao",
        phone: "9876543215",
        email: "venkat@example.com",
        ward: "Ward 3",
        cadreCount: 10,
        voterCount: 1450
      },
      {
        id: "wm4",
        name: "Lakshmi Devi",
        phone: "9876543216",
        email: "lakshmi2@example.com",
        ward: "Ward 4",
        cadreCount: 7,
        voterCount: 1120
      },
      {
        id: "wm5",
        name: "Sunil Reddy",
        phone: "9876543217",
        email: "sunil@example.com",
        ward: "Ward 5",
        cadreCount: 6,
        voterCount: 1050
      }
    ]
  },
  {
    id: "v2",
    name: "Vemagiri",
    leader: "Lakshmi Devi",
    leaderPhone: "9876543211",
    leaderEmail: "lakshmi@example.com",
    wards: 3,
    population: 5200,
    voterCount: 3500,
    wardMembers: [
      {
        id: "wm6",
        name: "Ravi Kumar",
        phone: "9876543218",
        email: "ravi@example.com",
        ward: "Ward 1",
        cadreCount: 6,
        voterCount: 1100
      },
      {
        id: "wm7",
        name: "Sita Sharma",
        phone: "9876543219",
        email: "sita@example.com",
        ward: "Ward 2",
        cadreCount: 5,
        voterCount: 1200
      },
      {
        id: "wm8",
        name: "Mohan Rao",
        phone: "9876543220",
        email: "mohan@example.com",
        ward: "Ward 3",
        cadreCount: 7,
        voterCount: 1200
      }
    ]
  },
  {
    id: "v3",
    name: "Konthamuru",
    leader: "Sanjay Verma",
    leaderPhone: "9876543221",
    leaderEmail: "sanjay@example.com",
    wards: 4,
    population: 6800,
    voterCount: 4700,
    wardMembers: [
      {
        id: "wm9",
        name: "Priya Sharma",
        phone: "9876543222",
        email: "priya@example.com",
        ward: "Ward 1",
        cadreCount: 8,
        voterCount: 1150
      },
      {
        id: "wm10",
        name: "Ajay Singh",
        phone: "9876543223",
        email: "ajay@example.com",
        ward: "Ward 2",
        cadreCount: 6,
        voterCount: 1200
      },
      {
        id: "wm11",
        name: "Neha Gupta",
        phone: "9876543224",
        email: "neha@example.com",
        ward: "Ward 3",
        cadreCount: 5,
        voterCount: 1100
      },
      {
        id: "wm12",
        name: "Rahul Patel",
        phone: "9876543225",
        email: "rahul@example.com",
        ward: "Ward 4",
        cadreCount: 7,
        voterCount: 1250
      }
    ]
  }
];

// Mock data for ward cadre members
const mockCadreMembers = {
  "wm1": [
    { id: "c1", name: "Rajesh Kumar", phone: "9876543230", role: "Booth Agent", booth: "Booth 1", status: "Active" },
    { id: "c2", name: "Meena Devi", phone: "9876543231", role: "Booth Agent", booth: "Booth 2", status: "Active" },
    { id: "c3", name: "Suresh Reddy", phone: "9876543232", role: "Volunteer", booth: "Booth 1", status: "Inactive" },
    { id: "c4", name: "Vidya Rani", phone: "9876543233", role: "Influencer", booth: "General", status: "Influencer" }
  ],
  "wm2": [
    { id: "c5", name: "Krishna Rao", phone: "9876543234", role: "Booth Agent", booth: "Booth 1", status: "Active" },
    { id: "c6", name: "Sunita Sharma", phone: "9876543235", role: "Volunteer", booth: "Booth 2", status: "Active" },
    { id: "c7", name: "Mohan Reddy", phone: "9876543236", role: "Influencer", booth: "General", status: "Influencer" }
  ],
  "wm3": [
    { id: "c8", name: "Arjun Singh", phone: "9876543237", role: "Booth Agent", booth: "Booth 1", status: "Active" },
    { id: "c9", name: "Rekha Devi", phone: "9876543238", role: "Booth Agent", booth: "Booth 2", status: "Inactive" },
    { id: "c10", name: "Gopal Krishna", phone: "9876543239", role: "Volunteer", booth: "Booth 1", status: "Active" }
  ]
};

// Define the type for cadre members
type CadreMembersType = {
  [key: string]: Array<{
    id: string;
    name: string;
    phone: string;
    role: string;
    booth: string;
    status: string;
  }>;
};

const CadreManagement = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedVillage, setExpandedVillage] = useState<string | null>(null);
  const [expandedWard, setExpandedWard] = useState<string | null>(null);
  const [villages, setVillages] = useState<any[]>([]);
  const [cadreMembers, setCadreMembers] = useState<CadreMembersType>({});

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setVillages(mockVillages);
      setCadreMembers(mockCadreMembers);
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  // Toggle village expansion
  const toggleVillage = (villageId: string) => {
    if (expandedVillage === villageId) {
      setExpandedVillage(null);
      setExpandedWard(null);
    } else {
      setExpandedVillage(villageId);
      setExpandedWard(null);
    }
  };

  // Toggle ward expansion
  const toggleWard = (wardId: string) => {
    if (expandedWard === wardId) {
      setExpandedWard(null);
    } else {
      setExpandedWard(wardId);
    }
  };

  // Function to render appropriate cadre content based on user role
  const renderCadreContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-2">
          {Array(5).fill(null).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      );
    }

    // For MLA and Mandal Coordinator, show villages
    if (user?.role === "mla" || user?.role === "mandal_coordinator") {
      return (
        <div className="space-y-2">
          {villages.map((village) => (
            <div key={village.id} className="rounded-md border">
              <div 
                className="px-4 py-3 bg-muted/30 flex items-center justify-between cursor-pointer"
                onClick={() => toggleVillage(village.id)}
              >
                <div className="flex items-center">
                  {expandedVillage === village.id ? (
                    <ChevronDown className="h-4 w-4 mr-2 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 mr-2 text-muted-foreground" />
                  )}
                  <Building2 className="h-4 w-4 mr-2 text-brand-500" />
                  <span className="font-medium">{village.name} Village</span>
                </div>
                <div className="flex items-center gap-8">
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground">Leader</span>
                    <span className="text-sm">{village.leader}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground">Wards</span>
                    <span className="text-sm">{village.wards}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground">Voters</span>
                    <span className="text-sm">{village.voterCount}</span>
                  </div>
                </div>
              </div>
              
              {expandedVillage === village.id && (
                <div className="px-4 py-3 border-t">
                  <div className="mb-3">
                    <h4 className="text-sm font-medium mb-2">Village Leader</h4>
                    <div className="bg-muted/20 p-3 rounded-md">
                      <div className="flex justify-between">
                        <div>
                          <div className="font-medium">{village.leader}</div>
                          <div className="text-xs text-muted-foreground">Village Leader, {village.name}</div>
                        </div>
                        <div className="flex flex-col items-end text-xs">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <a href={`tel:${village.leaderPhone}`} className="hover:underline">
                              {village.leaderPhone}
                            </a>
                          </div>
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <a href={`mailto:${village.leaderEmail}`} className="hover:underline">
                              {village.leaderEmail}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="text-sm font-medium mb-2">Ward Members</h4>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Ward</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Cadre</TableHead>
                          <TableHead>Voters</TableHead>
                          <TableHead className="w-[100px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {village.wardMembers.map(member => (
                          <TableRow key={member.id}>
                            <TableCell className="font-medium">
                              {member.name}
                            </TableCell>
                            <TableCell>{member.ward}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                <a href={`tel:${member.phone}`} className="text-xs hover:underline">
                                  {member.phone}
                                </a>
                              </div>
                              <div className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                <a href={`mailto:${member.email}`} className="text-xs hover:underline">
                                  {member.email}
                                </a>
                              </div>
                            </TableCell>
                            <TableCell>{member.cadreCount}</TableCell>
                            <TableCell>{member.voterCount}</TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => toggleWard(member.id)}
                                >
                                  <Users className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  
                  {expandedWard && cadreMembers[expandedWard] && (
                    <div className="mt-3">
                      <div className="flex items-center mb-2">
                        <User className="h-4 w-4 mr-1 text-brand-500" />
                        <h4 className="text-sm font-medium">Cadre Members</h4>
                      </div>
                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Name</TableHead>
                              <TableHead>Role</TableHead>
                              <TableHead>Booth</TableHead>
                              <TableHead>Contact</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead className="w-[80px]"></TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {cadreMembers[expandedWard].map((cadre: any) => (
                              <TableRow key={cadre.id}>
                                <TableCell className="font-medium">{cadre.name}</TableCell>
                                <TableCell>{cadre.role}</TableCell>
                                <TableCell>{cadre.booth}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-1">
                                    <Phone className="h-3 w-3" />
                                    <a href={`tel:${cadre.phone}`} className="text-xs hover:underline">
                                      {cadre.phone}
                                    </a>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                                    cadre.status === 'Active' 
                                      ? 'bg-green-100 text-green-700' 
                                      : cadre.status === 'Inactive' 
                                        ? 'bg-gray-100 text-gray-700'
                                        : 'bg-blue-100 text-blue-700'
                                  }`}>
                                    {cadre.status}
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
                                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                                      <DropdownMenuItem>Edit Details</DropdownMenuItem>
                                      <DropdownMenuItem>Assign Tasks</DropdownMenuItem>
                                      <DropdownMenuSeparator />
                                      <DropdownMenuItem className="text-red-600">
                                        Deactivate
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }
    
    // For Village Leader, show ward members
    if (user?.role === "village_leader") {
      // Simulate current village data (would come from API in real app)
      const currentVillage = villages[0];
      
      return (
        <div className="space-y-4">
          <div className="mb-3">
            <h4 className="text-sm font-medium mb-2">Ward Members</h4>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Ward</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Cadre</TableHead>
                    <TableHead>Voters</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentVillage.wardMembers.map(member => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">
                        {member.name}
                      </TableCell>
                      <TableCell>{member.ward}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          <a href={`tel:${member.phone}`} className="text-xs hover:underline">
                            {member.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          <a href={`mailto:${member.email}`} className="text-xs hover:underline">
                            {member.email}
                          </a>
                        </div>
                      </TableCell>
                      <TableCell>{member.cadreCount}</TableCell>
                      <TableCell>{member.voterCount}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => toggleWard(member.id)}
                          >
                            <Users className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
                  
          {expandedWard && cadreMembers[expandedWard] && (
            <div className="mt-3">
              <div className="flex items-center mb-2">
                <User className="h-4 w-4 mr-1 text-brand-500" />
                <h4 className="text-sm font-medium">Cadre Members</h4>
              </div>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Booth</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[80px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cadreMembers[expandedWard].map((cadre: any) => (
                      <TableRow key={cadre.id}>
                        <TableCell className="font-medium">{cadre.name}</TableCell>
                        <TableCell>{cadre.role}</TableCell>
                        <TableCell>{cadre.booth}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <a href={`tel:${cadre.phone}`} className="text-xs hover:underline">
                              {cadre.phone}
                            </a>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            cadre.status === 'Active' 
                              ? 'bg-green-100 text-green-700' 
                              : cadre.status === 'Inactive' 
                                ? 'bg-gray-100 text-gray-700'
                                : 'bg-blue-100 text-blue-700'
                          }`}>
                            {cadre.status}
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
                              <DropdownMenuItem>View Profile</DropdownMenuItem>
                              <DropdownMenuItem>Edit Details</DropdownMenuItem>
                              <DropdownMenuItem>Assign Tasks</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                Deactivate
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
      );
    }
    
    // Default empty state
    return (
      <div className="py-6 text-center text-muted-foreground">
        <p>No cadre members found.</p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Cadre Management</h1>
        <Button className="bg-brand-500 hover:bg-brand-600">
          <UserPlus className="h-4 w-4 mr-2" />
          Add Cadre Member
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>
              {user?.role === "mla" ? "Constituency Cadre" : 
               user?.role === "mandal_coordinator" ? "Mandal Villages" :
               user?.role === "village_leader" ? "Village Wards" : 
               "Cadre Members"}
            </CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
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
              <TabsTrigger value="all">
                {user?.role === "mla" ? "All Villages" : 
                 user?.role === "mandal_coordinator" ? "All Villages" :
                 user?.role === "village_leader" ? "All Wards" : 
                 "All Cadre Members"}
              </TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="inactive">Inactive</TabsTrigger>
              <TabsTrigger value="influencers">Influencers</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              {renderCadreContent()}
            </TabsContent>
            
            <TabsContent value="active">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Active cadre members
              </div>
            </TabsContent>
            
            <TabsContent value="inactive">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Inactive cadre members
              </div>
            </TabsContent>
            
            <TabsContent value="influencers">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Influencers
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default CadreManagement;
