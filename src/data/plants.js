// İklim ve Besleme Veritabanı
// N, P, K, Ca, Mg, Fe değerleri 0-100 (Dozaj Oranı) üzerinden değerlendirilmiştir.

const baseNutrition = {
  fide: { n: [30, 40], p: [50, 70], k: [20, 30], ca: [10, 20], mg: [10, 20], fe: [5, 10] }, // Kök gelişimi (Yüksek P)
  vejetatif: { n: [60, 80], p: [30, 40], k: [40, 50], ca: [30, 40], mg: [20, 30], fe: [10, 20] }, // Yaprak gelişimi (Yüksek N)
  ciceklenme: { n: [30, 40], p: [60, 80], k: [50, 70], ca: [40, 50], mg: [20, 30], fe: [10, 15] }, // Çiçek tutumu (Yüksek P ve K)
  meyve: { n: [40, 50], p: [30, 40], k: [70, 90], ca: [50, 70], mg: [30, 40], fe: [10, 15] } // Meyve kalitesi (Yüksek K, Ca)
};

// Özelleştirmek istenen bitkiler için baseNutrition kopyalanıp spesifik ayarlar yapılabilir
// Şimdilik hepsi için standart sera bitkisi besleme dinamiği (baseNutrition) kullanıyoruz
export const plants = [
  { 
    id: 'tomato', name: 'Domates', 
    idealTemp: [20, 27], idealHum: [60, 70], idealSoil: [60, 80],
    nutrition: baseNutrition
  },
  { 
    id: 'cucumber', name: 'Salatalık', 
    idealTemp: [24, 28], idealHum: [75, 85], idealSoil: [70, 85],
    nutrition: baseNutrition
  },
  { 
    id: 'pepper', name: 'Biber', 
    idealTemp: [21, 26], idealHum: [60, 70], idealSoil: [60, 75],
    nutrition: baseNutrition
  },
  { 
    id: 'eggplant', name: 'Patlıcan', 
    idealTemp: [25, 30], idealHum: [65, 75], idealSoil: [65, 80],
    nutrition: baseNutrition
  },
  { 
    id: 'strawberry', name: 'Çilek', 
    idealTemp: [18, 24], idealHum: [65, 75], idealSoil: [60, 70],
    nutrition: baseNutrition
  },
  { 
    id: 'lettuce', name: 'Marul', 
    idealTemp: [15, 20], idealHum: [70, 80], idealSoil: [65, 80],
    // Marul için meyve dönemi yoktur, vejetatif daha uzundur
    nutrition: { ...baseNutrition, meyve: baseNutrition.vejetatif }
  },
  { 
    id: 'melon', name: 'Kavun', 
    idealTemp: [25, 30], idealHum: [60, 70], idealSoil: [65, 80],
    nutrition: baseNutrition
  },
  { 
    id: 'watermelon', name: 'Karpuz', 
    idealTemp: [25, 32], idealHum: [60, 70], idealSoil: [65, 80],
    nutrition: baseNutrition
  },
  { 
    id: 'zucchini', name: 'Kabak', 
    idealTemp: [20, 25], idealHum: [65, 75], idealSoil: [65, 80],
    nutrition: baseNutrition
  },
  { 
    id: 'beans', name: 'Fasulye', 
    idealTemp: [20, 25], idealHum: [60, 70], idealSoil: [60, 75],
    nutrition: baseNutrition
  },
  { 
    id: 'rose', name: 'Gül (Kesme Çiçek)', 
    idealTemp: [18, 25], idealHum: [65, 75], idealSoil: [60, 75],
    nutrition: baseNutrition
  },
  { 
    id: 'carnation', name: 'Karanfil (Kesme Çiçek)', 
    idealTemp: [15, 22], idealHum: [65, 75], idealSoil: [65, 75],
    nutrition: baseNutrition
  },
  { 
    id: 'gerbera', name: 'Gerbera (Kesme Çiçek)', 
    idealTemp: [20, 25], idealHum: [70, 80], idealSoil: [65, 75],
    nutrition: baseNutrition
  },
  { 
    id: 'banana', name: 'Muz (Sera)', 
    idealTemp: [26, 30], idealHum: [80, 90], idealSoil: [70, 85],
    nutrition: baseNutrition
  }
];
