
import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  BarChart3,
  Users,
  Megaphone,
  FileText,
  Map,
  Globe,
  ListTodo,
  Mail,
  Settings,
  LogOut,
  Menu,
  HomeIcon,
  Building2,
  MapPin,
  User,
  MessageSquare,
  Briefcase,
  Heart,
  AlertCircle,
  Layout,
} from "lucide-react";

// Navigation items based on user role
const getNavigationItems = (role: string) => {
  const commonItems = [
    { name: "Dashboard", href: "/dashboard", icon: HomeIcon }
  ];

  const roleSpecificItems: Record<string, { name: string; href: string; icon: any }[]> = {
    mla: [
      { name: "Constituency Overview", href: "/dashboard/constituency", icon: Map },
      { name: "Cadre Management", href: "/dashboard/cadre", icon: Users },
      { name: "Task Management", href: "/dashboard/tasks", icon: ListTodo },
      { name: "Voter Analytics", href: "/dashboard/voters", icon: BarChart3 },
      { name: "Communication", href: "/dashboard/communication", icon: Megaphone },
      { name: "NRI Engagement", href: "/dashboard/nri-projects", icon: Globe },
      { name: "Issue Tracking", href: "/dashboard/issues", icon: AlertCircle },
    ],
    mandal_coordinator: [
      { name: "Mandal Overview", href: "/dashboard/mandal", icon: Building2 },
      { name: "Village Management", href: "/dashboard/villages", icon: Layout },
      { name: "Cadre Management", href: "/dashboard/cadre", icon: Users },
      { name: "Task Management", href: "/dashboard/tasks", icon: ListTodo },
      { name: "Voter Analytics", href: "/dashboard/voters", icon: BarChart3 },
      { name: "Communication", href: "/dashboard/communication", icon: Megaphone },
      { name: "Issue Tracking", href: "/dashboard/issues", icon: AlertCircle },
    ],
    village_leader: [
      { name: "Village Overview", href: "/dashboard/village", icon: MapPin },
      { name: "Ward Management", href: "/dashboard/wards", icon: Layout },
      { name: "Cadre Management", href: "/dashboard/cadre", icon: Users },
      { name: "Voter Management", href: "/dashboard/voters", icon: User },
      { name: "Issues & Projects", href: "/dashboard/issues", icon: AlertCircle },
      { name: "Communication", href: "/dashboard/communication", icon: MessageSquare },
      { name: "NRI Projects", href: "/dashboard/nri-projects", icon: Briefcase },
    ],
    ward_member: [
      { name: "Ward Overview", href: "/dashboard/ward", icon: Map },
      { name: "Voter Management", href: "/dashboard/voters", icon: Users },
      { name: "Issues & Complaints", href: "/dashboard/issues", icon: AlertCircle },
      { name: "Projects", href: "/dashboard/projects", icon: Briefcase },
      { name: "Cadre Tasks", href: "/dashboard/tasks", icon: ListTodo },
    ],
    nri: [
      { name: "My Contributions", href: "/dashboard/contributions", icon: Heart },
      { name: "Available Projects", href: "/dashboard/projects", icon: Briefcase },
      { name: "Village Engagement", href: "/dashboard/village", icon: MapPin },
      { name: "Communication", href: "/dashboard/communication", icon: MessageSquare },
    ],
  };

  return [...commonItems, ...(roleSpecificItems[role] || [])];
};

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [navItems, setNavItems] = useState<{ name: string; href: string; icon: any }[]>([]);

  useEffect(() => {
    if (user) {
      setNavItems(getNavigationItems(user.role));
    }
  }, [user]);

  if (!user) {
    return null;
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const getRoleTitle = (role: string) => {
    const titles: Record<string, string> = {
      mla: "MLA / Candidate",
      mandal_coordinator: "Mandal Coordinator",
      village_leader: "Village Leader",
      ward_member: "Ward Member",
      nri: "NRI Contributor"
    };
    return titles[role] || "User";
  };

  const getLocationInfo = () => {
    if (user.constituency) {
      let info = user.constituency;
      if (user.mandal) {
        info += ` / ${user.mandal}`;
        if (user.village) {
          info += ` / ${user.village}`;
          if (user.ward) {
            info += ` / ${user.ward}`;
          }
        }
      } else if (user.country) {
        info += ` / ${user.country}`;
      }
      return info;
    }
    return null;
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile Navigation */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetTrigger asChild className="lg:hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-4 left-4 z-40"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <div className="flex flex-col h-full">
            <div className="p-6">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-brand-500 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">PP</span>
                </div>
                <h2 className="text-lg font-semibold">PrajaPulse</h2>
              </div>
            </div>
            <ScrollArea className="flex-1">
              <div className="px-3 py-2">
                <h3 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wide">
                  Navigation
                </h3>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        className={`flex items-center gap-3 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-brand-100 text-brand-700"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        onClick={() => setIsMobileOpen(false)}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </ScrollArea>
            <div className="p-4 mt-auto">
              <Separator className="mb-4" />
              <div className="flex items-center gap-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{user.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {getRoleTitle(user.role)}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-auto"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-72 lg:flex-col lg:border-r">
        <div className="flex flex-col h-full">
          <div className="p-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-brand-500 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">PP</span>
              </div>
              <h2 className="text-lg font-semibold">PrajaPulse</h2>
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="px-3 py-2">
              <h3 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wide">
                Navigation
              </h3>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center gap-3 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-brand-100 text-brand-700"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </ScrollArea>
          <div className="p-4 mt-auto">
            <Separator className="mb-4" />
            <div className="flex items-center gap-4">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{user.name}</span>
                <span className="text-xs text-muted-foreground">
                  {getRoleTitle(user.role)}
                </span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="ml-auto">
                    <Settings className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/dashboard/profile")}>
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/dashboard/settings")}>
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="bg-background border-b h-16 flex items-center px-4 sm:px-6 lg:pr-6">
          <div className="lg:hidden w-8" /> {/* Spacer for mobile menu button */}
          <div className="ml-2 flex-1">
            <h1 className="text-xl font-semibold">
              {navItems.find((item) => item.href === location.pathname)?.name || "Dashboard"}
            </h1>
            {getLocationInfo() && (
              <p className="text-xs text-muted-foreground">{getLocationInfo()}</p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Mail className="mr-2 h-4 w-4" />
              Messages
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="hidden lg:flex">
                <Avatar className="h-9 w-9 cursor-pointer">
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/dashboard/profile")}>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/dashboard/settings")}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-muted/20">
          <div className="container py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
