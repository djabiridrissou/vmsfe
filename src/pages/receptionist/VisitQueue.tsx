import { Tabs } from "antd";
import { Title } from "chart.js";
import { useCheckInVisitorMutation, useCheckOutVisitorMutation, useGetVisitQueueQuery } from "../../services/api";
import { ClockCircleOutlined, CheckCircleOutlined, CloseCircleOutlined, LoginOutlined, LogoutOutlined, CalendarOutlined, StopOutlined } from "@ant-design/icons";
import { VisitTable } from "./sections/VisitTable";


export const getStatusIcon = (status: string) => {
    switch (status) {
        case 'PENDING':
            return <ClockCircleOutlined />;
        case 'ACCEPTED':
            return <CheckCircleOutlined />;
        case 'REJECTED':
            return <CloseCircleOutlined />;
        case 'CHECKED_IN':
            return <LoginOutlined />;
        case 'CHECKED_OUT':
            return <LogoutOutlined />;
        case 'RESCHEDULED':
            return <CalendarOutlined />;
        case 'NO_SHOW':
            return <StopOutlined />;
        default:
            return null;
    }
};

const VisitQueuePage: React.FC = () => {
    const { data: queueData, refetch } = useGetVisitQueueQuery({});
    const [checkInVisitor] = useCheckInVisitorMutation();
    const [checkOutVisitor] = useCheckOutVisitorMutation();

    const visits = queueData?.data?.queue || [];

    const handleCheckIn = async (visitId: string) => {
        try {
            await checkInVisitor({
                visitId,
                escortedBy: 'Reception Staff'
            });
            refetch();
        } catch (error) {
            // Handle error
        }
    };

    const handleCheckOut = async (visitId: string) => {
        try {
            await checkOutVisitor({
                visitId,
                notes: 'Visit completed'
            });
            refetch();
        } catch (error) {
            // Handle error
        }
    };

    return (
        <div className="p-6">
            <span className="text-2xl font-semibold mb-4">Visit Queue Management</span>

            {/* Filtres par statut */}
            <Tabs
                items={[
                    {
                        key: 'all',
                        label: 'All Visits',
                        children: <VisitTable visits={visits} onCheckIn={handleCheckIn} onCheckOut={handleCheckOut} />
                    },
                    {
                        key: 'pending',
                        label: 'Pending',
                        children: <VisitTable visits={visits.filter((v: any) => v.status === 'PENDING')} />
                    },
                    {
                        key: 'approved',
                        label: 'Approved',
                        children: <VisitTable visits={visits.filter((v: any) => v.status === 'ACCEPTED')} />
                    },
                    {
                        key: 'active',
                        label: 'Checked In',
                        children: <VisitTable visits={visits.filter((v: any) => v.status === 'CHECKED_IN')} />
                    }
                ]}
            />
        </div>
    );
};

export default VisitQueuePage;