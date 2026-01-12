import React from 'react';
import { Table, Button, Tag, Badge, Typography, Space, Avatar } from 'antd';
import { 
    UserOutlined, 
    ClockCircleOutlined, 
    CheckCircleOutlined,
    LoginOutlined,
    LogoutOutlined,
    CloseCircleOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { getPriorityColor, getStatusColor, VisitTableProps } from '../../../utils/typeDef';
import { getStatusIcon } from '../VisitQueue';

const { Text } = Typography;

export const AcceptedVisitTable: React.FC<VisitTableProps> = ({
    visits,
    onCheckIn,
    onCheckOut,
    loading = false,
    showActions = true
}) => {

    const columns: ColumnsType<any> = [
        {
            title: 'Visitor',
            key: 'visitor',
          
            render: (_, record) => {
                const visitor = record.visitor || record.walkInData;
                return (
                    <div className="flex items-center space-x-2">
                        <Avatar 
                            size={32} 
                            icon={<UserOutlined />}
                            src={visitor?.photo}
                            className="bg-blue-100"
                        />
                        <div>
                            <Text strong className="text-sm">
                                {visitor?.firstName} {visitor?.lastName}
                            </Text>
                            <br />
                            <Text className="text-xs text-gray-500">
                                {visitor?.company || 'Walk-in'}
                            </Text>
                        </div>
                    </div>
                );
            }
        },
        {
            title: 'Employee',
            key: 'employee',
          
            render: (_, record) => (
                <div>
                    <Text strong className="text-sm">
                        {record.employee?.firstName} {record.employee?.lastName}
                    </Text>
                    <br />
                    <Text className="text-xs text-gray-500">
                        {record.employee?.department}
                    </Text>
                </div>
            )
        },
        {
            title: 'Purpose',
            key: 'purpose',
            
            render: (_, record) => (
                <div>
                    <Text className="text-sm">{record.purpose}</Text>
                    {record.visitPurpose && (
                        <>
                            <br />
                            <Tag color="blue">
                                {record.visitPurpose}
                            </Tag>
                        </>
                    )}
                </div>
            )
        },
        {
            title: 'Priority',
            dataIndex: 'priority',
            key: 'priority',
           
            render: (priority: string) => (
                <Tag color={getPriorityColor(priority)}>
                    {priority}
                </Tag>
            )
        },
        {
            title: 'Queue',
            key: 'queue',
          
            render: (_, record) => (
                <div className="text-center">
                    {record.queuePosition && (
                        <Badge 
                            count={record.queuePosition} 
                            style={{ backgroundColor: '#faad14' }}
                        />
                    )}
                    {record.badgeNumber && (
                        <div className="text-xs text-gray-500 mt-1">
                            {record.badgeNumber}
                        </div>
                    )}
                </div>
            )
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        icon={<CheckCircleOutlined />}
                        onClick={() => {}}
                    >
                        Check In
                    </Button>
                    <Button
                        danger
                        size="small"
                        icon={<CloseCircleOutlined />}
                        onClick={() => {}}
                    >
                        Remove
                    </Button>
                </Space>
            )
        }
    ];

    // Ajouter colonne actions si nécessaire
    if (showActions && (onCheckIn || onCheckOut)) {
        columns.push({
            title: 'Actions',
            key: 'actions',
            width: 120,
            fixed: 'right',
            render: (_, record) => (
                <Space size="small">
                    {record.status === 'ACCEPTED' && onCheckIn && (
                        <Button
                            size="small"
                            type="primary"
                            icon={<LoginOutlined />}
                            onClick={() => onCheckIn(record.visitId)}
                            className="bg-green-600 hover:bg-green-700"
                        >
                            Check In
                        </Button>
                    )}
                    {record.status === 'CHECKED_IN' && onCheckOut && (
                        <Button
                            size="small"
                            icon={<LogoutOutlined />}
                            onClick={() => onCheckOut(record.visitId)}
                        >
                            Check Out
                        </Button>
                    )}
                    {record.status === 'PENDING' && (
                        <Text className="text-xs text-orange-600">
                            Awaiting approval
                        </Text>
                    )}
                </Space>
            )
        });
    }

    return (
        <Table
            columns={columns}
            dataSource={visits}
            rowKey="visitId"
            loading={loading}
            size="small"
            scroll={{ x: 800 }}
            pagination={{
                size: 'small',
                showSizeChanger: false,
                showQuickJumper: true,
                showTotal: (total, range) => 
                    `${range[0]}-${range[1]} of ${total} visits`
            }}
            rowClassName={(record) => {
                if (record.priority === 'URGENT') return 'bg-red-50';
                if (record.priority === 'HIGH') return 'bg-orange-50';
                if (record.status === 'CHECKED_IN') return 'bg-green-50';
                return '';
            }}
        />
    );
};
