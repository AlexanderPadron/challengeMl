const characteristics = [
  { label: "Marca", value: "Samsung" },
  { label: "Modelo", value: "Galaxy A55 5G" },
  { label: "Capacidad", value: "256 GB" },
  { label: "Memoria RAM", value: "8 GB" },
  { label: "Color", value: "Azul oscuro" },
  { label: "Tipo de pantalla", value: "Super AMOLED" },
  { label: "Tamaño de pantalla", value: "6.6 pulgadas" },
  { label: "Resolución", value: "2340 x 1080 (FHD+)" },
  { label: "Cámara principal", value: "50 MP + 12 MP + 5 MP" },
  { label: "Cámara frontal", value: "32 MP" },
  { label: "Batería", value: "5000 mAh" },
  { label: "Sistema operativo", value: "Android 14" },
  { label: "Procesador", value: "Exynos 1480" },
  { label: "Conectividad", value: "5G, WiFi 6, Bluetooth 5.3, NFC" },
  { label: "Resistencia", value: "IP67" },
];

const ProductCharacteristics = () => {
  return (
    <section className="py-8 border-t border-border">
      <h2 className="text-2xl font-semibold text-foreground mb-6">
        Características del producto
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        {characteristics.map((item, index) => (
          <div
            key={index}
            className={`flex py-3 ${
              index % 2 === 0 ? "bg-muted/30" : ""
            } px-4 rounded-sm`}
          >
            <span className="text-sm text-muted-foreground w-40 flex-shrink-0">
              {item.label}
            </span>
            <span className="text-sm text-foreground font-medium">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCharacteristics;
