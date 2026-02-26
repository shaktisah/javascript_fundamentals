//convert this data into json.

const fs = require("fs");

const resturant=[];
const image=["first","second","third","fourth","fifth","sixth","sevent","eight","nine","ten"];
const restaurantNames = [
  "Spice Hub",
  "Food Palace",
  "Tandoori Treats",
  "Urban Bites",
  "Royal Dine",
  "Curry Corner",
  "The Hungry Fork",
  "Flavour Town",
  "Grill House",
  "Masala Magic",
  "Street Eats",
  "Golden Spoon",
  "Taste of India",
  "Bistro Bliss",
  "Hot & Crispy",
  "Desi Delights",
  "Fresh Feast",
  "Cafe Aroma",
  "The Food Studio",
  "Savory Spot"
];
const foodNames = [
  "Pizza",
  "Burger",
  "Pasta",
  "Biryani",
  "Fried Rice",
  "Noodles",
  "Sandwich",
  "Paneer Butter Masala",
  "Chicken Curry",
  "Dosa",
  "Idli",
  "Samosa",
  "Spring Rolls",
  "Tacos",
  "French Fries",
  "Ice Cream",
  "Cake",
  "Pav Bhaji",
  "Chole Bhature",
  "Momos"
];

const bhubaneswarLocations = [
  "Patia",
  "Chandrasekharpur",
  "Jaydev Vihar",
  "Khandagiri",
  "Saheed Nagar",
  "Unit-4",
  "Rasulgarh",
  "Mancheswar",
  "Old Town",
  "Baramunda"
];




for(let i=0;i<100;i++){

    obj={};
    obj["image"]=image[Math.floor(Math.random()*10)];
    obj["name"]=restaurantNames[Math.floor(Math.random()*20)];
    obj["rating"]=Math.floor(Math.random()*5+1);
    obj["food_type"]=foodNames[Math.floor(Math.random()*20)];
    obj["price_for_two"]=Math.floor[Math.random()*2401+100];
    obj["location"]=bhubaneswarLocations[Math.floor(Math.random()*10)];
    obj["location_from_home"]=Math.floor((Math.random()*10+1).toFixed(1));
    obj["offer"]=Math.floor(Math.random()*30);
    obj["alcholo"]=Math.random()>0.7;
    obj["resturent_open_time"]=Math.floor(Math.random()*24);
    obj["resturent_closed_time"]=(obj["resturent_open_time"]+12)%24;    

resturant.push(obj);
}


//convert to json
const jsondata=JSON.stringify(resturant,null,2);


//save to file
fs.writeFileSync("resturent.json",jsondata);

console.log("json file create sucessfully:");