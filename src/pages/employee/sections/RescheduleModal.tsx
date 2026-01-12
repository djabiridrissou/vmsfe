import React, { useState } from 'react';
import { Modal, DatePicker, TimePicker, InputNumber, Button, message } from 'antd';
import dayjs from 'dayjs';
import { useRescheduleVisitMutation } from '../../../services/api';

interface RescheduleModalProps {
    visible: boolean;
    visit: any;
    onClose: () => void;
    onSuccess: () => void;
}

const RescheduleModal: React.FC<RescheduleModalProps> = ({
    visible,
    visit,
    onClose,
    onSuccess
}) => {
    const [rescheduleVisit, { isLoading }] = useRescheduleVisitMutation();
    const [date, setDate] = useState<dayjs.Dayjs | null>(dayjs(visit.timeSlot.startTime));
    const [time, setTime] = useState<dayjs.Dayjs | null>(dayjs(visit.timeSlot.startTime));
    const [duration, setDuration] = useState<number>(visit.estimatedDuration);

    const handleSubmit = async () => {
        if (!date || !time) {
            message.error('Please select date and time');
            return;
        }

        const startTime = date
            .hour(time.hour())
            .minute(time.minute())
            .second(0)
            .toISOString();

        const endTime = dayjs(startTime)
            .add(duration, 'minute')
            .toISOString();

        try {
            await rescheduleVisit({
                visitId: visit._id,
                timeSlot: { startTime, endTime },
                estimatedDuration: duration
            }).unwrap();

            message.success('Visit rescheduled successfully');
            onSuccess();
        } catch (error: any) {
            message.error(error?.data?.message || 'Failed to reschedule');
        }
    };

    return (
        <Modal
            title="Reschedule Visit"
            open={visible}
            onCancel={onClose}
            footer={[
                <Button key="cancel" onClick={onClose}>
                    Cancel
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={isLoading}
                    onClick={handleSubmit}
                >
                    Reschedule
                </Button>
            ]}
        >
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Visitor
                    </label>
                    <p className="text-sm">
                        {visit.visitorId.firstName} {visit.visitorId.lastName}
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date
                    </label>
                    <DatePicker
                        value={date}
                        onChange={setDate}
                        className="w-full"
                        disabledDate={(current) => current && current < dayjs().startOf('day')}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Time
                    </label>
                    <TimePicker
                        value={time}
                        onChange={setTime}
                        format="HH:mm"
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Duration (minutes)
                    </label>
                    <InputNumber
                        value={duration}
                        onChange={(val) => setDuration(val || 30)}
                        min={15}
                        max={180}
                        step={15}
                        className="w-full"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default RescheduleModal;