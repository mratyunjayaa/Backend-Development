const express = require("express");
const {Auth} = require("./middleware")

const app = express();

app.use(express.json());

// ---------------------- Food Data ----------------------

const FoodData = [
  { id: 1, name: "Margherita Pizza", type: "Veg", price: 249 },
  { id: 2, name: "Veg Burger", type: "Veg", price: 149 },
  { id: 3, name: "Chicken Burger", type: "Non-Veg", price: 199 },
  { id: 4, name: "Paneer Tikka", type: "Veg", price: 279 },
  { id: 5, name: "Chicken Biryani", type: "Non-Veg", price: 349 },
  { id: 6, name: "Veg Biryani", type: "Veg", price: 299 },
  { id: 7, name: "Masala Dosa", type: "Veg", price: 129 },
  { id: 8, name: "Idli Sambar", type: "Veg", price: 99 },
  { id: 9, name: "Chole Bhature", type: "Veg", price: 159 },
  { id: 10, name: "Hakka Noodles", type: "Veg", price: 189 },
  { id: 11, name: "Chicken Noodles", type: "Non-Veg", price: 229 },
  { id: 12, name: "Fried Rice", type: "Veg", price: 179 },
  { id: 13, name: "Butter Chicken", type: "Non-Veg", price: 399 },
  { id: 14, name: "Shahi Paneer", type: "Veg", price: 329 },
  { id: 15, name: "French Fries", type: "Veg", price: 119 },
  { id: 16, name: "Cheese Sandwich", type: "Veg", price: 169 },
  { id: 17, name: "Chicken Wrap", type: "Non-Veg", price: 249 },
  { id: 18, name: "Cold Coffee", type: "Beverage", price: 149 },
  { id: 19, name: "Mango Shake", type: "Beverage", price: 139 },
  { id: 20, name: "Chocolate Brownie", type: "Dessert", price: 199 },
];

// ---------------------- Cart ----------------------

const addToCart = [];

// ---------------------- Get All Food ----------------------

app.get("/food", (req, res) => {
  res.status(200).json(FoodData);
});

// ---------------------- Admin Middleware ----------------------

app.use("/admin", (req, res, next) => {
  const token = "ABCDF";

  if (token === "ABCDF") {
    next();
  } else {
    res.status(401).json({
      message: "Unauthorized",
    });
  }
});

// ---------------------- Add Food ----------------------
app.use(".admin",Auth)
app.post("/admin", (req, res) => {
  const newFood = {
    id: FoodData.length + 1,
    name: req.body.name,
    type: req.body.type,
    price: req.body.price,
  };

  FoodData.push(newFood);

  res.status(201).json({
    message: "Food Added Successfully!",
    data: newFood,
  });
});

// ---------------------- Delete Food ----------------------

app.delete("/admin/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = FoodData.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Food not found",
    });
  }

  const deletedFood = FoodData.splice(index, 1);

  res.status(200).json({
    message: "Food Deleted Successfully!",
    data: deletedFood[0],
  });
});

// ---------------------- Update Food ----------------------

app.patch("/admin/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const food = FoodData.find((item) => item.id === id);

  if (!food) {
    return res.status(404).json({
      message: "Food not found",
    });
  }

  if (req.body.name !== undefined) {
    food.name = req.body.name;
  }

  if (req.body.type !== undefined) {
    food.type = req.body.type;
  }

  if (req.body.price !== undefined) {
    food.price = req.body.price;
  }

  res.status(200).json({
    message: "Food Updated Successfully!",
    data: food,
  });
});


// normal user 

const Cart = [];
app.get("/cart", (req, res) => {

    res.json(Cart);

});

app.post("/cart/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const food = FoodData.find(item => item.id === id);

    if (!food) {
        return res.status(404).json({
            message: "Food not found"
        });
    }

    Cart.push(food);

    res.status(200).json({
        message: "Added to cart",
        cart: Cart
    });

});



app.delete("/cart/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = Cart.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Item not found in cart"
        });
    }

    Cart.splice(index, 1);

    res.json({
        message: "Item removed",
        cart: Cart
    });

});

// ---------------------- Server ----------------------

app.listen(4000, () => {
  console.log("🚀 Server is running on port 4000");
});