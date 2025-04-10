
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
import { Search, Filter, MoreVertical, UserPlus, Mail, Phone } from "lucide-react";

const CadreManagement = () => {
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

  // Filter cadre members based on user role
  const getCadreTabLabel = () => {
    if (user?.role === "mla") return "All Cadre";
    if (user?.role === "mandal_coordinator") return "Village Leaders";
    if (user?.role === "village_leader") return "Ward Members";
    return "Cadre Members";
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
            <CardTitle>Cadre Members</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search cadre members..."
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
              <TabsTrigger value="all">{getCadreTabLabel()}</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="inactive">Inactive</TabsTrigger>
              <TabsTrigger value="influencers">Influencers</TabsTrigger>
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
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          name: "Ramesh Kumar",
                          role: user?.role === "mla" ? "Mandal Coordinator" : 
                                user?.role === "mandal_coordinator" ? "Village Leader" : "Ward Member",
                          location: user?.role === "mla" ? "Rajahmundry Rural" : 
                                    user?.role === "mandal_coordinator" ? "Katheru" : "Ward 3",
                          phone: "9876543210",
                          email: "ramesh@example.com",
                          status: "Active"
                        },
                        {
                          name: "Lakshmi Devi",
                          role: user?.role === "mla" ? "Mandal Coordinator" : 
                                user?.role === "mandal_coordinator" ? "Village Leader" : "Ward Member",
                          location: user?.role === "mla" ? "Kadiyam" : 
                                    user?.role === "mandal_coordinator" ? "Vemagiri" : "Ward 5",
                          phone: "9876543211",
                          email: "lakshmi@example.com",
                          status: "Active"
                        },
                        {
                          name: "Surya Prakash",
                          role: user?.role === "mla" ? "Mandal Coordinator" : 
                                user?.role === "mandal_coordinator" ? "Village Leader" : "Ward Member",
                          location: user?.role === "mla" ? "Rajahmundry Urban" : 
                                    user?.role === "mandal_coordinator" ? "Dowleswaram" : "Ward 2",
                          phone: "9876543212",
                          email: "surya@example.com",
                          status: "Inactive"
                        },
                        {
                          name: "Anita Reddy",
                          role: user?.role === "mla" ? "Village Leader" : 
                                user?.role === "mandal_coordinator" ? "Village Leader" : "Ward Member",
                          location: user?.role === "mla" ? "Katheru, Rajahmundry Rural" : 
                                    user?.role === "mandal_coordinator" ? "Konthamuru" : "Ward 1",
                          phone: "9876543213",
                          email: "anita@example.com",
                          status: "Active"
                        },
                        {
                          name: "Kiran Kumar",
                          role: user?.role === "mla" ? "Ward Member" : 
                                user?.role === "mandal_coordinator" ? "Ward Member" : "Booth Agent",
                          location: user?.role === "mla" ? "Ward 3, Katheru, Rajahmundry Rural" : 
                                    user?.role === "mandal_coordinator" ? "Ward 4, Katheru" : "Booth 12",
                          phone: "9876543214",
                          email: "kiran@example.com",
                          status: "Influencer"
                        }
                      ].map((cadre, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{cadre.name}</TableCell>
                          <TableCell>{cadre.role}</TableCell>
                          <TableCell>{cadre.location}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              <a href={`tel:${cadre.phone}`} className="text-xs hover:underline">
                                {cadre.phone}
                              </a>
                            </div>
                            <div className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              <a href={`mailto:${cadre.email}`} className="text-xs hover:underline">
                                {cadre.email}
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
              )}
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
