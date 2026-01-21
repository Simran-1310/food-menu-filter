import { useState } from "react";
import FoodItems from "./FoodItems";

let FoodMenu=()=>{
    const[items,setItems]=useState(FoodItems);
    const[home,setHome]=useState("all")
    const filterItems=(type)=>{
        setHome(type);
        if(type==="all"){
            setItems(FoodItems);
        }
        else{
            const filtered=FoodItems.filter((item)=>
                (item.category===type)
            );
            setItems(filtered);
        }
    }
  return(
    <>
    <div className="min-h-screen px-4 py-8 relative">
    <div
        className="absolute inset-0 bg-cover bg-center -z-10 filter blur-sm"
        style={{
          backgroundImage:
            "url('https://www.georgeinstitute.org/sites/default/files/styles/image_ratio_2_1_large/public/2020-10/world-food-day-2020.png.webp?itok=-h1y_Rz0')",
        }}
      ></div>
      <div className="mb-10 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white">
          Food Menu
        </h1>
        <h2 className="mt-2 text-lg md:text-2xl text-white text-center">
          Fresh ingredients, authentic recipes aur lajaeab taste — kyunki aap deserve karte ho best!
        </h2>
      </div>

  
        
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
        <button onClick={()=>filterItems("all")} className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition">All</button>
        <button onClick={()=>filterItems("Veg")} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500 transition">Veg</button>
        <button onClick={()=>filterItems("Nonveg")} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-500 transition">Non-Veg</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item)=>(
                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition">
                    <img src={item.img} alt={item.name} className="w-full h-48 object-cover"/>
                    <div className="p-4">
                    <h4 className="text-lg font-semibold mb-1">{item.name}</h4>
                    <p className={`text-sm font-medium ${
                  item.category === "Veg"
                    ? "text-green-600"
                    : "text-red-600"
                }`}>{item.category}</p>
                </div>
                </div>
            ))

            }
        </div>
    </div>
    </>
  )
}
export default FoodMenu;