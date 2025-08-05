import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Carousel, Card, Row, Col, Typography } from 'antd';
import Navbar from '../components/Navbar';
import '../styles/Home.css';
import bannerImage from '../assets/flights.jpg'; // change path as needed


// Import slide images
import slide1 from '../assets/slides/slides1.jpg';
import slide2 from '../assets/slides/slides2.jpg';
import slide3 from '../assets/slides/slides3.jpg';
import slide4 from '../assets/slides/slides4.jpg';
import slide5 from '../assets/slides/slides5.jpg';
import slide6 from '../assets/slides/slides6.jpg';
import slide7 from '../assets/slides/slides7.jpg';

const { Title, Paragraph } = Typography;

const Home = () => {
  const [mobiles, setMobiles] = useState([]);
  const [offers, setOffers] = useState([]);
  const [rakshbandhan, setRakshbandhan] = useState([]);
  const [furniture, setFurniture] = useState([]);
  const [fashion, setFuashion] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const mobileData = [
      { name: 'Motorola G85 5G', image: new URL('../assets/mobiles/moto.png', import.meta.url).href, path: 'mobile' },
      { name: 'OPPO K13 5G', image: new URL('../assets/mobiles/oppo.jpg', import.meta.url).href, path: 'mobile' },
      { name: 'POPC F7 5G', image: new URL('../assets/mobiles/poco.jpg', import.meta.url).href, path: 'mobile' },
      { name: 'Vivo T4 5G', image: new URL('../assets/mobiles/vivo.png', import.meta.url).href, path: 'mobile' },
      { name: 'Realme P3 5G', image: new URL('../assets/mobiles/realme.jpg', import.meta.url).href, path: 'mobile' },
      { name: 'Motorola G45 5G', image: new URL('../assets/mobiles/motorola.jpg', import.meta.url).href, path: 'mobile' },
    ];
    setMobiles(mobileData);

    const offerData = [
      { name: 'Bottle', option: 'From ₹50', image: new URL('../assets/home/bottle.png', import.meta.url).href, path: 'mobile' },
      { name: 'Lunch Box', option: 'From ₹499', image: new URL('../assets/home/lunch box.png', import.meta.url).href, path: 'tv' },
      { name: 'Gas Stove', option: 'From ₹999', image: new URL('../assets/home/gas stove.png', import.meta.url).href, path: 'electronics' },
      { name: 'Casserole', option: 'From ₹299', image: new URL('../assets/home/casserole.png', import.meta.url).href, path: 'mobile' },
      { name: 'Pillow Cover', option: 'From ₹50', image: new URL('../assets/home/cover.png', import.meta.url).href, path: 'mobile' },
      { name: 'Dinner Sets', option: 'From ₹499', image: new URL('../assets/home/sets.png', import.meta.url).href, path: 'mobile' },
    ];
    setOffers(offerData);
      const rakshbandhanData = [
    {
      name: 'Wallets',
      option: 'From ₹50',
      image: new URL('../assets/rakshbandhan/wallets.png', import.meta.url).href,
      path: 'mobile',
    },
    {
      name: 'Jewellery',option: 'Min. 70% Off',
      image: new URL('../assets/rakshbandhan/jewellery.png', import.meta.url).href,
      path: 'mobile',
    },
    {
      name: "Wonen's Sarees",option: 'Special offer',
      image: new URL('../assets/rakshbandhan/sarees.png', import.meta.url).href,
      path: 'mobile',
    },
    {
      name: "Women's Tops",option: 'Min. 50% Off',
      image: new URL('../assets/rakshbandhan/tops.png', import.meta.url).href,
      path: 'mobile',
    },
    {
      name: 'Wrist Watches',option: 'Min. 90% Off',
      image: new URL('../assets/rakshbandhan/watches.png', import.meta.url).href,
      path: 'mobile',
    },
    {
      name: 'Topwear',option: 'Min. 50% Off',
      image: new URL('../assets/rakshbandhan/topwear.png', import.meta.url).href,
      path: 'mobile',
    },
  ];

  setRakshbandhan(rakshbandhanData);
  
    const furnitureData = [
      { name: 'Bean Bag', option: 'From ₹999', image: new URL('../assets/furniture/bean.png', import.meta.url).href, path: 'mobile' },
      { name: 'Portable laptotable', option: 'From ₹399', image: new URL('../assets/furniture/portable.png', import.meta.url).href, path: 'tv' },
      { name: 'Office Chairs', option: 'From ₹2490', image: new URL('../assets/furniture/office.png', import.meta.url).href, path: 'electronics' },
      { name: 'Furniture deals', option: 'From ₹1999', image: new URL('../assets/furniture/bet.png', import.meta.url).href, path: 'mobile' },
      { name: 'wardobe', option: 'From ₹2,999', image: new URL('../assets/furniture/wardrobe.png', import.meta.url).href, path: 'mobile' },
      { name: 'Tables', option: 'From ₹5999', image: new URL('../assets/furniture/sofas.png', import.meta.url).href, path: 'mobile' },
    ];
   setFurniture(furnitureData); 
   const fashionData = [
      { name: "Men's Vests", option: "Trending", image: new URL('../assets/fashion/vests.png', import.meta.url).href, path: 'mobile' },
      { name: "Women's Dresses", option: 'Min.50% Off', image: new URL('../assets/fashion/dresse.png', import.meta.url).href, path: 'tv' },
      { name: "Men's cargose", option: 'Min.50% Off', image: new URL('../assets/fashion/cargos.png', import.meta.url).href, path: 'electronics' },
      { name: "Men's casual Shoes", option: 'Min.70% Off', image: new URL('../assets/fashion/casual.png', import.meta.url).href, path: 'mobile' },
      { name: "Women's Sarees", option: 'Special Offers', image: new URL('../assets/fashion/womensarsee.png', import.meta.url).href, path: 'mobile' },
      { name: "women's cargos", option: 'Min.50% Off', image: new URL('../assets/fashion/cargos.png', import.meta.url).href, path: 'mobile' },
    ];
   setFuashion(fashionData);

  }, []);

  const slideImages = [slide1, slide2, slide3, slide4, slide5, slide6, slide7];

  const categories = [
    { name: "Mobile & Tablets", image: new URL('../assets/navimage/mobile.png', import.meta.url).href, path: "mobile" },
    { name: "TVs & Appliance", image: new URL('../assets/navimage/appliances.png', import.meta.url).href, path: "tv" },
    { name: "Electronics", image: new URL('../assets/navimage/electronics.png', import.meta.url).href, path: "electronics" },
    { name: "Fashion", image: new URL('../assets/navimage/fashion.png', import.meta.url).href, path: "fashion" },
    { name: "Beauty Products", image: new URL('../assets/navimage/beauty.png', import.meta.url).href, path: "beauty" },
    { name: "Grocery", image: new URL('../assets/navimage/grocery.png', import.meta.url).href, path: "grocery" },
    { name: "Flight", image: new URL('../assets/navimage/flight.png', import.meta.url).href, path: "flight" },
  ];

  return (
    <>
      <Navbar />

      {/* Category Navigation */}
      <div className="horizontal-category-container">
        {categories.map((cat, index) => (
          <Card
            key={index}
            hoverable
            className="horizontal-category-card"
            onClick={() => navigate(`/category/${cat.path}`)}
            cover={<img alt={cat.name} src={cat.image} className="horizontal-category-img" />}
          >
            <Card.Meta title={cat.name} />
          </Card>
        ))}
      </div>

      {/* Image Carousel */}
      <div className="carousel-container">
        <Carousel autoplay autoplaySpeed={2500}>
          {slideImages.map((src, index) => (
            <div key={index}>
              <img src={src} alt={`Slide ${index + 1}`} className="slide-image" />
            </div>
          ))}
        </Carousel>
      </div>

      {/* Best Deals on Smartphones */}
      <div className="home-section">
        <Title level={2} className="home-heading">Best Deals on Smartphones</Title>
        <Row gutter={[16, 16]}>
          {mobiles.map((phone, idx) => (
            <Col key={idx} xs={12} sm={8} md={6} lg={4}>
              <Card
                hoverable
                cover={<img alt={phone.name} src={phone.image} className="mobile-image" />}
              >
                <Card.Meta title={phone.name} />
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Special Offers Section */}
      <div className="home-section">
        <Title level={2} className="home-heading">Special Offers</Title>
        <Row gutter={[16, 16]}>
          {offers.map((offer, idx) => (
            <Col key={idx} xs={12} sm={8} md={6} lg={4}>
              <Card
                hoverable
                onClick={() => navigate(`/category/${offer.path}`)}
                cover={<img alt={offer.name} src={offer.image} className="offer-image" />}
              >
                <Card.Meta title={offer.name} description={offer.option} />
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Rakshbandhan Specials Section */}
      <div className="home-section">
      <Title level={2} className="home-heading">Rakshbandhan Specials</Title>
      <Row gutter={[16, 16]}>
       {rakshbandhan.map((item, idx) => (
      <Col key={idx} xs={12} sm={8} md={6} lg={4}>
        <Card
          hoverable
          onClick={() => navigate(`/category/${item.path}`)}
          cover={<img alt={item.name} src={item.image} className="rakshbandhan-image" />}
        >
          <Card.Meta title={item.name} description={item.option} />
        </Card>
      </Col>
    ))}
  </Row>
  </div>
  {/* Static Banner Image Section */}
        <div className="single-image-container">
          <img src={bannerImage} alt="Special Offer" className="single-image" />
        </div>
        
     <div className="home-section">
  <Title level={2} className="home-heading">Furniture</Title>
  <Row gutter={[16, 16]}>
    {furniture.map((item, idx) => (
      <Col key={idx} xs={12} sm={8} md={6} lg={4}>
        <Card
          hoverable
          onClick={() => navigate(`/category/${item.path}`)}
          cover={<img alt={item.name} src={item.image} className="furniture-image" />}
        >
          <Card.Meta title={item.name} description={item.option} />
        </Card>
      </Col>
    ))}
  </Row>
</div>
      

      <div className="home-section">
  <Title level={2} className="home-heading">Furniture</Title>
  <Row gutter={[16, 16]}>
    {fashion.map((item, idx) => (
      <Col key={idx} xs={12} sm={8} md={6} lg={4}>
        <Card
          hoverable
          onClick={() => navigate(`/category/${item.path}`)}
          cover={<img alt={item.name} src={item.image} className="fashion-image" />}
        >
          <Card.Meta title={item.name} description={item.option} />
        </Card>
      </Col>
    ))}
  </Row>
</div>



    </>
  );
};

export default Home;
