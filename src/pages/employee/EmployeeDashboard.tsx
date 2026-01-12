import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Button, Table, Tag, Space, Modal, message, Image } from 'antd';

import { 
    CalendarOutlined, 
    ClockCircleOutlined, 
    CheckCircleOutlined,
    UserOutlined,
    ExclamationCircleOutlined,
    CloseCircleOutlined
} from '@ant-design/icons';

import type { ColumnsType } from 'antd/es/table';
import { useAcceptVisitMutation, useGetEmployeePendingVisitsQuery, useRejectVisitMutation } from '../../services/api';
import RescheduleModal from './sections/RescheduleModal';
import toast from 'react-hot-toast';

const { confirm } = Modal;

interface Visit {
    _id: string;
    visitorId: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        photo: string;
    };
    purpose: string;
    priority: string;
    timeSlot: {
        startTime: string;
        endTime: string;
    };
    estimatedDuration: number;
    status: string;
    description?: string;
    tracking: {
        badgeNumber: string;
    };
}

const EmployeeDashboard: React.FC = () => {
    const { data: pendingData, isLoading, refetch } = useGetEmployeePendingVisitsQuery({});
    const [acceptVisit, { isLoading: isApproving }] = useAcceptVisitMutation();
    const [rejectVisit, { isLoading: isRejecting }] = useRejectVisitMutation();
    
    const [rescheduleModal, setRescheduleModal] = useState<{
        visible: boolean;
        visit: Visit | null;
    }>({ visible: false, visit: null });

    const stats = pendingData?.data;

    const getPriorityColor = (priority: string) => {
        const colors: Record<string, string> = {
            LOW: 'blue',
            MEDIUM: 'orange',
            HIGH: 'red',
            URGENT: 'purple'
        };
        return colors[priority] || 'default';
    };

    const handleApprove = async (visitId: string) => {
        try {
            await acceptVisit({ visitId }).unwrap();
            toast.success('Visit approved successfully');
            refetch();
        } catch (error: any) {
            toast.error(error?.data?.message || 'Failed to approve visit');
        }
    };

    const handleReject = (visitId: string) => {
        confirm({
            title: 'Reject Visit',
            icon: <ExclamationCircleOutlined />,
            content: 'Are you sure you want to reject this visit? This action cannot be undone.',
            okText: 'Yes, Reject',
            okType: 'danger',
            cancelText: 'Cancel',
            onOk: async () => {
                try {
                    await rejectVisit({ visitId }).unwrap();
                    message.success('Visit rejected');
                    refetch();
                } catch (error: any) {
                    message.error(error?.data?.message || 'Failed to reject visit');
                }
            }
        });
    };

    const handleReschedule = (visit: Visit) => {
        setRescheduleModal({ visible: true, visit });
    };

    const columns: ColumnsType<Visit> = [
        {
            title: 'Visitor',
            key: 'visitor',
            width: 200,
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                        {record.visitorId.photo ? (
                           <Image
                           src={`${import.meta.env.VITE_BASE_WITHOUT_ORIGIN}/${record.visitorId.photo}`}
                           alt={`${record.visitorId.firstName} ${record.visitorId.lastName}`}
                           width={100}
                           height={100}
                           style={{ borderRadius: '50%' }}
                       />
                        ) : (
                            <UserOutlined className="text-gray-500" />
                        )}
                    </div>
                    <div>
                        <div className="font-medium text-sm">
                            {record.visitorId.firstName} {record.visitorId.lastName}
                        </div>
                        <div className="text-xs text-gray-500">
                            Badge #{record.tracking.badgeNumber}
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: 'Purpose',
            dataIndex: 'purpose',
            key: 'purpose',
            width: 120,
            render: (purpose) => (
                <Tag color="blue" className="text-xs">
                    {purpose}
                </Tag>
            )
        },
        {
            title: 'Priority',
            dataIndex: 'priority',
            key: 'priority',
            width: 100,
            render: (priority) => (
                <Tag color={getPriorityColor(priority)} className="text-xs">
                    {priority}
                </Tag>
            )
        },
        {
            title: 'Time Slot',
            key: 'timeSlot',
            width: 180,
            render: (_, record) => (
                <div className="text-xs">
                    <div className="flex items-center gap-1">
                        <ClockCircleOutlined className="text-gray-400" />
                        <span>{new Date(record.timeSlot.startTime).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                        })}</span>
                    </div>
                    <div className="text-gray-500 mt-1">
                        {record.estimatedDuration} min duration
                    </div>
                </div>
            )
        },
        {
            title: 'Notes',
            dataIndex: 'description',
            key: 'description',
            ellipsis: true,
            render: (text) => (
                <span className="text-xs text-gray-600">
                    {text || '—'}
                </span>
            )
        },
        {
            title: 'Actions',
            key: 'actions',
            fixed: 'right',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        icon={<CheckCircleOutlined />}
                        onClick={() => handleApprove(record._id)}
                        loading={isApproving}
                    >
                        Accept
                    </Button>
                    <Button
                        size="small"
                        onClick={() => handleReschedule(record)}
                    >
                        Reschedule
                    </Button>
                    <Button
                        danger
                        size="small"
                        icon={<CloseCircleOutlined />}
                        onClick={() => handleReject(record._id)}
                        loading={isRejecting}
                    >
                        Reject
                    </Button>
                </Space>
            )
        }
    ];

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">My Dashboard</h1>
                <p className="text-sm text-gray-600">Manage your visits and appointments</p>
            </div>

            {/* Stats Cards */}
            <Row gutter={16} className="mb-6">
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title={<span className="text-xs">Total Pending</span>}
                            value={stats?.total || 0}
                            prefix={<CalendarOutlined />}
                            valueStyle={{ fontSize: '24px' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title={<span className="text-xs">Awaiting Approval</span>}
                            value={stats?.awaitingApproval || 0}
                            prefix={<ClockCircleOutlined />}
                            valueStyle={{ fontSize: '24px', color: '#faad14' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title={<span className="text-xs">Accepted</span>}
                            value={stats?.accepted || 0}
                            prefix={<CheckCircleOutlined />}
                            valueStyle={{ fontSize: '24px', color: '#52c41a' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Pending Visits Table */}
            <Card 
                title={<span className="text-sm font-semibold">Pending Visits</span>}
                className="shadow-sm"
            >
                <Table
                    columns={columns}
                    dataSource={stats?.visits || []}
                    rowKey="_id"
                    loading={isLoading}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: false,
                        size: 'small'
                    }}
                    size="small"
                    scroll={{ x: 1000 }}
                />
            </Card>

            {/* Reschedule Modal */}
            {rescheduleModal.visit && (
                <RescheduleModal
                    visible={rescheduleModal.visible}
                    visit={rescheduleModal.visit}
                    onClose={() => setRescheduleModal({ visible: false, visit: null })}
                    onSuccess={() => {
                        setRescheduleModal({ visible: false, visit: null });
                        refetch();
                    }}
                />
            )}
        </div>
    );
};

export default EmployeeDashboard;