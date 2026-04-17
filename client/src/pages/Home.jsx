import ProductCard from '../components/ProductCard';

const Home = () => {
  const products = [
    {
      name: "PlayStation 5",
      price: 2500,
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
      description: "Consola de videojuegos"
    },
    {
      name: "Laptop Gamer",
      price: 4500,
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302",
      description: "Laptop potente"
    },
    
    {
      name: "Iphone 17 pro max",
      price: 5500,
      image: "https://i.blogs.es/7442e4/analisis-iphone-17-pro-max-28/375_375.jpeg",
      description: "Ultimo en su clase"
    },

    {
      name: "Motorola Signature",
      price: 5500,
      image: "https://i.blogs.es/9bbb71/las-filtraciones-se-cumplen-llega-el-motorola-signature-el-movil-mas-potente-de-motorola-hasta-ahora/375_375.jpeg",
      description: "Android 16"
    },

    {
      name: "Samsung Galaxy S25 Ultra",
      price: 3800,
      image: "https://i.blogs.es/526c90/img_2650-2/1200_900.jpeg",
      description: "Android 15 - Gama alta potente"
    },
    {
      name: "Xiaomi 15 Ultra",
      price: 4200,
      image: "https://i.blogs.es/48f501/fl1a3010-en-tamano-grande/1200_900.jpeg",
      description: "Android 15 - Cámara top Leica"
    },
    {
      name: "Motorola Edge 50 Ultra",
      price: 2800,
      image: "https://i.blogs.es/cd6e27/moto-2/650_1200.jpeg",
      description: "Android 14 - Diseño premium"
    },
    {
      name: "Realme GT7 Pro",
      price: 2600,
      image: "https://i.blogs.es/e69512/realme/500_333.jpeg",
      description: "Android 15 - Alto rendimiento"
    },
    {
      name: "Oppo Find X9 Pro",
      price: 3500,
      image: "https://i.blogs.es/03ccd2/analisis-oppo-find-x9-pro-43/840_560.jpeg",
      description: "Android 16 - Cámara avanzada"
    },
    {
      name: "iPhone 16 Pro Max",
      price: 1800,
      image: "https://www.profesionalreview.com/wp-content/uploads/2024/09/iPhone-16-Pro-y-Pro-Max.jpg",
      description: "Android 15 - Batería gigante"
    },
    {
      name: "Samsung Galaxy A55",
      price: 1500,
      image: "https://i.blogs.es/46a32c/samsung-galaxy-a55-19-en-tamano-grande/1200_900.jpeg",
      description: "Android 14 - Gama media equilibrado"
    },
    {
      name: "Redmi Note 13 Pro+",
      price: 1700,
      image: "https://i.blogs.es/a21d95/analisis-xiaomi-redmi-note-13-pro-/1200_900.jpeg",
      description: "Android 14 - 200MP cámara"
    }

  ];

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ textAlign: 'center' }}> Productos</h2>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '25px'
      }}>
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;