import React, { useState, useCallback } from 'react';
import {
    Table,
    Input,
    Button,
    Space,
    Tag,
    Card,
    Row,
    Col,
    Select,
    Typography,
    Dropdown,
    message,
    Popconfirm,
    Badge
} from 'antd';
import {
    SearchOutlined,
    PlusOutlined,
    FilterOutlined,
    EditOutlined,
    DeleteOutlined,
    EyeOutlined,
    MoreOutlined,
    CheckCircleOutlined,
    StopOutlined,
    TeamOutlined,
    EnvironmentOutlined,
    PhoneOutlined,
    MailOutlined
} from '@ant-design/icons';
import type { ColumnsType, TableProps } from 'antd/es/table';
import { useGetCompaniesQuery, useToggleCompanyStatusMutation, useDeleteCompanyMutation } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { CompanyFilters, Company } from '../../utils/typeDef';
import NewCompany from './sections/NewCompany';


const { Title, Text } = Typography;
const { Option } = Select;

const AdminCompanies: React.FC = () => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState<CompanyFilters>({
        page: 1,
        limit: 10
    });

    const [searchValue, setSearchValue] = useState('');
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);

    // API hooks
    const { data: response, isLoading, refetch } = useGetCompaniesQuery(filters);
    const [toggleCompanyStatus] = useToggleCompanyStatusMutation();
    const [deleteCompany] = useDeleteCompanyMutation();

    const companies = response?.data?.companies || [];
    const pagination = response?.data?.pagination || { page: 1, limit: 10, total: 0, pages: 1 };

    const handleSearch = useCallback((value: string) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            search: value.trim() || undefined
        }));
    }, []);

    const handleStatusFilter = useCallback((status: string) => {
        setFilters(prev => ({
            ...prev,
            page: 1,
            status: status === 'all' ? undefined : status
        }));
    }, []);

    const handleTableChange: TableProps<Company>['onChange'] = (paginationConfig) => {
        setFilters(prev => ({
            ...prev,
            page: paginationConfig.current || 1,
            limit: paginationConfig.pageSize || 10
        }));
    };

    const handleToggleStatus = async (companyId: string, currentStatus: boolean) => {
        try {
            const result = await toggleCompanyStatus(companyId);

            if ('error' in result) {
                const error = result.error as any;
                message.error(error?.data?.message || 'Error updating status');
                return;
            }

            message.success(`Company successfully ${currentStatus ? 'deactivated' : 'activated'}`);
            refetch();
        } catch {
            message.error('Error while updating status');
        }
    };

    const handleDelete = async (companyId: string) => {
        try {
            const result = await deleteCompany(companyId);

            if ('error' in result) {
                const error = result.error as any;
                message.error(error?.data?.message || 'Error deleting company');
                return;
            }

            message.success('Company deleted successfully');
            refetch();
        } catch {
            message.error('Error while deleting company');
        }
    };

    const getActionMenu: any = (record: Company) => ({
        items: [
            {
                key: 'view',
                label: 'View details',
                icon: <EyeOutlined />,
                onClick: () => navigate(`/admin/companies/${record._id}`)
            },
            {
                key: 'edit',
                label: 'Edit',
                icon: <EditOutlined />,
                onClick: () => navigate(`/admin/companies/${record._id}/edit`)
            },
            {
                key: 'toggle',
                label: record.isActive ? 'Deactivate' : 'Activate',
                icon: record.isActive ? <StopOutlined /> : <CheckCircleOutlined />,
                onClick: () => handleToggleStatus(record._id, record.isActive)
            },
            {
                type: 'divider'
            },
            {
                key: 'delete',
                label: 'Delete',
                icon: <DeleteOutlined />,
                danger: true,
                onClick: () => handleDelete(record._id)
            }
        ]
    });

    const columns: ColumnsType<Company> = [
        {
            title: 'Company',
            dataIndex: 'name',
            key: 'name',
            width: 250,
            fixed: 'left',
            render: (text: string, record: Company) => (
                <div>
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <TeamOutlined className="text-blue-600" />
                        </div>
                        <div>
                            <Text strong className="text-gray-900">{text}</Text>
                            <br />
                            <Text type="secondary" className="text-xs">
                                ID: {record._id.slice(-8)}
                            </Text>
                        </div>
                    </div>
                </div>
            ),
            sorter: true
        },
        {
            title: 'Contact',
            key: 'contact',
            width: 200,
            render: (_, record: Company) => (
                <div className="space-y-1">
                    {record.email && (
                        <div className="flex items-center space-x-1 text-xs">
                            <MailOutlined className="text-gray-400" />
                            <Text className="text-gray-600">{record.email}</Text>
                        </div>
                    )}
                    {record.phone && (
                        <div className="flex items-center space-x-1 text-xs">
                            <PhoneOutlined className="text-gray-400" />
                            <Text className="text-gray-600">{record.phone}</Text>
                        </div>
                    )}
                </div>
            )
        },
        {
            title: 'Address',
            dataIndex: 'address',
            key: 'address',
            width: 200,
            render: (text: string) => (
                <div className="flex items-start space-x-1">
                    <EnvironmentOutlined className="text-gray-400 mt-0.5" />
                    <Text className="text-gray-600 text-xs leading-relaxed">{text}</Text>
                </div>
            ),
            ellipsis: true
        },
        {
            title: 'Users',
            key: 'users',
            width: 120,
            render: (_, record: Company) => (
                <div className="text-center">
                    <div className="text-lg font-semibold text-blue-600">
                        {record.stats?.totalUsers || 0}
                    </div>
                    <div className="text-xs text-gray-500">
                        {record.stats?.employees || 0} emp. • {record.stats?.receptionists || 0} rec.
                    </div>
                    {(record.stats?.pendingApprovals || 0) > 0 && (
                        <Badge
                            count={record.stats?.pendingApprovals}
                            size="small"
                            style={{ backgroundColor: '#faad14' }}
                        />
                    )}
                </div>
            ),
            sorter: true
        },
        {
            title: 'Status',
            dataIndex: 'isActive',
            key: 'status',
            width: 100,
            render: (isActive: boolean) => (
                <Tag
                    color={isActive ? 'green' : 'red'}
                    icon={isActive ? <CheckCircleOutlined /> : <StopOutlined />}
                >
                    {isActive ? 'Active' : 'Inactive'}
                </Tag>
            ),
            filters: [
                { text: 'Active', value: 'active' },
                { text: 'Inactive', value: 'inactive' }
            ]
        },
        {
            title: 'Created At',
            dataIndex: 'createdAt',
            key: 'createdAt',
            width: 120,
            render: (date: string) => (
                <Text className="text-xs text-gray-600">
                    {new Date(date).toLocaleDateString('en-US')}
                </Text>
            ),
            sorter: true
        },
        {
            title: 'Actions',
            key: 'actions',
            width: 80,
            fixed: 'right',
            render: (_, record: Company) => (
                <Dropdown menu={getActionMenu(record)} trigger={['click']}>
                    <Button
                        type="text"
                        icon={<MoreOutlined />}
                        className="border-0"
                    />
                </Dropdown>
            )
        }
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: setSelectedRowKeys,
        getCheckboxProps: (record: Company) => ({
            name: record.name,
        }),
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <Title level={4} className="!mb-2">Company Management</Title>
                            <Text type="secondary">
                                Manage companies, view stats and perform actions
                            </Text>
                        </div>
                        <button
                            onClick={() => setIsCreateModalVisible(true)}
                            className="bg-black hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 cursor-pointer"
                        >
                           <span><PlusOutlined /></span> <span className='font-semibold'>New Company</span>
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <Card className="mb-6 shadow-sm">
                    <Row gutter={[16, 16]} align="middle">
                        <Col xs={24} sm={12} md={8} lg={6}>
                            <Input
                                placeholder="Search by name or email..."
                                prefix={<SearchOutlined />}
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                onPressEnter={() => handleSearch(searchValue)}
                                allowClear
                            />
                        </Col>
                        <Col xs={24} sm={12} md={6} lg={4}>
                            <Select
                                placeholder="Status"
                                style={{ width: '100%' }}
                                onChange={handleStatusFilter}
                                allowClear
                            >
                                <Option value="all">All</Option>
                                <Option value="active">Active</Option>
                                <Option value="inactive">Inactive</Option>
                            </Select>
                        </Col>
                        <Col xs={24} sm={12} md={4} lg={8}>
                            <Space>
                                <Button
                                    icon={<SearchOutlined />}
                                    onClick={() => handleSearch(searchValue)}
                                >
                                    Search
                                </Button>
                                <Button
                                    icon={<FilterOutlined />}
                                    onClick={() => {
                                        setFilters({ page: 1, limit: 10 });
                                        setSearchValue('');
                                    }}
                                >
                                    Reset
                                </Button>
                            </Space>
                        </Col>
                    </Row>
                </Card>

                {/* Quick Stats */}
                <Row gutter={16} className="mb-6">
                    <Col xs={12} sm={6}>
                        <Card className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{pagination.total}</div>
                            <div className="text-gray-600">Total</div>
                        </Card>
                    </Col>
                    <Col xs={12} sm={6}>
                        <Card className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                                {companies.filter((c: any) => c.isActive).length}
                            </div>
                            <div className="text-gray-600">Active</div>
                        </Card>
                    </Col>
                    <Col xs={12} sm={6}>
                        <Card className="text-center">
                            <div className="text-2xl font-bold text-red-600">
                                {companies.filter((c: any) => !c.isActive).length}
                            </div>
                            <div className="text-gray-600">Inactive</div>
                        </Card>
                    </Col>
                    <Col xs={12} sm={6}>
                        <Card className="text-center">
                            <div className="text-2xl font-bold text-orange-600">
                                {companies.reduce((acc: any, c: any) => acc + (c.stats?.pendingApprovals || 0), 0)}
                            </div>
                            <div className="text-gray-600">Pending</div>
                        </Card>
                    </Col>
                </Row>

                {/* Bulk Actions */}
                {selectedRowKeys.length > 0 && (
                    <Card className="mb-4 bg-blue-50 border-blue-200">
                        <div className="flex justify-between items-center">
                            <Text>
                                <strong>{selectedRowKeys.length}</strong> company(ies) selected
                            </Text>
                            <Space>
                                <Button size="small">Activate</Button>
                                <Button size="small">Deactivate</Button>
                                <Popconfirm title="Delete selected companies?">
                                    <Button size="small" danger>Delete</Button>
                                </Popconfirm>
                            </Space>
                        </div>
                    </Card>
                )}

                {/* Table */}
                <Card className="shadow-sm">
                    <Table
                        columns={columns}
                        dataSource={companies}
                        rowKey="_id"
                        rowSelection={rowSelection}
                        loading={isLoading}
                        scroll={{ x: 1200 }}
                        pagination={{
                            current: pagination.page,
                            pageSize: pagination.limit,
                            total: pagination.total,
                            showSizeChanger: true,
                            showQuickJumper: true,
                            showTotal: (total, range) =>
                                `${range[0]}-${range[1]} of ${total} companies`,
                            pageSizeOptions: ['10', '20', '50', '100']
                        }}
                        onChange={handleTableChange}
                        size="middle"
                        className="company-table"
                    />
                </Card>

                {/* Modal séparé */}
                <NewCompany
                    isVisible={isCreateModalVisible}
                    onClose={() => setIsCreateModalVisible(false)}
                    onSuccess={() => refetch()}
                />

            </div>

            <style>{`
                .company-table .ant-table-thead > tr > th {
                    background-color: #fafafa;
                    font-weight: 200;
                }
                .company-table .ant-table-tbody > tr:hover > td {
                    background-color: #f8faff !important;
                }
            `}</style>
        </div>
    );
};

export default AdminCompanies;