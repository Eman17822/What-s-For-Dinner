var meals= [
    {
        mealImg : "image/meal-1.jpg",
        ratingAverage : 4.7,
        ratingQuantity : "1,250 reviews",
        prepTimeDisplay : "—",
        cookTimeDisplay : "—",
        servingsDisplay : "—",
        difficultyBadge : "New",
        categoryBadge : "Electronics",
        recipeName : "UltraBook Pro X15",
        recipeDescription : "High-performance laptop with 15-inch display and ultra-thin design.",
        timeWarning : false,
        ingredients : [
            "Intel Core i7 Processor",
            "16GB RAM",
            "512GB SSD",
            "Backlit Keyboard",
            "IPS Display",
            "Wi-Fi 6"
        ],
        instructions : [
            "Unbox the laptop carefully.",
            "Connect the charger to fully power the device.",
            "Complete the initial setup.",
            "Install security updates.",
            "Customize system settings."
        ],
        nutrition : {
            calories : "—",
            protein : "—",
            carbohydrates : "—",
            fat : "—",
            fiber : "—",
            sodium : "—"
        },
        tips : [
            "Keep the system updated.",
            "Avoid blocking the cooling vents.",
            "Use a laptop stand for better airflow."
        ]
    },

    {
        mealImg: "image/meal-1.png",
        ratingAverage: 4.9,
        ratingQuantity: "3,500 reviews",
        prepTimeDisplay: "—",
        cookTimeDisplay: "—",
        servingsDisplay: "—",
        difficultyBadge: "Hot",
        categoryBadge: "Smartphones",
        recipeName: "Galaxy Neo Max 5G",
        recipeDescription: "Premium smartphone with high-speed 5G and pro camera system.",
        timeWarning: true,
        ingredients: [
            "6.7-inch OLED Display",
            "Triple Camera System",
            "5G Connectivity",
            "128GB Storage",
            "Fast Charging 45W"
        ],
        instructions: [
            "Insert SIM card.",
            "Power on the phone.",
            "Login with your account.",
            "Customize home screen.",
            "Set up cloud backup."
        ],
        nutrition: {
            calories: "—",
            protein: "—",
            carbohydrates: "—",
            fat: "—",
            fiber: "—",
            sodium: "—"
        },
        tips: [
            "Use a protective case.",
            "Enable battery saver mode.",
            "Back up your photos regularly."
        ]
    },

    {
        mealImg: "image/gallery-2.jpg",
        ratingAverage: 4.6,
        ratingQuantity: "890 reviews",
        prepTimeDisplay: "—",
        cookTimeDisplay: "—",
        servingsDisplay: "—",
        difficultyBadge: "Easy",
        categoryBadge: "Audio",
        recipeName: "AeroSound Noise Cancelling Headphones",
        recipeDescription: "Wireless headphones with deep bass and advanced noise cancellation.",
        timeWarning: false,
        ingredients: [
            "Bluetooth 5.3",
            "Active Noise Cancellation",
            "40 Hours Battery",
            "Fast Charging USB-C",
            "Foldable Design"
        ],
        instructions: [
            "Charge the headphones fully.",
            "Turn on Bluetooth mode.",
            "Pair with your device.",
            "Adjust sound settings.",
            "Use noise cancellation mode."
        ],
        nutrition: {
            calories: "—",
            protein: "—",
            carbohydrates: "—",
            fat: "—",
            fiber: "—",
            sodium: "—"
        },
        tips: [
            "Store in a carrying case.",
            "Avoid exposure to moisture.",
            "Lower volume to protect hearing."
        ]
    },

    {
        mealImg: "image/gallery-5 (1).jpg",
        ratingAverage: 4.8,
        ratingQuantity: "2,150 reviews",
        prepTimeDisplay: "—",
        cookTimeDisplay: "—",
        servingsDisplay: "—",
        difficultyBadge: "Medium",
        categoryBadge: "Cameras",
        recipeName: "ProShot Mirrorless Camera Z9",
        recipeDescription: "High-end mirrorless camera with 8K video and pro autofocus performance.",
        timeWarning: false,
        ingredients: [
            "45MP Sensor",
            "8K Video Recording",
            "Fast Autofocus System",
            "Interchangeable Lenses",
            "Touchscreen Display"
        ],
        instructions: [
            "Attach the lens properly.",
            "Insert memory card.",
            "Set shooting mode.",
            "Adjust ISO, shutter, and aperture.",
            "Start shooting photos or videos."
        ],
        nutrition: {
            calories: "—",
            protein: "—",
            carbohydrates: "—",
            fat : "—",
            fiber : "—",
            sodium : "—"
        },
        tips: [
            "Use a tripod for stability.",
            "Clean the lens regularly.",
            "Shoot in RAW for best quality."
        ]
    },

    {
        mealImg: "image/gallery-2.jpg",
        ratingAverage: 4.7,
        ratingQuantity: "1,980 reviews",
        prepTimeDisplay: "—",
        cookTimeDisplay: "—",
        servingsDisplay: "—",
        difficultyBadge: "Easy",
        categoryBadge: "Wearables",
        recipeName: "FitTime S7 Smartwatch",
        recipeDescription: "Advanced smartwatch with fitness tracking, GPS, and AMOLED display.",
        timeWarning: false,
        ingredients: [
            "AMOLED Display",
            "Built-in GPS",
            "Heart Rate Monitor",
            "Sleep Tracking",
            "Water Resistant"
        ],
        instructions: [
            "Charge the watch.",
            "Connect to phone app.",
            "Sync health data.",
            "Customize watch faces.",
            "Enable fitness tracking."
        ],
        nutrition: {
            calories: "—",
            protein: "—",
            carbohydrates: "—",
            fat: "—",
            fiber: "—",
            sodium: "—"
        },
        tips: [
            "Keep the sensor area clean.",
            "Update software regularly.",
            "Use power-saving mode at night."
        ]
    }
];


var lastRandomNumber = generateUniqueRandomNumber(0, meals.length-1);

function generateUniqueRandomNumber(min , max) {
    var newRandomNumber;
    do {
        newRandomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        
    } while (newRandomNumber === lastRandomNumber);
    
    lastRandomNumber = newRandomNumber;
    
    return newRandomNumber;
}


var cardImg = document.querySelector('.card-img img')

var ratingAverage = document.getElementById('rating-average')
var ratingQuantity = document.getElementById('rating-quantity')

var prepTimeDisplay = document.getElementById('prep-time-display')
var cookTimeDisplay = document.getElementById('cook-time-display')
var servingsDisplay = document.getElementById('servings-display')

var difficultyBadge = document.getElementById('difficulty-badge')
var categoryBadge = document.getElementById('category-badge')

var recipeName = document.getElementById('recipe-name')
var recipeDescription = document.getElementById('recipe-description')

var timeWarning = document.getElementById('time-warning')

var ingredients = document.getElementById('ingredients-list')

var instructions = document.getElementById('instructions-list')

var calories = document.getElementById('calories-value')
var protein = document.getElementById('protein-value')
var carbohydrates = document.getElementById('carbohydrates-value')
var fat = document.getElementById('fat-value')
var fiber = document.getElementById('fiber-value')
var sodium = document.getElementById('sodium-value')

var tips = document.getElementById('tips')

function randomMeal(meal){
    cardImg.src = `${meals[meal].mealImg}`;

    ratingAverage.innerHTML = meals[meal].ratingAverage;
    ratingQuantity.innerHTML = meals[meal].ratingQuantity;

    prepTimeDisplay.innerHTML = meals[meal].prepTimeDisplay;
    cookTimeDisplay.innerHTML = meals[meal].cookTimeDisplay;
    servingsDisplay.innerHTML = meals[meal].servingsDisplay;

    difficultyBadge.innerHTML = meals[meal].difficultyBadge;
    categoryBadge.innerHTML = meals[meal].categoryBadge;

    recipeName.innerHTML = meals[meal].recipeName;
    recipeDescription.innerHTML = meals[meal].recipeDescription;

    meals[meal].timeWarning == false ? timeWarning.classList.add('d-none'):timeWarning.classList.remove('d-none');

    ingredients.innerHTML = ` `;
    for (var i = 0; i < meals[meal].ingredients.length; i++) {
        ingredients.innerHTML += `
        
        <li class="d-flex align-items-start">
            <div
                class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold mt-0.5 me-3 flex-shrink-0">
                ${i+1}
            </div>
            <span class="text-gray-700">${meals[meal].ingredients[i]}</span>
        </li>
        ` 
    }

    instructions.innerHTML = ` `;
    for (var i = 0; i < meals[meal].instructions.length; i++) {
        instructions.innerHTML += `
        
        <div class="Instructions-content  d-flex align-items-start">
            <div
                class="num d-flex align-items-center justify-content-center text-white fw-bold me-3 flex-shrink-0">
                ${i+1}
            </div>
            <div class="tx flex-1 pt-2">
                <p>${meals[meal].instructions[i]}</p>
            </div>
        </div>
        ` 
    }

    calories.innerHTML = meals[meal].nutrition.calories;
    protein.innerHTML = meals[meal].nutrition.protein;
    carbohydrates.innerHTML = meals[meal].nutrition.carbohydrates;
    fat.innerHTML = meals[meal].nutrition.fat;
    fiber.innerHTML = meals[meal].nutrition.fiber;
    sodium.innerHTML = meals[meal].nutrition.sodium;

    tips.innerHTML = ` `;
    for (var i = 0; i < meals[meal].tips.length; i++) {
        tips.innerHTML += `
            <div class="Chef-content d-flex align-items-start">
                <i class="fa-solid fa-check-circle me-3 mt-1"></i>
                <p>
                    ${meals[meal].tips[i]}
                </p>
            </div>
        `    
    }
}

randomMeal(lastRandomNumber)


var tryAnotherBtn = document.querySelector('#try-another-btn')
tryAnotherBtn.addEventListener("click",()=>{
    console.log(lastRandomNumber);
    lastRandomNumber = generateUniqueRandomNumber(0, meals.length-1);
    randomMeal(lastRandomNumber)

})