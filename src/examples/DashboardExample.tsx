/**
 * Enterprise Dashboard Example
 * Demonstrates usage of all UI components
 * This is a reference implementation showing best practices
 */

import React, { useState } from 'react';
import {
  Home,
  Layers,
  Settings,
  Users,
  BarChart,
  FileText,
  Plus,
  Download,
  Upload,
  RefreshCw,
} from 'lucide-react';

// Layout Components
import {
  DashboardLayout,
  PageContainer,
  PageHeader,
  PageSection,
  GridContainer,
} from '../components/layout';

// UI Components
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Input,
  Modal,
  ConfirmModal,
  type NavItem,
  type Notification,
} from '../components/ui';

export const DashboardExample: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [currentPath, setCurrentPath] = useState('/');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'New deployment',
      message: 'Your application has been successfully deployed to production.',
      time: '5 minutes ago',
      read: false,
      type: 'success',
    },
    {
      id: '2',
      title: 'System update',
      message: 'A new system update is available. Please review the changes.',
      time: '1 hour ago',
      read: false,
      type: 'info',
    },
    {
      id: '3',
      title: 'API rate limit warning',
      message: 'You are approaching your API rate limit for this month.',
      time: '3 hours ago',
      read: true,
      type: 'warning',
    },
  ]);

  // Navigation items
  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home size={20} />,
      href: '/',
    },
    {
      id: 'apps',
      label: 'Applications',
      icon: <Layers size={20} />,
      href: '/apps',
      badge: 12,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <BarChart size={20} />,
      href: '/analytics',
    },
    {
      id: 'team',
      label: 'Team',
      icon: <Users size={20} />,
      href: '/team',
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: <FileText size={20} />,
      href: '/reports',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings size={20} />,
      href: '/settings',
    },
  ];

  // Quick actions
  const quickActions = [
    {
      id: 'deploy',
      label: 'Deploy',
      icon: <Upload size={18} />,
      onClick: () => console.log('Deploy clicked'),
    },
    {
      id: 'refresh',
      label: 'Refresh',
      icon: <RefreshCw size={18} />,
      onClick: () => console.log('Refresh clicked'),
    },
  ];

  // User profile
  const userProfile = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@recipelabs.com',
  };

  // Handlers
  const handleNavigate = (item: NavItem) => {
    setCurrentPath(item.href || item.id);
    console.log('Navigating to:', item.label);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
  };

  const handleNotificationClick = (notification: Notification) => {
    console.log('Notification clicked:', notification);
    // Mark as read
    setNotifications(notifications.map(n =>
      n.id === notification.id ? { ...n, read: true } : n
    ));
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <DashboardLayout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      navItems={navItems}
      userProfile={userProfile}
      notifications={notifications}
      onNotificationClick={handleNotificationClick}
      onMarkAllRead={handleMarkAllRead}
      onSearch={handleSearch}
      onLogout={handleLogout}
      quickActions={quickActions}
      sidebarCollapsible={true}
      sidebarDefaultCollapsed={false}
    >
      <PageContainer maxWidth="2xl">
        {/* Page Header */}
        <PageHeader
          title="Enterprise Dashboard"
          description="Welcome to your Recipe Labs Hub. Manage applications, monitor analytics, and collaborate with your team."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Dashboard' },
          ]}
          actions={
            <>
              <Button
                variant="secondary"
                leftIcon={<Download size={18} />}
              >
                Export
              </Button>
              <Button
                variant="primary"
                leftIcon={<Plus size={18} />}
                onClick={() => setShowModal(true)}
              >
                New Project
              </Button>
            </>
          }
        />

        {/* Stats Section */}
        <PageSection
          title="Overview"
          description="Key metrics and performance indicators"
        >
          <GridContainer columns={4} gap="md">
            <Card variant="glass" hoverable>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                      Total Applications
                    </p>
                    <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                      24
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] bg-opacity-10 flex items-center justify-center">
                    <Layers className="text-[var(--color-primary)]" size={24} />
                  </div>
                </div>
                <p className="text-xs text-[var(--color-success)] mt-2">
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card variant="glass" hoverable>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                      Active Users
                    </p>
                    <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                      1,234
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[var(--color-success)] bg-opacity-10 flex items-center justify-center">
                    <Users className="text-[var(--color-success)]" size={24} />
                  </div>
                </div>
                <p className="text-xs text-[var(--color-success)] mt-2">
                  +8% from last month
                </p>
              </CardContent>
            </Card>

            <Card variant="glass" hoverable>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                      Deployments
                    </p>
                    <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                      156
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[var(--color-info)] bg-opacity-10 flex items-center justify-center">
                    <Upload className="text-[var(--color-info)]" size={24} />
                  </div>
                </div>
                <p className="text-xs text-[var(--color-success)] mt-2">
                  +24% from last month
                </p>
              </CardContent>
            </Card>

            <Card variant="glass" hoverable>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-text-secondary)] mb-1">
                      Uptime
                    </p>
                    <p className="text-3xl font-bold text-[var(--color-text-primary)]">
                      99.9%
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[var(--color-success)] bg-opacity-10 flex items-center justify-center">
                    <BarChart className="text-[var(--color-success)]" size={24} />
                  </div>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)] mt-2">
                  Last 30 days
                </p>
              </CardContent>
            </Card>
          </GridContainer>
        </PageSection>

        {/* Recent Projects Section */}
        <PageSection
          title="Recent Projects"
          description="Your latest applications and deployments"
          actions={
            <Button variant="ghost" size="sm">
              View All
            </Button>
          }
        >
          <GridContainer columns={3} gap="lg">
            <Card variant="elevated" hoverable>
              <CardHeader>
                <CardTitle size="md">E-commerce Platform</CardTitle>
                <CardDescription>
                  Full-stack Next.js application with Stripe integration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Status</span>
                    <span className="px-2 py-1 rounded-full bg-[var(--color-success)] bg-opacity-10 text-[var(--color-success)] text-xs font-medium">
                      Production
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Last Deploy</span>
                    <span className="text-[var(--color-text-primary)]">2 hours ago</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="flex gap-2 w-full">
                  <Button variant="secondary" size="sm" fullWidth>
                    View
                  </Button>
                  <Button variant="primary" size="sm" fullWidth>
                    Deploy
                  </Button>
                </div>
              </CardFooter>
            </Card>

            <Card variant="elevated" hoverable>
              <CardHeader>
                <CardTitle size="md">Analytics Dashboard</CardTitle>
                <CardDescription>
                  Real-time analytics with Chart.js and WebSockets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Status</span>
                    <span className="px-2 py-1 rounded-full bg-[var(--color-warning)] bg-opacity-10 text-[var(--color-warning)] text-xs font-medium">
                      Staging
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Last Deploy</span>
                    <span className="text-[var(--color-text-primary)]">1 day ago</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="flex gap-2 w-full">
                  <Button variant="secondary" size="sm" fullWidth>
                    View
                  </Button>
                  <Button variant="primary" size="sm" fullWidth>
                    Deploy
                  </Button>
                </div>
              </CardFooter>
            </Card>

            <Card variant="elevated" hoverable>
              <CardHeader>
                <CardTitle size="md">Mobile App API</CardTitle>
                <CardDescription>
                  RESTful API with Express.js and MongoDB
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Status</span>
                    <span className="px-2 py-1 rounded-full bg-[var(--color-success)] bg-opacity-10 text-[var(--color-success)] text-xs font-medium">
                      Production
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Last Deploy</span>
                    <span className="text-[var(--color-text-primary)]">5 days ago</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="flex gap-2 w-full">
                  <Button variant="secondary" size="sm" fullWidth>
                    View
                  </Button>
                  <Button variant="primary" size="sm" fullWidth>
                    Deploy
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </GridContainer>
        </PageSection>

        {/* Example Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Create New Project"
          size="md"
          footer={
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setShowModal(false);
                  setShowConfirmModal(true);
                }}
              >
                Create Project
              </Button>
            </div>
          }
        >
          <div className="space-y-4">
            <Input
              label="Project Name"
              placeholder="Enter project name"
              required
              fullWidth
            />
            <Input
              label="Repository URL"
              placeholder="https://github.com/username/repo"
              fullWidth
            />
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1.5">
                Description
              </label>
              <textarea
                className="
                  w-full
                  bg-[var(--color-bg-elevated)]
                  text-[var(--color-text-primary)]
                  border border-[var(--color-border-primary)]
                  rounded-lg
                  px-4 py-2.5
                  resize-y
                  min-h-[100px]
                  transition-all duration-200
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[var(--color-primary)]
                  focus:border-[var(--color-primary)]
                "
                placeholder="Describe your project..."
              />
            </div>
          </div>
        </Modal>

        {/* Confirmation Modal */}
        <ConfirmModal
          isOpen={showConfirmModal}
          onClose={() => setShowConfirmModal(false)}
          onConfirm={() => console.log('Project created!')}
          title="Confirm Project Creation"
          message="Are you sure you want to create this project? This will initialize a new repository and set up the deployment pipeline."
          confirmText="Yes, Create"
          cancelText="Cancel"
          variant="primary"
        />
      </PageContainer>
    </DashboardLayout>
  );
};

export default DashboardExample;
