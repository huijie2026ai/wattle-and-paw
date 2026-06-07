const products = [
  {id:1,name:"澳洲草饲牛肉冻干主食",brand:"Wild Feast",cat:"food dog sale",price:34.95,old:39.95,badge:"会员特价",image:"assets/food.png",pos:"25% center",reviews:128},
  {id:2,name:"三文鱼敏感肌犬粮 2.5kg",brand:"Coastal Canine",cat:"food dog health",price:42.50,badge:"畅销",image:"assets/food.png",pos:"70% center",reviews:94},
  {id:3,name:"温和燕麦舒缓洗毛液",brand:"Kind Coat",cat:"groom health",price:24.95,badge:"敏感肌",image:"assets/grooming.png",pos:"70% center",reviews:76},
  {id:4,name:"日常亮毛免洗护理喷雾",brand:"Wattle & Paw",cat:"groom",price:18.95,image:"assets/grooming.png",pos:"35% center",reviews:52},
  {id:5,name:"室内猫鸡肉冻干拌粮",brand:"Wild Feast",cat:"food cat sale",price:19.95,old:24.95,badge:"省 A$5",image:"assets/food.png",pos:"82% center",reviews:61},
  {id:6,name:"木柄双面顺毛梳",brand:"Kind Coat",cat:"groom",price:21.50,image:"assets/grooming.png",pos:"82% center",reviews:44},
  {id:7,name:"皮肤毛发营养油 200ml",brand:"Coastal Canine",cat:"health food",price:29.95,badge:"营养师精选",image:"assets/food.png",pos:"48% center",reviews:83},
  {id:8,name:"低敏护爪修护膏",brand:"Wattle & Paw",cat:"groom health",price:16.95,image:"assets/grooming.png",pos:"22% center",reviews:39}
];

const grid = document.querySelector("#productGrid");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const cartTotal = document.querySelector("#cartTotal");
const cartCount = document.querySelector("#cartCount");
const drawer = document.querySelector("#cartDrawer");
const backdrop = document.querySelector("#backdrop");
const toast = document.querySelector("#toast");
let activeFilter = "all";
let query = "";
let cart = [];

function productCard(p){
  return `<article class="product-card" data-cat="${p.cat}" data-name="${p.name} ${p.brand}">
    <div class="product-image">
      ${p.badge?`<span class="badge">${p.badge}</span>`:""}
      <button class="heart-btn" aria-label="收藏 ${p.name}"><i data-lucide="heart"></i></button>
      <img src="${p.image}" alt="${p.name}" style="object-position:${p.pos}">
    </div>
    <div class="product-info">
      <span class="product-meta">${p.brand}</span>
      <h3>${p.name}</h3>
      <div class="stars">${'<i data-lucide="star"></i>'.repeat(5)}<span>${p.reviews}</span></div>
      <div class="product-bottom"><div><span class="price">A$${p.price.toFixed(2)}</span>${p.old?`<span class="old-price">A$${p.old.toFixed(2)}</span>`:""}</div><button class="add-btn" data-id="${p.id}" aria-label="加入购物车"><i data-lucide="plus"></i></button></div>
    </div>
  </article>`;
}

function renderProducts(){
  grid.innerHTML = products.map(productCard).join("");
  filterProducts();
  lucide.createIcons();
}

function filterProducts(){
  let count=0;
  document.querySelectorAll(".product-card").forEach(card=>{
    const matchesFilter=activeFilter==="all"||card.dataset.cat.includes(activeFilter);
    const matchesQuery=card.dataset.name.toLowerCase().includes(query.toLowerCase());
    const visible=matchesFilter&&matchesQuery;
    card.classList.toggle("hidden",!visible);
    if(visible)count++;
  });
  document.querySelector("#resultCount").textContent=`${count} 件商品`;
  document.querySelector("#emptyState").style.display=count?"none":"block";
  document.querySelector("#clearSearch").style.display=(query||activeFilter!=="all")?"block":"none";
}

function setFilter(filter){
  activeFilter=filter;
  document.querySelectorAll(".filters button").forEach(btn=>btn.classList.toggle("active",btn.dataset.filter===filter));
  filterProducts();
}

function showToast(message){
  toast.querySelector("span").textContent=message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer=setTimeout(()=>toast.classList.remove("show"),2200);
}

function renderCart(){
  cartCount.textContent=cart.length;
  cartEmpty.style.display=cart.length?"none":"grid";
  cartItems.innerHTML=cart.map((item,index)=>`<div class="cart-item"><img src="${item.image}" style="object-position:${item.pos}" alt=""><div><h4>${item.name}</h4><span>A$${item.price.toFixed(2)}</span></div><button data-remove="${index}" aria-label="移除"><i data-lucide="trash-2"></i></button></div>`).join("");
  cartTotal.textContent=`A$${cart.reduce((sum,item)=>sum+item.price,0).toFixed(2)}`;
  lucide.createIcons();
}

function toggleCart(open){
  drawer.classList.toggle("open",open);
  backdrop.classList.toggle("show",open);
  drawer.setAttribute("aria-hidden",String(!open));
}

document.addEventListener("click",e=>{
  const add=e.target.closest(".add-btn");
  if(add){
    const item=products.find(p=>p.id===Number(add.dataset.id));
    cart.push(item);renderCart();showToast(`${item.name} 已加入购物车`);
  }
  const remove=e.target.closest("[data-remove]");
  if(remove){cart.splice(Number(remove.dataset.remove),1);renderCart();}
  const heart=e.target.closest(".heart-btn");
  if(heart){heart.classList.toggle("active");showToast(heart.classList.contains("active")?"已加入收藏":"已取消收藏");}
  const filter=e.target.closest("[data-filter]");
  if(filter){setFilter(filter.dataset.filter);document.querySelector("#nav").classList.remove("open");}
});

document.querySelector("#searchForm").addEventListener("submit",e=>{e.preventDefault();query=document.querySelector("#searchInput").value.trim();filterProducts();document.querySelector("#products").scrollIntoView();});
document.querySelector("#clearSearch").addEventListener("click",()=>{query="";document.querySelector("#searchInput").value="";setFilter("all");});
document.querySelector("#cartBtn").addEventListener("click",()=>toggleCart(true));
document.querySelector("#closeCart").addEventListener("click",()=>toggleCart(false));
backdrop.addEventListener("click",()=>toggleCart(false));
document.querySelector("#menuBtn").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelector("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("优惠码已发送，请查收邮箱");e.target.reset();});
const dialog=document.querySelector("#bookingDialog");
document.querySelector("#bookBtn").addEventListener("click",()=>dialog.showModal());
document.querySelector("#closeDialog").addEventListener("click",()=>dialog.close());
document.querySelector("#bookingForm").addEventListener("submit",e=>{e.preventDefault();dialog.close();showToast("预约已提交，我们会尽快联系你");e.target.reset();});
document.querySelector(".checkout-btn").addEventListener("click",()=>showToast("演示站点：结账功能待接入 Shopify"));

renderProducts();
renderCart();
