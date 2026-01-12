import React from 'react';
import { Tabs, Typography, Space } from 'antd';
import { TeamOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useGetPendingUsersQuery } from '../../services/api';
import { AllUsersTab } from './sections/AllUsersTab';
import { PendingValidationTab } from './sections/PendingValidationTab';


const { Title, Text } = Typography;

const AdminUsers: React.FC = () => {
    const { data: pendingResponse } = useGetPendingUsersQuery({});
    const pendingCount = pendingResponse?.data?.length || 0;

    const tabItems = [
        {
            key: 'pending',
            label: (
                <Space size="small">
                    <ClockCircleOutlined />
                    <span>Pending Validation</span>
                    {pendingCount > 0 && (
                        <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full ml-1">
                            {pendingCount}
                        </span>
                    )}
                </Space>
            ),
            children: <PendingValidationTab />
        },
        {
            key: 'all',
            label: (
                <Space size="small">
                    <TeamOutlined />
                    <span>Validated</span>
                </Space>
            ),
            children: <AllUsersTab />
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <Title level={4} className="!mb-1">User Management</Title>
                    <Text type="secondary" className="text-sm">
                        Manage user registrations and account validation
                    </Text>
                </div>

                {/* Tabs */}
                <Tabs
                    items={tabItems}
                    size="small"
                    className="bg-white rounded-lg shadow-sm border border-gray-200"
                    tabBarStyle={{
                        margin: 0,
                        paddingLeft: 24,
                        paddingRight: 24,
                        borderBottom: '1px solid #f0f0f0'
                    }}
                />
            </div>

            <style>{`
                .ant-tabs-tab {
                    font-size: 13px !important;
                    padding: 8px 16px !important;
                }
                .ant-tabs-content-holder {
                    padding: 20px 24px;
                }
                .ant-table-tbody > tr > td {
                    padding: 8px 12px !important;
                    font-size: 12px !important;
                }
                .ant-table-thead > tr > th {
                    padding: 8px 12px !important;
                    font-size: 12px !important;
                    font-weight: 500;
                    background-color: #fafafa;
                }
                .ant-card-body {
                    padding: 16px !important;
                }
                .ant-card-small > .ant-card-body {
                    padding: 12px !important;
                }
            `}</style>
        </div>
    );
};

export default AdminUsers;