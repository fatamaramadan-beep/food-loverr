const offers=document.querySelector(".offers-items")
const prev=document.querySelector(".prev")
const next=document.querySelector(".next")
let index=0
function slide(step){
const total=offers.children.length
index=(index+step+total)%total
offers.style.transform=`translateX(-${index*100}%)`
}
next.onclick=()=>slide(1)
prev.onclick=()=>slide(-1)
setInterval(()=>slide(1),5000)

var menuItems=[
{name:"LASAL CHEESE",price:"$18",image:"./images/food1.png"},
{name:"JUMBO CRAB",price:"$24",image:"./images/food2.png"},
{name:"KOKTAIL JUICE",price:"$12",image:"./images/food3.png"},
{name:"CAPO STEAK",price:"$60",image:"./images/food4.png"},
{name:"FRUIT SALAD",price:"$8",image:"./images/food5.png"},
{name:"CHEESE PIZZA",price:"$18",image:"./images/food6.png"},
{name:"KOFTA MEAT",price:"$40",image:"./images/food7.jpeg"},
{name:"SPANISH PIES",price:"$14",image:"./images/food8.jpeg"},
{name:"CHEESE TOST",price:"$6",image:"./images/food9.jpeg"},
{name:"CHICKEN SHAWARMA",price:"$20",image:"./images/food11.jpeg"},
{name:"MEGA PIZZA",price:"$30",image:"./images/food12.jpeg"},
{name:"ORGANIC SALAD",price:"$10",image:"./images/food10.jpeg"}
]

menuItems.forEach((item,i)=>{
const div=document.createElement("div")
div.className="menu-item"
div.innerHTML=`<img src="${item.image}"><div><h3>${item.name} <span>${item.price}</span></h3></div>`
i<6?menuLeft.appendChild(div):menuRight.appendChild(div)
})

var images=document.querySelectorAll(".img-gallery img")
var box=document.getElementById("boxContainer")
var boxItem=document.getElementById("boxItem")
var current=0

function showImg(i){
boxItem.style.backgroundImage=`url(${images[i].src})`
}

images.forEach((img,i)=>{
img.onclick=()=>{
box.style.display="flex"
current=i
showImg(i)
}
})

closeImg.onclick=()=>box.style.display="none"
nextImg.onclick=()=>{current=(current+1)%images.length;showImg(current)}
prevImg.onclick=()=>{current=(current-1+images.length)%images.length;showImg(current)}

document.getElementById("contactForm").onsubmit=function(e){
e.preventDefault()
alert("Form submitted successfully")
}
