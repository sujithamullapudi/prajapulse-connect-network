
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { MapPin, Users, AlertTriangle, CheckCircle, Clock, GlobeIcon } from "lucide-react";

const VillageOverview = () => {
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
        <h1 className="text-2xl font-bold">Village Overview</h1>
        <div className="text-sm text-muted-foreground">Katheru, Rajahmundry Rural</div>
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
                  Total Wards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground mt-1">In Katheru village</p>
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
                <div className="text-2xl font-bold">4,560</div>
                <p className="text-xs text-muted-foreground mt-1">Registered voters in the village</p>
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
                <div className="text-2xl font-bold">58</div>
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
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground mt-1">Issues reported in village</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      
      <Tabs defaultValue="wards" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="wards">Wards</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="voters">Voter Sentiment</TabsTrigger>
        </TabsList>
        
        <TabsContent value="wards">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Wards in Katheru Village</h3>
              
              {isLoading ? (
                <div className="space-y-2">
                  {Array(5).fill(null).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-12 text-sm font-medium px-4 py-2 bg-muted rounded-md">
                    <div className="col-span-3">Ward Number</div>
                    <div className="col-span-3">Ward Member</div>
                    <div className="col-span-2 text-center">Voters</div>
                    <div className="col-span-2 text-center">Households</div>
                    <div className="col-span-2 text-center">Issues</div>
                  </div>
                  
                  {[
                    { number: "Ward 1", member: "Anita Reddy", voters: 580, households: 145, issues: 2 },
                    { number: "Ward 2", member: "Kiran Kumar", voters: 610, households: 155, issues: 1 },
                    { number: "Ward 3", member: "Surya Prakash", voters: 590, households: 148, issues: 3 },
                    { number: "Ward 4", member: "Venkat Rao", voters: 540, households: 135, issues: 2 },
                    { number: "Ward 5", member: "Padma Lakshmi", voters: 560, households: 140, issues: 1 }
                  ].map((ward, index) => (
                    <div key={index} className="grid grid-cols-12 text-sm px-4 py-3 border-b">
                      <div className="col-span-3 font-medium">{ward.number}</div>
                      <div className="col-span-3">{ward.member}</div>
                      <div className="col-span-2 text-center">{ward.voters.toLocaleString()}</div>
                      <div className="col-span-2 text-center">{ward.households}</div>
                      <div className="col-span-2 text-center">{ward.issues}</div>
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
              <h3 className="text-lg font-medium mb-4">Issues in Katheru Village</h3>
              
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-48 w-full" />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center p-4 bg-muted rounded-lg">
                      <AlertTriangle className="h-5 w-5 mr-3 text-red-500" />
                      <div>
                        <div className="text-2xl font-bold">5</div>
                        <div className="text-sm text-muted-foreground">Pending</div>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-muted rounded-lg">
                      <Clock className="h-5 w-5 mr-3 text-amber-500" />
                      <div>
                        <div className="text-2xl font-bold">7</div>
                        <div className="text-sm text-muted-foreground">In Progress</div>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-muted rounded-lg">
                      <CheckCircle className="h-5 w-5 mr-3 text-green-500" />
                      <div>
                        <div className="text-2xl font-bold">15</div>
                        <div className="text-sm text-muted-foreground">Resolved (Last 30 days)</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium">Recent Issues</h4>
                    <div className="rounded-md border">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-muted/50">
                          <tr>
                            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue</th>
                            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reported On</th>
                            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr>
                            <td className="px-4 py-2 text-sm">Water shortage in East side</td>
                            <td className="px-4 py-2 text-sm">Ward 3</td>
                            <td className="px-4 py-2 text-sm">05 Apr 2025</td>
                            <td className="px-4 py-2 text-sm">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Pending</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2 text-sm">Street lights not working</td>
                            <td className="px-4 py-2 text-sm">Ward 1</td>
                            <td className="px-4 py-2 text-sm">01 Apr 2025</td>
                            <td className="px-4 py-2 text-sm">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">In Progress</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2 text-sm">Damaged road near school</td>
                            <td className="px-4 py-2 text-sm">Ward 2</td>
                            <td className="px-4 py-2 text-sm">28 Mar 2025</td>
                            <td className="px-4 py-2 text-sm">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">In Progress</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2 text-sm">Drainage blockage</td>
                            <td className="px-4 py-2 text-sm">Ward 5</td>
                            <td className="px-4 py-2 text-sm">25 Mar 2025</td>
                            <td className="px-4 py-2 text-sm">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Resolved</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="projects">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Development Projects in Katheru</h3>
              
              {isLoading ? (
                <div className="space-y-4">
                  {Array(3).fill(null).map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="border rounded-md p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-base font-medium">Primary School Renovation</h4>
                        <p className="text-sm text-muted-foreground">Complete renovation including new classrooms and facilities</p>
                      </div>
                      <div className="bg-brand-100 text-brand-700 px-2 py-1 rounded-md text-xs font-medium">
                        In Progress
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Funding Progress</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                      <div className="grid grid-cols-2 text-xs text-muted-foreground">
                        <div>Start: 15 Jan 2025</div>
                        <div>Expected completion: 20 Jun 2025</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-md p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-base font-medium">Community Hall Construction</h4>
                        <p className="text-sm text-muted-foreground">Building a multipurpose hall for village gatherings</p>
                      </div>
                      <div className="bg-amber-100 text-amber-700 px-2 py-1 rounded-md text-xs font-medium">
                        Fundraising
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Funding Progress</span>
                        <span>35%</span>
                      </div>
                      <Progress value={35} className="h-2" />
                      <div className="grid grid-cols-2 text-xs text-muted-foreground">
                        <div>Funds Required: ₹18 Lakhs</div>
                        <div>Collected: ₹6.3 Lakhs</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-md p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-base font-medium">Digital Literacy Program</h4>
                        <p className="text-sm text-muted-foreground">Computer training for school children and youth</p>
                      </div>
                      <div className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-medium">
                        Completed
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Funding Progress</span>
                        <span>100%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                      <div className="grid grid-cols-2 text-xs text-muted-foreground">
                        <div>Start: 10 Nov 2024</div>
                        <div>Completed: 25 Feb 2025</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="voters">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium mb-4">Voter Sentiment in Katheru</h3>
              
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-40 w-full" />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">42%</div>
                      <div className="text-sm font-medium text-green-800">Supporters</div>
                      <div className="text-xs text-green-600 mt-1">~1,915 voters</div>
                    </div>
                    
                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-2xl font-bold text-amber-600 mb-1">35%</div>
                      <div className="text-sm font-medium text-amber-800">Neutral</div>
                      <div className="text-xs text-amber-600 mt-1">~1,596 voters</div>
                    </div>
                    
                    <div className="bg-red-50 border border-red-100 rounded-lg p-4 flex flex-col items-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">23%</div>
                      <div className="text-sm font-medium text-red-800">Opposition</div>
                      <div className="text-xs text-red-600 mt-1">~1,049 voters</div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium mb-3">Sentiment by Ward</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Ward 1</span>
                          <div className="text-xs">
                            <span className="text-green-600 mr-2">46%</span>
                            <span className="text-amber-600 mr-2">32%</span>
                            <span className="text-red-600">22%</span>
                          </div>
                        </div>
                        <div className="flex h-2 overflow-hidden bg-gray-200 rounded-full">
                          <div className="bg-green-500 h-2" style={{ width: '46%' }}></div>
                          <div className="bg-amber-500 h-2" style={{ width: '32%' }}></div>
                          <div className="bg-red-500 h-2" style={{ width: '22%' }}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Ward 2</span>
                          <div className="text-xs">
                            <span className="text-green-600 mr-2">38%</span>
                            <span className="text-amber-600 mr-2">40%</span>
                            <span className="text-red-600">22%</span>
                          </div>
                        </div>
                        <div className="flex h-2 overflow-hidden bg-gray-200 rounded-full">
                          <div className="bg-green-500 h-2" style={{ width: '38%' }}></div>
                          <div className="bg-amber-500 h-2" style={{ width: '40%' }}></div>
                          <div className="bg-red-500 h-2" style={{ width: '22%' }}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Ward 3</span>
                          <div className="text-xs">
                            <span className="text-green-600 mr-2">44%</span>
                            <span className="text-amber-600 mr-2">30%</span>
                            <span className="text-red-600">26%</span>
                          </div>
                        </div>
                        <div className="flex h-2 overflow-hidden bg-gray-200 rounded-full">
                          <div className="bg-green-500 h-2" style={{ width: '44%' }}></div>
                          <div className="bg-amber-500 h-2" style={{ width: '30%' }}></div>
                          <div className="bg-red-500 h-2" style={{ width: '26%' }}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Ward 4</span>
                          <div className="text-xs">
                            <span className="text-green-600 mr-2">40%</span>
                            <span className="text-amber-600 mr-2">36%</span>
                            <span className="text-red-600">24%</span>
                          </div>
                        </div>
                        <div className="flex h-2 overflow-hidden bg-gray-200 rounded-full">
                          <div className="bg-green-500 h-2" style={{ width: '40%' }}></div>
                          <div className="bg-amber-500 h-2" style={{ width: '36%' }}></div>
                          <div className="bg-red-500 h-2" style={{ width: '24%' }}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Ward 5</span>
                          <div className="text-xs">
                            <span className="text-green-600 mr-2">43%</span>
                            <span className="text-amber-600 mr-2">38%</span>
                            <span className="text-red-600">19%</span>
                          </div>
                        </div>
                        <div className="flex h-2 overflow-hidden bg-gray-200 rounded-full">
                          <div className="bg-green-500 h-2" style={{ width: '43%' }}></div>
                          <div className="bg-amber-500 h-2" style={{ width: '38%' }}></div>
                          <div className="bg-red-500 h-2" style={{ width: '19%' }}></div>
                        </div>
                      </div>
                    </div>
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

export default VillageOverview;
