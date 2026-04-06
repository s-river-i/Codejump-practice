const products =[
    {
        id: 1,
        image: "img/item1.jpg"
    },
    {
        id: 2,
        image: "img/item2.jpg"
    },
    {
        id: 3,
        image: "img/item3.jpg"
    },
    {
        id: 4,
        image: "img/item4.jpg"
    },
    {
        id: 5,
        image: "img/item5.jpg"
    },
    {
        id: 6,
        image: "img/item6.jpg"
    },
    {
        id: 7,
        image: "img/item7.jpg"
    },
    {
        id: 8,
        image: "img/item8.jpg"
    },
    {
        id: 9,
        image: "img/item9.jpg"
    },
    {
        id: 10,
        image: "img/item10.jpg"
    },
    {
        id: 11,
        image: "img/item11.jpg"
    },
    {
        id: 12,
        image: "img/item12.jpg"
    },
    {
        id: 13,
        image: "img/item13.jpg"
    },
    {
        id: 14,
        image: "img/item14.jpg"
    },
    {
        id: 15,
        image: "img/item15.jpg"
    },
    {
        id: 16,
        image: "img/item16.jpg"
    }
];

const hamberger = document.getElementById("js-menu-btn");

hamberger.addEventListener("click", function () {
    this.classList.toggle("active");
    document.body.classList.toggle("active");
});

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const targetProduct = products.find((product) => product.id === id);

if (targetProduct) {
    document.getElementById("js-product-img").src = targetProduct.image;
} else {
    document.getElementById("js-product-img").alt = "Product not found";
}
