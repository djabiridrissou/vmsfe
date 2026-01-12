import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { Typography, Card, Row, Col, Statistic, List, Tag, Badge } from 'antd';
import {
    UserOutlined,
    TeamOutlined,
    CalendarOutlined,
    DatabaseOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    ExclamationCircleOutlined
} from '@ant-design/icons';
import { useGetAdminDashboardQuery, useGetQuickStatsQuery, useGetRecentActivitiesQuery, useGetSystemHealthQuery } from '../../services/api';

const { Title, Text } = Typography;

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Tooltip,
    Legend
);

const AdminHome: React.FC = () => {
    const { data: dashboardData, isLoading, isError } = useGetAdminDashboardQuery({});
    const { data: recentActivities, isLoading: isRecentActivitiesLoading } = useGetRecentActivitiesQuery({});
    const { data: quickStats, isLoading: isQuickStatsLoading } = useGetQuickStatsQuery({});
    const { data: systemHealth, isLoading: isSystemHealthLoading } = useGetSystemHealthQuery({});

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'USER_REGISTERED': return <UserOutlined />;
            case 'VISIT_CREATED': return <CalendarOutlined />;
            case 'COMPANY_CREATED': return <TeamOutlined />;
            case 'VISIT_UPDATE': return <ClockCircleOutlined />;
            case 'COMPANY_VISIT': return <CalendarOutlined />;
            default: return <ExclamationCircleOutlined />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': case 'active': return 'green';
            case 'pending': return 'orange';
            case 'completed': return 'blue';
            case 'cancelled': return 'red';
            default: return 'default';
        }
    };

    const formatUptime = (uptime: string) => {
        return uptime || '0h 0m';
    };

    const formatMemory = (memory: string) => {
        return memory || '0 MB';
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="mb-6">
                <Title level={3} className="!mb-1">Admin Dashboard</Title>
                <Text type="secondary">System overview and recent activities</Text>
            </div>

            {/* Quick Stats */}
            <Row gutter={[16, 16]} className="mb-6">
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Active Users"
                            value={quickStats?.data?.activeUsers || 0}
                            prefix={<UserOutlined />}
                            loading={isQuickStatsLoading}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Pending Users"
                            value={quickStats?.data?.pendingUsers || 0}
                            prefix={<ExclamationCircleOutlined />}
                            loading={isQuickStatsLoading}
                            valueStyle={{ color: quickStats?.data?.pendingUsers > 0 ? '#ff4d4f' : undefined }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Today's Visits"
                            value={quickStats?.data?.todayVisits || 0}
                            prefix={<CalendarOutlined />}
                            loading={isQuickStatsLoading}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Active Sessions"
                            value={quickStats?.data?.activeSessions || 0}
                            prefix={<CheckCircleOutlined />}
                            loading={isQuickStatsLoading}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                {/* Recent Activities */}
                <Col xs={24} lg={14}>
                    <Card title="Recent Activities" className="h-full">
                        {recentActivities?.data?.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <ExclamationCircleOutlined className="text-2xl mb-2" />
                                <div>No recent activities</div>
                            </div>
                        ) : (
                            <List
                                loading={isRecentActivitiesLoading}
                                dataSource={recentActivities?.data || []}
                                renderItem={(item: any) => (
                                    <List.Item className="px-0">
                                        <List.Item.Meta
                                            avatar={<div className="text-blue-500">{getActivityIcon(item.type)}</div>}
                                            title={
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm">{item.message}</span>
                                                    <Tag color={getStatusColor(item.status)}>
                                                        {item.status}
                                                    </Tag>
                                                </div>
                                            }
                                            description={
                                                <Text type="secondary" className="text-xs">
                                                    {new Date(item.timestamp).toLocaleString()}
                                                </Text>
                                            }
                                        />
                                    </List.Item>
                                )}
                            />
                        )}
                    </Card>
                </Col>

                {/* System Health */}
                <Col xs={24} lg={10}>
                    <Card title="System Health" className="h-full">
                        {isSystemHealthLoading ? (
                            <div>Loading...</div>
                        ) : (
                            <div className="space-y-4">
                                {/* Database */}
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <Text strong className="text-sm">Database</Text>
                                        <Badge 
                                            status={systemHealth?.data?.database?.status === 'connected' ? 'success' : 'error'} 
                                            text={systemHealth?.data?.database?.status || 'Unknown'}
                                        />
                                    </div>
                                    <div className="text-xs text-gray-500 space-y-1">
                                        <div>Collections: {systemHealth?.data?.database?.collections || 0}</div>
                                        <div>Storage: {systemHealth?.data?.database?.storageSize || '0 MB'}</div>
                                    </div>
                                </div>

                                {/* Server */}
                                <div>
                                    <Text strong className="text-sm">Server</Text>
                                    <div className="text-xs text-gray-500 space-y-1 mt-1">
                                        <div>Uptime: {formatUptime(systemHealth?.data?.server?.uptime)}</div>
                                        <div>Environment: {systemHealth?.data?.server?.environment || 'Unknown'}</div>
                                        <div>Node: {systemHealth?.data?.server?.nodeVersion || 'Unknown'}</div>
                                    </div>
                                </div>

                                {/* Memory */}
                                <div>
                                    <Text strong className="text-sm">Memory Usage</Text>
                                    <div className="text-xs text-gray-500 space-y-1 mt-1">
                                        <div>Used: {formatMemory(systemHealth?.data?.memory?.used)}</div>
                                        <div>RSS: {formatMemory(systemHealth?.data?.memory?.rss)}</div>
                                    </div>
                                </div>

                                {/* Sessions */}
                                <div>
                                    <Text strong className="text-sm">Sessions</Text>
                                    <div className="text-xs text-gray-500 space-y-1 mt-1">
                                        <div>Total: {systemHealth?.data?.sessions?.total || 0}</div>
                                        <div>Active: {systemHealth?.data?.sessions?.active || 0}</div>
                                        <div>Expired: {systemHealth?.data?.sessions?.expired || 0}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default AdminHome;