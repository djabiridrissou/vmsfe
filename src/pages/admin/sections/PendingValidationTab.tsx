import React, { useCallback, useState } from 'react';
import {
    Table,
    Button,
    Space,
    Tag,
    Card,
    Avatar,
    Typography,
    Popconfirm,
    message,
    Select,
    Input,
    Row,
    Col,
    Badge
} from 'antd';
import {
    CheckOutlined,
    CloseOutlined,
    SearchOutlined,
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    BankOutlined,
    ClockCircleOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useGetPendingUsersQuery, useApproveUserMutation, useRejectUserMutation, useBulkApproveUsersMutation } from '../../../services/api';
import { UserFilters } from '../../../utils/typeDef';


const { Text } = Typography;
const { Option } = Select;



export const PendingValidationTab: React.FC = () => {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [filters, setFilters] = useState({ role: undefined, companyId: undefined, search: '' });

    const { data: response, isLoading, refetch } = useGetPendingUsersQuery({});
    const [approveUser] = useApproveUserMutation();
    const [rejectUser] = useRejectUserMutation();
    const [bulkApproveUsers] = useBulkApproveUsersMutation();

    const pendingUsers = response?.data || [];

    const handleApprove = async (userId: string) => {
        try {
            await approveUser({ userId });
            message.success('User approved successfully');
            refetch();
        } catch {
            message.error('Failed to approve user');
        }
    };

    const handleReject = async (userId: string) => {
        try {
            await rejectUser({ userId, reason: 'Rejected by admin' });
            message.success('User rejected successfully');
            refetch();
        } catch {
            message.error('Failed to reject user');
        }
    };

    const handleBulkApprove = async () => {
        try {
            await bulkApproveUsers({ userIds: selectedRowKeys });
            message.success(`${selectedRowKeys.length} users approved successfully`);
            setSelectedRowKeys([]);
            refetch();
        } catch {
            message.error('Failed to approve users');
        }
    };

    const getRoleBadge = (role: string) => {
        const config = {
            EMPLOYEE: { color: 'blue', text: 'Employee' },
            RECEPTIONIST: { color: 'green', text: 'Receptionist' }
        };
        const { color, text } = config[role as keyof typeof config] || { color: 'default', text: role };
        return <Tag color={color}>{text}</Tag>;
    };

    const columns: ColumnsType<any> = [
        {
            title: 'User',
            key: 'user',
            width: 250,

            render: (_, record) => (
                <div className="flex items-center space-x-3">
                    <Avatar size={40} icon={<UserOutlined />} className="bg-gray-200" />
                    <div>
                        <Text strong className="text-sm">
                            {record.profile.firstName} {record.profile.lastName}
                        </Text>
                        <div className="flex items-center space-x-1 mt-1">
                            <MailOutlined className="text-gray-400 text-xs" />
                            <Text className="text-xs text-gray-600">{record.user.email}</Text>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: 'Role & Company',
            key: 'role',
            width: 200,
            render: (_, record) => (
                <div className="space-y-1">
                    {getRoleBadge(record.user.role)}
                    <div className="flex items-center space-x-1">
                        <BankOutlined className="text-gray-400 text-xs" />
                        <Text className="text-xs text-gray-600">{record.user.companyId.name}</Text>
                    </div>
                </div>
            )
        },
        {
            title: 'Details',
            key: 'details',
            width: 200,
            render: (_, record) => (
                <div className="space-y-1">
                    {record.profile.phone && (
                        <div className="flex items-center space-x-1">
                            <PhoneOutlined className="text-gray-400 text-xs" />
                            <Text className="text-xs text-gray-600">{record.profile.phone}</Text>
                        </div>
                    )}
                    {record.profile.department && (
                        <Text className="text-xs text-gray-600">
                            {record.profile.department} • {record.profile.position}
                        </Text>
                    )}
                </div>
            )
        },
        {
            title: 'Submitted',
            dataIndex: ['user', 'createdAt'],
            key: 'createdAt',
            width: 120,
            render: (date: string) => (
                <div className="flex items-center space-x-1">
                    <ClockCircleOutlined className="text-gray-400 text-xs" />
                    <Text className="text-xs text-gray-600">
                        {new Date(date).toLocaleDateString()}
                    </Text>
                </div>
            )
        },
        {
            title: 'Actions',
            key: 'actions',
            width: 120,
            render: (_, record) => (
                <Space size="small">
                    <Button
                        size="small"
                        type="primary"
                        icon={<CheckOutlined />}
                        onClick={() => handleApprove(record.user._id)}
                        className="bg-green-600 hover:bg-green-700 border-green-600"
                    >
                        Approve
                    </Button>
                    <Popconfirm
                        title="Reject this user?"
                        onConfirm={() => handleReject(record.user._id)}
                    >
                        <Button
                            size="small"
                            danger
                            icon={<CloseOutlined />}
                        >
                            Reject
                        </Button>
                    </Popconfirm>
                </Space>
            )
        }
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: setSelectedRowKeys,
    };

    return (
        <div className="space-y-4">
            {/* Filters */}
            <Card size="small" className="border-gray-200">
                <Row gutter={16} align="middle">
                    <Col span={8}>
                        <Input
                            size="small"
                            placeholder="Search by name or email..."
                            prefix={<SearchOutlined />}
                            value={filters.search}
                            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                        />
                    </Col>
                    <Col span={6}>
                        <Select
                            size="small"
                            placeholder="Role"
                            style={{ width: '100%' }}
                            onChange={(value) => setFilters(prev => ({ ...prev, role: value }))}
                            allowClear
                        >
                            <Option value="EMPLOYEE">Employee</Option>
                            <Option value="RECEPTIONIST">Receptionist</Option>
                        </Select>
                    </Col>
                    <Col span={10}>
                        <div className="flex justify-between items-center">
                            <Badge count={pendingUsers.length} className="mr-2">
                                <Text className="text-sm text-gray-600">Pending approvals</Text>
                            </Badge>
                            {selectedRowKeys.length > 0 && (
                                <Popconfirm
                                    title={`Approve ${selectedRowKeys.length} selected users?`}
                                    onConfirm={handleBulkApprove}
                                >
                                    <Button
                                        size="small"
                                        type="primary"
                                        className="bg-green-600 hover:bg-green-700"
                                    >
                                        Approve Selected ({selectedRowKeys.length})
                                    </Button>
                                </Popconfirm>
                            )}
                        </div>
                    </Col>
                </Row>
            </Card>

            {/* Table */}
            <Card size="small" className="border-gray-200">
                <Table
                    columns={columns}
                    dataSource={pendingUsers}
                    rowKey={(record) => record.user._id}
                    rowSelection={rowSelection}
                    loading={isLoading}
                    size="small"
                    pagination={{
                        size: 'small',
                        showSizeChanger: false,
                        showQuickJumper: true,
                        showTotal: (total) => `${total} pending users`
                    }}
                />
            </Card>
        </div>
    );
};
