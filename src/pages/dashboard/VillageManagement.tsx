
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { 
  Building, 
  Users, 
  MapPin, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock data for villages
const mockVillages = [
  { 
    id: "1", 
    name: "Katheru", 
    leaderName: "Lakshmi Devi", 
    wardCount: 8,
    voterCount: 4560, 
    activeIssues: 12, 
    status: "active" 
  },
  { 
    id: "2", 
    name: "Konthamuru", 
    leaderName: "Anita Reddy", 
    wardCount: 6,
    voterCount: 3840, 
    activeIssues: 8, 
    status: "active" 
  },
  { 
    id: "3", 
    name: "Vemagiri", 
    leaderName: "Ramesh Kumar", 
    wardCount: 7,
    voterCount: 5120, 
    activeIssues: 15, 
    status: "active" 
  },
  { 
    id: "4", 
    name: "Dowleswaram", 
    leaderName: "Kiran Kumar", 
    wardCount: 9,
    voterCount: 8760, 
    activeIssues: 18, 
    status: "active" 
  },
  { 
    id: "5", 
    name: "Bommuru", 
    leaderName: "Surya Prakash", 
    wardCount: 5,
    voterCount: 3420, 
    activeIssues: 9, 
    status: "active" 
  }
];

// Mock data for issues by category
const issueCategories = [
  { name: "Infrastructure", count: 24 },
  { name: "Water Supply", count: 16 },
  { name: "Sanitation", count: 14 },
  { name: "Electricity", count: 9 },
  { name: "Education", count: 8 },
  { name: "Healthcare", count: 8 }
];

const VillageManagement = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [villages, setVillages] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      setVillages(mockVillages);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleAddVillage = () => {
    toast({
      title: "Feature coming soon",
      description: "Village creation functionality will be available in the next update.",
      duration: 3000,
    });
  };

  const handleEditVillage = (id: string) => {
    toast({
      title: "Edit village",
      description: `Editing village ${id} - This feature will be available soon.`,
      duration: 3000,
    });
  };

  const handleDeleteVillage = (id: string) => {
    toast({
      title: "Delete village",
      description: `Deleting village ${id} - This feature will be available soon.`,
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Village Management</h1>
        <Button onClick={handleAddVillage} className="bg-brand-500 hover:bg-brand-600">
          <Plus className="h-4 w-4 mr-2" /> Add New Village
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Building className="h-4 w-4 mr-1 text-brand-500" />
              Total Villages
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-10 w-1/2" />
            ) : (
              <div className="text-2xl font-bold">{villages.length}</div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <MapPin className="h-4 w-4 mr-1 text-brand-500" />
              Total Wards
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-10 w-1/2" />
            ) : (
              <div className="text-2xl font-bold">
                {villages.reduce((sum, village) => sum + village.wardCount, 0)}
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Users className="h-4 w-4 mr-1 text-brand-500" />
              Total Voters
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-10 w-1/2" />
            ) : (
              <div className="text-2xl font-bold">
                {villages.reduce((sum, village) => sum + village.voterCount, 0).toLocaleString()}
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <AlertTriangle className="h-4 w-4 mr-1 text-brand-500" />
              Active Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-10 w-1/2" />
            ) : (
              <div className="text-2xl font-bold">
                {villages.reduce((sum, village) => sum + village.activeIssues, 0)}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Villages Overview</CardTitle>
            <div className="relative">
              <Search className="h-4 w-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search villages..." 
                className="pl-8 pr-4 py-2 text-sm rounded-md border border-input bg-background"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {Array(5).fill(null).map((_, index) => (
                <Skeleton key={index} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <div className="rounded-md border">
              <div className="grid grid-cols-12 bg-muted px-4 py-3 text-sm font-medium">
                <div className="col-span-2">Village Name</div>
                <div className="col-span-3">Village Leader</div>
                <div className="col-span-1 text-center">Wards</div>
                <div className="col-span-2 text-center">Voters</div>
                <div className="col-span-2 text-center">Issues</div>
                <div className="col-span-2 text-center">Actions</div>
              </div>
              <div className="divide-y">
                {villages.map((village) => (
                  <div key={village.id} className="grid grid-cols-12 px-4 py-4 text-sm">
                    <div className="col-span-2 font-medium">{village.name}</div>
                    <div className="col-span-3">{village.leaderName}</div>
                    <div className="col-span-1 text-center">{village.wardCount}</div>
                    <div className="col-span-2 text-center">{village.voterCount.toLocaleString()}</div>
                    <div className="col-span-2 text-center">{village.activeIssues}</div>
                    <div className="col-span-2 flex justify-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleEditVillage(village.id)}
                      >
                        <Edit className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDeleteVillage(village.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Tabs defaultValue="issues" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="issues">Issues Summary</TabsTrigger>
          <TabsTrigger value="projects">Development Projects</TabsTrigger>
          <TabsTrigger value="voters">Voter Distribution</TabsTrigger>
        </TabsList>
        
        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Issues by Village</h3>
              {isLoading ? (
                <Skeleton className="h-48 w-full" />
              ) : (
                <div className="space-y-4">
                  {villages.map((village) => (
                    <div key={village.id} className="space-y-1">
                      <div className="flex justify-between">
                        <span>{village.name}</span>
                        <span>{village.activeIssues} issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div 
                          className="bg-amber-500 h-2.5 rounded-full" 
                          style={{ width: `${(village.activeIssues / 18) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Issues by Category</h3>
              {isLoading ? (
                <Skeleton className="h-48 w-full" />
              ) : (
                <div className="space-y-3">
                  {issueCategories.map((category, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">{category.name}</span>
                        <span className="text-sm font-medium">{category.count} issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div 
                          className="bg-brand-500 h-2.5 rounded-full" 
                          style={{ width: `${(category.count / 24) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="projects">
          <div className="flex justify-center items-center h-48 bg-muted rounded-md">
            <p className="text-muted-foreground">Development projects data will be displayed here</p>
          </div>
        </TabsContent>
        
        <TabsContent value="voters">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Voter Distribution by Village</h3>
              {isLoading ? (
                <Skeleton className="h-48 w-full" />
              ) : (
                <div className="space-y-4">
                  {villages.map((village) => (
                    <div key={village.id} className="space-y-1">
                      <div className="flex justify-between">
                        <span>{village.name}</span>
                        <span>{village.voterCount.toLocaleString()} voters</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div 
                          className="bg-brand-500 h-2.5 rounded-full" 
                          style={{ width: `${(village.voterCount / 8760) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VillageManagement;
