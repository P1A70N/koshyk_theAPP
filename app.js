const ingredients = [
  { id: "chicken", name: "курица", category: "protein", aliases: ["куриная грудка", "филе"] },
  { id: "turkey", name: "индейка", category: "protein", aliases: ["филе индейки"] },
  { id: "eggs", name: "яйца", category: "protein", aliases: ["яйцо"] },
  { id: "tuna", name: "тунец", category: "protein", aliases: ["консервы тунец"] },
  { id: "salmon", name: "лосось", category: "protein", aliases: ["красная рыба"] },
  { id: "tofu", name: "тофу", category: "protein", aliases: ["соевый сыр"] },
  { id: "cottage", name: "творог", category: "dairy", aliases: ["мягкий творог"] },
  { id: "yogurt", name: "йогурт", category: "dairy", aliases: ["греческий йогурт"] },
  { id: "cheese", name: "сыр", category: "dairy", aliases: ["пармезан", "моцарелла"] },
  { id: "milk", name: "молоко", category: "dairy", aliases: ["растительное молоко"] },
  { id: "buckwheat", name: "гречка", category: "grain", aliases: ["гречневая крупа"] },
  { id: "rice", name: "рис", category: "grain", aliases: ["бурый рис"] },
  { id: "pasta", name: "паста", category: "grain", aliases: ["макароны", "спагетти"] },
  { id: "oats", name: "овсянка", category: "grain", aliases: ["овсяные хлопья"] },
  { id: "bread", name: "хлеб", category: "grain", aliases: ["тост", "лаваш"] },
  { id: "potato", name: "картофель", category: "vegetable", aliases: ["картошка"] },
  { id: "tomato", name: "томаты", category: "vegetable", aliases: ["помидоры"] },
  { id: "cucumber", name: "огурцы", category: "vegetable", aliases: ["огурец"] },
  { id: "pepper", name: "перец", category: "vegetable", aliases: ["болгарский перец"] },
  { id: "zucchini", name: "кабачок", category: "vegetable", aliases: ["цуккини"] },
  { id: "broccoli", name: "брокколи", category: "vegetable", aliases: ["капуста брокколи"] },
  { id: "spinach", name: "шпинат", category: "vegetable", aliases: ["зелень"] },
  { id: "mushrooms", name: "грибы", category: "vegetable", aliases: ["шампиньоны"] },
  { id: "carrot", name: "морковь", category: "vegetable", aliases: ["морковка"] },
  { id: "onion", name: "лук", category: "vegetable", aliases: ["репчатый лук"] },
  { id: "avocado", name: "авокадо", category: "fruit", aliases: ["авокадо хасс"] },
  { id: "banana", name: "банан", category: "fruit", aliases: ["бананы"] },
  { id: "apple", name: "яблоко", category: "fruit", aliases: ["яблоки"] },
  { id: "berries", name: "ягоды", category: "fruit", aliases: ["клубника", "черника"] },
  { id: "beans", name: "фасоль", category: "legume", aliases: ["красная фасоль"] },
  { id: "chickpeas", name: "нут", category: "legume", aliases: ["турецкий горох"] },
  { id: "lentils", name: "чечевица", category: "legume", aliases: ["красная чечевица"] },
  { id: "oliveoil", name: "оливковое масло", category: "pantry", aliases: ["масло"] },
  { id: "garlic", name: "чеснок", category: "pantry", aliases: ["зубчик чеснока"] },
  { id: "lemon", name: "лимон", category: "pantry", aliases: ["лимонный сок"] },
  { id: "honey", name: "мед", category: "pantry", aliases: ["мёд"] },
  { id: "soy", name: "соевый соус", category: "pantry", aliases: ["соус соевый"] },
  { id: "nuts", name: "орехи", category: "pantry", aliases: ["миндаль", "грецкие орехи"] }
];

const prices = {
  chicken: 260,
  turkey: 310,
  eggs: 120,
  tuna: 190,
  salmon: 420,
  tofu: 210,
  cottage: 140,
  yogurt: 130,
  cheese: 180,
  milk: 110,
  buckwheat: 95,
  rice: 90,
  pasta: 95,
  oats: 80,
  bread: 75,
  potato: 80,
  tomato: 170,
  cucumber: 120,
  pepper: 160,
  zucchini: 140,
  broccoli: 190,
  spinach: 150,
  mushrooms: 170,
  carrot: 70,
  onion: 55,
  avocado: 180,
  banana: 100,
  apple: 110,
  berries: 240,
  beans: 120,
  chickpeas: 115,
  lentils: 100,
  oliveoil: 230,
  garlic: 45,
  lemon: 75,
  honey: 220,
  soy: 140,
  nuts: 210
};

const recipes = [
  {
    id: "chicken-buckwheat-bowl",
    title: "Боул с курицей и гречкой",
    description: "Сытный ужин с нормальным белком, овощами и понятной готовкой на будний день.",
    time: 25,
    servings: 2,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    tags: ["healthy", "protein", "budget"],
    ingredients: [
      { id: "chicken", amount: "250 г" },
      { id: "buckwheat", amount: "160 г" },
      { id: "cucumber", amount: "1 шт." },
      { id: "tomato", amount: "2 шт." },
      { id: "yogurt", amount: "3 ст. л." },
      { id: "garlic", amount: "1 зубчик" }
    ],
    nutrition: { kcal: 520, protein: 42, fat: 14, carbs: 54 },
    steps: [
      "Отварите гречку до мягкости и слегка посолите.",
      "Курицу нарежьте, обжарьте на сухой сковороде или с каплей масла.",
      "Нарежьте овощи, смешайте йогурт с чесноком.",
      "Соберите боул: гречка, курица, овощи и соус."
    ]
  },
  {
    id: "shakshuka",
    title: "Шакшука с томатами",
    description: "Быстрый завтрак или ужин из яиц, томатов и перца с ярким вкусом.",
    time: 18,
    servings: 2,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "healthy", "budget", "veggie"],
    ingredients: [
      { id: "eggs", amount: "4 шт." },
      { id: "tomato", amount: "3 шт." },
      { id: "pepper", amount: "1 шт." },
      { id: "onion", amount: "1 шт." },
      { id: "garlic", amount: "1 зубчик" },
      { id: "bread", amount: "2 ломтика" }
    ],
    nutrition: { kcal: 410, protein: 24, fat: 21, carbs: 34 },
    steps: [
      "Обжарьте лук, чеснок и перец до мягкости.",
      "Добавьте нарезанные томаты и тушите 6-8 минут.",
      "Сделайте углубления, вбейте яйца и готовьте под крышкой.",
      "Подавайте с хлебом или лавашом."
    ]
  },
  {
    id: "tuna-rice-salad",
    title: "Рисовый салат с тунцом",
    description: "Холодное блюдо, которое удобно взять с собой и легко собрать из запасов.",
    time: 20,
    servings: 2,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "protein", "budget"],
    ingredients: [
      { id: "tuna", amount: "1 банка" },
      { id: "rice", amount: "150 г" },
      { id: "cucumber", amount: "1 шт." },
      { id: "eggs", amount: "2 шт." },
      { id: "yogurt", amount: "2 ст. л." },
      { id: "lemon", amount: "0,5 шт." }
    ],
    nutrition: { kcal: 475, protein: 35, fat: 12, carbs: 58 },
    steps: [
      "Отварите рис и яйца, остудите.",
      "Нарежьте огурец и яйца, разберите тунец вилкой.",
      "Смешайте йогурт с лимонным соком.",
      "Соедините все ингредиенты и заправьте соусом."
    ]
  },
  {
    id: "lentil-soup",
    title: "Чечевичный суп",
    description: "Теплый бюджетный суп с растительным белком и мягкой текстурой.",
    time: 30,
    servings: 3,
    difficulty: "средне",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    tags: ["healthy", "budget", "veggie"],
    ingredients: [
      { id: "lentils", amount: "180 г" },
      { id: "carrot", amount: "1 шт." },
      { id: "onion", amount: "1 шт." },
      { id: "tomato", amount: "2 шт." },
      { id: "garlic", amount: "1 зубчик" },
      { id: "lemon", amount: "по вкусу" }
    ],
    nutrition: { kcal: 390, protein: 22, fat: 8, carbs: 58 },
    steps: [
      "Обжарьте лук, морковь и чеснок.",
      "Добавьте томаты, чечевицу и воду.",
      "Варите около 20 минут до мягкости чечевицы.",
      "Пробейте часть супа блендером и добавьте лимонный сок."
    ]
  },
  {
    id: "salmon-potato-tray",
    title: "Лосось с картофелем",
    description: "Почти ресторанный ужин, который готовится на одном противне.",
    time: 35,
    servings: 2,
    difficulty: "средне",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    tags: ["healthy", "protein"],
    ingredients: [
      { id: "salmon", amount: "300 г" },
      { id: "potato", amount: "400 г" },
      { id: "broccoli", amount: "200 г" },
      { id: "lemon", amount: "1 шт." },
      { id: "oliveoil", amount: "1 ст. л." },
      { id: "garlic", amount: "1 зубчик" }
    ],
    nutrition: { kcal: 610, protein: 39, fat: 29, carbs: 48 },
    steps: [
      "Нарежьте картофель и отправьте в духовку на 15 минут.",
      "Добавьте лосось, брокколи, лимон, чеснок и масло.",
      "Запекайте еще 15-18 минут при 190 градусах.",
      "Подавайте сразу, полив соком лимона."
    ]
  },
  {
    id: "tofu-noodles",
    title: "Паста с тофу и овощами",
    description: "Вегетарианский вариант с насыщенным соусом и хорошей долей белка.",
    time: 22,
    servings: 2,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "healthy", "veggie", "protein"],
    ingredients: [
      { id: "tofu", amount: "220 г" },
      { id: "pasta", amount: "180 г" },
      { id: "pepper", amount: "1 шт." },
      { id: "zucchini", amount: "1 шт." },
      { id: "soy", amount: "2 ст. л." },
      { id: "garlic", amount: "1 зубчик" }
    ],
    nutrition: { kcal: 540, protein: 28, fat: 16, carbs: 70 },
    steps: [
      "Отварите пасту до состояния al dente.",
      "Обжарьте тофу кубиками до золотистой корочки.",
      "Добавьте овощи, чеснок и соевый соус.",
      "Смешайте с пастой и прогрейте вместе 1 минуту."
    ]
  },
  {
    id: "oatmeal-berries",
    title: "Овсянка с ягодами и орехами",
    description: "Завтрак без лишней возни, который держит сытость до обеда.",
    time: 10,
    servings: 1,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "healthy", "budget", "veggie"],
    ingredients: [
      { id: "oats", amount: "60 г" },
      { id: "milk", amount: "180 мл" },
      { id: "berries", amount: "80 г" },
      { id: "banana", amount: "1 шт." },
      { id: "nuts", amount: "20 г" },
      { id: "honey", amount: "1 ч. л." }
    ],
    nutrition: { kcal: 430, protein: 14, fat: 15, carbs: 62 },
    steps: [
      "Сварите овсянку на молоке или воде.",
      "Добавьте банан, ягоды и орехи.",
      "Подсластите медом по желанию.",
      "Подавайте теплой или как overnight oats."
    ]
  },
  {
    id: "turkey-avocado-toast",
    title: "Тост с индейкой и авокадо",
    description: "Быстрый перекус с белком, полезными жирами и свежими овощами.",
    time: 12,
    servings: 1,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "healthy", "protein"],
    ingredients: [
      { id: "turkey", amount: "120 г" },
      { id: "bread", amount: "2 ломтика" },
      { id: "avocado", amount: "0,5 шт." },
      { id: "tomato", amount: "1 шт." },
      { id: "spinach", amount: "горсть" },
      { id: "lemon", amount: "по вкусу" }
    ],
    nutrition: { kcal: 455, protein: 31, fat: 20, carbs: 38 },
    steps: [
      "Поджарьте хлеб до хруста.",
      "Разомните авокадо с лимонным соком.",
      "Выложите индейку, томаты и шпинат.",
      "Соберите тост и подавайте сразу."
    ]
  },
  {
    id: "mushroom-pasta",
    title: "Паста с грибами и сыром",
    description: "Комфортная паста для вечера, когда хочется вкусно и без сложных продуктов.",
    time: 24,
    servings: 2,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "budget", "veggie"],
    ingredients: [
      { id: "pasta", amount: "200 г" },
      { id: "mushrooms", amount: "250 г" },
      { id: "cheese", amount: "60 г" },
      { id: "yogurt", amount: "3 ст. л." },
      { id: "onion", amount: "1 шт." },
      { id: "garlic", amount: "1 зубчик" }
    ],
    nutrition: { kcal: 560, protein: 22, fat: 18, carbs: 76 },
    steps: [
      "Отварите пасту и сохраните немного воды.",
      "Обжарьте лук, грибы и чеснок.",
      "Добавьте йогурт, сыр и пару ложек воды от пасты.",
      "Смешайте с пастой до кремовой текстуры."
    ]
  },
  {
    id: "chickpea-salad",
    title: "Салат с нутом и овощами",
    description: "Хрустящий салат, который закрывает голод и хорошо подходит для обеда.",
    time: 15,
    servings: 2,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "healthy", "budget", "veggie"],
    ingredients: [
      { id: "chickpeas", amount: "200 г" },
      { id: "cucumber", amount: "1 шт." },
      { id: "tomato", amount: "2 шт." },
      { id: "pepper", amount: "1 шт." },
      { id: "lemon", amount: "0,5 шт." },
      { id: "oliveoil", amount: "1 ст. л." }
    ],
    nutrition: { kcal: 430, protein: 18, fat: 15, carbs: 55 },
    steps: [
      "Промойте нут, если используете консервированный.",
      "Нарежьте овощи крупными кусочками.",
      "Смешайте лимонный сок с маслом.",
      "Заправьте салат и дайте постоять 5 минут."
    ]
  },
  {
    id: "cottage-banana-bowl",
    title: "Творожный боул с бананом",
    description: "Сладкий белковый завтрак или десерт без сложной готовки.",
    time: 7,
    servings: 1,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?auto=format&fit=crop&w=900&q=80",
    tags: ["quick", "healthy", "protein", "budget"],
    ingredients: [
      { id: "cottage", amount: "200 г" },
      { id: "banana", amount: "1 шт." },
      { id: "berries", amount: "60 г" },
      { id: "nuts", amount: "15 г" },
      { id: "honey", amount: "1 ч. л." },
      { id: "yogurt", amount: "2 ст. л." }
    ],
    nutrition: { kcal: 390, protein: 29, fat: 12, carbs: 42 },
    steps: [
      "Смешайте творог с йогуртом до мягкой текстуры.",
      "Нарежьте банан и добавьте ягоды.",
      "Посыпьте орехами.",
      "Добавьте мед, если хочется слаще."
    ]
  },
  {
    id: "beans-potato-skillet",
    title: "Картофель с фасолью",
    description: "Плотное бюджетное блюдо из простых продуктов для большой порции.",
    time: 28,
    servings: 3,
    difficulty: "легко",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
    tags: ["budget", "veggie"],
    ingredients: [
      { id: "potato", amount: "500 г" },
      { id: "beans", amount: "200 г" },
      { id: "onion", amount: "1 шт." },
      { id: "carrot", amount: "1 шт." },
      { id: "tomato", amount: "2 шт." },
      { id: "garlic", amount: "1 зубчик" }
    ],
    nutrition: { kcal: 470, protein: 17, fat: 9, carbs: 78 },
    steps: [
      "Нарежьте картофель кубиками и обжарьте до полуготовности.",
      "Добавьте лук, морковь и чеснок.",
      "Вмешайте фасоль и томаты.",
      "Тушите под крышкой до мягкости картофеля."
    ]
  }
];

const quickSets = {
  student: ["eggs", "pasta", "tomato", "cheese", "bread", "yogurt"],
  fitness: ["chicken", "buckwheat", "cucumber", "tomato", "cottage", "berries"],
  comfort: ["potato", "beans", "onion", "carrot", "garlic", "mushrooms"]
};

const state = {
  pantry: new Set(["chicken", "buckwheat", "tomato", "cucumber"]),
  filter: "all",
  activeRecipeId: "chicken-buckwheat-bowl",
  cartSelected: new Set(),
  cartKey: ""
};

const byId = Object.fromEntries(ingredients.map((item) => [item.id, item]));

const ingredientSearch = document.querySelector("#ingredientSearch");
const suggestions = document.querySelector("#suggestions");
const selectedIngredients = document.querySelector("#selectedIngredients");
const recipeGrid = document.querySelector("#recipeGrid");
const advisorMessage = document.querySelector("#advisorMessage");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const deliveryLink = document.querySelector("#deliveryLink");
const recipeDialog = document.querySelector("#recipeDialog");
const recipeDetails = document.querySelector("#recipeDetails");

function formatRub(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}

function getMatches() {
  return recipes
    .filter((recipe) => state.filter === "all" || recipe.tags.includes(state.filter))
    .map((recipe) => {
      const required = recipe.ingredients.map((item) => item.id);
      const matched = required.filter((id) => state.pantry.has(id));
      const missing = required.filter((id) => !state.pantry.has(id));
      const ratio = matched.length / required.length;
      const bonus = recipe.tags.includes("quick") ? 0.03 : 0;
      const score = Math.round(Math.min(1, ratio + bonus) * 100);
      return { recipe, matched, missing, score };
    })
    .sort((a, b) => b.score - a.score || a.missing.length - b.missing.length || a.recipe.time - b.recipe.time);
}

function renderSuggestions() {
  const query = ingredientSearch.value.trim().toLowerCase();
  const options = ingredients
    .filter((item) => !state.pantry.has(item.id))
    .filter((item) => {
      if (!query) return true;
      return [item.name, ...item.aliases].some((value) => value.toLowerCase().includes(query));
    })
    .slice(0, 10);

  suggestions.innerHTML = options
    .map((item) => `<button type="button" data-add="${item.id}">${item.name}</button>`)
    .join("");
}

function renderPantry() {
  if (!state.pantry.size) {
    selectedIngredients.innerHTML = `<p class="empty-note">Пока пусто. Добавьте продукты или выберите быстрый набор.</p>`;
    return;
  }

  selectedIngredients.innerHTML = [...state.pantry]
    .map((id) => {
      const item = byId[id];
      return `
        <span class="chip">
          ${item.name}
          <button type="button" aria-label="Удалить ${item.name}" data-remove="${id}">×</button>
        </span>
      `;
    })
    .join("");
}

function renderRecipes() {
  const matches = getMatches();
  const top = matches[0];

  if (top) {
    state.activeRecipeId = top.recipe.id;
  }

  if (!matches.length) {
    recipeGrid.innerHTML = `<p class="empty-note">По этому фильтру рецептов нет. Попробуйте убрать фильтр или добавить продукты.</p>`;
    return;
  }

  recipeGrid.innerHTML = matches
    .map(({ recipe, missing, score }) => {
      const missingText = missing.length
        ? `Не хватает: ${missing.map((id) => byId[id].name).join(", ")}`
        : "Все ингредиенты есть дома";

      return `
        <article class="recipe-card">
          <img src="${recipe.image}" alt="${recipe.title}">
          <div class="recipe-content">
            <div class="match-row">
              <span class="match-badge">${score}% совпадение</span>
              <span class="recipe-meta">${recipe.time} мин · ${recipe.nutrition.kcal} ккал</span>
            </div>
            <h3>${recipe.title}</h3>
            <p class="recipe-description">${recipe.description}</p>
            <p class="recipe-meta">${missingText}</p>
            <div class="tags">
              ${recipe.tags.map((tag) => `<span class="tag">${tagLabel(tag)}</span>`).join("")}
            </div>
            <button type="button" data-open="${recipe.id}">Открыть рецепт</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function tagLabel(tag) {
  return {
    quick: "быстро",
    healthy: "ЗОЖ",
    budget: "бюджетно",
    protein: "белок",
    veggie: "вегетарианское"
  }[tag] || tag;
}

function activeMatch() {
  const matches = getMatches();
  return matches.find((item) => item.recipe.id === state.activeRecipeId) || matches[0];
}

function renderAdvisor() {
  const match = activeMatch();

  if (!match) {
    advisorMessage.innerHTML = `<div class="advice-card"><strong>Добавьте продукты</strong><span>После выбора ингредиентов KOŠYK объяснит, что лучше приготовить и почему.</span></div>`;
    return;
  }

  const { recipe, missing, score } = match;
  const proteinNote =
    recipe.nutrition.protein >= 28
      ? "По белку все бодро: блюдо подойдет после учебы, тренировки или длинного дня."
      : "Если хочется больше сытости, можно добавить яйцо, творог, курицу, тофу или фасоль.";
  const missingNote = missing.length
    ? `Докупить нужно немного: ${missing.map((id) => byId[id].name).join(", ")}. Это удобно отправить в автокорзину.`
    : "Все ключевые ингредиенты уже есть, поэтому можно готовить без похода в магазин.";

  advisorMessage.innerHTML = `
    <div class="advice-card">
      <strong>Я бы начал с “${recipe.title}”.</strong>
      <span>Совпадение с вашим холодильником: ${score}%. ${missingNote}</span>
    </div>
    <div class="advice-card">
      <strong>Питание</strong>
      <span>${recipe.nutrition.kcal} ккал на порцию, БЖУ: ${recipe.nutrition.protein}/${recipe.nutrition.fat}/${recipe.nutrition.carbs}. ${proteinNote}</span>
    </div>
    <div class="advice-card">
      <strong>Замена</strong>
      <span>${makeSubstitution(recipe)}</span>
    </div>
  `;
}

function makeSubstitution(recipe) {
  const ids = recipe.ingredients.map((item) => item.id);
  if (ids.includes("chicken")) return "Курицу можно заменить индейкой или тофу, если нужен другой вкус.";
  if (ids.includes("rice")) return "Рис можно заменить гречкой, пастой или картофелем.";
  if (ids.includes("yogurt")) return "Йогурт можно заменить мягким творогом или сметаной.";
  if (ids.includes("salmon")) return "Лосось можно заменить тунцом или курицей, если хочется снизить бюджет.";
  return "Держите основу блюда, а овощи меняйте на те, что уже есть дома.";
}

function renderCart() {
  const match = activeMatch();

  if (!match || !match.missing.length) {
    cartItems.innerHTML = `<p class="empty-note">Для выбранного рецепта ничего докупать не нужно.</p>`;
    cartTotal.textContent = "0 ₽";
    deliveryLink.href = "https://lavka.yandex.ru/";
    deliveryLink.setAttribute("aria-disabled", "true");
    return;
  }

  const cartKey = `${match.recipe.id}:${match.missing.join(",")}`;
  if (state.cartKey !== cartKey) {
    state.cartSelected = new Set(match.missing);
    state.cartKey = cartKey;
  }

  const selected = match.missing.filter((id) => state.cartSelected.has(id));
  const total = selected.reduce((sum, id) => sum + (prices[id] || 120), 0);

  cartItems.innerHTML = match.missing
    .map((id) => {
      const item = byId[id];
      const isOn = state.cartSelected.has(id);
      return `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <small>примерно ${formatRub(prices[id] || 120)}</small>
          </div>
          <button type="button" class="${isOn ? "is-on" : ""}" data-cart="${id}" aria-label="Выбрать ${item.name}">
            ${isOn ? "✓" : "+"}
          </button>
        </div>
      `;
    })
    .join("");

  cartTotal.textContent = formatRub(total);
  const query = selected.map((id) => byId[id].name).join(" ");
  deliveryLink.href = query
    ? `https://lavka.yandex.ru/search?text=${encodeURIComponent(query)}`
    : "https://lavka.yandex.ru/";
  deliveryLink.removeAttribute("aria-disabled");
}

function renderDetails(recipeId) {
  const recipe = recipes.find((item) => item.id === recipeId);
  const match = getMatches().find((item) => item.recipe.id === recipeId);
  if (!recipe || !match) return;

  state.activeRecipeId = recipeId;
  const ingredientList = recipe.ingredients
    .map((item) => {
      const owned = state.pantry.has(item.id);
      const className = owned ? "ingredient-owned" : "ingredient-missing";
      const note = owned ? "есть" : "докупить";
      return `<li><span class="${className}">${byId[item.id].name}</span> — ${item.amount} · ${note}</li>`;
    })
    .join("");

  recipeDetails.innerHTML = `
    <div class="details-hero">
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="details-copy">
        <p class="eyebrow">${match.score}% совпадение · ${recipe.difficulty}</p>
        <h2>${recipe.title}</h2>
        <p class="recipe-description">${recipe.description}</p>
        <div class="nutrition-row">
          <div class="nutrition-box"><strong>${recipe.nutrition.kcal}</strong><small>ккал</small></div>
          <div class="nutrition-box"><strong>${recipe.nutrition.protein}</strong><small>белки</small></div>
          <div class="nutrition-box"><strong>${recipe.nutrition.fat}</strong><small>жиры</small></div>
          <div class="nutrition-box"><strong>${recipe.nutrition.carbs}</strong><small>углеводы</small></div>
        </div>
        <button class="dialog-action" type="button" data-cart-focus>Собрать недостающее</button>
      </div>
    </div>
    <div class="details-sections">
      <section>
        <h3>Ингредиенты</h3>
        <ul class="ingredients-list">${ingredientList}</ul>
      </section>
      <section>
        <h3>Как готовить</h3>
        <ol class="steps-list">
          ${recipe.steps.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </section>
    </div>
  `;

  recipeDialog.showModal();
  renderAdvisor();
  renderCart();
}

function renderAll() {
  renderSuggestions();
  renderPantry();
  renderRecipes();
  renderAdvisor();
  renderCart();
}

document.addEventListener("click", (event) => {
  const addId = event.target.closest("[data-add]")?.dataset.add;
  const removeId = event.target.closest("[data-remove]")?.dataset.remove;
  const filter = event.target.closest("[data-filter]")?.dataset.filter;
  const setName = event.target.closest("[data-set]")?.dataset.set;
  const openId = event.target.closest("[data-open]")?.dataset.open;
  const cartId = event.target.closest("[data-cart]")?.dataset.cart;

  if (addId) {
    state.pantry.add(addId);
    ingredientSearch.value = "";
    renderAll();
  }

  if (removeId) {
    state.pantry.delete(removeId);
    renderAll();
  }

  if (filter) {
    state.filter = filter;
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.filter === filter);
    });
    renderAll();
  }

  if (setName) {
    state.pantry = new Set(quickSets[setName] || []);
    state.cartSelected.clear();
    state.cartKey = "";
    renderAll();
  }

  if (openId) {
    renderDetails(openId);
  }

  if (cartId) {
    if (state.cartSelected.has(cartId)) state.cartSelected.delete(cartId);
    else state.cartSelected.add(cartId);
    renderCart();
  }

  if (event.target.closest("#clearPantry")) {
    state.pantry.clear();
    state.cartSelected.clear();
    state.cartKey = "";
    renderAll();
  }

  if (event.target.closest("#refreshAdvice")) {
    renderAdvisor();
  }

  if (event.target.closest("#closeRecipe")) {
    recipeDialog.close();
  }

  if (event.target.closest("[data-cart-focus]")) {
    recipeDialog.close();
    document.querySelector("#cart").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

ingredientSearch.addEventListener("input", renderSuggestions);

ingredientSearch.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  const first = suggestions.querySelector("[data-add]");
  if (first) {
    state.pantry.add(first.dataset.add);
    ingredientSearch.value = "";
    renderAll();
  }
});

recipeDialog.addEventListener("click", (event) => {
  if (event.target === recipeDialog) recipeDialog.close();
});

renderAll();
