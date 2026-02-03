import { X } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PaymentModal = ({ isOpen, onClose }: PaymentModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-lg max-w-[600px] w-full max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            Medios de pago para este producto
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Cerrar"
          >
            <X size={24} />
          </button>
        </div>

        <div className="divide-y divide-gray-200">
          {/* Mercado Pago Intro */}
          <div className="flex items-start gap-4 p-5 bg-gray-50">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00bcff] to-[#00a1e4] rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pagar con <strong className="text-gray-800">Mercado Pago</strong> es
              elegir cualquiera de estos medios. Es rápido, seguro y no tiene
              costo adicional.
            </p>
          </div>

          {/* Tarjetas de crédito */}
          <div className="p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-1">
              Tarjetas de crédito
            </h3>
            <p className="text-sm text-gray-500 mb-4">Acreditación instantánea.</p>

            <p className="text-sm text-gray-800 mb-1">
              <span className="text-[#00a650] font-medium">
                Hasta 12 cuotas sin interés
              </span>{" "}
              con estas tarjetas
            </p>
            <p className="text-xs text-gray-500 mb-4">Con todos los bancos.</p>

            <div className="flex gap-6 mb-2">
              {/* American Express */}
              <div className="flex flex-col items-start">
                <div className="bg-[#006fcf] text-white text-[8px] font-bold px-2 py-2 rounded h-8 flex items-center mb-1">
                  AMERICAN
                  <br />
                  EXPRESS
                </div>
                <span className="text-xs text-[#00a650]">12 cuotas</span>
              </div>

              {/* Visa */}
              <div className="flex flex-col items-start">
                <svg className="h-8 w-12 mb-1" viewBox="0 0 50 16" fill="none">
                  <path d="M19.5 1L15.5 15H12L16 1H19.5Z" fill="#1A1F71" />
                  <path
                    d="M32.5 1.3C31.7 1 30.7 0.7 29.5 0.7C25.5 0.7 22.7 2.8 22.7 5.8C22.7 8 24.7 9.2 26.2 9.9C27.7 10.6 28.2 11.1 28.2 11.8C28.2 12.8 27 13.3 25.8 13.3C24.2 13.3 23.3 13.1 21.8 12.4L21.2 12.1L20.6 15.8C21.7 16.3 23.5 16.7 25.4 16.7C29.7 16.7 32.4 14.6 32.4 11.4C32.4 9.7 31.3 8.4 29 7.4C27.6 6.7 26.8 6.3 26.8 5.5C26.8 4.8 27.6 4.1 29.2 4.1C30.5 4.1 31.5 4.4 32.2 4.7L32.6 4.9L33.2 1.3H32.5Z"
                    fill="#1A1F71"
                  />
                  <path
                    d="M38.5 1C37.7 1 37 1.4 36.7 2.2L30.5 15H34.8L35.6 12.7H40.8L41.3 15H45L42 1H38.5ZM36.7 9.8C37 8.9 38.3 5.5 38.3 5.5C38.3 5.5 38.6 4.7 38.8 4.2L39.1 5.4C39.1 5.4 39.9 9 40.1 9.8H36.7Z"
                    fill="#1A1F71"
                  />
                  <path
                    d="M11.5 1L7.5 10.9L7.1 9C6.4 6.7 4.2 4.2 1.8 2.9L5.5 15H9.8L15.8 1H11.5Z"
                    fill="#1A1F71"
                  />
                  <path
                    d="M5 1H0L0 1.3C5 2.5 8.3 5.5 9.5 9L8.2 2.3C8 1.5 7.3 1 6.5 1H5Z"
                    fill="#F9A51A"
                  />
                </svg>
                <span className="text-xs text-[#00a650]">12 cuotas</span>
              </div>

              {/* Mastercard */}
              <div className="flex flex-col items-start">
                <svg className="h-8 w-10 mb-1" viewBox="0 0 36 22" fill="none">
                  <circle cx="13" cy="11" r="10" fill="#EB001B" />
                  <circle cx="23" cy="11" r="10" fill="#F79E1B" />
                  <path
                    d="M18 3.5C20.4 5.3 22 8 22 11C22 14 20.4 16.7 18 18.5C15.6 16.7 14 14 14 11C14 8 15.6 5.3 18 3.5Z"
                    fill="#FF5F00"
                  />
                </svg>
                <span className="text-xs text-[#00a650]">12 cuotas</span>
              </div>
            </div>

            <a href="#" className="text-[#00a650] text-sm hover:underline">
              Ver condiciones
            </a>
          </div>

          {/* Dinero en cuenta de Mercado Pago */}
          <div className="p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-1">
              Dinero en tu cuenta de Mercado Pago
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-1">
              Al finalizar tu compra, pagas con el dinero disponible en tu cuenta.
              Puedes ingresar dinero a Mercado Pago con tu tarjeta de crédito o
              por transferencia bancaria.
            </p>
            <p className="text-sm text-gray-500 mb-3">Acreditación instantánea.</p>

            <div className="flex items-center gap-1 mb-3">
              <div className="w-6 h-6 bg-gradient-to-br from-[#00bcff] to-[#00a1e4] rounded-full flex items-center justify-center">
                <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-[#00a1e4]">
                mercado pago
              </span>
            </div>

            <a href="#" className="text-[#00a650] text-sm hover:underline">
              Conoce más
            </a>
          </div>

          {/* Tarjetas de débito */}
          <div className="p-5">
            <h3 className="text-base font-semibold text-gray-800 mb-1">
              Tarjetas de débito
            </h3>
            <p className="text-sm text-gray-500 mb-4">Acreditación instantánea.</p>

            <div className="flex gap-6">
              {/* Visa Débito */}
              <div className="flex items-center gap-1.5">
                <svg className="h-4 w-12" viewBox="0 0 50 16" fill="none">
                  <path d="M19.5 1L15.5 15H12L16 1H19.5Z" fill="#1A1F71" />
                  <path
                    d="M32.5 1.3C31.7 1 30.7 0.7 29.5 0.7C25.5 0.7 22.7 2.8 22.7 5.8C22.7 8 24.7 9.2 26.2 9.9C27.7 10.6 28.2 11.1 28.2 11.8C28.2 12.8 27 13.3 25.8 13.3C24.2 13.3 23.3 13.1 21.8 12.4L21.2 12.1L20.6 15.8C21.7 16.3 23.5 16.7 25.4 16.7C29.7 16.7 32.4 14.6 32.4 11.4C32.4 9.7 31.3 8.4 29 7.4C27.6 6.7 26.8 6.3 26.8 5.5C26.8 4.8 27.6 4.1 29.2 4.1C30.5 4.1 31.5 4.4 32.2 4.7L32.6 4.9L33.2 1.3H32.5Z"
                    fill="#1A1F71"
                  />
                  <path
                    d="M38.5 1C37.7 1 37 1.4 36.7 2.2L30.5 15H34.8L35.6 12.7H40.8L41.3 15H45L42 1H38.5ZM36.7 9.8C37 8.9 38.3 5.5 38.3 5.5C38.3 5.5 38.6 4.7 38.8 4.2L39.1 5.4C39.1 5.4 39.9 9 40.1 9.8H36.7Z"
                    fill="#1A1F71"
                  />
                  <path
                    d="M11.5 1L7.5 10.9L7.1 9C6.4 6.7 4.2 4.2 1.8 2.9L5.5 15H9.8L15.8 1H11.5Z"
                    fill="#1A1F71"
                  />
                  <path
                    d="M5 1H0L0 1.3C5 2.5 8.3 5.5 9.5 9L8.2 2.3C8 1.5 7.3 1 6.5 1H5Z"
                    fill="#F9A51A"
                  />
                </svg>
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">
                  Débito
                </span>
              </div>

              {/* Mastercard Débito */}
              <div className="flex items-center gap-1.5">
                <svg className="h-5 w-8" viewBox="0 0 36 22" fill="none">
                  <circle cx="13" cy="11" r="10" fill="#EB001B" />
                  <circle cx="23" cy="11" r="10" fill="#F79E1B" />
                  <path
                    d="M18 3.5C20.4 5.3 22 8 22 11C22 14 20.4 16.7 18 18.5C15.6 16.7 14 14 14 11C14 8 15.6 5.3 18 3.5Z"
                    fill="#FF5F00"
                  />
                </svg>
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">
                  Débito
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
