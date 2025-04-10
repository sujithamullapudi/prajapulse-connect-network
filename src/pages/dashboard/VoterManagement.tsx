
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
import { Search, Filter, MoreVertical, UserPlus, Download, Upload } from "lucide-react";

const VoterManagement = () => {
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
        <h1 className="text-2xl font-bold">Voter Management</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button className="bg-brand-500 hover:bg-brand-600">
            <UserPlus className="h-4 w-4 mr-2" />
            Add Voter
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Voter Database</CardTitle>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search voters..."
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
              <TabsTrigger value="all">All Voters</TabsTrigger>
              <TabsTrigger value="supporters">Supporters</TabsTrigger>
              <TabsTrigger value="neutral">Neutral</TabsTrigger>
              <TabsTrigger value="opposition">Opposition</TabsTrigger>
              <TabsTrigger value="nri">NRI</TabsTrigger>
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
                        <TableHead>Voter ID</TableHead>
                        <TableHead>Age/Gender</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Address</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[80px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          name: "Ravi Kumar",
                          voterId: "ABC1234567",
                          age: 42,
                          gender: "Male",
                          phone: "9876543220",
                          address: user?.role === "ward_member" 
                                    ? "House 45, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          status: "Supporter"
                        },
                        {
                          name: "Padma Lakshmi",
                          voterId: "ABC1234568",
                          age: 38,
                          gender: "Female",
                          phone: "9876543221",
                          address: user?.role === "ward_member" 
                                    ? "House 72, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          status: "Neutral"
                        },
                        {
                          name: "Venkat Reddy",
                          voterId: "ABC1234569",
                          age: 54,
                          gender: "Male",
                          phone: "9876543222",
                          address: user?.role === "ward_member" 
                                    ? "House 18, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          status: "Opposition"
                        },
                        {
                          name: "Rani Devi",
                          voterId: "ABC1234570",
                          age: 35,
                          gender: "Female",
                          phone: "9876543223",
                          address: user?.role === "ward_member" 
                                    ? "House 29, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          status: "Supporter"
                        },
                        {
                          name: "Suresh Babu",
                          voterId: "ABC1234571",
                          age: 48,
                          gender: "Male",
                          phone: "9876543224",
                          address: user?.role === "ward_member" 
                                    ? "House 56, Ward 3" 
                                    : user?.role === "village_leader" 
                                      ? "Ward 3, Katheru" 
                                      : "Katheru, Rajahmundry Rural",
                          status: "NRI"
                        }
                      ].map((voter, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{voter.name}</TableCell>
                          <TableCell>{voter.voterId}</TableCell>
                          <TableCell>{`${voter.age} / ${voter.gender}`}</TableCell>
                          <TableCell>{voter.phone}</TableCell>
                          <TableCell>{voter.address}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              voter.status === 'Supporter' 
                                ? 'bg-green-100 text-green-700' 
                                : voter.status === 'Neutral' 
                                  ? 'bg-gray-100 text-gray-700'
                                  : voter.status === 'Opposition'
                                    ? 'bg-red-100 text-red-700'
                                    : 'bg-blue-100 text-blue-700'
                            }`}>
                              {voter.status}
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
                                <DropdownMenuItem>Edit Voter</DropdownMenuItem>
                                <DropdownMenuItem>Family Links</DropdownMenuItem>
                                <DropdownMenuItem>Contact History</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                  Remove Voter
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
            
            <TabsContent value="supporters">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Supporters only
              </div>
            </TabsContent>
            
            <TabsContent value="neutral">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Neutral voters only
              </div>
            </TabsContent>
            
            <TabsContent value="opposition">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: Opposition voters only
              </div>
            </TabsContent>
            
            <TabsContent value="nri">
              <div className="p-4 text-center text-muted-foreground">
                Filter applied: NRI voters only
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoterManagement;
