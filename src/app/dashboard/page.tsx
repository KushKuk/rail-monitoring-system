import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  CircuitBoard,
  Database,
  Thermometer,
  Users2,
  Zap,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Progress } from '@/components/ui/progress';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from '@/components/ui/sidebar';

import { alerts, trackPoints } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { LiveFeedCard } from '@/components/dashboard/live-feed-card';

export const metadata: Metadata = {
  title: 'TrackVision - Dashboard',
  description: 'Indian Railways Track Monitoring Dashboard',
};

export default function Dashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <Sidebar className="hidden border-r bg-sidebar sm:flex">
          <SidebarHeader>
            <div className="group/sidebar-header flex items-center gap-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-lg font-semibold text-sidebar-primary-foreground md:text-base">
                <CircuitBoard className="h-5 w-5 transition-all group-hover/sidebar-header:scale-110" />
                <span className="sr-only">TrackVision</span>
              </div>
              <div className="group-data-[collapsible=icon]:hidden">
                <h1 className="font-headline text-lg font-semibold">TrackVision</h1>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent className="flex flex-col">
            <SidebarMenu className="flex flex-col gap-2 p-2">
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <Activity className="h-4 w-4" />
                  <span className="group-data-[collapsible=icon]:hidden">Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Database className="h-4 w-4" />
                  <span className="group-data-[collapsible=icon]:hidden">Analytics</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Users2 className="h-4 w-4" />
                  <span className="group-data-[collapsible=icon]:hidden">Users</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 group-data-[sidebar-state=expanded]/sidebar-wrapper:sm:pl-64 transition-all duration-200 ease-in-out">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button size="icon" variant="outline" className="sm:hidden">
                  <CircuitBoard className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="sm:max-w-xs bg-sidebar text-sidebar-foreground border-sidebar-border">
                <nav className="grid gap-6 text-lg font-medium">
                  <Link
                    href="#"
                    className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-sidebar-primary text-lg font-semibold text-sidebar-primary-foreground md:text-base"
                  >
                    <CircuitBoard className="h-5 w-5 transition-all group-hover:scale-110" />
                    <span className="sr-only">TrackVision</span>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-4 px-2.5 text-sidebar-foreground"
                  >
                    <Activity className="h-5 w-5" />
                    Dashboard
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-4 px-2.5 text-sidebar-foreground/70 hover:text-sidebar-foreground"
                  >
                    <Database className="h-5 w-5" />
                    Analytics
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-4 px-2.5 text-sidebar-foreground/70 hover:text-sidebar-foreground"
                  >
                    <Users2 className="h-5 w-5" />
                    Users
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
            <div className="relative ml-auto flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="overflow-hidden rounded-full"
                >
                  <Image
                    src="https://picsum.photos/36/36"
                    width={36}
                    height={36}
                    alt="Avatar"
                    className="overflow-hidden rounded-full"
                    data-ai-hint="manager profile"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
          <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
            <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                <Card className="sm:col-span-2">
                  <CardHeader className="pb-3">
                    <CardTitle className="font-headline">Indian Railways Track Monitoring</CardTitle>
                    <CardDescription className="text-balance leading-relaxed">
                      Interactive heatmap of anomaly risk across the Indian Railways network.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-square w-full">
                       <Image
                        src="https://picsum.photos/seed/railmap/800/800"
                        alt="Indian Railway Map"
                        layout="fill"
                        objectFit="contain"
                        data-ai-hint="railway map"
                      />
                      {trackPoints.map((point) => {
                        const riskHue = 120 - (point.riskLevel * 120); // 0 (red) to 120 (green)
                        const riskColor = `hsl(${riskHue}, 80%, 50%)`;
                        return (
                          <TooltipProvider key={point.id}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Link href={`/dashboard/track/${point.id}`}>
                                  <span
                                    className={cn(
                                      'absolute h-4 w-4 rounded-full -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125',
                                      point.riskLevel > 0.8 && 'pulse-risk-high'
                                    )}
                                    style={{ left: point.mapPosition.x, top: point.mapPosition.y, backgroundColor: riskColor, boxShadow: `0 0 12px 3px ${riskColor}` }}
                                    aria-label={`Track point ${point.name} with risk level ${point.riskLevel}`}
                                  ></span>
                                </Link>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="font-semibold">{point.name}</p>
                                <p>Risk Level: {(point.riskLevel * 100).toFixed(0)}%</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription>Total Alerts</CardDescription>
                    <CardTitle className="text-4xl font-headline">{alerts.length}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xs text-muted-foreground">
                      +10% from last week
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Progress value={10} aria-label="10% increase" />
                  </CardFooter>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription>High-Risk Zones</CardDescription>
                    <CardTitle className="text-4xl font-headline">
                      {trackPoints.filter(p => p.riskLevel > 0.8).length}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xs text-muted-foreground">
                      +2 from last month
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Progress value={25} aria-label="25% increase" />
                  </CardFooter>
                </Card>
              </div>
              <LiveFeedCard />
            </div>
            <div>
              <Card className="overflow-hidden" x-chunk="dashboard-05-chunk-4">
                <CardHeader className="flex flex-row items-start bg-muted/50">
                  <div className="grid gap-0.5">
                    <CardTitle className="group flex items-center gap-2 text-lg font-headline">
                      <AlertTriangle className="h-5 w-5 text-accent"/>
                      Sensor Alerts
                    </CardTitle>
                    <CardDescription>Real-time alerts from track sensors.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0 text-sm">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sensor</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead className="text-right">Time</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {alerts.map(alert => (
                        <TableRow key={alert.id} className="cursor-pointer hover:bg-muted/20">
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {alert.sensorType === 'Rail Temperature' && <Thermometer className="h-4 w-4 text-muted-foreground"/>}
                              {alert.sensorType === 'Track Alignment' && <Activity className="h-4 w-4 text-muted-foreground"/>}
                              {alert.sensorType === 'Vibration' && <Zap className="h-4 w-4 text-muted-foreground"/>}
                              {alert.sensorType === 'Rail Strain' && <CircuitBoard className="h-4 w-4 text-muted-foreground"/>}
                              <div>
                                <div className="font-medium">{alert.sensorType}</div>
                                <div className="text-xs text-muted-foreground">{alert.value}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{alert.trackPointName}</TableCell>
                          <TableCell>
                            <Badge className={cn(
                              alert.severity === 'High' && 'bg-red-500/80 text-primary-foreground',
                              alert.severity === 'Medium' && 'bg-amber-500/80 text-primary-foreground',
                              alert.severity === 'Low' && 'bg-green-500/80 text-primary-foreground'
                            )} variant="secondary">{alert.severity}</Badge>
                          </TableCell>
                           <TableCell className="text-right text-muted-foreground text-xs">{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
