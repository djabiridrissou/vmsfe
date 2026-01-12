import React, { useEffect } from 'react';
import { Tabs } from 'antd';
import { TeamOutlined, LoginOutlined, LogoutOutlined } from '@ant-design/icons';
import QueueTab from './sections/QueueTab';
import { useCheckInVisitorMutation, useCheckOutVisitorMutation, useGetVisitQueueQuery, useVisitNextInQueueQuery } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import CheckOutTab from './sections/CheckOutTab';
import { AcceptedVisitTable } from './sections/AcceptedVisitTable';
import { CheckedInVisitTable } from './sections/CheckedInVisitTable';

const ReceptionistDashboard: React.FC = () => {
    const { data: queueData, refetch: queueRefetch } = useGetVisitQueueQuery({});
    const [checkInVisitor] = useCheckInVisitorMutation();
    const [checkOutVisitor] = useCheckOutVisitorMutation();
    const navigate = useNavigate();
    const companyId = localStorage.getItem("companyId") as unknown as string;

    if (!companyId || companyId === 'undefined' || companyId === '') {
        navigate("/login", { replace: true });
    }

    const { data: nextVisitorData, isLoading, refetch } = useVisitNextInQueueQuery({ companyId });
    const [assignVisitor, { isLoading: isAssigning }] = useCheckOutVisitorMutation();
    const visits = queueData?.data?.queue || [];
    useEffect(() => {
        const interval = setInterval(() => {
            refetch();
        }, 30000);
        return () => clearInterval(interval);
    }, [refetch]);

    const handleAssign = async (formData: any) => {
        if (!nextVisitorData?.data?.visit?._id) return;

        try {
            await assignVisitor({
                visitId: nextVisitorData.data.visit._id,
                ...formData
            }).unwrap();
            refetch();
        } catch (error) {
            console.error('Assignment error:', error);
        }
    };

    const handleCheckIn = async (formData: any) => {
        try {
            // Logique pour le check-in
            console.log('Check-in data:', formData);
            // Appeler l'API de check-in ici
            refetch();
        } catch (error) {
            console.error('Check-in error:', error);
        }
    };

    const handleCheckOut = async (formData: any) => {
        try {
            // Logique pour le check-out
            console.log('Check-out data:', formData);
            // Appeler l'API de check-out ici
            refetch();
        } catch (error) {
            console.error('Check-out error:', error);
        }
    };

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Front Desk Dashboard</h1>
                <p className="text-gray-600">Manage visitors</p>
            </div>

            <Tabs defaultActiveKey="queue">
                <Tabs.TabPane
                    tab={<><TeamOutlined /> Queue</>}
                    key="queue"
                >
                    <QueueTab
                        nextVisitorData={nextVisitorData}
                        isLoading={isLoading}
                        isAssigning={isAssigning}
                        onRefresh={refetch}
                        onAssign={handleAssign}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane
                    tab={<><LoginOutlined /> Check-in</>}
                    key="checkin"
                >
                    <AcceptedVisitTable visits={visits.filter((v: any) => v.status === 'ACCEPTED')} />
                </Tabs.TabPane>

                <Tabs.TabPane
                    tab={<><LogoutOutlined /> Check-out</>}
                    key="checkout"
                >
                   <CheckedInVisitTable visits={visits.filter((v: any) => v.status === 'CHECKED_IN')} />
                </Tabs.TabPane>
            </Tabs>
        </div>
    );
};

export default ReceptionistDashboard;