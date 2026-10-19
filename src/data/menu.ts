export type MenuItem = { name: string; price?: string; description?: string; prices?: [string, string, string] };
export type MenuCategory = { id: string; title: string; subtitle?: string; items: MenuItem[] };

export const categories: MenuCategory[] = [
  { id: "hamburgueres", title: "Hambúrgueres", subtitle: "Clássicos favoritos e combinações generosas", items: [
    { name: "Zinguer", price: "4.000 Kz", description: "Peito de frango panado, queijo, tomate, alface e molho de alho." },
    { name: "Hambúrguer com cogumelo", price: "5.500 Kz", description: "Duplo bife, molho de cogumelos, queijo mozzarella e cebola." },
    { name: "Hambúrguer de frango", price: "3.500 Kz", description: "Frango, queijo, cebola, tomate, alface, milho e molho de alho." },
    { name: "Clássico", price: "3.000 Kz", description: "Bife, ovo, alface, repolho, tomate, milho e molhos." },
    { name: "Hambúrguer Brasil", price: "3.500 Kz", description: "Bife, queijo, salsicha, ovo, alface, tomate e molhos." },
    { name: "Hambúrguer Americano", price: "4.500 Kz", description: "Duplo bife, duplo queijo, ovo, tomate, alface e molhos." },
  ]},
  { id: "grelhados", title: "Grelhados", subtitle: "Sabores na brasa", items: [
    { name: "Cabrite", price: "4.000 Kz" }, { name: "Carne grelhada", price: "10.000 Kz" },
    { name: "Churrasco de frango completo", price: "12.000 Kz" }, { name: "Meio churrasco de frango", price: "7.000 Kz" },
    { name: "Galinha natural", price: "13.000 Kz" }, { name: "Kebab Turco", price: "8.000 Kz" },
    { name: "Peito de frango", price: "4.000 Kz" },
  ]},
  { id: "pequeno-almoco", title: "Pequeno-almoço", subtitle: "Comece o dia à mesa", items: [
    { name: "Café", price: "1.000 Kz" }, { name: "Caldo", price: "2.000 Kz" }, { name: "Chá em pacote", price: "500 Kz" },
    { name: "Chá natural", price: "1.000 Kz" }, { name: "Foul", price: "3.500 Kz" }, { name: "Galão", price: "1.500 Kz" },
    { name: "Leite", price: "1.000 Kz" }, { name: "Omelete de carne", price: "4.000 Kz" },
    { name: "Omelete simples", price: "3.000 Kz" }, { name: "Prato misto", price: "3.500 Kz" },
    { name: "Sopa com carne", price: "1.800 Kz" }, { name: "Tosta de atum", price: "2.000 Kz" },
    { name: "Tosta de carne", price: "2.000 Kz" }, { name: "Tosta de queijo", price: "1.500 Kz" },
  ]},
  { id: "sandes", title: "Sandes", subtitle: "Uma opção saborosa a qualquer hora", items: [
    { name: "Cachorro", price: "1.500 Kz" }, { name: "Fahita de atum", price: "4.000 Kz" },
    { name: "Fahita de carne", price: "3.500 Kz" }, { name: "Fahita de frango", price: "3.500 Kz" },
    { name: "Fahita de legumes", price: "3.000 Kz" }, { name: "Fahita mista", price: "4.000 Kz" },
    { name: "Falafel", price: "4.000 Kz" }, { name: "Kebab Turco", price: "4.000 Kz" },
    { name: "Sandes de ovo", price: "1.000 Kz" }, { name: "Shawarma de carne", price: "4.000 Kz" },
    { name: "Shawarma de frango", price: "4.000 Kz" }, { name: "Shawarma mista", price: "4.000 Kz" },
    { name: "Tawook", price: "4.000 Kz" },
  ]},
  { id: "kfc", title: "KFC", subtitle: "Acompanha batata frita, salada de repolho, molho de alho, molho especial e pão de tortilha", items: [
    { name: "Mini · 3 peças", price: "4.000 Kz" }, { name: "Grande · 6 peças", price: "6.500 Kz" },
    { name: "Familiar · 12 peças", price: "11.500 Kz" },
  ]},
  { id: "frango", title: "Pratos com frango", subtitle: "Pratos completos e cheios de sabor", items: [
    { name: "Frango com cogumelo e natas", price: "7.500 Kz", description: "Frango, cogumelos, natas, azeitonas, salada, batata frita e arroz." },
    { name: "Funje com frango", price: "4.500 Kz" },
    { name: "Fahita de frango (prato)", price: "8.000 Kz", description: "Frango, milho, cogumelos, queijo, legumes, batata frita, salada, arroz e pão de tortilha." },
    { name: "Chawarma de frango", price: "8.000 Kz", description: "Frango, molho de alho, legumes, pão de tortilha, batata frita e arroz." },
    { name: "Frango panado", price: "6.000 Kz" },
  ]},
  { id: "carne", title: "Pratos com carne", subtitle: "Receitas para uma refeição completa", items: [
    { name: "Bife com cogumelos e natas", price: "7.500 Kz", description: "Bife, cogumelos, natas, azeitonas, salada, batata frita e arroz." },
    { name: "Bitoque", price: "7.000 Kz", description: "Bife, ovo, azeitonas, arroz, batata frita, salada e molho tropical." },
    { name: "Funje com carne", price: "4.500 Kz" }, { name: "Funje com peixe", price: "5.500 Kz" },
    { name: "Funje com tiras", price: "6.000 Kz" }, { name: "Funje com calulu e feijão de óleo de palma", price: "6.000 Kz" },
    { name: "Prego no prato", price: "5.500 Kz" }, { name: "Falafel", price: "7.000 Kz" },
    { name: "Fahita de carne (prato)", price: "8.000 Kz", description: "Carne, milho, cogumelos, queijo, legumes, batata frita, salada, arroz e pão de tortilha." },
    { name: "Chawarma de carne", price: "8.000 Kz", description: "Carne, molho de alho, legumes, pão de tortilha, batata frita e arroz." },
  ]},
  { id: "pizzas", title: "Pizzas", subtitle: "Escolha o tamanho ideal para a sua mesa", items: [
    { name: "Cogumelo", prices: ["8.000 Kz", "10.000 Kz", "11.500 Kz"] },
    { name: "Carne", prices: ["8.000 Kz", "10.000 Kz", "12.000 Kz"] },
    { name: "Mista", prices: ["8.000 Kz", "10.000 Kz", "12.000 Kz"] },
    { name: "Frango", prices: ["7.500 Kz", "9.000 Kz", "11.000 Kz"] },
    { name: "4 Estações", prices: ["9.000 Kz", "11.000 Kz", "13.000 Kz"] },
    { name: "Atum", prices: ["8.500 Kz", "10.000 Kz", "12.000 Kz"] },
    { name: "Vegetariana", prices: ["7.000 Kz", "9.000 Kz", "11.000 Kz"] },
    { name: "Margarida", prices: ["6.500 Kz", "8.000 Kz", "10.000 Kz"] },
    { name: "Com ananás", prices: ["8.000 Kz", "9.500 Kz", "10.500 Kz"] },
  ]},
  { id: "bebidas", title: "Bebidas & sobremesas", subtitle: "Para brindar e terminar em beleza", items: [
    { name: "Água mineral", price: "300 Kz" }, { name: "Batido", price: "2.000 Kz" },
    { name: "Bebida em lata", price: "1.000 Kz" }, { name: "Crepe", price: "3.500 Kz" },
    { name: "Fatia de bolo", price: "1.000 Kz" }, { name: "Mousse", price: "3.000 Kz" },
    { name: "Salada de frutas", price: "4.500 Kz" }, { name: "Sumo natural", price: "1.500 Kz" },
    { name: "Tropical", price: "2.000 Kz" },
  ]},
  { id: "extras", title: "Extras", subtitle: "Complete o seu prato", items: [
    { name: "Salada de atum", price: "3.500 Kz" }, { name: "Dose de batata frita", price: "1.500 Kz" },
    { name: "Dose de arroz", price: "1.000 Kz" }, { name: "Dose de feijão preto", price: "1.000 Kz" },
    { name: "Dose de feijão manteiga", price: "1.000 Kz" }, { name: "Dose de feijão com óleo de palma", price: "1.500 Kz" },
    { name: "Hummus", price: "3.000 Kz" },
  ]},
];

