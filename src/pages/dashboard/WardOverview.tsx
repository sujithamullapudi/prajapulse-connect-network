
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Users, Home, AlertTriangle, PlusCircle, CheckCircle, Clock } from "lucide-react";

const WardOverview = () => {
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
        <h1 className="text-2xl font-bold">Ward Overview</h1>
        <div className="text-sm text-muted-foreground">Ward 3, Katheru Village</div>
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
                  <Users className="h-4 w-4 mr-1 text-brand-500" />
                  Total Voters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">590</div>
                <p className="text-xs text-muted-foreground mt-1">Registered voters in the ward</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Home className="h-4 w-4 mr-1 text-brand-500" />
                  Households
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">148</div>
                <p className="text-xs text-muted-foreground mt-1">Families residing in ward</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Users className="h-4 w-4 mr-1 text-brand-500" />
                  Booth Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">6</div>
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
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground mt-1">Issues reported in ward</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      
      <Tabs defaultValue="voters" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="voters">Voters</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
          <TabsTrigger value="booth">Booth Management</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>
        
        <TabsContent value="voters">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Voter Distribution</CardTitle>
              <Button size="sm" className="bg-brand-500 hover:bg-brand-600">
                <PlusCircle className="h-4 w-4 mr-2" />
                Add Voter
              </Button>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-40 w-full" />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">44%</div>
                      <div className="text-sm font-medium text-green-800">Supporters</div>
                      <div className="text-xs text-green-600 mt-1">~260 voters</div>
                    </div>
                    
                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-2xl font-bold text-amber-600 mb-1">30%</div>
                      <div className="text-sm font-medium text-amber-800">Neutral</div>
                      <div className="text-xs text-amber-600 mt-1">~177 voters</div>
                    </div>
                    
                    <div className="bg-red-50 border border-red-100 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">26%</div>
                      <div className="text-sm font-medium text-red-800">Opposition</div>
                      <div className="text-xs text-red-600 mt-1">~153 voters</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium">Demographics</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="text-xs font-medium mb-2">Gender Distribution</h5>
                        <div className="space-y-2">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">Male</span>
                              <span className="text-xs font-medium">53% (313)</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '53%' }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">Female</span>
                              <span className="text-xs font-medium">47% (277)</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-pink-500 h-2 rounded-full" style={{ width: '47%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="text-xs font-medium mb-2">Age Groups</h5>
                        <div className="space-y-2">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">18-25 years</span>
                              <span className="text-xs font-medium">20% (118)</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">26-40 years</span>
                              <span className="text-xs font-medium">34% (201)</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '34%' }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">41-60 years</span>
                              <span className="text-xs font-medium">30% (177)</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">60+ years</span>
                              <span className="text-xs font-medium">16% (94)</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '16%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="issues">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Issues in Ward 3</CardTitle>
              <Button size="sm" className="bg-brand-500 hover:bg-brand-600">
                <PlusCircle className="h-4 w-4 mr-2" />
                Report Issue
              </Button>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-2">
                  {Array(3).fill(null).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border rounded-lg shadow-sm">
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium">Water shortage in East side</h3>
                          <p className="text-sm text-muted-foreground mt-1">Residents in the eastern part reporting low water pressure for 3 days</p>
                        </div>
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Pending
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center mt-3 pt-3 border-t text-xs text-muted-foreground">
                        <span>Reported: 5 Apr 2025</span>
                        <span>Affected households: ~40</span>
                        <span>Awaiting approval from Village Leader</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg shadow-sm">
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium">Street lights not working</h3>
                          <p className="text-sm text-muted-foreground mt-1">4 street lights not working in the main road</p>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          In Progress
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center mt-3 pt-3 border-t text-xs text-muted-foreground">
                        <span>Reported: 1 Apr 2025</span>
                        <span>Assigned to: Electricity Department</span>
                        <span>Expected resolution: 12 Apr 2025</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg shadow-sm">
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium">Stray dog menace near school</h3>
                          <p className="text-sm text-muted-foreground mt-1">Stray dogs causing problems for children near primary school</p>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          In Progress
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center mt-3 pt-3 border-t text-xs text-muted-foreground">
                        <span>Reported: 28 Mar 2025</span>
                        <span>Assigned to: Animal Control Department</span>
                        <span>Expected resolution: 10 Apr 2025</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="booth">
          <div className="p-4 text-center text-muted-foreground">
            Booth management data will be shown here
          </div>
        </TabsContent>
        
        <TabsContent value="tasks">
          <div className="p-4 text-center text-muted-foreground">
            Task management data will be shown here
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WardOverview;
