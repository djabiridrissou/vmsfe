import { UserOutlined, MailOutlined, BankOutlined, SearchOutlined } from '@ant-design/icons';
import { Avatar, Tag, Card, Row, Col, Input, Select, Space, Button, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import React, { useState, useCallback } from 'react';
import { useGetUsersQuery } from '../../../services/api';
import { User, UserFilters } from '../../../utils/typeDef';
const { Option } = Select;

export const AllUsersTab: React.FC = () => {
    const [filters, setFilters] = useState<UserFilters>({
        page: 1,
        limit: 10,
        isActive: 'true'
    });
    const [searchValue, setSearchValue] = useState('');

    const { data: response, isLoading } = useGetUsersQuery(filters);
    const users = response?.data?.users || [];
    const pagination = response?.data?.pagination || { page: 1, limit: 15, total: 0 };

    const handleSearch = useCallback((value: string) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            search: value.trim() || undefined
        }));
    }, []);

    const handleFilterChange = useCallback((key: string, value: any) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            [key]: value === 'all' ? undefined : value
        }));
    }, []);

    const columns: ColumnsType<any> = [
        {
            title: 'User',
            key: 'user',
            width: 250,
            render: (_, record) => (
                <div className="flex items-center space-x-3">
                    <Avatar size={36} icon={<UserOutlined />} className="bg-blue-100" />
                    <div>
                        <span className="text-sm font-bold">
                            {record.profileId?.firstName || 'N/A'} {record.profileId?.lastName || ''}
                        </span>
                        <div className="flex items-center space-x-1 mt-1">
                            <MailOutlined className="text-gray-400 text-xs" />
                            <span className="text-xs text-gray-600">{record.email}</span>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: 'Role & Company',
            key: 'role',
            width: 180,
            render: (_, record) => (
                <div className="space-y-1">
                    <Tag color={record.role.name === 'SYSTEM_ADMIN' ? 'red' :
                        record.role.name === 'EMPLOYEE' ? 'blue' : 'green'}>
                        {record.role.replace('_', ' ')}
                    </Tag>
                    {record.companyId && (
                        <div className="flex items-center space-x-1">
                            <BankOutlined className="text-gray-400 text-xs" />
                            <span className="text-xs text-gray-600">{record.companyId.name}</span>
                        </div>
                    )}
                </div>
            )
        },
        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'status',
            width: 100,
            render: (isActive: boolean) => (
                <Tag color={isActive ? 'green' : 'orange'}>
                    {isActive ? 'Active' : 'Pending'}
                </Tag>
            )
        },
        {
            title: 'Last Login',
            dataIndex: 'lastLogin',
            key: 'lastLogin',
            width: 120,
            render: (date: string) => (
                <span className="text-xs text-gray-600">
                    {date ? new Date(date).toLocaleDateString() : 'Never'}
                </span>
            )
        },
        {
            title: 'Joined',
            dataIndex: 'createdAt',
            key: 'createdAt',
            width: 120,
            render: (date: string) => (
                <span className="text-xs text-gray-600">
                    {new Date(date).toLocaleDateString()}
                </span>
            )
        }
    ];

    return (
        <div className="space-y-4">
            {/* Filters */}
            <Card size="small" className="border-gray-200">
                <Row gutter={16} align="middle">
                    <Col span={8}>
                        <Input
                            size="small"
                            placeholder="Search users..."
                            prefix={<SearchOutlined />}
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            onPressEnter={() => handleSearch(searchValue)}
                        />
                    </Col>
                    <Col span={4}>
                        <Select
                            size="small"
                            placeholder="Role"
                            style={{ width: '100%' }}
                            onChange={(value) => handleFilterChange('role', value)}
                            allowClear
                        >
                            <Option value="all">All</Option>
                            <Option value="SYSTEM_ADMIN">Admin</Option>
                            <Option value="EMPLOYEE">Employee</Option>
                            <Option value="RECEPTIONIST">Receptionist</Option>
                        </Select>
                    </Col>
                    <Col span={4}>
                        <Select
                            size="small"
                            placeholder="Status"
                            style={{ width: '100%' }}
                            onChange={(value) => handleFilterChange('status', value)}
                            allowClear
                        >
                            <Option value="all">All</Option>
                            <Option value="active">Active</Option>
                            <Option value="pending">Pending</Option>
                        </Select>
                    </Col>
                    <Col span={8}>
                        <div className="flex justify-end">
                            <Space size="small">
                                <Button
                                    size="small"
                                    icon={<SearchOutlined />}
                                    onClick={() => handleSearch(searchValue)}
                                >
                                    Search
                                </Button>
                                <Button
                                    size="small"
                                    onClick={() => {
                                        setFilters({ page: 1, limit: 15 });
                                        setSearchValue('');
                                    }}
                                >
                                    Reset
                                </Button>
                            </Space>
                        </div>
                    </Col>
                </Row>
            </Card>

            {/* Stats */}
            <Row gutter={12}>
                <Col span={6}>
                    <Card size="small" className="text-center border-gray-200">
                        <div className="text-lg font-semibold text-blue-600">{pagination.total}</div>
                        <div className="text-xs text-gray-600">Total Users</div>
                    </Card>
                </Col>
                <Col span={6}>
                    <Card size="small" className="text-center border-gray-200">
                        <div className="text-lg font-semibold text-green-600">
                            {users.filter((u: User) => u.isActive).length}
                        </div>
                        <div className="text-xs text-gray-600">Active</div>
                    </Card>
                </Col>
                <Col span={6}>
                    <Card size="small" className="text-center border-gray-200">
                        <div className="text-lg font-semibold text-orange-600">
                            {users.filter((u: User) => !u.isActive).length}
                        </div>
                        <div className="text-xs text-gray-600">Pending</div>
                    </Card>
                </Col>
                <Col span={6}>
                    <Card size="small" className="text-center border-gray-200">
                        <div className="text-lg font-semibold text-purple-600">
                            {users.filter((u: User) => u.role === 'EMPLOYEE').length}
                        </div>
                        <div className="text-xs text-gray-600">Employees</div>
                    </Card>
                </Col>
            </Row>

            {/* Table */}
            <Card size="small" className="border-gray-200">
                <Table
                    columns={columns}
                    dataSource={users}
                    rowKey="_id"
                    loading={isLoading}
                    size="small"
                    pagination={{
                        current: pagination.page,
                        pageSize: pagination.limit,
                        total: pagination.total,
                        size: 'small',
                        showSizeChanger: true,
                        showQuickJumper: true,
                        showTotal: (total, range) =>
                            `${range[0]}-${range[1]} of ${total} users`,
                        pageSizeOptions: ['15', '30', '50']
                    }}
                    onChange={(paginationConfig) => {
                        setFilters(prev => ({
                            ...prev,
                            page: paginationConfig.current || 1,
                            limit: paginationConfig.pageSize || 15
                        }));
                    }}
                />
            </Card>
        </div>
    );
};