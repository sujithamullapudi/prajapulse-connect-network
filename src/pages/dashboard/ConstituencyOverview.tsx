
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Users, AlertTriangle, CheckCircle, TrendingUp, Calendar } from "lucide-react";

const ConstituencyOverview = () => {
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
        <h1 className="text-2xl font-bold">Constituency Overview</h1>
        <div className="text-sm text-muted-foreground">East Godavari</div>
      </div>
      
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overall</TabsTrigger>
          <TabsTrigger value="mandals">Mandals</TabsTrigger>
          <TabsTrigger value="villages">Villages</TabsTrigger>
          <TabsTrigger value="voters">Voters</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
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
                      Total Mandals
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground mt-1">All mandals under East Godavari</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-brand-500" />
                      Total Villages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">245</div>
                    <p className="text-xs text-muted-foreground mt-1">Across all mandals</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <Users className="h-4 w-4 mr-1 text-brand-500" />
                      Registered Voters
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3,56,840</div>
                    <p className="text-xs text-muted-foreground mt-1">As per latest electoral rolls</p>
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
                    <div className="text-2xl font-bold">4,820</div>
                    <p className="text-xs text-muted-foreground mt-1">Active party workers</p>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Issues Status</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <AlertTriangle className="h-4 w-4 mr-2 text-red-500" />
                        <span>Pending</span>
                      </div>
                      <span className="font-medium">76</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 mr-2 text-amber-500" />
                        <span>In Progress</span>
                      </div>
                      <span className="font-medium">124</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                        <span>Resolved</span>
                      </div>
                      <span className="font-medium">283</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-100 rounded-md h-10 w-10 flex flex-col items-center justify-center text-brand-700">
                        <Calendar className="h-4 w-4" />
                        <span className="text-xs font-medium">15 Apr</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Village Visit - Katheru</h4>
                        <p className="text-xs text-muted-foreground">Road construction review and public meeting</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-100 rounded-md h-10 w-10 flex flex-col items-center justify-center text-brand-700">
                        <Calendar className="h-4 w-4" />
                        <span className="text-xs font-medium">18 Apr</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Mandal Coordinator Meeting</h4>
                        <p className="text-xs text-muted-foreground">Strategy discussion for upcoming initiatives</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="mandals">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Mandal-wise Overview</h3>
              
              {isLoading ? (
                <div className="space-y-2">
                  {Array(5).fill(null).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-12 text-sm font-medium px-4 py-2 bg-muted rounded-md">
                    <div className="col-span-4">Mandal Name</div>
                    <div className="col-span-2 text-center">Villages</div>
                    <div className="col-span-2 text-center">Voters</div>
                    <div className="col-span-2 text-center">Cadre</div>
                    <div className="col-span-2 text-center">Issues</div>
                  </div>
                  
                  {[
                    { name: "Rajahmundry Rural", villages: 24, voters: 42560, cadre: 486, issues: 45 },
                    { name: "Rajahmundry Urban", villages: 18, voters: 76340, cadre: 912, issues: 63 },
                    { name: "Kadiyam", villages: 32, voters: 38720, cadre: 456, issues: 38 },
                    { name: "Korukonda", villages: 26, voters: 29450, cadre: 321, issues: 29 },
                    { name: "Seethanagaram", villages: 28, voters: 31240, cadre: 345, issues: 32 }
                  ].map((mandal, index) => (
                    <div key={index} className="grid grid-cols-12 text-sm px-4 py-3 border-b">
                      <div className="col-span-4 font-medium">{mandal.name}</div>
                      <div className="col-span-2 text-center">{mandal.villages}</div>
                      <div className="col-span-2 text-center">{mandal.voters.toLocaleString()}</div>
                      <div className="col-span-2 text-center">{mandal.cadre}</div>
                      <div className="col-span-2 text-center">{mandal.issues}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="villages">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Village-wise Overview</h3>
              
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
                    <div className="col-span-3">Mandal</div>
                    <div className="col-span-2 text-center">Voters</div>
                    <div className="col-span-2 text-center">Cadre</div>
                    <div className="col-span-2 text-center">Issues</div>
                  </div>
                  
                  {[
                    { name: "Katheru", mandal: "Rajahmundry Rural", voters: 4560, cadre: 58, issues: 12 },
                    { name: "Konthamuru", mandal: "Rajahmundry Rural", voters: 3840, cadre: 42, issues: 8 },
                    { name: "Vemagiri", mandal: "Rajahmundry Rural", voters: 5120, cadre: 65, issues: 15 },
                    { name: "Kadiyapulanka", mandal: "Kadiyam", voters: 3240, cadre: 38, issues: 7 },
                    { name: "Dowleswaram", mandal: "Rajahmundry Urban", voters: 8760, cadre: 102, issues: 18 }
                  ].map((village, index) => (
                    <div key={index} className="grid grid-cols-12 text-sm px-4 py-3 border-b">
                      <div className="col-span-3 font-medium">{village.name}</div>
                      <div className="col-span-3">{village.mandal}</div>
                      <div className="col-span-2 text-center">{village.voters.toLocaleString()}</div>
                      <div className="col-span-2 text-center">{village.cadre}</div>
                      <div className="col-span-2 text-center">{village.issues}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="voters">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Voter Demographics</h3>
              
              {isLoading ? (
                <div className="space-y-2">
                  {Array(3).fill(null).map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <h4 className="text-sm font-medium mb-2">Age Distribution</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-xs">18-25 years</span>
                            <span className="text-xs font-medium">21%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-brand-500 h-2 rounded-full" style={{ width: '21%' }}></div>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-xs">26-40 years</span>
                            <span className="text-xs font-medium">34%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-brand-500 h-2 rounded-full" style={{ width: '34%' }}></div>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-xs">41-60 years</span>
                            <span className="text-xs font-medium">29%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-brand-500 h-2 rounded-full" style={{ width: '29%' }}></div>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-xs">60+ years</span>
                            <span className="text-xs font-medium">16%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-brand-500 h-2 rounded-full" style={{ width: '16%' }}></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6">
                        <h4 className="text-sm font-medium mb-2">Gender Distribution</h4>
                        <div className="flex items-center justify-center h-32">
                          <div className="grid grid-cols-2 gap-4 w-full">
                            <div className="flex flex-col items-center">
                              <div className="text-xl font-bold text-brand-600">52%</div>
                              <div className="text-sm">Male</div>
                              <div className="text-xs text-muted-foreground">1,85,557 voters</div>
                            </div>
                            <div className="flex flex-col items-center">
                              <div className="text-xl font-bold text-brand-600">48%</div>
                              <div className="text-sm">Female</div>
                              <div className="text-xs text-muted-foreground">1,71,283 voters</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6">
                        <h4 className="text-sm font-medium mb-2">Voter Sentiment</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-xs">Supporters</span>
                            <span className="text-xs font-medium">42%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '42%' }}></div>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-xs">Neutral</span>
                            <span className="text-xs font-medium">35%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-xs">Opposition</span>
                            <span className="text-xs font-medium">23%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-red-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ConstituencyOverview;
