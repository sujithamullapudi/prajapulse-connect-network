
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Users, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";

const MandalOverview = () => {
  const [isLoading, setIsLoading] = useState(true);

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
        <h1 className="text-2xl font-bold">Mandal Overview</h1>
        <div className="text-sm text-muted-foreground">Rajahmundry Rural, East Godavari</div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          Array(4).fill(null).map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2">
                <Skeleton className="h-4 w-1/3" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-1/2 mb-2" />
                <Skeleton className="h-4 w-4/5" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-brand-500" />
                  Total Villages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground mt-1">In Rajahmundry Rural mandal</p>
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
                <div className="text-2xl font-bold">42,560</div>
                <p className="text-xs text-muted-foreground mt-1">Registered voters in the mandal</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Users className="h-4 w-4 mr-1 text-brand-500" />
                  Cadre Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">486</div>
                <p className="text-xs text-muted-foreground mt-1">Active party workers</p>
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
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground mt-1">Issues reported across villages</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      
      <Tabs defaultValue="villages" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="villages">Villages</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
          <TabsTrigger value="cadre">Cadre Distribution</TabsTrigger>
          <TabsTrigger value="voters">Voter Distribution</TabsTrigger>
        </TabsList>
        
        <TabsContent value="villages">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Villages in Rajahmundry Rural</h3>
              
              {isLoading ? (
                <div className="space-y-2">
                  {Array(5).fill(null).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-12 text-sm font-medium px-4 py-2 bg-muted rounded-md">
                    <div className="col-span-3">Village Name</div>
                    <div className="col-span-3">Village Leader</div>
                    <div className="col-span-2 text-center">Wards</div>
                    <div className="col-span-2 text-center">Voters</div>
                    <div className="col-span-2 text-center">Issues</div>
                  </div>
                  
                  {[
                    { name: "Katheru", leader: "Lakshmi Devi", wards: 8, voters: 4560, issues: 12 },
                    { name: "Konthamuru", leader: "Anita Reddy", wards: 6, voters: 3840, issues: 8 },
                    { name: "Vemagiri", leader: "Ramesh Kumar", wards: 7, voters: 5120, issues: 15 },
                    { name: "Dowleswaram", leader: "Kiran Kumar", wards: 9, voters: 8760, issues: 18 },
                    { name: "Bommuru", leader: "Surya Prakash", wards: 5, voters: 3420, issues: 9 }
                  ].map((village, index) => (
                    <div key={index} className="grid grid-cols-12 text-sm px-4 py-3 border-b">
                      <div className="col-span-3 font-medium">{village.name}</div>
                      <div className="col-span-3">{village.leader}</div>
                      <div className="col-span-2 text-center">{village.wards}</div>
                      <div className="col-span-2 text-center">{village.voters.toLocaleString()}</div>
                      <div className="col-span-2 text-center">{village.issues}</div>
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
              <h3 className="text-lg font-medium mb-4">Issues Status by Category</h3>
              
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-48 w-full" />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                      <div className="text-3xl font-bold text-red-500">18</div>
                      <div className="text-sm font-medium">Pending</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                      <div className="text-3xl font-bold text-amber-500">27</div>
                      <div className="text-sm font-medium">In Progress</div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                      <div className="text-3xl font-bold text-green-500">34</div>
                      <div className="text-sm font-medium">Resolved</div>
                    </div>
                  </div>
                  
                  <h4 className="text-sm font-medium mt-2">Issues by Type</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Infrastructure</span>
                        <span className="text-sm font-medium">24 issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '48%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Water Supply</span>
                        <span className="text-sm font-medium">16 issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '32%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Sanitation</span>
                        <span className="text-sm font-medium">14 issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '28%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Electricity</span>
                        <span className="text-sm font-medium">9 issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '18%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Education</span>
                        <span className="text-sm font-medium">8 issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '16%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Healthcare</span>
                        <span className="text-sm font-medium">8 issues</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '16%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="cadre">
          <div className="p-4 text-center text-muted-foreground">
            Cadre distribution data will be shown here
          </div>
        </TabsContent>
        
        <TabsContent value="voters">
          <div className="p-4 text-center text-muted-foreground">
            Voter distribution data will be shown here
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MandalOverview;
