import { useMemo } from "react";
import { useFlutterwave, closePaymentModal } from "flutterwave-react-v3";

export function FlutterwaveButton({
  amount,
  email,
  name,
  phone,
  onSuccess,
}) {
  const txRef = useMemo(() => `DMCS-${Date.now()}`, []);

  const config = {
    public_key: import.meta.env.VITE_FLUTTER_PUBLIC_KEY,

    tx_ref: txRef,

    amount,

    currency: "NGN",

    payment_options: "card,banktransfer,ussd",

    customer: {
      email,
      phone_number: phone,
      name,
    },

    customizations: {
      title: "DMCyberShield",

      description: "Cybersecurity Payment",

      logo: "/logo.png",
    },
  };

  const handleFlutterPayment = useFlutterwave(config);

  return (
    <button
      onClick={() =>
        handleFlutterPayment({
          callback: (response) => {
            onSuccess(response);

            closePaymentModal();
          },

          onClose: () => {},
        })
      }
    >
      Continue Payment
    </button>
  );
}