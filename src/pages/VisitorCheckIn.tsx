import { useParams } from "react-router-dom";
import { useGetCompanyByCodeQuery } from "../services/api";
import { useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import VisitorForm from "../components/VisitorForm";
import CameraCapture from "../components/CameraCapture";
import CheckinConfirmation from "../components/CheckInConfirmation";

const VisitorCheckIn = () => {
  const { companyCode } = useParams();
  const { data: companyData, isLoading, error } = useGetCompanyByCodeQuery(companyCode || '', { skip: !companyCode });
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [visitorData, setVisitorData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    photo: ""
  });
  const [capturedPhoto, setCapturedPhoto] = useState("");
  const [responseData, setResponseData] = useState<any>(null);

  const handleFormSubmit = (data: any) => {
    setVisitorData({ ...data, company: companyData?._id || "" });
    setStep(2);
  };

  const handlePhotoCapture = (photoData: string) => {
    setCapturedPhoto(photoData);
    setVisitorData(prev => ({ ...prev, photo: photoData }));
  };

  // 🔧 Fonction pour convertir base64 en File
  const base64ToFile = (base64String: string, filename: string): File => {
    const arr = base64String.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const handleConfirm = async () => {
    try {
      setIsSubmitting(true);

      if (!capturedPhoto) {
        toast.error("Photo is required");
        setIsSubmitting(false);
        return;
      }

      const formData = new FormData();
      formData.append('companyCode', companyCode || '');
      formData.append('firstName', visitorData.firstName);
      formData.append('lastName', visitorData.lastName);
      formData.append('email', visitorData.email);
      formData.append('phone', visitorData.phone || '');
      formData.append('purpose', 'Walk-in visit');

      const photoFile = base64ToFile(capturedPhoto, `visitor-${Date.now()}.jpg`);
      formData.append('photo', photoFile);

      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/visit/register`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.data.success) {
        setResponseData(response.data.data); // 👈 Stocker la réponse
        setStep(3);
        toast.success("Check-in successful! Welcome!");
      } else {
        toast.error(response.data.message || "Check-in failed");
      }
    } catch (error: any) {
      console.error("Check-in error:", error);
      toast.error(error.response?.data?.message || "Check-in failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  console.log("Company Data:", companyData);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading company information...</p>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    // Réinitialiser tous les états
    setStep(1);
    setVisitorData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      photo: ""
    });
    setCapturedPhoto("");
    setResponseData(null);
    setIsSubmitting(false);
  };

  if (error || !companyData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Company Not Found</h2>
          <p className="text-gray-600 mb-4">The company code "{companyCode}" doesn't match any registered company.</p>
          <p className="text-sm text-gray-500">Please check the URL or ask the receptionist for assistance.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-black py-4 px-6 text-white">
          <h1 className="text-2xl font-bold">{companyData.name}</h1>
          <p className="text-blue-100">Visitor Check-in</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center 
                ${step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {stepNumber}
              </div>
              <span className="text-xs mt-1 text-gray-500">
                {stepNumber === 1 ? 'Details' : stepNumber === 2 ? 'Photo' : 'Done'}
              </span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <VisitorForm
              onSubmit={handleFormSubmit}
              companyName={companyData.name}
            />
          )}

          {step === 2 && (
            <CameraCapture
              onCapture={handlePhotoCapture}
              onSkip={() => setStep(3)}
              capturedPhoto={capturedPhoto}
              onConfirm={handleConfirm}
              isSubmitting={isSubmitting}
            />
          )}

          {step === 3 && (
            <CheckinConfirmation
              visitorData={visitorData}
              companyName={companyData.data.name}
              responseData={responseData}
              onComplete={handleComplete} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default VisitorCheckIn;