
const cl = console.log;

const productForm = document.getElementById('productForm');
const productContainer = document.getElementById('productContainer');
const productNameControl = document.getElementById('productName');
const productPriceControl = document.getElementById('productPrice');
const productDescriptionControl = document.getElementById('productDescription');
const productImageControl = document.getElementById('productImage');
const addProductBtn = document.getElementById('addProductBtn');
const updateProductBtn = document.getElementById('updateProductBtn');


// DATABASE

let productArr = [
    {
        productName: "Laptop",
        productPrice: 4999,
        productDescription: "High-performance Laptop",
        productImage: "https://img.magnific.com/free-photo/laptop-with-sun-background_1232-429.jpg?semt=ais_hybrid&w=740&q=80",
        productId: "111"
    },
    {
        productName: "Headphones",
        productPrice: 1999,
        productDescription: "Premium wireless headphones",
        productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        productId: "333"
    },
    {
        productName: "Smart phone",
        productPrice: 2499,
        productDescription: "Stylish smat phone",
        productImage: "https://png.pngtree.com/png-clipart/20250309/original/pngtree-latest-model-mobile-phone-png-image_20609849.png",
        productId: "444"
    }
];


// CREATE + READ FUNCTIONALITY
  
function createProduct(arr) {

    let result = "";

    arr.forEach((ele, i) => {

        result += `
        <div class="col-md-4 mb-4">

            <div class="card product-card">

                <img
                src="${ele.productImage}"
                class="product-img"
                alt="${ele.productName}"
                onerror="this.src='https://placehold.co/600x400?text=Product+Image'">

                <div class="card-body">

                    <h5 class="card-title">
                        ${ele.productName}
                    </h5>

                    <h5 class="product-price">
                        ₹${ele.productPrice}
                    </h5>

                    <p class="product-description">
                        ${ele.productDescription}
                    </p>

                    <button class="btn btn-primary"
                    data-id="${ele.productId}"
                    onclick="onEdit(this)">
                        Edit
                    </button>

                    <button class="btn btn-danger"
                    data-id="${ele.productId}"
                    onclick="onRemove(this)">
                        Delete
                    </button>

                </div>
            </div>
        </div>`;
    });

    productContainer.innerHTML = result;
}

createProduct(productArr);


// ADD PRODUCT FUNCTIONALITY

function onProductAdd(eve) {

    eve.preventDefault();

    let productObj = {

        productName: productNameControl.value,

        productPrice: productPriceControl.value,

        productDescription: productDescriptionControl.value,

        productImage: productImageControl.value,

        productId: crypto.randomUUID()

    };

    console.log(productObj);

    productArr.push(productObj);

    createProduct(productArr);

    productForm.reset();

    console.log(productArr);
}


// EDIT PRODUCT FUNCTIONALITY

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = productArr.find(pro => {return pro.productId == EDIT_ID});

    if (!EDIT_OBJ) return;

    productNameControl.value = EDIT_OBJ.productName;

    productPriceControl.value = EDIT_OBJ.productPrice;

    productDescriptionControl.value = EDIT_OBJ.productDescription;

    productImageControl.value = EDIT_OBJ.productImage;

    productForm.setAttribute('data-edit-id', EDIT_ID);

    addProductBtn.classList.add('d-none');

    updateProductBtn.classList.remove('d-none');

    
}


// UPDATE PRODUCT FUNCTIONALITY

function onProductUpdate() {

    let UPDATE_ID = productForm.getAttribute('data-edit-id');

    let UPDATED_OBJ = {

        productName: productNameControl.value,

        productPrice: productPriceControl.value,

        productDescription: productDescriptionControl.value,

        productImage: productImageControl.value,

        productId: UPDATE_ID

    };

    let getIndex = productArr.findIndex(pro => {return pro.productId == UPDATE_ID});

    productArr[getIndex] = UPDATED_OBJ;

    createProduct(productArr);

    productForm.reset();

    updateProductBtn.classList.add('d-none');

    addProductBtn.classList.remove('d-none');

    productForm.removeAttribute('data-edit-id');
}


// DELETE PRODUCT FUNCTIONALITY

function onRemove(ele) {

    let getConfirm = confirm('Are you sure you want to delete this product?');

    if (getConfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = productArr.findIndex(product => {return product.productId == REMOVE_ID;
        });
         
        if (removeIndex === -1)return;
        productArr.splice(removeIndex, 1);

        createProduct(productArr);
    }
}


// EVENT LISTENERS

productForm.addEventListener('submit', onProductAdd);

updateProductBtn.addEventListener('click', onProductUpdate);
