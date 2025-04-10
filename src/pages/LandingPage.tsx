
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, Users, Map, MessageSquare, BarChart3, Globe, FileText, CheckSquare } from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-50 to-soft-purple">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5YjlkZjUiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMi0yaDEwdjEwSDM4VjMyem0tMiAydi02aC02djZoNnptMi0yVjIySDI4djEwaDEweiIvPjwvZz48L2c+PC9zdmc+')] bg-center opacity-50" />
        <div className="relative px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              <span className="block text-brand-600">PrajaPulse</span>
              <span className="block text-2xl sm:text-4xl mt-2">Connect • Engage • Transform</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              A comprehensive constituency management platform empowering MLAs, cadre, and constituents
              to work together for community development.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button 
                className="px-6 py-4 h-auto text-base bg-brand-600 hover:bg-brand-700"
                onClick={() => navigate("/login")}
              >
                Login to Dashboard
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                className="px-6 py-4 h-auto text-base border-brand-200 text-brand-700"
                onClick={() => {
                  const featuresSection = document.getElementById('features');
                  if (featuresSection) {
                    featuresSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-brand-600">Powerful Features</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to manage your constituency
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              PrajaPulse provides a comprehensive suite of tools to help you connect with voters,
              manage cadre, track issues, and engage with NRIs for community development.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-100">
                    <Users className="h-6 w-6 text-brand-600" />
                  </div>
                  <span>Cadre Management</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">
                    Track and motivate your party karyakartas with personalized tasks,
                    rewards, and communications at every level of the hierarchy.
                  </p>
                  <p className="mt-4">
                    <ul className="space-y-1 list-disc pl-5 text-sm">
                      <li>Hierarchy mapping from ward to constituency level</li>
                      <li>Loyalty scoring and contribution tracking</li>
                      <li>Personalized task assignments</li>
                    </ul>
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-100">
                    <Map className="h-6 w-6 text-brand-600" />
                  </div>
                  <span>Voter Data Management</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">
                    Comprehensive voter database organized by ward, village, and mandal with
                    detailed voter profiles and sentiment tracking.
                  </p>
                  <p className="mt-4">
                    <ul className="space-y-1 list-disc pl-5 text-sm">
                      <li>Multi-level hierarchy support</li>
                      <li>Voter sentiment tracking</li>
                      <li>Family linking and bulk data import</li>
                    </ul>
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-100">
                    <Globe className="h-6 w-6 text-brand-600" />
                  </div>
                  <span>NRI Engagement</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">
                    Connect with NRIs interested in contributing to their native villages with
                    project tracking, updates, and impact measurement.
                  </p>
                  <p className="mt-4">
                    <ul className="space-y-1 list-disc pl-5 text-sm">
                      <li>NRI profiles and preferences</li>
                      <li>Social project management</li>
                      <li>Contribution tracking and updates</li>
                    </ul>
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-100">
                    <BarChart3 className="h-6 w-6 text-brand-600" />
                  </div>
                  <span>Constituency Insights</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">
                    Data-driven dashboards with voter sentiment, issue resolution metrics, and
                    geographic heatmaps for strategic decision making.
                  </p>
                  <p className="mt-4">
                    <ul className="space-y-1 list-disc pl-5 text-sm">
                      <li>Interactive dashboards</li>
                      <li>Issue resolution tracking</li>
                      <li>Sentiment analysis by location</li>
                    </ul>
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-100">
                    <MessageSquare className="h-6 w-6 text-brand-600" />
                  </div>
                  <span>Communication Tools</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">
                    Seamless messaging and broadcast tools to reach voters, cadre, and NRIs with
                    targeted updates, events, and feedback collection.
                  </p>
                  <p className="mt-4">
                    <ul className="space-y-1 list-disc pl-5 text-sm">
                      <li>Broadcast integration</li>
                      <li>Message templates and scheduling</li>
                      <li>Feedback forms and polls</li>
                    </ul>
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-100">
                    <CheckSquare className="h-6 w-6 text-brand-600" />
                  </div>
                  <span>Issue Tracking</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">
                    Comprehensive system to log, assign, and resolve constituent issues with
                    real-time status updates and resolution metrics.
                  </p>
                  <p className="mt-4">
                    <ul className="space-y-1 list-disc pl-5 text-sm">
                      <li>Issue workflow management</li>
                      <li>Location-based tracking</li>
                      <li>Resolution analytics and reporting</li>
                    </ul>
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Role Based Access */}
      <div className="bg-brand-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-brand-600">Role-Based Access</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Tailored dashboards for every stakeholder
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              PrajaPulse provides customized experiences for MLAs, mandal coordinators, village leaders, 
              ward members, and NRIs - each with the specific tools they need.
            </p>
          </div>
          
          <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 items-center gap-y-6 sm:gap-y-10 sm:divide-y sm:divide-gray-200 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0 lg:divide-y-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-brand-100">
              <div className="text-center">
                <h3 className="text-lg font-semibold leading-8 text-gray-900">MLA / Candidate</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">Complete constituency oversight</p>
                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Constituency-wide analytics</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Cadre task assignment</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>NRI engagement tracking</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Broad communication tools</span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-brand-100 lg:transform lg:scale-110 lg:-translate-y-2">
              <div className="text-center">
                <h3 className="text-lg font-semibold leading-8 text-gray-900">Village Leader</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">Village management & oversight</p>
                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Village-level analytics</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Ward management</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Voter data management</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Issue & project approval</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>NRI project coordination</span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-brand-100">
              <div className="text-center">
                <h3 className="text-lg font-semibold leading-8 text-gray-900">NRI Contributor</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">Project support & engagement</p>
                <div className="mt-4 space-y-2 text-sm text-gray-700">
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Contribution tracking</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Project discovery</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Village updates</span>
                  </p>
                  <p className="flex gap-x-2 items-start">
                    <CheckSquare className="h-4 w-4 text-brand-600 flex-none" />
                    <span>Direct communication</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative isolate overflow-hidden bg-brand-600 py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            <div className="max-w-xl lg:max-w-lg">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to transform your constituency management?
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-300">
                PrajaPulse provides a comprehensive platform to connect with voters, manage cadre, and engage NRIs.
                Get started today to streamline your constituency operations.
              </p>
              <div className="mt-6 flex max-w-md gap-x-4">
                <Button 
                  className="bg-white text-brand-600 hover:bg-gray-100 py-6 h-auto text-base"
                  onClick={() => navigate("/login")}
                >
                  Login to Dashboard
                </Button>
              </div>
            </div>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:pt-2">
              <div className="flex flex-col items-start">
                <div className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <dt className="mt-4 font-semibold text-white">Powerful Hierarchy Management</dt>
                <dd className="mt-2 leading-7 text-gray-300">
                  Organize your constituency from ward to mandal level, with clear roles and responsibilities.
                </dd>
              </div>
              <div className="flex flex-col items-start">
                <div className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <dt className="mt-4 font-semibold text-white">Data-Driven Insights</dt>
                <dd className="mt-2 leading-7 text-gray-300">
                  Make informed decisions with detailed analytics on voter sentiment and issue resolution.
                </dd>
              </div>
              <div className="flex flex-col items-start">
                <div className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <dt className="mt-4 font-semibold text-white">Seamless Communication</dt>
                <dd className="mt-2 leading-7 text-gray-300">
                  Reach voters, cadre, and NRIs with targeted messages and updates.
                </dd>
              </div>
              <div className="flex flex-col items-start">
                <div className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <dt className="mt-4 font-semibold text-white">NRI Engagement</dt>
                <dd className="mt-2 leading-7 text-gray-300">
                  Connect diaspora with their native villages through meaningful development projects.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-brand-500 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">PP</span>
              </div>
              <h2 className="text-lg font-semibold">PrajaPulse</h2>
            </div>
            <nav className="mt-8 flex gap-6 text-sm font-medium">
              <a href="#features" className="text-gray-700 hover:text-brand-600">Features</a>
              <a href="#" className="text-gray-700 hover:text-brand-600">About</a>
              <a href="#" className="text-gray-700 hover:text-brand-600">Contact</a>
              <a href="#" className="text-gray-700 hover:text-brand-600">Privacy</a>
              <a href="#" className="text-gray-700 hover:text-brand-600">Terms</a>
            </nav>
            <div className="mt-8 text-center text-sm text-gray-500">
              <p>© 2025 PrajaPulse. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
