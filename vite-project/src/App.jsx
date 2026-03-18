import React from 'react';
import Card from './components/Card';
import IceCreamCard from "./components/IceCreamCard";
import Shoes from './components/Shoes';
const App = () => {

  const users = [
    {
      "id": 1,
      "name": "Sarah Swift",
      "photo": "https://randomuser.me/api/portraits/women/65.jpg",
      "bio": "Digital creator and travel lover. Sharing moments from around the world.",
      "followers": 215,
      "photos": 50
    },
    {
      "id": 2,
      "name": "James Carter",
      "photo": "https://randomuser.me/api/portraits/men/32.jpg",
      "bio": "Frontend developer | JavaScript enthusiast | UI/UX explorer.",
      "followers": 980,
      "photos": 120
    },
    {
      "id": 3,
      "name": "Emily Parker",
      "photo": "https://randomuser.me/api/portraits/women/48.jpg",
      "bio": "Fitness coach helping people transform their lives.",
      "followers": 420,
      "photos": 80
    },
    {
      "id": 4,
      "name": "Michael Brown",
      "photo": "https://randomuser.me/api/portraits/men/76.jpg",
      "bio": "Wildlife photographer capturing nature’s beauty.",
      "followers": 1500,
      "photos": 340
    },
    {
      "id": 5,
      "name": "Jessica Lee",
      "photo": "https://randomuser.me/api/portraits/women/21.jpg",
      "bio": "Food blogger sharing recipes and culinary adventures.",
      "followers": 670,
      "photos": 210
    },
    {
      "id": 6,
      "name": "Daniel Morris",
      "photo": "https://randomuser.me/api/portraits/men/85.jpg",
      "bio": "Lifestyle vlogger & storyteller.",
      "followers": 320,
      "photos": 60
    },
    {
      "id": 7,
      "name": "Ava Johnson",
      "photo": "https://randomuser.me/api/portraits/women/60.jpg",
      "bio": "Artist | Painter | Dreamer. Creating art that speaks.",
      "followers": 2400,
      "photos": 540
    },
    {
      "id": 8,
      "name": "Oliver King",
      "photo": "https://randomuser.me/api/portraits/men/44.jpg",
      "bio": "Tech reviewer and gadget lover.",
      "followers": 1800,
      "photos": 300
    },
    {
      "id": 9,
      "name": "Sophia Green",
      "photo": "https://randomuser.me/api/portraits/women/34.jpg",
      "bio": "Fashion enthusiast and stylist.",
      "followers": 1250,
      "photos": 275
    },
    {
      "id": 10,
      "name": "Ethan Turner",
      "photo": "https://randomuser.me/api/portraits/men/12.jpg",
      "bio": "Music producer and sound engineer.",
      "followers": 540,
      "photos": 95
    }
  ];
  const icecreams = [
    {
      "id": 1,
      "title": "Vanilla ice cream",
      "image": "https://images.unsplash.com/photo-1505253716362-afaea1d3d431?auto=format&fit=crop&w=600&q=80",
      "tags": ["Vegan", "Gluten free", "Organic"],
      "description": "Classic vanilla ice cream made with rich and smooth dairy cream.",
      "toppings": ["Choco chips", "Nuts"],
      "price": 10,
      "delivery": 2
    },
    {
      "id": 2,
      "title": "Strawberry swirl",
      "image": "https://images.unsplash.com/photo-1549395152-1f1e87b5c3c7?auto=format&fit=crop&w=600&q=80",
      "tags": ["Organic", "Fresh fruit"],
      "description": "Sweet strawberry ice cream blended with real fruit swirls.",
      "toppings": ["Strawberry chunks", "Sprinkles"],
      "price": 12,
      "delivery": 3
    },
    {
      "id": 3,
      "title": "Chocolate overload",
      "image": "https://images.unsplash.com/photo-1497051788611-2c64812349b4?auto=format&fit=crop&w=600&q=80",
      "tags": ["Premium", "No preservatives"],
      "description": "Dark chocolate ice cream with fudge sauce and brownie bits.",
      "toppings": ["Brownie bites", "Choco syrup"],
      "price": 14,
      "delivery": 2
    },
    {
      "id": 4,
      "title": "Mango delight",
      "image": "https://images.unsplash.com/photo-1621996346565-7638c14fc6c8?auto=format&fit=crop&w=600&q=80",
      "tags": ["Fruit based", "Organic"],
      "description": "Refreshing mango ice cream made from Alphonso mango pulp.",
      "toppings": ["Dry fruits", "Mango chunks"],
      "price": 11,
      "delivery": 2
    },
    {
      "id": 5,
      "title": "Mint chocolate",
      "image": "https://images.unsplash.com/photo-1589712236397-7b7bc0be8f02?auto=format&fit=crop&w=600&q=80",
      "tags": ["Refreshing", "Mint leaf"],
      "description": "Fresh mint ice cream mixed with dark chocolate crisps.",
      "toppings": ["Mint flakes", "Choco chips"],
      "price": 13,
      "delivery": 3
    },
    {
      "id": 6,
      "title": "Blueberry blast",
      "image": "https://images.unsplash.com/photo-1522244602298-4d1f7a9175d1?auto=format&fit=crop&w=600&q=80",
      "tags": ["Organic", "Real berries"],
      "description": "Creamy berry ice cream filled with chunks of real blueberries.",
      "toppings": ["Berry jam", "Nuts"],
      "price": 12,
      "delivery": 2
    },
    {
      "id": 7,
      "title": "Pistachio classic",
      "image": "https://images.unsplash.com/photo-1526903351182-868893c45723?auto=format&fit=crop&w=600&q=80",
      "tags": ["Dry fruit", "Premium"],
      "description": "Rich pistachio ice cream with roasted pista pieces.",
      "toppings": ["Pista flakes", "Cashews"],
      "price": 15,
      "delivery": 4
    },
    {
      "id": 8,
      "title": "Tutti frutti",
      "image": "https://images.unsplash.com/photo-1589712189272-4b3a3ba7fe7f?auto=format&fit=crop&w=600&q=80",
      "tags": ["Kids special", "Colorful"],
      "description": "Fun mix of flavors topped with juicy tutti-frutti pieces.",
      "toppings": ["Fruit jelly", "Sprinkles"],
      "price": 9,
      "delivery": 2
    },
    {
      "id": 9,
      "title": "Caramel crunch",
      "image": "https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?auto=format&fit=crop&w=600&q=80",
      "tags": ["Caramel", "Crunchy"],
      "description": "Creamy caramel ice cream with crunchy caramelized nuts.",
      "toppings": ["Caramel sauce", "Crunch bits"],
      "price": 14,
      "delivery": 3
    },
    {
      "id": 10,
      "title": "Rainbow scoop",
      "image": "https://images.unsplash.com/photo-1600891964980-6f831d20b877?auto=format&fit=crop&w=600&q=80",
      "tags": ["Colorful", "Kids favorite"],
      "description": "Vibrant multicolor ice cream with a sweet, creamy swirl.",
      "toppings": ["Sprinkles", "Wafers"],
      "price": 8,
      "delivery": 2
    }
  ];
   const Shoes =
   [
  {
    "image": "white_sports_shoes.jpg",
    "name": "White Sports Shoes",
    "details": "Step into comfort, walk with confidence. Every step tells a a story.",
    "price": 100
  },
  {
    "image": "black_running_shoes.jpg",
    "name": "Black Running Shoes",
    "details": "Lightweight running shoes designed for speed and daily workouts.",
    "price": 120
  },
  {
    "image": "blue_training_shoes.jpg",
    "name": "Blue Training Shoes",
    "details": "Flexible and breathable shoes perfect for gym training.",
    "price": 95
  },
  {
    "image": "red_sneakers.jpg",
    "name": "Red Casual Sneakers",
    "details": "Stylish everyday sneakers with soft cushioning.",
    "price": 85
  },
  {
    "image": "grey_jogging_shoes.jpg",
    "name": "Grey Jogging Shoes",
    "details": "Durable jogging shoes built for long runs and comfort.",
    "price": 110
  },
  {
    "image": "green_sport_shoes.jpg",
    "name": "Green Sport Shoes",
    "details": "Comfortable athletic shoes designed for performance.",
    "price": 105
  },
  {
    "image": "yellow_fashion_sneakers.jpg",
    "name": "Yellow Fashion Sneakers",
    "details": "Trendy sneakers that add bold style to your outfit.",
    "price": 90
  },
  {
    "image": "navy_running_shoes.jpg",
    "name": "Navy Running Shoes",
    "details": "Perfect balance of comfort and durability for runners.",
    "price": 115
  },
  {
    "image": "white_mesh_trainers.jpg",
    "name": "White Mesh Trainers",
    "details": "Breathable mesh trainers for all-day comfort.",
    "price": 98
  },
  {
    "image": "orange_active_shoes.jpg",
    "name": "Orange Active Shoes",
    "details": "Lightweight cushioning designed for active movement.",
    "price": 102
  }
]
  return (
    <>
      {/* <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 py-4">
        {users.map((item) => (
          <Card 
            key={item.id}
            photo={item.photo}
            name={item.name}
            bio={item.bio}
            followers={item.followers}
            photos={item.photos}
          />
        ))}
      </section>
<section className="bg-black py-16">
  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 place-items-center">
    
    {icecreams.map((item) => (
      <IceCreamCard
        key={item.id}
        image={item.image}
        title={item.title}
        tags={item.tags}
        description={item.description}
        toppings={item.toppings}
        price={item.price}
        delivery={item.delivery}
      />
    ))}

  </div>
</section> */}

<section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 py-4">
        {Shoes.map((item) => (
          <Shoes
           
            image={item.image}
            name={item.name}
            details={item.details}
            price={item.price}
          />
        ))}
      </section>
    </>
  );
};

export default App;