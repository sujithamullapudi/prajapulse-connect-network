
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Home, 
  MapPin, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  AlertTriangle 
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock data for wards
const mockWards = [
  { 
    id: "1", 
    name: "Ward 1", 
    memberName: "Ramesh Kumar", 
    voterCount: 1240, 
    activeIssues: 8, 
    status: "active" 
  },
  { 
    id: "2", 
    name: "Ward 2", 
    memberName: "Priya Sharma", 
    voterCount: 980, 
    activeIssues: 5, 
    status: "active" 
  },
  { 
    id: "3", 
    name: "Ward 3", 
    memberName: "Venkat Rao", 
    voterCount: 1450, 
    activeIssues: 12, 
    status: "active" 
  },
  { 
    id: "4", 
    name: "Ward 4", 
    memberName: "Lakshmi Devi", 
    voterCount: 1120, 
    activeIssues: 6, 
    status: "active" 
  },
  { 
    id: "5", 
    name: "Ward 5", 
    memberName: "Sunil Reddy", 
    voterCount: 890, 
    activeIssues: 4, 
    status: "active" 
  }
];

const WardManagement = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [wards, setWards] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      setWards(mockWards);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleAddWard = () => {
    toast({
      title: "Feature coming soon",
      description: "Ward creation functionality will be available in the next update.",
      duration: 3000,
    });
  };

  const handleEditWard = (id: string) => {
    toast({
      title: "Edit ward",
      description: `Editing ward ${id} - This feature will be available soon.`,
      duration: 3000,
    });
  };

  const handleDeleteWard = (id: string) => {
    toast({
      title: "Delete ward",
      description: `Deleting ward ${id} - This feature will be available soon.`,
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Ward Management</h1>
        <Button onClick={handleAddWard} className="bg-brand-500 hover:bg-brand-600">
          <Plus className="h-4 w-4 mr-2" /> Add New Ward
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <div className="text-2xl font-bold">{wards.length}</div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Users className="h-4 w-4 mr-1 text-brand-500" />
              Ward Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-10 w-1/2" />
            ) : (
              <div className="text-2xl font-bold">{wards.length}</div>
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
                {wards.reduce((sum, ward) => sum + ward.activeIssues, 0)}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Wards Overview</CardTitle>
            <div className="relative">
              <Search className="h-4 w-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search wards..." 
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
                <div className="col-span-3">Ward Name</div>
                <div className="col-span-3">Ward Member</div>
                <div className="col-span-2 text-center">Voters</div>
                <div className="col-span-2 text-center">Issues</div>
                <div className="col-span-2 text-center">Actions</div>
              </div>
              <div className="divide-y">
                {wards.map((ward) => (
                  <div key={ward.id} className="grid grid-cols-12 px-4 py-4 text-sm">
                    <div className="col-span-3 font-medium">{ward.name}</div>
                    <div className="col-span-3">{ward.memberName}</div>
                    <div className="col-span-2 text-center">{ward.voterCount}</div>
                    <div className="col-span-2 text-center">{ward.activeIssues}</div>
                    <div className="col-span-2 flex justify-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleEditWard(ward.id)}
                      >
                        <Edit className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDeleteWard(ward.id)}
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
      
      <Tabs defaultValue="voters" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="voters">Voter Distribution</TabsTrigger>
          <TabsTrigger value="issues">Issue Tracking</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
        </TabsList>
        
        <TabsContent value="voters" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Voter Distribution by Ward</h3>
              {isLoading ? (
                <Skeleton className="h-48 w-full" />
              ) : (
                <div className="space-y-4">
                  {wards.map((ward) => (
                    <div key={ward.id} className="space-y-1">
                      <div className="flex justify-between">
                        <span>{ward.name}</span>
                        <span>{ward.voterCount} voters</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div 
                          className="bg-brand-500 h-2.5 rounded-full" 
                          style={{ width: `${(ward.voterCount / 1450) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="issues">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Issues by Ward</h3>
              {isLoading ? (
                <Skeleton className="h-48 w-full" />
              ) : (
                <div className="space-y-4">
                  {wards.map((ward) => (
                    <div key={ward.id} className="space-y-1">
                      <div className="flex justify-between">
                        <span>{ward.name}</span>
                        <span>{ward.activeIssues} issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div 
                          className="bg-amber-500 h-2.5 rounded-full" 
                          style={{ width: `${(ward.activeIssues / 12) * 100}%` }}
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
            <p className="text-muted-foreground">Projects data will be displayed here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WardManagement;
