const header = document.querySelector("header");
const cartIcon = header.lastElementChild;
const cart = document.querySelector(".cart");
cartIcon.addEventListener("click", () => {
    cart.classList.toggle("show");
});

const headerMenu = document.querySelector("header");
const cartIconMenu = headerMenu.firstElementChild;
const cartMenu = document.querySelector(".cartMenu");
cartIconMenu.addEventListener("click", () => {
    cartMenu.classList.toggle("showMenu");
});

const closeCart = document.querySelector(".cart__close");
closeCart.addEventListener("click", () => {
    cart.classList.remove("show");
});

const closeCartMenu = document.querySelector(".cartMenu__close");
closeCartMenu.addEventListener("click", () => {
    cartMenu.classList.remove("showMenu");
});

const iconRemove = document.querySelectorAll(".remove");
iconRemove.forEach(elem => {
    elem.addEventListener("click", () => {
        const elementParent = elem.parentElement;
        elementParent.remove();
    })
});

function badgeAdd() {
    const numeroProd = document.getElementsByClassName("cartMenu__item");
    const badgAdd = numeroProd.length;
    const badge = document.querySelector(".badge");
    badge.innerHTML = badgAdd;
}

function badgeDelete() {
    const numeroProd = document.getElementsByClassName("cartMenu__item");
    const badgADelete = numeroProd.length - 1;
    const badge = document.querySelector(".badge");
    badge.innerHTML = badgADelete;
}

function agregarProductos(id, alt, imagen, titulo, precio ) {
    const cartProdL = document.querySelector(".cartMenu__Products");
    const cartProdR = document.querySelector(".cart__Products");
    const sectionL = document.createElement("section");
    sectionL.classList.add("cartMenu__item");
    const sectionR = document.createElement("section");
    sectionR.classList.add("cart__item");
    cartProdL.appendChild(sectionL); 
    cartProdR.appendChild(sectionR); 
    const cartL = document.querySelector(".cartMenu__Products");
    const cartR = document.querySelector(".cart__Products");
    const cartItemL = cartL.lastElementChild;
    const cartItemR = cartR.lastElementChild;
    //Creando id
    const idProd = document.createElement("p"); 
    idProd.classList.add("idProducto");
    idProd.innerText = id;
    idProd.setAttribute("hidden", "true");
    cartItemL.appendChild(idProd);  
    //Creando elemento img
    const imgProdL = document.createElement("img");
    imgProdL.classList.add("cartMenu__img");
    imgProdL.setAttribute("alt", alt);
    imgProdL.setAttribute("src", imagen);
    cartItemL.appendChild(imgProdL);
    const imgProdR = document.createElement("img");
    imgProdR.classList.add("cart__img");
    imgProdR.setAttribute("alt", alt);
    imgProdR.setAttribute("src", imagen);
    cartItemR.appendChild(imgProdR);
    //Creando elemento p
    const priceL = document.createElement("p");
    priceL.classList.add("cartMenu__description");
    priceL.innerText = titulo;
    cartItemL.appendChild(priceL);
    const pricelR = document.createElement("p");
    pricelR.classList.add("cart__description");
    pricelR.innerText = titulo;
    cartItemR.appendChild(pricelR);
    //Creando otro elemento p
    const pl2 = document.createElement("p");
    pl2.classList.add("cartMenu__price");
    pl2.innerText = precio;
    pl2.id = "cartMenuPrecio"
    cartItemL.appendChild(pl2);
    const pr2 = document.createElement("p");
    pr2.classList.add("cart__price");
    pr2.innerText = precio;
    pr2.id = "cartMenuPrecio"
    cartItemR.appendChild(pr2);
    //Creando otro elemento i
    const iL = document.createElement("i");
    iL.classList.add("removeProductoL");
    cartItemL.appendChild(iL);
    const iR = document.createElement("i");
    iR.classList.add("removeProductoR");
    cartItemR.appendChild(iR);
    //Creando icono de borrar
    const iconDeleteL = document.createElement("img");
    iconDeleteL.classList.add("cartMenu__icon", "borrarProductoL");
    iconDeleteL.setAttribute("src", "img/delet.png");
    const iconDeleteR = document.createElement("img");
    iconDeleteR.classList.add("cartMenu__icon", "borrarProductoR");
    iconDeleteR.setAttribute("src", "img/delet.png");
    const iDeleteL = document.querySelector(".removeProductoL");
    const iDeleteR = document.querySelector(".removeProductoR");
    cartItemL.appendChild(iconDeleteL);
    cartItemR.appendChild(iconDeleteR);
    badgeAdd();
    iconDeleteL.addEventListener("click", () => {
        badgeDelete();
        const borrarL = iconDeleteL.parentElement;
        const borrarR = iconDeleteR.parentElement;
        borrarL.remove();            
        borrarR.remove();            
    });

    iconDeleteR.addEventListener("click", () => {
        badgeDelete();
        const borrarR = iconDeleteR.parentElement;
        const borrarL = iconDeleteL.parentElement;
        borrarR.remove();            
        borrarL.remove();
    });
}

function productosCar() {
    const idProdCart = document.querySelectorAll(".cartMenu__item");
    const ids = [];
    idProdCart.forEach(element => {
        const id = element.querySelector(".idProducto");
        ids.push(id.innerHTML);
    });
    return ids;
}

/*const prod = document.querySelectorAll(".products__btn");
prod.forEach(elem => {
    elem.addEventListener("click", () => {
        const padre = elem.parentElement;
        const id = padre.querySelector(".idProd");
        const imgProd = padre.querySelector(".products__item img");
        const h3 = padre.querySelector(".products__item h3");
        const h4 = padre.querySelector(".products__item h4");
        const idProd = id.innerHTML;
        const alt = h3.innerHTML;
        const imagen = imgProd.src;
        const titulo = h3.innerHTML;
        const precio = h4.innerHTML;
        const productos = document.getElementsByClassName("badge");
        const badge = document.querySelector(".badge");
        const numProd = badge.innerHTML;
        const ids = productosCar();
        if(numProd == 0){
            agregarProductos(idProd, alt, imagen, titulo, precio);            
        }else if(ids.includes(idProd)){
            alert(`El articulo ${titulo} ya se encuentra en el carrito.`);
        }else {
            agregarProductos(idProd, alt, imagen, titulo, precio); 
        }
    });
});*/

const prod = document.querySelectorAll(".products__btn"); 
prod.forEach(elem => { 
  elem.addEventListener("click", () => {
      const padre = elem.parentElement; 
      const id = padre.querySelector(".idProd"); 
      const imgProd = padre.querySelector(".products__item img"); 
      const h3 = padre.querySelector(".products__item h3"); 
      const h4 = padre.querySelector(".products__item h4"); 
      const btn = padre.querySelector(".products__item button"); 
      const classElement = btn.getAttribute("class"); 
      const idProd = id.innerHTML; 
      const alt = h3.innerHTML; 
      const imagen = imgProd.src; 
      const titulo = h3.innerHTML; 
      const precio = h4.innerHTML; 
      const productos = document.getElementsByClassName("badge"); 
      const badge = document.querySelector(".badge"); 
      const numProd = badge.innerHTML; 
      const ids = productosCar();       
      if(classElement=="products__btn"){ 
          if(numProd == 0){ 
           agregarProductos(idProd, alt, imagen, titulo, precio); 
          }else if(ids.includes(idProd)){ 
            alert(`El articulo ${titulo} ya se encuentra en el carrito.`); 
          }else { 
            agregarProductos(idProd, alt, imagen, titulo, precio); 
          }
       }else{ 
          alert(`El articulo ${titulo} no esta disponible.`); 
       }
   });
 });


 //JQuery
 //$(selector).action();
 $(document).ready(function() {
    //$(".logo").before("<p>Adidas!!!</p>");
    $(".products section:first-child").addClass("promo");
    //$(".products section:nth-child(3)").addClass("promo");
    $(".promo").append("<span class='tag'></span>");
    //$(".promo").prepend("<hr>");
    //$("section").after("<em>AFTER</em>");

    const textoTitulo = $("#tenis").text();
    console.log(textoTitulo);

    $("#tenis").text("Tenis Adidas modificado por JQuery");

    const html = $("h3").html();
    console.log("Texto JQuery ", html);

    //$("h3").html("<i>JQuery</i>");
    //$(".products section:nth-child(2)").children().eq(2).html("<i>Children Method</i>");
    //const cssj = $(".promo img").css("width");
    //console.log("CSS JQeury", cssj);
    //$(".promo img").css("width", "400px");
    //$("img").attr("src", "https://th.bing.com/th/id/OIP.rMedesP21uCqrtwq6H2sUQHaEJ?rs=1&pid=ImgDetMain");
    //const imgj = $("img").attr("src");
    //console.log(imgj);
    //$(".products section:first-child").removeClass("promo");
    /*$("header i:last-child").click(function() {
        $(".cart").toggleClass("show");
    });*/
    //const nombre = $(".nombre").val();
    //console.log("Nombre por JQuery: ", nombre);
    /*$("header i:first-child").click(function() {
        $(this).css("background-color", "red");
    });*/
    $(".products__item").mouseenter(function(){
        $(this).css("width", "101%");
    });
    $(".products__item").mouseleave(function(){
        $(this).css("width", "100%");
    });
    /*$(document).scroll(function(){
        console.log("Haciendo Scroll");
    });*/
    $("input[type='text']").focus(function(){
        $(this).addClass("new-outline");
    });
    $("input[type='text']").blur(function(){
        $(this).removeClass("new-outline");
    });
    $("input[type='email']").focus(function(){
        $(this).addClass("new-outline");
    });
    $("input[type='email']").blur(function(){
        $(this).removeClass("new-outline");
    });
    $("textarea").focus(function(){
        $(this).addClass("new-outline");
    });
    $("textarea").blur(function(){
        $(this).removeClass("new-outline");
    });
    $(document).keyup(function(e){
        const cart = $(".cart")
        const classCart = cart.hasClass("show");
        const keyPress = e.keyCode;
        console.log(e);
        console.log(keyPress);
        if(classCart && keyPress == 32){
            cart.removeClass("show");
        }
    });
    /*$(".show-form").click(function(){
        $("form").show();
    });*/
    /*$(".hide-form").click(function(){
        $("form").hide();
    });*/
    $(document).ready(function(){
        $("form").hide();
        $(".modal").hide();
    });
    $(".logo").click(function(){
        $(".modal").fadeIn(1500, function(){
        
        });
    });
    $(".modal i").click(function(){
        $(this).parent().fadeOut(1000, function(){

        });
    });
    /*$(".logo").click(function(){
        $(".modal").fadeToggle();
    });*/
    $(".contacto .show-form").click(function(){
        $("form").slideDown(1500);
        console.log("Mostrando formulario");
    });
    $(".contacto .hide-form").click(function(){
        $("form").slideUp(1500);
    });
    $(".toogle-form").click(function() {
        $("form").slideToggle();
    });
    
    $(".tag").click(function(){
        $(".logo").animate({
            width: "50px",
            opacity: ".5",
            right: "500px",
        });
    });
    $("#ejemplo").click(function(){
        $("#ejemploP").fadeIn(5000);
    });
    $("div").click(function(){
        $("p").prepend("<h6>Saludos!!!</h6>");
    });
    $("#examen").click(function(){
        $("#articuloPrueba").html("<p>Este es un texto html agregado a un article</p>");
    });
    $("#divColor").click(function(){
        $(this).css("background-color", "yellow");
    });
    $("#btnP").click(function(){
        $(".add:last-child").append("<h6>Hola H6 agregado mediante click a botón./h6>");
    });
    $("button").click(function(){
        $(this).addClass("addClass");
    });
    $("#btnFade").click(function(){
        $("#divFade").fadeIn("slow");
    });
 });