/* ==========================================================================
   AVTOELON — Asosiy JavaScript va jQuery mantiqi (script.js)
   52 ta noyob avtomobil e'loni (har birida 5-6 ta marka/modelga mos rasm),
   20 ta kategoriya, 3 til (UZ/EN/RU), Tun/Kun rejimi, Filtr/Saralash,
   E'lon joylashtirish (rasm tanlash/preview + localStorage), Sevimlilar,
   Taqqoslash (2-3 mashina), Batafsil modal, Avto yangiliklar va Auth formalari
   ========================================================================== */

   (function ($) {
    'use strict';
  
    const STORAGE_KEYS = {
      LANG: 'avtoelon_lang_v1',
      THEME: 'avtoelon_theme_v1',
      USER_ADS: 'avtoelon_user_ads_v1',
      FAVORITES: 'avtoelon_favorites_v1',
      COMPARE: 'avtoelon_compare_v1',
      USERS: 'avtoelon_demo_users_v1',
      SESSION: 'avtoelon_demo_session_v1',
      MESSAGES: 'avtoelon_demo_messages_v1'
    };
  
    /* ------------------------------------------------------------------------
       1. 20 TA AVTOMOBIL KATEGORIYASI
       ------------------------------------------------------------------------ */
    const BRAND_CATEGORIES = [
      'Chevrolet',
      'Mercedes-Benz',
      'BMW',
      'BYD',
      'Kia',
      'Hyundai',
      'Toyota',
      'Lexus',
      'Audi',
      'Volkswagen',
      'Porsche',
      'Tesla',
      'Li Auto',
      'Chery',
      'Haval',
      'Honda',
      'Nissan',
      'Ford',
      'Mazda',
      'Rolls-Royce'
    ];
  
    /* ------------------------------------------------------------------------
       2. MARKALAR BO'YICHA 5–6 TALIK FOTO TO'PLAMLARI
       (Har bir marka uchun o'ziga mos avtomobil rasmlari)
       ------------------------------------------------------------------------ */
    const BRAND_GALLERIES = {
      Chevrolet: [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80'
      ],
      'Mercedes-Benz': [
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542362567-891b3e244e66?auto=format&fit=crop&w=1000&q=80'
      ],
      BMW: [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=80'
      ],
      BYD: [
        'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1554744512-d6c603f27c54?auto=format&fit=crop&w=1000&q=80'
      ],
      Kia: [
        'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1000&q=80'
      ],
      Hyundai: [
        'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80'
      ],
      Toyota: [
        'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80'
      ],
      Lexus: [
        'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80'
      ],
      Audi: [
        'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542362567-891b3e244e66?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80'
      ],
      Volkswagen: [
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80'
      ],
      Porsche: [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80'
      ],
      Tesla: [
        'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1554744512-d6c603f27c54?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80'
      ],
      'Li Auto': [
        'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80'
      ],
      Chery: [
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1000&q=80'
      ],
      Haval: [
        'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80'
      ],
      Honda: [
        'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80'
      ],
      Nissan: [
        'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80'
      ],
      Ford: [
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80'
      ],
      Mazda: [
        'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1542362567-891b3e244e66?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80'
      ],
      'Rolls-Royce': [
        'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80'
      ]
    };
  
    /* ------------------------------------------------------------------------
       3. 52 TA NOYOB AVTOMOBIL E'LONI (BIRORTASI TAKRORLANMAYDI)
       ------------------------------------------------------------------------ */
    const INITIAL_CARS_DATA = [
      { id: 'c01', brand: 'Chevrolet', model: 'Cobalt', year: 2024, price: 13800, mileage: 14500, color: 'Oq', engine: '1.5 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c02', brand: 'Chevrolet', model: 'Gentra', year: 2023, price: 14600, mileage: 26000, color: 'Qora', engine: '1.5 L', fuel: 'Gaz-Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Samarqand' },
      { id: 'c03', brand: 'Chevrolet', model: 'Malibu', year: 2022, price: 24500, mileage: 38000, color: 'Kulrang', engine: '2.0 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Old bamper bo‘yalgan', city: 'Toshkent' },
      { id: 'c04', brand: 'Chevrolet', model: 'Onix', year: 2024, price: 16200, mileage: 9500, color: 'Kumush', engine: '1.2 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c05', brand: 'Chevrolet', model: 'Tracker', year: 2024, price: 19800, mileage: 11200, color: 'Ko‘k', engine: '1.2 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Farg‘ona' },
      { id: 'c06', brand: 'Chevrolet', model: 'Equinox', year: 2023, price: 31500, mileage: 22400, color: 'Qora', engine: '1.5 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c07', brand: 'Chevrolet', model: 'Captiva', year: 2023, price: 25900, mileage: 18700, color: 'Oq', engine: '1.5 L Turbo', fuel: 'Benzin', transmission: 'Variator', paint: 'Kraska yo‘q (toza)', city: 'Andijon' },
      { id: 'c08', brand: 'Chevrolet', model: 'Damas', year: 2024, price: 8900, mileage: 6400, color: 'Oq', engine: '0.8 L', fuel: 'Gaz-Benzin', transmission: 'Mexanika', paint: 'Kraska yo‘q (toza)', city: 'Namangan' },
      { id: 'c09', brand: 'Chevrolet', model: 'Spark', year: 2020, price: 9400, mileage: 64000, color: 'Qizil', engine: '1.25 L', fuel: 'Benzin', transmission: 'Mexanika', paint: 'Kichik detali bor', city: 'Buxoro' },
      { id: 'c10', brand: 'Chevrolet', model: 'Lacetti', year: 2021, price: 12700, mileage: 52000, color: 'Kumush', engine: '1.5 L', fuel: 'Gaz-Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Samarqand' },
  
      { id: 'c11', brand: 'Mercedes-Benz', model: 'E-Class', year: 2022, price: 54000, mileage: 29000, color: 'Qora', engine: '2.0 L', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c12', brand: 'Mercedes-Benz', model: 'S-Class', year: 2023, price: 118000, mileage: 15800, color: 'Qora', engine: '3.0 L', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c13', brand: 'Mercedes-Benz', model: 'C-Class', year: 2021, price: 41000, mileage: 42000, color: 'Kulrang', engine: '2.0 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c14', brand: 'Mercedes-Benz', model: 'G-Class', year: 2024, price: 185000, mileage: 4800, color: 'Qora', engine: '4.0 L V8', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c15', brand: 'BMW', model: '3 Series', year: 2022, price: 44500, mileage: 31000, color: 'Ko‘k', engine: '2.0 L', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c16', brand: 'BMW', model: '5 Series', year: 2023, price: 58500, mileage: 19200, color: 'Kulrang', engine: '2.0 L Turbo', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c17', brand: 'BMW', model: '7 Series', year: 2024, price: 112000, mileage: 8500, color: 'Qora', engine: '3.0 L', fuel: 'Gibrid', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c18', brand: 'BMW', model: 'X5', year: 2023, price: 79000, mileage: 21500, color: 'Qora', engine: '3.0 L', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c19', brand: 'BMW', model: 'X6', year: 2022, price: 76500, mileage: 27400, color: 'Qizil', engine: '3.0 L', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Samarqand' },
      { id: 'c20', brand: 'BMW', model: 'X7', year: 2024, price: 104000, mileage: 9900, color: 'Kumush', engine: '3.0 L', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c21', brand: 'BYD', model: 'Song Plus', year: 2024, price: 29500, mileage: 7200, color: 'Oq', engine: 'DM-i 1.5 L', fuel: 'Gibrid', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c22', brand: 'BYD', model: 'Chazor', year: 2024, price: 21800, mileage: 12000, color: 'Kulrang', engine: 'DM-i 1.5 L', fuel: 'Gibrid', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c23', brand: 'BYD', model: 'Han', year: 2024, price: 37500, mileage: 5600, color: 'Qora', engine: 'EV Dual Motor', fuel: 'Elektr', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c24', brand: 'BYD', model: 'Seal', year: 2024, price: 34800, mileage: 4100, color: 'Ko‘k', engine: 'EV RWD', fuel: 'Elektr', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Farg‘ona' },
  
      { id: 'c25', brand: 'Kia', model: 'K5', year: 2023, price: 27800, mileage: 23000, color: 'Oq', engine: '2.0 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c26', brand: 'Kia', model: 'Sportage', year: 2024, price: 32900, mileage: 10500, color: 'Kulrang', engine: '2.0 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Andijon' },
      { id: 'c27', brand: 'Kia', model: 'Sorento', year: 2023, price: 38400, mileage: 19800, color: 'Qora', engine: '2.5 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c28', brand: 'Hyundai', model: 'Sonata', year: 2022, price: 26200, mileage: 34000, color: 'Kumush', engine: '2.0 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Buxoro' },
      { id: 'c29', brand: 'Hyundai', model: 'Tucson', year: 2024, price: 33500, mileage: 8900, color: 'Oq', engine: '2.0 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c30', brand: 'Toyota', model: 'Camry', year: 2023, price: 36800, mileage: 17500, color: 'Qora', engine: '2.5 L', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c31', brand: 'Toyota', model: 'Land Cruiser', year: 2024, price: 98000, mileage: 6200, color: 'Oq', engine: '3.5 L Twin-Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c32', brand: 'Lexus', model: 'LX', year: 2023, price: 124000, mileage: 12400, color: 'Qora', engine: '3.5 L V6', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c33', brand: 'Lexus', model: 'RX', year: 2024, price: 72000, mileage: 7800, color: 'Kulrang', engine: '2.4 L Turbo', fuel: 'Gibrid', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Samarqand' },
  
      { id: 'c34', brand: 'Audi', model: 'A6', year: 2022, price: 49500, mileage: 28500, color: 'Qora', engine: '2.0 L TFSI', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c35', brand: 'Audi', model: 'Q7', year: 2023, price: 74500, mileage: 16400, color: 'Kulrang', engine: '3.0 L TFSI', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c36', brand: 'Volkswagen', model: 'Tiguan', year: 2023, price: 34200, mileage: 21000, color: 'Oq', engine: '2.0 L TSI', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c37', brand: 'Volkswagen', model: 'ID.4', year: 2024, price: 31800, mileage: 5300, color: 'Ko‘k', engine: 'EV 150 kW', fuel: 'Elektr', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Namangan' },
  
      { id: 'c38', brand: 'Porsche', model: 'Cayenne', year: 2023, price: 96000, mileage: 14200, color: 'Qizil', engine: '3.0 L V6', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c39', brand: 'Porsche', model: '911 Carrera', year: 2022, price: 138000, mileage: 11000, color: 'Kumush', engine: '3.0 L Boxer', fuel: 'Benzin', transmission: 'Tiptronik', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c40', brand: 'Tesla', model: 'Model 3', year: 2023, price: 38900, mileage: 18200, color: 'Oq', engine: 'EV Dual Motor', fuel: 'Elektr', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c41', brand: 'Tesla', model: 'Model Y', year: 2024, price: 44800, mileage: 6900, color: 'Qora', engine: 'EV Long Range', fuel: 'Elektr', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c42', brand: 'Li Auto', model: 'L7', year: 2024, price: 47900, mileage: 5800, color: 'Kulrang', engine: '1.5 L EREV', fuel: 'Gibrid', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c43', brand: 'Li Auto', model: 'L9', year: 2024, price: 61500, mileage: 4500, color: 'Qora', engine: '1.5 L EREV', fuel: 'Gibrid', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
  
      { id: 'c44', brand: 'Chery', model: 'Tiggo 8 Pro', year: 2024, price: 28700, mileage: 9400, color: 'Oq', engine: '1.6 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Samarqand' },
      { id: 'c45', brand: 'Chery', model: 'Arrizo 8', year: 2023, price: 23400, mileage: 16800, color: 'Kulrang', engine: '1.6 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Andijon' },
  
      { id: 'c46', brand: 'Haval', model: 'H6', year: 2024, price: 26800, mileage: 8100, color: 'Kulrang', engine: '2.0 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c47', brand: 'Haval', model: 'Jolion', year: 2023, price: 20900, mileage: 19500, color: 'Oq', engine: '1.5 L Turbo', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Farg‘ona' },
  
      { id: 'c48', brand: 'Honda', model: 'CR-V', year: 2023, price: 35600, mileage: 20400, color: 'Kumush', engine: '1.5 L Turbo', fuel: 'Gibrid', transmission: 'Variator', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c49', brand: 'Nissan', model: 'X-Trail', year: 2023, price: 33200, mileage: 22900, color: 'Kulrang', engine: '1.5 L VC-Turbo', fuel: 'Gibrid', transmission: 'Variator', paint: 'Kraska yo‘q (toza)', city: 'Buxoro' },
      { id: 'c50', brand: 'Ford', model: 'Explorer', year: 2022, price: 46500, mileage: 35000, color: 'Qora', engine: '2.3 L EcoBoost', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' },
      { id: 'c51', brand: 'Mazda', model: 'CX-5', year: 2023, price: 31200, mileage: 17900, color: 'Qizil', engine: '2.5 L Skyactiv', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Namangan' },
      { id: 'c52', brand: 'Rolls-Royce', model: 'Ghost', year: 2023, price: 295000, mileage: 3200, color: 'Qora', engine: '6.75 L V12', fuel: 'Benzin', transmission: 'Avtomat', paint: 'Kraska yo‘q (toza)', city: 'Toshkent' }
    ];
  
    const DEMO_SELLERS = [
      { name: 'Akmal Rahimov (Demo)', phone: '+998901112233', telegram: 'avtoelon_demo_1' },
      { name: 'Rustambek Sobirov (Demo)', phone: '+998902223344', telegram: 'avtoelon_demo_2' },
      { name: 'Jasur Olimov (Demo)', phone: '+998903334455', telegram: 'avtoelon_demo_3' },
      { name: 'Sherzod Tursunov (Demo)', phone: '+998904445566', telegram: 'avtoelon_demo_4' }
    ];
  
    function buildEnrichedInitialCars() {
      return INITIAL_CARS_DATA.map((item, idx) => {
        const gallery = BRAND_GALLERIES[item.brand] || BRAND_GALLERIES.Chevrolet;
        /* Har bir mashina uchun 5-6 ta rasmni aylantirib, boshlanishini farqlash */
        const rotated = gallery.map((_, gIdx) => gallery[(gIdx + idx) % gallery.length]).slice(0, 5);
        const seller = DEMO_SELLERS[idx % DEMO_SELLERS.length];
  
        return {
          ...item,
          isDemoSeller: true,
          sellerName: seller.name,
          sellerPhone: seller.phone,
          telegram: seller.telegram,
          images: rotated,
          description: {
            uz: `${item.brand} ${item.model} (${item.year}-yil) — ${item.city} shahrida, yurgan masofasi ${item.mileage.toLocaleString()} km, rangi ${item.color}, dvigateli ${item.engine}, korobkasi ${item.transmission}. Texnik holati ko‘rib chiqishga tayyor (namuna e’lon).`,
            en: `${item.brand} ${item.model} (${item.year}) in ${item.city}, ${item.mileage.toLocaleString()} km, ${item.color} exterior, ${item.engine} engine, ${item.transmission} gearbox (sample listing).`,
            ru: `${item.brand} ${item.model} (${item.year} г.) в г. ${item.city}, пробег ${item.mileage.toLocaleString()} км, цвет ${item.color}, двигатель ${item.engine}, КПП ${item.transmission} (пример объявления).`
          }
        };
      });
    }
  
    /* ------------------------------------------------------------------------
       4. AVTO YANGILIKLAR (7 TA YANGILIK KARTOCHKASI)
       ------------------------------------------------------------------------ */
    const NEWS_DATA = [
      {
        id: 'n1',
        title: {
          uz: 'Yangi avtomobil modellari: aqlli salonlar va gibrid tizimlar',
          en: 'New Car Models: Smart Cabins & Hybrid Powertrains',
          ru: 'Новые модели авто: умные салоны и гибриды'
        },
        summary: {
          uz: 'Zamonaviy modellarda raqamli boshqaruv, xavfsizlik sensorlari va tejamkor kuch qurilmalari rivojlanmoqda.',
          en: 'Modern releases emphasize digital cockpits, driver-assistance sensors, and fuel-efficient powertrains.',
          ru: 'Современные новинки делают ставку на цифровые панели, ассистенты безопасности и экономичность.'
        },
        fullText: {
          uz: 'Avtomobil ishlab chiqaruvchilar yangi modellarda foydalanuvchi interfeysi tezligi, haydovchiga yordamchi tizimlar va yoqilg‘i sarfini kamaytiruvchi gibrid texnologiyalarga katta e’tibor qaratmoqda. Xarid jarayonida servis bazasi va ehtiyot qismlar mavjudligini ham inobatga olish muhim.',
          en: 'Automakers increasingly prioritize responsive cabin software, driver-assistance suites, and hybrid drivetrains that balance power with efficiency. Checking service availability and spare-parts support remains essential before buying.',
          ru: 'Автопроизводители уделяют особое внимание удобству мультимедиа, ассистентам водителя и гибридным установкам. Перед покупкой важно оценить доступность сервиса и запчастей.'
        },
        image: 'images/news-models.jpg',
        fallback: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'n2',
        title: {
          uz: 'Chevrolet yangiliklari: kundalik shahar va safar modellari',
          en: 'Chevrolet News: Everyday City & Road Models',
          ru: 'Новости Chevrolet: модели для города и поездок'
        },
        summary: {
          uz: 'Shahar sharoiti va uzoq masofali safarlar uchun mo‘ljallangan modellar hamda ularni tanlash jihatlari.',
          en: 'Key considerations when comparing everyday commuter sedans and crossovers across model years.',
          ru: 'Особенности выбора городских седанов и кроссоверов с учётом пробега и комплектации.'
        },
        fullText: {
          uz: 'Chevrolet modellari kundalik foydalanish qulayligi va xizmat ko‘rsatish soddaligi bilan ajralib turadi. Avtomobil tanlashda uning yurgan masofasi, texnik ko‘rik tarixi va kuzov holatini tekshirish tavsiya etiladi.',
          en: 'Chevrolet models are popular for practical daily driving and straightforward maintenance. Always verify mileage history, mechanical condition, and body inspection details before finalizing a deal.',
          ru: 'Модели Chevrolet ценят за практичность в повседневной эксплуатации и понятное обслуживание. Рекомендуется проверять пробег, техническое состояние и историю кузова.'
        },
        image: 'images/news-chevrolet.jpg',
        fallback: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'n3',
        title: {
          uz: 'BMW yangiliklari: dinamika, xavfsizlik va raqamli kokpit',
          en: 'BMW News: Driving Dynamics & Digital Cockpit',
          ru: 'Новости BMW: динамика и цифровой кокпит'
        },
        summary: {
          uz: 'Boshqaruv aniqligi, sport va biznes sedan/SUV modellari hamda texnik xizmat qoidalari haqida.',
          en: 'Notes on chassis tuning, executive sedans and SUVs, and disciplined maintenance routines.',
          ru: 'О настройке шасси, седанах и кроссоверах, а также о регулярном регламентном обслуживании.'
        },
        fullText: {
          uz: 'BMW avtomobillari boshqaruv dinamikasi va salon ergonomikasi bilan tanilgan. Bunday avtomobillarni xarid qilishda diagnostika o‘tkazish va o‘z vaqtida texnik xizmat ko‘rsatish uzoq muddatli ishonchlilik uchun muhim.',
          en: 'BMW vehicles are known for steering precision and driver-focused cabins. Running a thorough pre-purchase inspection and following service intervals helps maintain long-term reliability.',
          ru: 'Автомобили BMW известны управляемостью и эргономикой салона. Комплексная диагностика перед покупкой и соблюдение регламента ТО важны для надёжной работы.'
        },
        image: 'images/news-bmw.jpg',
        fallback: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'n4',
        title: {
          uz: 'Mercedes-Benz yangiliklari: qulaylik va biznes klass standartlari',
          en: 'Mercedes-Benz News: Comfort & Executive Standards',
          ru: 'Новости Mercedes-Benz: комфорт и бизнес-класс'
        },
        summary: {
          uz: 'Shovqin izolyatsiyasi, yurish yumshoqligi va biznes segmentidagi zamonaviy yechimlar sharhi.',
          en: 'A look at cabin refinement, ride comfort, and modern safety systems in executive models.',
          ru: 'Обзор акустического комфорта, плавности хода и современных систем в моделях бизнес-класса.'
        },
        fullText: {
          uz: 'Mercedes-Benz modellari uzoq safarlarda yuqori qulaylik, puxta salon materiallari va xavfsizlik tizimlari bilan ajralib turadi. Elektronika va yurish qismini malakali ustaxonada tekshirish foydali.',
          en: 'Mercedes-Benz models stand out for long-distance comfort, refined interiors, and safety features. Having electronics and suspension checked by a qualified specialist is smart practice.',
          ru: 'Модели Mercedes-Benz отличаются комфортом в дальних поездках и продуманным интерьером. Проверка электроники и ходовой части у специалиста поможет избежать сюрпризов.'
        },
        image: 'images/news-mercedes.jpg',
        fallback: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'n5',
        title: {
          uz: 'Elektromobillar: quvvatlash, batareya va shahar qulayligi',
          en: 'Electric Vehicles: Charging, Battery Care & City Use',
          ru: 'Электромобили: зарядка, батарея и городская езда'
        },
        summary: {
          uz: 'Elektr va gibrid avtomobillarni tanlashda yurish zaxirasi, quvvatlash odatlari va iqlim ta’siri.',
          en: 'What to consider regarding range, charging routines, and cold-weather efficiency on EVs.',
          ru: 'На что обратить внимание при выборе электромобиля: запас хода, зарядка и сезонность.'
        },
        fullText: {
          uz: 'Elektromobillar shahar ichida ravon yurish va past operatsion xarajatlar bilan e’tibor tortmoqda. Xarid oldidan batareya holati, zaryadlash imkoniyatlari va real yurish zaxirasini baholash muhim.',
          en: 'Electric vehicles appeal to drivers with quiet acceleration and low routine energy costs. Evaluate battery health, home or public charging access, and realistic range before buying.',
          ru: 'Электромобили привлекают плавным ходом и экономичностью. Перед покупкой стоит оценить состояние батареи, доступность зарядки и реальный запас хода.'
        },
        image: 'images/news-ev.jpg',
        fallback: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=80'
      },
      {
        id: 'n6',
        title: {
          uz: 'Avtomobil sotib olish bo‘yicha maslahatlar',
          en: 'Practical Tips for Buying a Car',
          ru: 'Практические советы при покупке автомобиля'
        },
        summary: {
          uz: 'Byudjetni rejalashtirish, hujjatlarni tekshirish, test-drayv va taqqoslash orqali to‘g‘ri qaror chiqarish.',
          en: 'Budget planning, document checks, test drives, and side-by-side comparison checklists.',
          ru: 'Планирование бюджета, проверка документов, тест-драйв и сравнение вариантов.'
        },
        fullText: {
          uz: 'Avtomobil sotib olishda umumiy byudjetni (jumladan, rasmiylashtirish va dastlabki xizmatni) oldindan hisoblang, bir nechta variantni taqqoslang, hujjatlarni tekshiring va albatta test-drayv qiling.',
          en: 'Set a realistic total budget including registration and initial servicing, compare multiple options side by side, verify paperwork carefully, and take a thorough test drive.',
          ru: 'Заложите в бюджет оформление и первичное ТО, сравните несколько вариантов, проверьте документы и обязательно проведите тест-драйв.'
        },
        image: 'images/news-tips.jpg',
        fallback: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80'
      }
    ];
  
    /* ------------------------------------------------------------------------
       5. 3 TA TIL LUG'ATI (UZ / EN / RU)
       ------------------------------------------------------------------------ */
    const I18N = {
      uz: {
        'nav.home': 'Bosh sahifa',
        'nav.cars': 'Avtomobillar',
        'nav.categories': 'Kategoriyalar',
        'nav.news': 'Avto yangiliklar',
        'nav.about': 'Biz haqimizda',
        'nav.contact': 'Aloqa',
        'nav.langLabel': 'Tilni tanlang',
        'nav.login': 'Kirish',
        'nav.register': 'Ro‘yxatdan o‘tish',
        'nav.postAd': "E'lon berish",
  
        'hero.badge': 'AVTOELON • Avtomobil e’lonlari platformasi',
        'hero.title': 'Orzuingizdagi avtomobilni AVTOELON bilan toping!',
        'hero.subtitle': 'Yangi va ishlatilgan avtomobillarni toping, taqqoslang va o‘z avtomobilingizni sotuvga joylashtiring.',
        'hero.btnCars': 'Avtomobillarni ko‘rish',
        'hero.btnPostAd': "E'lon joylashtirish",
        'hero.metricCars': 'Faol e’lonlar',
        'hero.metricBrands': 'Avto markalar',
        'hero.metricFav': 'Sevimlilar',
        'hero.showcaseKicker': 'Tezkor tanlov',
        'hero.showcaseTitle': 'Filtr, galereya va 3 tagacha mashinani taqqoslash',
        'hero.showcaseBtn': 'Taqqoslash',
  
        'categories.kicker': 'MARKALAR BO‘YICHA',
        'categories.title': 'Avtomobil kategoriyalari',
        'categories.desc': 'Kerakli avtomobil markasini tanlang — shu markadagi barcha e’lonlar darhol ko‘rsatiladi.',
  
        'listings.kicker': 'AVTOMOBIL E’LONLARI',
        'listings.title': 'Barcha avtomobillar',
        'listings.desc': 'Marka, model, narx, yil, yurgan masofa, shahar, yoqilg‘i, korobka va rang bo‘yicha qidiring hamda saralang.',
  
        'filter.brand': 'Marka',
        'filter.allBrands': 'Barcha markalar',
        'filter.model': 'Model',
        'filter.modelPlaceholder': 'Masalan: Cobalt, E-Class, Song Plus...',
        'filter.minPrice': 'Min narx ($)',
        'filter.maxPrice': 'Max narx ($)',
        'filter.yearFrom': 'Yildan',
        'filter.maxMileage': 'Max km',
        'filter.city': 'Shahar',
        'filter.allCities': 'Barcha shaharlar',
        'filter.fuel': 'Yoqilg‘i turi',
        'filter.allFuels': 'Barchasi',
        'filter.transmission': 'Korobka turi',
        'filter.allTrans': 'Barchasi',
        'filter.color': 'Kuzov rangi',
        'filter.allColors': 'Barcha ranglar',
        'filter.sortLabel': 'Saralash',
        'filter.clear': 'Tozalash',
        'filter.foundSuffix': 'ta avtomobil topildi',
        'filter.demoSellerNote': 'Eslatma: Standart e’lonlardagi sotuvchi ma’lumotlari namuna (demo) hisoblanadi.',
        'filter.noCarsTitle': 'Filtr bo‘yicha avtomobil topilmadi',
        'filter.noCarsDesc': 'Qidiruv parametrlarini o‘zgartiring yoki filtrlarni tozalang.',
  
        'fuel.petrol': 'Benzin',
        'fuel.electric': 'Elektr',
        'fuel.hybrid': 'Gibrid',
        'fuel.gasPetrol': 'Gaz-Benzin',
        'fuel.diesel': 'Dizel',
  
        'trans.auto': 'Avtomat',
        'trans.manual': 'Mexanika',
        'trans.tiptronic': 'Tiptronik',
        'trans.cvt': 'Variator',
  
        'color.white': 'Oq',
        'color.black': 'Qora',
        'color.gray': 'Kulrang',
        'color.silver': 'Kumush',
        'color.blue': 'Ko‘k',
        'color.red': 'Qizil',
  
        'sort.default': 'Standart',
        'sort.cheapest': 'Eng arzon',
        'sort.priciest': 'Eng qimmat',
        'sort.newest': 'Eng yangi',
        'sort.oldest': 'Eng eski',
  
        'car.year': 'Yil',
        'car.mileage': 'Yurgani',
        'car.color': 'Rang',
        'car.engine': 'Dvigatel',
        'car.fuel': 'Yoqilg‘i',
        'car.transmission': 'Korobka',
        'car.paint': 'Kraska',
        'car.city': 'Shahar',
        'car.seller': 'Sotuvchi',
        'car.detailBtn': 'Batafsil ko‘rish',
        'car.favBtn': 'Sevimlilar',
        'car.compareBtn': 'Taqqoslash',
        'car.showPhone': 'Raqamni ko‘rsatish',
        'car.callBtn': 'Qo‘ng‘iroq qilish',
        'car.telegramBtn': 'Telegram',
        'car.demoBadge': 'Demo ma’lumot',
  
        'favorites.kicker': 'SAQLANGAN E’LONLAR',
        'favorites.title': 'Sevimlilar',
        'favorites.desc': 'Yurakcha tugmasi orqali saqlangan avtomobillar ro‘yxati (localStorage’da saqlanadi).',
        'favorites.clearAll': 'Sevimlilarni tozalash',
        'favorites.empty': 'Hozircha sevimli avtomobillar qo‘shilmagan.',
  
        'compare.kicker': 'YONMA-YON TAHLIL',
        'compare.title': 'Avtomobillarni taqqoslash',
        'compare.desc': '2 yoki 3 ta avtomobilni tanlab, narx, yil, yurgan masofa, dvigatel, yoqilg‘i, korobka va rangini solishtiring.',
        'compare.clear': 'Taqqoslashni tozalash',
        'compare.needMore': 'Taqqoslash uchun kamida 2 ta (maksimum 3 ta) avtomobil tanlang. Hozir tanlangan:',
        'compare.maxReached': 'Bir vaqtning o‘zida maksimum 3 ta avtomobilni taqqoslash mumkin.',
        'compare.param': 'Ko‘rsatkich',
  
        'news.kicker': 'JURNAL VA YANGILIKLAR',
        'news.title': 'Avto yangiliklar',
        'news.desc': 'Yangi avtomobil modellari, markalar yangiliklari, elektromobillar va xarid bo‘yicha foydali tavsiyalar.',
        'news.readMore': 'Batafsil o‘qish',
  
        'about.kicker': 'BIZ HAQIMIZDA',
        'about.title': 'AVTOELON — avtomobil bozorida qulay muhit',
        'about.desc': 'Platformamiz xaridor va sotuvchilarga avtomobillarni tezkor qidirish, batafsil ko‘rish, bir nechta modelni yonma-yon taqqoslash va e’lon joylashtirish imkonini beradi.',
        'about.t1Title': 'Keng filtrlar',
        'about.t1Desc': 'Marka, narx, yil, masofa, shahar va texnik ko‘rsatkichlar bo‘yicha aniq tanlov.',
        'about.t2Title': 'Qulay taqqoslash',
        'about.t2Desc': 'Bir vaqtning o‘zida 2–3 ta avtomobilning asosiy parametrlarini jadvalda solishtiring.',
        'about.t3Title': 'Ko‘p rasmli galereya',
        'about.t3Desc': 'Har bir mashina uchun bir nechta rakursdagi suratlar va batafsil tavsif.',
        'about.t4Title': 'Tezkor e’lon berish',
        'about.t4Desc': 'Rasmlarni tanlab ko‘rib chiqing va e’lonni bir necha daqiqada joylashtiring.',
  
        'contact.kicker': 'ALOQA MARKAZI',
        'contact.title': 'Biz bilan bog‘laning',
        'contact.desc': 'Platforma bo‘yicha savol yoki taklifingiz bo‘lsa, quyidagi aloqa ma’lumotlari yoki forma orqali murojaat qiling.',
        'contact.infoHeading': 'Aloqa ma’lumotlari',
        'contact.phone': 'Telefon',
        'contact.email': 'Email',
        'contact.address': 'Manzil',
        'contact.addressDemo': 'Toshkent sh., Namuna (demo) ofis',
        'contact.socialHeading': 'Ijtimoiy tarmoqlar',
        'contact.formHeading': 'Xabar yuborish',
        'contact.nameLabel': 'Ism',
        'contact.emailLabel': 'Email',
        'contact.messageLabel': 'Xabar',
        'contact.sendBtn': 'Yuborish',
        'contact.sentDemo': 'Xabaringiz (demo) localStorage’ga saqlandi!',
  
        'footer.desc': 'Yangi va ishlatilgan avtomobil e’lonlari, qulay qidiruv, taqqoslash va e’lon joylashtirish platformasi.',
        'footer.sections': 'Sayt bo‘limlari',
        'footer.topBrands': 'Avtomobil kategoriyalari',
        'footer.contacts': 'Aloqa ma’lumotlari',
        'footer.copyright': '© 2026 AVTOELON. Barcha huquqlar himoyalangan.',
        'footer.demoDisclaimer': 'Demo versiya: e’lonlar va sozlamalar localStorage’da saqlanadi.',
  
        'modal.close': 'Yopish',
  
        'postAd.title': "E'lon joylashtirish",
        'postAd.brand': 'Avtomobil markasi',
        'postAd.model': 'Modeli',
        'postAd.year': 'Ishlab chiqarilgan yili',
        'postAd.price': 'Narxi ($)',
        'postAd.mileage': 'Yurgan kilometri (km)',
        'postAd.color': 'Rangi',
        'postAd.engine': 'Dvigatel hajmi',
        'postAd.fuel': 'Yoqilg‘i turi',
        'postAd.transmission': 'Korobka turi',
        'postAd.paint': 'Kraska holati',
        'postAd.city': 'Shahar',
        'postAd.sellerName': 'Sotuvchining ismi',
        'postAd.sellerPhone': 'Telefon raqami',
        'postAd.telegram': 'Telegram username',
        'postAd.desc': 'Batafsil tavsif',
        'postAd.photos': 'Avtomobil rasmlari (5–6 ta rasm tanlash tavsiya etiladi)',
        'postAd.photoHint': 'Yuklangan rasmlar quyida ko‘rsatiladi — keraksizini olib tashlashingiz yoki tanlashingiz mumkin.',
        'postAd.submitBtn': "E'lonni joylashtirish",
        'postAd.savedDemo': "E'lon (demo) muvaffaqiyatli qo‘shildi va localStorage’da saqlandi!",
  
        'reg.title': 'Ro‘yxatdan o‘tish',
        'reg.firstName': 'Ism',
        'reg.lastName': 'Familiya',
        'reg.phone': 'Telefon raqam',
        'reg.email': 'Email',
        'reg.password': 'Parol',
        'reg.passwordConfirm': 'Parolni takrorlash',
        'reg.goLogin': 'Akkauntingiz bormi? Kirish',
        'reg.submitBtn': 'Ro‘yxatdan o‘tish',
        'reg.successDemo': 'Demo ro‘yxatdan o‘tish muvaffaqiyatli bajarildi (localStorage).',
  
        'login.title': 'Kirish',
        'login.identifier': 'Email yoki telefon raqami',
        'login.password': 'Parol',
        'login.submitBtn': 'Kirish',
        'login.goRegister': 'Hisobingiz yo‘qmi? Ro‘yxatdan o‘tish',
        'login.successDemo': 'Demo tizimga kirdingiz! Xush kelibsiz,',
        'login.failDemo': 'Foydalanuvchi topilmadi. Avval ro‘yxatdan o‘ting yoki ma’lumotlarni tekshiring.',
  
        'val.nameRequired': 'Ismni kiriting.',
        'val.firstNameRequired': 'Ismni kiriting.',
        'val.lastNameRequired': 'Familiyani kiriting.',
        'val.phoneInvalid': 'Telefon raqamni to‘g‘ri kiriting (kamida 9 ta raqam).',
        'val.emailInvalid': 'To‘g‘ri email kiriting.',
        'val.passwordMin': 'Parol kamida 6 belgidan iborat bo‘lsin.',
        'val.passwordMismatch': 'Parollar bir xil bo‘lishi kerak.',
        'val.identifierRequired': 'Email yoki telefon raqamni kiriting.',
        'val.passwordRequired': 'Parolni kiriting.',
        'val.messageRequired': 'Xabar matnini kiriting.',
        'val.brandRequired': 'Markani tanlang.',
        'val.modelRequired': 'Modelni kiriting.',
        'val.yearInvalid': 'Yilni 1990–2026 oralig‘ida kiriting.',
        'val.priceInvalid': 'To‘g‘ri narx kiriting.',
        'val.mileageInvalid': 'Yurgan masofani kiriting.',
        'val.engineRequired': 'Dvigatel hajmini kiriting.',
        'val.paintRequired': 'Kraska holatini kiriting.',
        'val.sellerRequired': 'Sotuvchi ismini kiriting.',
        'val.telegramRequired': 'Telegram username kiriting.',
        'val.descRequired': 'Batafsil tavsifni kiriting.'
      },
  
      en: {
        'nav.home': 'Home',
        'nav.cars': 'Cars',
        'nav.categories': 'Categories',
        'nav.news': 'Auto News',
        'nav.about': 'About Us',
        'nav.contact': 'Contact',
        'nav.langLabel': 'Select language',
        'nav.login': 'Login',
        'nav.register': 'Sign Up',
        'nav.postAd': 'Post Ad',
  
        'hero.badge': 'AVTOELON • Automotive Marketplace',
        'hero.title': 'Find Your Dream Car with AVTOELON!',
        'hero.subtitle': 'Discover new and used cars, compare specs side by side, and list your own car for sale.',
        'hero.btnCars': 'Browse Cars',
        'hero.btnPostAd': 'Post a Listing',
        'hero.metricCars': 'Active listings',
        'hero.metricBrands': 'Car brands',
        'hero.metricFav': 'Favorites',
        'hero.showcaseKicker': 'Smart Search',
        'hero.showcaseTitle': 'Filters, multi-photo gallery & compare up to 3 cars',
        'hero.showcaseBtn': 'Compare',
  
        'categories.kicker': 'BY MAKE',
        'categories.title': 'Car Categories',
        'categories.desc': 'Pick a brand to filter listings instantly by manufacturer.',
  
        'listings.kicker': 'CAR LISTINGS',
        'listings.title': 'All Vehicles',
        'listings.desc': 'Filter and sort by make, model, price, year, mileage, city, fuel, transmission, and color.',
  
        'filter.brand': 'Make',
        'filter.allBrands': 'All makes',
        'filter.model': 'Model',
        'filter.modelPlaceholder': 'e.g., Cobalt, E-Class, Song Plus...',
        'filter.minPrice': 'Min price ($)',
        'filter.maxPrice': 'Max price ($)',
        'filter.yearFrom': 'Year from',
        'filter.maxMileage': 'Max km',
        'filter.city': 'City',
        'filter.allCities': 'All cities',
        'filter.fuel': 'Fuel type',
        'filter.allFuels': 'All',
        'filter.transmission': 'Transmission',
        'filter.allTrans': 'All',
        'filter.color': 'Body color',
        'filter.allColors': 'All colors',
        'filter.sortLabel': 'Sort by',
        'filter.clear': 'Clear',
        'filter.foundSuffix': 'vehicles found',
        'filter.demoSellerNote': 'Note: Seller details on default listings are sample (demo) placeholders.',
        'filter.noCarsTitle': 'No cars match your filters',
        'filter.noCarsDesc': 'Adjust your search criteria or clear active filters.',
  
        'fuel.petrol': 'Petrol',
        'fuel.electric': 'Electric',
        'fuel.hybrid': 'Hybrid',
        'fuel.gasPetrol': 'Gas-Petrol',
        'fuel.diesel': 'Diesel',
  
        'trans.auto': 'Automatic',
        'trans.manual': 'Manual',
        'trans.tiptronic': 'Tiptronic',
        'trans.cvt': 'CVT',
  
        'color.white': 'White',
        'color.black': 'Black',
        'color.gray': 'Gray',
        'color.silver': 'Silver',
        'color.blue': 'Blue',
        'color.red': 'Red',
  
        'sort.default': 'Default',
        'sort.cheapest': 'Lowest Price',
        'sort.priciest': 'Highest Price',
        'sort.newest': 'Newest Year',
        'sort.oldest': 'Oldest Year',
  
        'car.year': 'Year',
        'car.mileage': 'Mileage',
        'car.color': 'Color',
        'car.engine': 'Engine',
        'car.fuel': 'Fuel',
        'car.transmission': 'Gearbox',
        'car.paint': 'Paint',
        'car.city': 'City',
        'car.seller': 'Seller',
        'car.detailBtn': 'View Details',
        'car.favBtn': 'Favorites',
        'car.compareBtn': 'Compare',
        'car.showPhone': 'Show Phone',
        'car.callBtn': 'Call Seller',
        'car.telegramBtn': 'Telegram',
        'car.demoBadge': 'Demo info',
  
        'favorites.kicker': 'SAVED LISTINGS',
        'favorites.title': 'Favorites',
        'favorites.desc': 'Cars saved via the heart button (persisted in localStorage).',
        'favorites.clearAll': 'Clear Favorites',
        'favorites.empty': 'No favorite cars added yet.',
  
        'compare.kicker': 'SIDE-BY-SIDE',
        'compare.title': 'Compare Cars',
        'compare.desc': 'Select 2 or 3 cars to compare price, year, mileage, engine, fuel, transmission, and color.',
        'compare.clear': 'Clear Comparison',
        'compare.needMore': 'Select at least 2 (up to 3) cars to compare. Currently selected:',
        'compare.maxReached': 'You can compare up to 3 cars at a time.',
        'compare.param': 'Attribute',
  
        'news.kicker': 'EDITORIAL & UPDATES',
        'news.title': 'Auto News',
        'news.desc': 'New car models, brand highlights, electric vehicles, and practical buying guides.',
        'news.readMore': 'Read More',
  
        'about.kicker': 'ABOUT US',
        'about.title': 'AVTOELON — a convenient car marketplace',
        'about.desc': 'Designed to help buyers and sellers search vehicles quickly, inspect galleries, compare models side by side, and post listings.',
        'about.t1Title': 'Detailed Filters',
        'about.t1Desc': 'Narrow down cars by make, price, year, mileage, city, and technical specs.',
        'about.t2Title': 'Easy Comparison',
        'about.t2Desc': 'Compare 2–3 vehicles side by side in a structured specification table.',
        'about.t3Title': 'Multi-Photo Gallery',
        'about.t3Desc': 'Multiple angles and full details for every vehicle listing.',
        'about.t4Title': 'Quick Posting',
        'about.t4Desc': 'Preview uploaded images and publish a demo listing in minutes.',
  
        'contact.kicker': 'SUPPORT',
        'contact.title': 'Contact Us',
        'contact.desc': 'Have questions or feedback? Send us a message or reach out via our contact channels.',
        'contact.infoHeading': 'Contact Details',
        'contact.phone': 'Phone',
        'contact.email': 'Email',
        'contact.address': 'Address',
        'contact.addressDemo': 'Tashkent, Sample (demo) office',
        'contact.socialHeading': 'Social Media',
        'contact.formHeading': 'Send a Message',
        'contact.nameLabel': 'Name',
        'contact.emailLabel': 'Email',
        'contact.messageLabel': 'Message',
        'contact.sendBtn': 'Send',
        'contact.sentDemo': 'Your message (demo) has been saved to localStorage!',
  
        'footer.desc': 'New and used car listings, smart filtering, side-by-side comparison, and ad posting.',
        'footer.sections': 'Sections',
        'footer.topBrands': 'Car Categories',
        'footer.contacts': 'Contact Info',
        'footer.copyright': '© 2026 AVTOELON. All rights reserved.',
        'footer.demoDisclaimer': 'Demo mode: listings and preferences are stored in localStorage.',
  
        'modal.close': 'Close',
  
        'postAd.title': 'Post a Car Listing',
        'postAd.brand': 'Car Make',
        'postAd.model': 'Model',
        'postAd.year': 'Year',
        'postAd.price': 'Price ($)',
        'postAd.mileage': 'Mileage (km)',
        'postAd.color': 'Color',
        'postAd.engine': 'Engine Size',
        'postAd.fuel': 'Fuel Type',
        'postAd.transmission': 'Transmission',
        'postAd.paint': 'Paint Condition',
        'postAd.city': 'City',
        'postAd.sellerName': 'Seller Name',
        'postAd.sellerPhone': 'Phone Number',
        'postAd.telegram': 'Telegram Username',
        'postAd.desc': 'Detailed Description',
        'postAd.photos': 'Car Photos (5–6 photos recommended)',
        'postAd.photoHint': 'Uploaded photos appear below—review or remove any image before submitting.',
        'postAd.submitBtn': 'Publish Listing',
        'postAd.savedDemo': 'Listing (demo) added and saved in localStorage!',
  
        'reg.title': 'Sign Up',
        'reg.firstName': 'First Name',
        'reg.lastName': 'Last Name',
        'reg.phone': 'Phone Number',
        'reg.email': 'Email',
        'reg.password': 'Password',
        'reg.passwordConfirm': 'Confirm Password',
        'reg.goLogin': 'Already have an account? Login',
        'reg.submitBtn': 'Sign Up',
        'reg.successDemo': 'Demo registration completed (saved in localStorage).',
  
        'login.title': 'Login',
        'login.identifier': 'Email or Phone Number',
        'login.password': 'Password',
        'login.submitBtn': 'Login',
        'login.goRegister': 'Need an account? Sign Up',
        'login.successDemo': 'Demo login successful! Welcome,',
        'login.failDemo': 'User not found. Please sign up first or check your details.',
  
        'val.nameRequired': 'Please enter your name.',
        'val.firstNameRequired': 'First name is required.',
        'val.lastNameRequired': 'Last name is required.',
        'val.phoneInvalid': 'Enter a valid phone number (at least 9 digits).',
        'val.emailInvalid': 'Enter a valid email address.',
        'val.passwordMin': 'Password must be at least 6 characters.',
        'val.passwordMismatch': 'Passwords do not match.',
        'val.identifierRequired': 'Enter email or phone number.',
        'val.passwordRequired': 'Password is required.',
        'val.messageRequired': 'Please enter a message.',
        'val.brandRequired': 'Please select a make.',
        'val.modelRequired': 'Please enter a model.',
        'val.yearInvalid': 'Enter a year between 1990 and 2026.',
        'val.priceInvalid': 'Enter a valid price.',
        'val.mileageInvalid': 'Enter mileage.',
        'val.engineRequired': 'Enter engine size.',
        'val.paintRequired': 'Enter paint condition.',
        'val.sellerRequired': 'Enter seller name.',
        'val.telegramRequired': 'Enter Telegram username.',
        'val.descRequired': 'Enter description.'
      },
  
      ru: {
        'nav.home': 'Главная',
        'nav.cars': 'Автомобили',
        'nav.categories': 'Категории',
        'nav.news': 'Автоновости',
        'nav.about': 'О нас',
        'nav.contact': 'Контакты',
        'nav.langLabel': 'Выберите язык',
        'nav.login': 'Войти',
        'nav.register': 'Регистрация',
        'nav.postAd': 'Подать объявление',
  
        'hero.badge': 'AVTOELON • Платформа автообъявлений',
        'hero.title': 'Найдите автомобиль мечты с AVTOELON!',
        'hero.subtitle': 'Находите новые и подержанные авто, сравнивайте характеристики и размещайте свои объявления.',
        'hero.btnCars': 'Смотреть авто',
        'hero.btnPostAd': 'Разместить объявление',
        'hero.metricCars': 'Активных объявлений',
        'hero.metricBrands': 'Марок авто',
        'hero.metricFav': 'Избранное',
        'hero.showcaseKicker': 'Умный подбор',
        'hero.showcaseTitle': 'Фильтры, галерея фото и сравнение до 3 авто',
        'hero.showcaseBtn': 'Сравнить',
  
        'categories.kicker': 'ПО МАРКАМ',
        'categories.title': 'Категории автомобилей',
        'categories.desc': 'Выберите марку, чтобы сразу увидеть соответствующие объявления.',
  
        'listings.kicker': 'ОБЪЯВЛЕНИЯ',
        'listings.title': 'Все автомобили',
        'listings.desc': 'Поиск, фильтрация и сортировка по марке, модели, цене, году, пробегу, городу, топливу, КПП и цвету.',
  
        'filter.brand': 'Марка',
        'filter.allBrands': 'Все марки',
        'filter.model': 'Модель',
        'filter.modelPlaceholder': 'Например: Cobalt, E-Class, Song Plus...',
        'filter.minPrice': 'Мин. цена ($)',
        'filter.maxPrice': 'Макс. цена ($)',
        'filter.yearFrom': 'Год от',
        'filter.maxMileage': 'Макс. км',
        'filter.city': 'Город',
        'filter.allCities': 'Все города',
        'filter.fuel': 'Топливо',
        'filter.allFuels': 'Все',
        'filter.transmission': 'Коробка передач',
        'filter.allTrans': 'Все',
        'filter.color': 'Цвет кузова',
        'filter.allColors': 'Все цвета',
        'filter.sortLabel': 'Сортировка',
        'filter.clear': 'Сбросить',
        'filter.foundSuffix': 'авто найдено',
        'filter.demoSellerNote': 'Примечание: данные продавцов в базовых объявлениях являются демо-примером.',
        'filter.noCarsTitle': 'Автомобили не найдены',
        'filter.noCarsDesc': 'Измените параметры поиска или сбросьте фильтры.',
  
        'fuel.petrol': 'Бензин',
        'fuel.electric': 'Электро',
        'fuel.hybrid': 'Гибрид',
        'fuel.gasPetrol': 'Газ-Бензин',
        'fuel.diesel': 'Дизель',
  
        'trans.auto': 'Автомат',
        'trans.manual': 'Механика',
        'trans.tiptronic': 'Типтроник',
        'trans.cvt': 'Вариатор',
  
        'color.white': 'Белый',
        'color.black': 'Чёрный',
        'color.gray': 'Серый',
        'color.silver': 'Серебристый',
        'color.blue': 'Синий',
        'color.red': 'Красный',
  
        'sort.default': 'По умолчанию',
        'sort.cheapest': 'Сначала дешевле',
        'sort.priciest': 'Сначала дороже',
        'sort.newest': 'Сначала новее',
        'sort.oldest': 'Сначала старше',
  
        'car.year': 'Год',
        'car.mileage': 'Пробег',
        'car.color': 'Цвет',
        'car.engine': 'Двигатель',
        'car.fuel': 'Топливо',
        'car.transmission': 'КПП',
        'car.paint': 'Краска',
        'car.city': 'Город',
        'car.seller': 'Продавец',
        'car.detailBtn': 'Подробнее',
        'car.favBtn': 'В избранное',
        'car.compareBtn': 'Сравнить',
        'car.showPhone': 'Показать номер',
        'car.callBtn': 'Позвонить',
        'car.telegramBtn': 'Telegram',
        'car.demoBadge': 'Демо-данные',
  
        'favorites.kicker': 'СОХРАНЁННЫЕ АВТО',
        'favorites.title': 'Избранное',
        'favorites.desc': 'Автомобили, добавленные сердечком (сохраняются в localStorage).',
        'favorites.clearAll': 'Очистить избранное',
        'favorites.empty': 'В избранном пока нет автомобилей.',
  
        'compare.kicker': 'СРАВНЕНИЕ',
        'compare.title': 'Сравнение автомобилей',
        'compare.desc': 'Выберите 2 или 3 автомобиля для сравнения цены, года, пробега, двигателя, топлива, КПП и цвета.',
        'compare.clear': 'Очистить сравнение',
        'compare.needMore': 'Выберите минимум 2 (максимум 3) авто для сравнения. Сейчас выбрано:',
        'compare.maxReached': 'Одновременно можно сравнивать не более 3 автомобилей.',
        'compare.param': 'Параметр',
  
        'news.kicker': 'СТАТЬИ И ОБЗОРЫ',
        'news.title': 'Автоновости',
        'news.desc': 'Новые модели, новости брендов, электромобили и советы по выбору авто.',
        'news.readMore': 'Читать подробнее',
  
        'about.kicker': 'О НАС',
        'about.title': 'AVTOELON — удобная площадка для автообъявлений',
        'about.desc': 'Платформа помогает находить машины по параметрам, смотреть галереи, сравнивать модели и размещать объявления.',
        'about.t1Title': 'Гибкие фильтры',
        'about.t1Desc': 'Подбор по марке, цене, году, пробегу, городу и техническим характеристикам.',
        'about.t2Title': 'Удобное сравнение',
        'about.t2Desc': 'Сопоставляйте 2–3 автомобиля в одной таблице.',
        'about.t3Title': 'Галерея фотографий',
        'about.t3Desc': 'Несколько ракурсов и подробное описание для каждого авто.',
        'about.t4Title': 'Быстрая публикация',
        'about.t4Desc': 'Предпросмотр фото и сохранение демо-объявления в localStorage.',
  
        'contact.kicker': 'СВЯЗЬ',
        'contact.title': 'Контакты',
        'contact.desc': 'Есть вопросы или предложения? Напишите нам через форму или по указанным контактам.',
        'contact.infoHeading': 'Контактные данные',
        'contact.phone': 'Телефон',
        'contact.email': 'Email',
        'contact.address': 'Адрес',
        'contact.addressDemo': 'г. Ташкент, демо-офис',
        'contact.socialHeading': 'Социальные сети',
        'contact.formHeading': 'Отправить сообщение',
        'contact.nameLabel': 'Имя',
        'contact.emailLabel': 'Email',
        'contact.messageLabel': 'Сообщение',
        'contact.sendBtn': 'Отправить',
        'contact.sentDemo': 'Сообщение (демо) сохранено в localStorage!',
  
        'footer.desc': 'Новые и подержанные авто, фильтры, сравнение и публикация объявлений.',
        'footer.sections': 'Разделы',
        'footer.topBrands': 'Категории авто',
        'footer.contacts': 'Контакты',
        'footer.copyright': '© 2026 AVTOELON. Все права защищены.',
        'footer.demoDisclaimer': 'Демо-режим: объявления и настройки хранятся в localStorage.',
  
        'modal.close': 'Закрыть',
  
        'postAd.title': 'Разместить объявление',
        'postAd.brand': 'Марка автомобиля',
        'postAd.model': 'Модель',
        'postAd.year': 'Год выпуска',
        'postAd.price': 'Цена ($)',
        'postAd.mileage': 'Пробег (км)',
        'postAd.color': 'Цвет',
        'postAd.engine': 'Объём двигателя',
        'postAd.fuel': 'Тип топлива',
        'postAd.transmission': 'Коробка передач',
        'postAd.paint': 'Состояние ЛКП',
        'postAd.city': 'Город',
        'postAd.sellerName': 'Имя продавца',
        'postAd.sellerPhone': 'Номер телефона',
        'postAd.telegram': 'Telegram username',
        'postAd.desc': 'Подробное описание',
        'postAd.photos': 'Фотографии авто (рекомендуется 5–6 фото)',
        'postAd.photoHint': 'Загруженные фото отображаются ниже — можно просмотреть и удалить лишние.',
        'postAd.submitBtn': 'Опубликовать объявление',
        'postAd.savedDemo': 'Объявление (демо) добавлено и сохранено в localStorage!',
  
        'reg.title': 'Регистрация',
        'reg.firstName': 'Имя',
        'reg.lastName': 'Фамилия',
        'reg.phone': 'Номер телефона',
        'reg.email': 'Email',
        'reg.password': 'Пароль',
        'reg.passwordConfirm': 'Повторите пароль',
        'reg.goLogin': 'Уже есть аккаунт? Войти',
        'reg.submitBtn': 'Зарегистрироваться',
        'reg.successDemo': 'Демо-регистрация выполнена (сохранено в localStorage).',
  
        'login.title': 'Вход',
        'login.identifier': 'Email или номер телефона',
        'login.password': 'Пароль',
        'login.submitBtn': 'Войти',
        'login.goRegister': 'Нет аккаунта? Регистрация',
        'login.successDemo': 'Демо-вход выполнен! Добро пожаловать,',
        'login.failDemo': 'Пользователь не найден. Сначала зарегистрируйтесь или проверьте данные.',
  
        'val.nameRequired': 'Введите имя.',
        'val.firstNameRequired': 'Введите имя.',
        'val.lastNameRequired': 'Введите фамилию.',
        'val.phoneInvalid': 'Введите корректный номер телефона (минимум 9 цифр).',
        'val.emailInvalid': 'Введите корректный email.',
        'val.passwordMin': 'Пароль должен содержать минимум 6 символов.',
        'val.passwordMismatch': 'Пароли должны совпадать.',
        'val.identifierRequired': 'Введите email или телефон.',
        'val.passwordRequired': 'Введите пароль.',
        'val.messageRequired': 'Введите сообщение.',
        'val.brandRequired': 'Выберите марку.',
        'val.modelRequired': 'Введите модель.',
        'val.yearInvalid': 'Введите год от 1990 до 2026.',
        'val.priceInvalid': 'Введите корректную цену.',
        'val.mileageInvalid': 'Введите пробег.',
        'val.engineRequired': 'Укажите объём двигателя.',
        'val.paintRequired': 'Укажите состояние краски.',
        'val.sellerRequired': 'Введите имя продавца.',
        'val.telegramRequired': 'Введите Telegram username.',
        'val.descRequired': 'Введите описание.'
      }
    };
  
    /* ------------------------------------------------------------------------
       6. HOLAT (STATE) VA LOCALSTORAGE YORDAMCHILARI
       ------------------------------------------------------------------------ */
    let allCars = [];
    let favoritesIds = [];
    let compareIds = [];
    let uploadedAdPhotos = [];
  
    function readStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    }
  
    function writeStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        // Storage kvotasi to'lgan holatda xato chiqarmaslik
      }
    }
  
    function getLang() {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return I18N[saved] ? saved : 'uz';
    }
  
    function tr(key) {
      const lang = getLang();
      return (I18N[lang] && I18N[lang][key]) || I18N.uz[key] || key;
    }
  
    function escapeHtml(value) {
      return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }
  
    function formatUsd(price) {
      return `$${Number(price || 0).toLocaleString('en-US')}`;
    }
  
    function formatKm(km) {
      return `${Number(km || 0).toLocaleString('en-US')} km`;
    }
  
    function translateFuel(val) {
      const map = {
        Benzin: tr('fuel.petrol'),
        Elektr: tr('fuel.electric'),
        Gibrid: tr('fuel.hybrid'),
        'Gaz-Benzin': tr('fuel.gasPetrol'),
        Dizel: tr('fuel.diesel')
      };
      return map[val] || val;
    }
  
    function translateTransmission(val) {
      const map = {
        Avtomat: tr('trans.auto'),
        Mexanika: tr('trans.manual'),
        Tiptronik: tr('trans.tiptronic'),
        Variator: tr('trans.cvt')
      };
      return map[val] || val;
    }
  
    function translateColor(val) {
      const map = {
        Oq: tr('color.white'),
        Qora: tr('color.black'),
        Kulrang: tr('color.gray'),
        Kumush: tr('color.silver'),
        "Ko‘k": tr('color.blue'),
        Qizil: tr('color.red')
      };
      return map[val] || val;
    }
  
    function loadAllState() {
      const userAds = readStorage(STORAGE_KEYS.USER_ADS, []);
      const baseCars = buildEnrichedInitialCars();
      allCars = [...userAds, ...baseCars];
      favoritesIds = readStorage(STORAGE_KEYS.FAVORITES, []);
      compareIds = readStorage(STORAGE_KEYS.COMPARE, []);
    }
  
    /* ------------------------------------------------------------------------
       7. RASM FALLBACK (BUZILGAN RASM CHIQMASLIGI UCHUN)
       ------------------------------------------------------------------------ */
    function initImageFallback() {
      $(document).on('error', 'img', function () {
        const $img = $(this);
        if ($img.data('fallbackDone')) return;
        $img.data('fallbackDone', true);
  
        const fb = $img.attr('data-fallback');
        if (fb) {
          $img.attr('src', fb);
        } else {
          const altText = encodeURIComponent($img.attr('alt') || 'AVTOELON');
          $img.attr(
            'src',
            `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0%25" stop-color="%23dc2626"/><stop offset="100%25" stop-color="%2318181b"/></linearGradient></defs><rect width="800" height="500" fill="url(%23r)"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="24" font-weight="bold">${altText}</text></svg>`
          );
        }
      });
    }
  
    /* ------------------------------------------------------------------------
       8. TUN / KUN REJIMI (DARK / LIGHT MODE + localStorage)
       ------------------------------------------------------------------------ */
    function setTheme(mode) {
      const valid = mode === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', valid);
      localStorage.setItem(STORAGE_KEYS.THEME, valid);
  
      const $icon = $('#themeToggleIcon');
      if (valid === 'dark') {
        $icon.removeClass('bi-moon-stars-fill').addClass('bi-sun-fill');
      } else {
        $icon.removeClass('bi-sun-fill').addClass('bi-moon-stars-fill');
      }
    }
  
    function initTheme() {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
      setTheme(saved);
  
      $('#themeToggleBtn').on('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  
    /* ------------------------------------------------------------------------
       9. 3 TA TIL (UZ / EN / RU + localStorage)
       ------------------------------------------------------------------------ */
    function populateBrandSelects() {
      const allLabel = tr('filter.allBrands');
      const selectBrandLabel =
        getLang() === 'en' ? 'Choose make...' : getLang() === 'ru' ? 'Выберите марку...' : 'Markani tanlang...';
  
      const currentFilterBrand = $('#filterBrand').val() || 'all';
      const currentAdBrand = $('#adBrand').val() || '';
  
      const filterHtml =
        `<option value="all">${escapeHtml(allLabel)}</option>` +
        BRAND_CATEGORIES.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');
  
      const adHtml =
        `<option value="">${escapeHtml(selectBrandLabel)}</option>` +
        BRAND_CATEGORIES.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');
  
      $('#filterBrand').html(filterHtml).val(currentFilterBrand);
      $('#adBrand').html(adHtml).val(currentAdBrand);
    }
  
    function applyLanguage(lang) {
      const valid = I18N[lang] ? lang : 'uz';
      localStorage.setItem(STORAGE_KEYS.LANG, valid);
      document.documentElement.setAttribute('lang', valid);
      $('#langSelect').val(valid);
  
      $('[data-i18n]').each(function () {
        const key = $(this).attr('data-i18n');
        $(this).text(tr(key));
      });
  
      $('[data-i18n-placeholder]').each(function () {
        const key = $(this).attr('data-i18n-placeholder');
        $(this).attr('placeholder', tr(key));
      });
  
      populateBrandSelects();
      renderBrandCategories();
      renderFooterBrands();
      renderCars();
      renderFavorites();
      renderComparison();
      renderNews();
      updateCounters();
    }
  
    function initLanguage() {
      $('#langSelect').val(getLang());
      $('#langSelect').on('change', function () {
        applyLanguage($(this).val());
      });
    }
  
    /* ------------------------------------------------------------------------
       10. KATEGORIYALAR VA HISOBLAGICHLAR
       ------------------------------------------------------------------------ */
    function updateCounters() {
      $('#heroTotalCarsCount').text(allCars.length);
      $('#heroFavCount').text(favoritesIds.length);
    }
  
    function renderBrandCategories() {
      const selectedBrand = $('#filterBrand').val() || 'all';
  
      const html = BRAND_CATEGORIES.map((brand) => {
        const count = allCars.filter((c) => c.brand === brand).length;
        const isActive = selectedBrand === brand ? 'active-brand' : '';
        return `
          <div class="col-6 col-sm-4 col-md-3 col-lg-2">
            <button type="button" class="brand-cat-card ${isActive}" data-brand="${escapeHtml(brand)}">
              <span class="brand-cat-name">${escapeHtml(brand)}</span>
              <span class="brand-cat-count">${count}</span>
            </button>
          </div>
        `;
      }).join('');
  
      $('#brandCategoriesGrid').html(html);
    }
  
    function renderFooterBrands() {
      const topSix = BRAND_CATEGORIES.slice(0, 6);
      const html = topSix
        .map(
          (brand) =>
            `<li><a href="#listings" class="footer-brand-link" data-brand="${escapeHtml(brand)}">${escapeHtml(brand)}</a></li>`
        )
        .join('');
      $('#footerBrandLinks').html(html);
    }
  
    /* ------------------------------------------------------------------------
       11. QIDIRUV, FILTRLASH VA SARALASH
       ------------------------------------------------------------------------ */
    function getFilteredCars() {
      const brand = $('#filterBrand').val() || 'all';
      const modelQuery = ($('#filterModel').val() || '').trim().toLowerCase();
      const minPrice = parseFloat($('#filterMinPrice').val());
      const maxPrice = parseFloat($('#filterMaxPrice').val());
      const yearFrom = parseInt($('#filterYearFrom').val(), 10);
      const maxMileage = parseInt($('#filterMaxMileage').val(), 10);
      const city = $('#filterCity').val() || 'all';
      const fuel = $('#filterFuel').val() || 'all';
      const transmission = $('#filterTransmission').val() || 'all';
      const color = $('#filterColor').val() || 'all';
      const sortBy = $('#sortCarsSelect').val() || 'default';
  
      const filtered = allCars.filter((car) => {
        if (brand !== 'all' && car.brand !== brand) return false;
        if (modelQuery && !car.model.toLowerCase().includes(modelQuery) && !`${car.brand} ${car.model}`.toLowerCase().includes(modelQuery)) {
          return false;
        }
        if (!Number.isNaN(minPrice) && car.price < minPrice) return false;
        if (!Number.isNaN(maxPrice) && car.price > maxPrice) return false;
        if (!Number.isNaN(yearFrom) && car.year < yearFrom) return false;
        if (!Number.isNaN(maxMileage) && car.mileage > maxMileage) return false;
        if (city !== 'all' && car.city !== city) return false;
        if (fuel !== 'all' && car.fuel !== fuel) return false;
        if (transmission !== 'all' && car.transmission !== transmission) return false;
        if (color !== 'all' && car.color !== color) return false;
        return true;
      });
  
      if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'year-desc') {
        filtered.sort((a, b) => b.year - a.year);
      } else if (sortBy === 'year-asc') {
        filtered.sort((a, b) => a.year - b.year);
      }
  
      return filtered;
    }
  
    function buildCarCardHtml(car) {
      const photos = Array.isArray(car.images) && car.images.length > 0 ? car.images : BRAND_GALLERIES[car.brand] || BRAND_GALLERIES.Chevrolet;
      const mainPhoto = photos[0];
      const isFav = favoritesIds.includes(car.id);
      const isComp = compareIds.includes(car.id);
      const fallbackImg = (BRAND_GALLERIES[car.brand] && BRAND_GALLERIES[car.brand][0]) || BRAND_GALLERIES.Chevrolet[0];
  
      const thumbsHtml = photos
        .slice(0, 6)
        .map(
          (imgSrc, idx) => `
            <button
              type="button"
              class="car-thumb-btn ${idx === 0 ? 'active' : ''}"
              data-car-id="${escapeHtml(car.id)}"
              data-photo-index="${idx}"
              aria-label="Photo ${idx + 1}"
            >
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(car.brand)} ${escapeHtml(car.model)} ${idx + 1}" data-fallback="${escapeHtml(fallbackImg)}" loading="lazy" />
            </button>
          `
        )
        .join('');
  
      return `
        <div class="col-md-6 col-xl-4">
          <article class="car-card" data-car-id="${escapeHtml(car.id)}">
            <div class="car-gallery-head">
              <img
                src="${escapeHtml(mainPhoto)}"
                alt="${escapeHtml(car.brand)} ${escapeHtml(car.model)}"
                class="car-main-photo"
                data-fallback="${escapeHtml(fallbackImg)}"
                loading="lazy"
              />
              <span class="car-price-pill">${escapeHtml(formatUsd(car.price))}</span>
              <div class="car-top-actions">
                <button
                  type="button"
                  class="car-mini-btn toggle-fav-btn ${isFav ? 'is-active' : ''}"
                  data-car-id="${escapeHtml(car.id)}"
                  title="${escapeHtml(tr('car.favBtn'))}"
                  aria-label="${escapeHtml(tr('car.favBtn'))}"
                >
                  <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
                </button>
                <button
                  type="button"
                  class="car-mini-btn toggle-compare-btn ${isComp ? 'is-active' : ''}"
                  data-car-id="${escapeHtml(car.id)}"
                  title="${escapeHtml(tr('car.compareBtn'))}"
                  aria-label="${escapeHtml(tr('car.compareBtn'))}"
                >
                  <i class="bi bi-bar-chart-steps"></i>
                </button>
              </div>
            </div>
  
            <div class="car-thumbs-strip">${thumbsHtml}</div>
  
            <div class="car-card-body">
              <h3 class="car-title">${escapeHtml(car.brand)} ${escapeHtml(car.model)}</h3>
  
              <div class="car-specs-grid">
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.year'))}:</span> <strong>${escapeHtml(car.year)}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.mileage'))}:</span> <strong>${escapeHtml(formatKm(car.mileage))}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.color'))}:</span> <strong>${escapeHtml(translateColor(car.color))}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.engine'))}:</span> <strong>${escapeHtml(car.engine)}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.fuel'))}:</span> <strong>${escapeHtml(translateFuel(car.fuel))}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.transmission'))}:</span> <strong>${escapeHtml(translateTransmission(car.transmission))}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.paint'))}:</span> <strong>${escapeHtml(car.paint)}</strong></div>
                <div class="car-spec-line"><span class="label">${escapeHtml(tr('car.city'))}:</span> <strong>${escapeHtml(car.city)}</strong></div>
              </div>
  
              <div class="car-seller-box">
                <i class="bi bi-person-badge me-1"></i>
                <strong>${escapeHtml(tr('car.seller'))}:</strong> ${escapeHtml(car.sellerName)}
              </div>
  
              <div class="d-grid gap-2 mt-auto">
                <button
                  type="button"
                  class="btn btn-sm btn-primary-avto open-car-detail-btn"
                  data-car-id="${escapeHtml(car.id)}"
                >
                  ${escapeHtml(tr('car.detailBtn'))}
                </button>
                <div class="d-flex gap-2">
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-avto flex-fill toggle-fav-btn ${isFav ? 'active' : ''}"
                    data-car-id="${escapeHtml(car.id)}"
                  >
                    <i class="bi ${isFav ? 'bi-heart-fill text-danger' : 'bi-heart'} me-1"></i>${escapeHtml(tr('car.favBtn'))}
                  </button>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-avto flex-fill toggle-compare-btn ${isComp ? 'active' : ''}"
                    data-car-id="${escapeHtml(car.id)}"
                  >
                    <i class="bi bi-arrow-left-right me-1"></i>${escapeHtml(tr('car.compareBtn'))}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }
  
    function renderCars() {
      const list = getFilteredCars();
      const $grid = $('#carsGrid');
      const $empty = $('#noCarsFound');
  
      $('#carsResultsCount').text(`${list.length} ${tr('filter.foundSuffix')}`);
  
      if (list.length === 0) {
        $grid.empty();
        $empty.removeClass('d-none');
        return;
      }
  
      $empty.addClass('d-none');
      $grid.html(list.map(buildCarCardHtml).join(''));
    }
  
    function clearAllFilters() {
      $('#filterBrand').val('all');
      $('#filterModel').val('');
      $('#filterMinPrice').val('');
      $('#filterMaxPrice').val('');
      $('#filterYearFrom').val('');
      $('#filterMaxMileage').val('');
      $('#filterCity').val('all');
      $('#filterFuel').val('all');
      $('#filterTransmission').val('all');
      $('#filterColor').val('all');
      $('#sortCarsSelect').val('default');
      renderBrandCategories();
      renderCars();
    }
  
    /* ------------------------------------------------------------------------
       12. KARTOCHKA ICHIDAGI RASM ALMASHTIRISH, SEVIMLILAR VA TAQQOSLASH
       ------------------------------------------------------------------------ */
    function initCardInteractions() {
      /* Miniatyura rasm bosilganda kartochka asosiy rasmini almashtirish */
      $(document).on('click', '.car-thumb-btn', function () {
        const $btn = $(this);
        const carId = $btn.attr('data-car-id');
        const idx = parseInt($btn.attr('data-photo-index'), 10);
        const car = allCars.find((c) => c.id === carId);
        if (!car || !Array.isArray(car.images) || !car.images[idx]) return;
  
        const $card = $btn.closest('.car-card');
        $card.find('.car-main-photo').attr('src', car.images[idx]);
        $card.find('.car-thumb-btn').removeClass('active');
        $btn.addClass('active');
      });
  
      /* Kategoriya kartochkasi bosilganda */
      $(document).on('click', '.brand-cat-card, .footer-brand-link', function () {
        const brand = $(this).attr('data-brand') || 'all';
        $('#filterBrand').val(brand);
        renderBrandCategories();
        renderCars();
        const targetEl = document.getElementById('listings');
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
  
      /* Filtr va saralash elementlari */
      $('#filterBrand, #filterCity, #filterFuel, #filterTransmission, #filterColor, #sortCarsSelect').on('change', function () {
        renderBrandCategories();
        renderCars();
      });
  
      $('#filterModel, #filterMinPrice, #filterMaxPrice, #filterYearFrom, #filterMaxMileage').on('input', renderCars);
      $('#clearFiltersBtn, #emptyClearFiltersBtn').on('click', clearAllFilters);
  
      /* Sevimlilarga qo'shish / olib tashlash */
      $(document).on('click', '.toggle-fav-btn', function () {
        const carId = $(this).attr('data-car-id');
        if (!carId) return;
  
        const idx = favoritesIds.indexOf(carId);
        if (idx >= 0) {
          favoritesIds.splice(idx, 1);
        } else {
          favoritesIds.push(carId);
        }
        writeStorage(STORAGE_KEYS.FAVORITES, favoritesIds);
        updateCounters();
        renderCars();
        renderFavorites();
      });
  
      $('#clearFavoritesBtn').on('click', function () {
        favoritesIds = [];
        writeStorage(STORAGE_KEYS.FAVORITES, favoritesIds);
        updateCounters();
        renderCars();
        renderFavorites();
      });
  
      /* Taqqoslash ro'yxatiga qo'shish (maksimum 3 ta) */
      $(document).on('click', '.toggle-compare-btn', function () {
        const carId = $(this).attr('data-car-id');
        if (!carId) return;
  
        const idx = compareIds.indexOf(carId);
        if (idx >= 0) {
          compareIds.splice(idx, 1);
        } else {
          if (compareIds.length >= 3) {
            alert(tr('compare.maxReached'));
            return;
          }
          compareIds.push(carId);
        }
  
        writeStorage(STORAGE_KEYS.COMPARE, compareIds);
        renderCars();
        renderComparison();
      });
  
      $('#clearCompareBtn').on('click', function () {
        compareIds = [];
        writeStorage(STORAGE_KEYS.COMPARE, compareIds);
        renderCars();
        renderComparison();
      });
    }
  
    function renderFavorites() {
      const $grid = $('#favoritesGrid');
      const $empty = $('#emptyFavoritesBox');
  
      const favCars = favoritesIds
        .map((id) => allCars.find((c) => c.id === id))
        .filter(Boolean);
  
      if (favCars.length === 0) {
        $grid.empty();
        $empty.removeClass('d-none');
        return;
      }
  
      $empty.addClass('d-none');
      $grid.html(favCars.map(buildCarCardHtml).join(''));
    }
  
    function renderComparison() {
      const $wrap = $('#compareContent');
      const selected = compareIds
        .map((id) => allCars.find((c) => c.id === id))
        .filter(Boolean);
  
      if (selected.length < 2) {
        $wrap.html(`
          <div class="empty-box p-4 rounded-4 text-center">
            <i class="bi bi-bar-chart-steps fs-3 d-block mb-2"></i>
            <p class="mb-0">${escapeHtml(tr('compare.needMore'))} <strong>${selected.length}</strong> / 3</p>
          </div>
        `);
        return;
      }
  
      const rows = [
        { label: tr('car.year'), getter: (c) => c.year },
        { label: tr('car.mileage'), getter: (c) => formatKm(c.mileage) },
        { label: tr('car.engine'), getter: (c) => c.engine },
        { label: tr('car.fuel'), getter: (c) => translateFuel(c.fuel) },
        { label: tr('car.transmission'), getter: (c) => translateTransmission(c.transmission) },
        { label: tr('car.color'), getter: (c) => translateColor(c.color) },
        { label: tr('car.paint'), getter: (c) => c.paint },
        { label: tr('car.city'), getter: (c) => c.city }
      ];
  
      const headerCols = selected
        .map(
          (c) => `
            <th class="text-center">
              <div class="fw-bold">${escapeHtml(c.brand)} ${escapeHtml(c.model)}</div>
              <div class="text-danger fw-extrabold fs-6">${escapeHtml(formatUsd(c.price))}</div>
            </th>
          `
        )
        .join('');
  
      const bodyRows = rows
        .map(
          (r) => `
            <tr>
              <td class="fw-semibold">${escapeHtml(r.label)}</td>
              ${selected.map((c) => `<td class="text-center">${escapeHtml(r.getter(c))}</td>`).join('')}
            </tr>
          `
        )
        .join('');
  
      $wrap.html(`
        <div class="compare-table-wrap">
          <table class="table compare-table align-middle">
            <thead>
              <tr>
                <th>${escapeHtml(tr('compare.param'))}</th>
                ${headerCols}
              </tr>
            </thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
      `);
    }
  
    /* ------------------------------------------------------------------------
       13. AVTOMOBIL BATAFSIL MODAL (GALEREYA + ALOQA TUGMALARI)
       ------------------------------------------------------------------------ */
    function initCarDetailModal() {
      $(document).on('click', '.open-car-detail-btn', function () {
        const carId = $(this).attr('data-car-id');
        const car = allCars.find((c) => c.id === carId);
        if (!car) return;
  
        const lang = getLang();
        const photos = Array.isArray(car.images) && car.images.length > 0 ? car.images : BRAND_GALLERIES[car.brand] || BRAND_GALLERIES.Chevrolet;
        const fallbackImg = (BRAND_GALLERIES[car.brand] && BRAND_GALLERIES[car.brand][0]) || BRAND_GALLERIES.Chevrolet[0];
        const descText =
          typeof car.description === 'string'
            ? car.description
            : (car.description && (car.description[lang] || car.description.uz)) || '';
  
        const cleanPhone = String(car.sellerPhone || '+998900000000').replace(/[^\d+]/g, '');
        const tgUsername = String(car.telegram || 'avtoelon').replace(/^@/, '');
  
        $('#carDetailModalLabel').text(`${car.brand} ${car.model} — ${formatUsd(car.price)}`);
  
        const thumbsHtml = photos
          .map(
            (src, i) => `
              <button
                type="button"
                class="detail-gallery-thumb ${i === 0 ? 'active' : ''}"
                data-detail-photo="${escapeHtml(src)}"
                aria-label="Gallery image ${i + 1}"
              >
                <img src="${escapeHtml(src)}" alt="${escapeHtml(car.brand)} ${escapeHtml(car.model)} ${i + 1}" data-fallback="${escapeHtml(fallbackImg)}" />
              </button>
            `
          )
          .join('');
  
        const html = `
          <div class="row g-4">
            <div class="col-lg-7">
              <img
                id="detailActivePhoto"
                src="${escapeHtml(photos[0])}"
                alt="${escapeHtml(car.brand)} ${escapeHtml(car.model)}"
                class="detail-hero-img"
                data-fallback="${escapeHtml(fallbackImg)}"
              />
              <div class="detail-gallery-strip">${thumbsHtml}</div>
            </div>
  
            <div class="col-lg-5">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                <span class="badge text-bg-danger fs-6">${escapeHtml(formatUsd(car.price))}</span>
                ${car.isDemoSeller ? `<span class="badge text-bg-secondary">${escapeHtml(tr('car.demoBadge'))}</span>` : ''}
              </div>
  
              <p class="small opacity-85 mb-3">${escapeHtml(descText)}</p>
  
              <div class="row g-2 small mb-3">
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.year'))}:</strong> ${escapeHtml(car.year)}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.mileage'))}:</strong> ${escapeHtml(formatKm(car.mileage))}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.color'))}:</strong> ${escapeHtml(translateColor(car.color))}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.engine'))}:</strong> ${escapeHtml(car.engine)}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.fuel'))}:</strong> ${escapeHtml(translateFuel(car.fuel))}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.transmission'))}:</strong> ${escapeHtml(translateTransmission(car.transmission))}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.paint'))}:</strong> ${escapeHtml(car.paint)}</div></div>
                <div class="col-6"><div class="p-2 rounded border"><strong>${escapeHtml(tr('car.city'))}:</strong> ${escapeHtml(car.city)}</div></div>
              </div>
  
              <div class="p-3 rounded-3 border mb-3">
                <div class="fw-bold mb-1"><i class="bi bi-person-circle me-1"></i>${escapeHtml(car.sellerName)}</div>
                <div id="revealedSellerPhone" class="small fw-semibold text-danger d-none mb-2">
                  <i class="bi bi-telephone me-1"></i>${escapeHtml(car.sellerPhone)}
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <button type="button" id="revealSellerPhoneBtn" class="btn btn-sm btn-outline-avto">
                    <i class="bi bi-eye me-1"></i>${escapeHtml(tr('car.showPhone'))}
                  </button>
                  <a href="tel:${escapeHtml(cleanPhone)}" class="btn btn-sm btn-primary-avto">
                    <i class="bi bi-telephone-fill me-1"></i>${escapeHtml(tr('car.callBtn'))}
                  </a>
                  <a
                    href="https://t.me/${encodeURIComponent(tgUsername)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-sm btn-outline-avto"
                  >
                    <i class="bi bi-telegram me-1"></i>${escapeHtml(tr('car.telegramBtn'))}
                  </a>
                </div>
              </div>
            </div>
          </div>
        `;
  
        $('#carDetailModalBody').html(html);
        bootstrap.Modal.getOrCreateInstance(document.getElementById('carDetailModal')).show();
      });
  
      $(document).on('click', '.detail-gallery-thumb', function () {
        const photoUrl = $(this).attr('data-detail-photo');
        if (!photoUrl) return;
        $('#detailActivePhoto').attr('src', photoUrl);
        $('.detail-gallery-thumb').removeClass('active');
        $(this).addClass('active');
      });
  
      $(document).on('click', '#revealSellerPhoneBtn', function () {
        $('#revealedSellerPhone').removeClass('d-none');
      });
    }
  
    /* ------------------------------------------------------------------------
       14. E'LON JOYLASHTIRISH (RASM PREVIEW + LOCALSTORAGE)
       ------------------------------------------------------------------------ */
    function renderPhotoPreviews() {
      const $list = $('#adPhotoPreviewList');
      if (uploadedAdPhotos.length === 0) {
        $list.empty();
        return;
      }
  
      const html = uploadedAdPhotos
        .map(
          (dataUrl, idx) => `
            <div class="col-4 col-sm-3 col-md-2">
              <div class="preview-thumb-card">
                <img src="${dataUrl}" alt="Preview ${idx + 1}" />
                <button
                  type="button"
                  class="preview-remove-btn remove-preview-photo-btn"
                  data-photo-idx="${idx}"
                  aria-label="Remove photo"
                >
                  <i class="bi bi-x"></i>
                </button>
              </div>
            </div>
          `
        )
        .join('');
  
      $list.html(html);
    }
  
    function initPostAdModal() {
      $('#adPhotosInput').on('change', function (e) {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;
  
        /* Maksimum 6 ta rasm */
        const allowed = files.slice(0, 6);
        uploadedAdPhotos = [];
  
        let processed = 0;
        allowed.forEach((file) => {
          if (!file.type.startsWith('image/')) {
            processed += 1;
            return;
          }
          const reader = new FileReader();
          reader.onload = function (evt) {
            if (evt.target && evt.target.result) {
              uploadedAdPhotos.push(evt.target.result);
            }
            processed += 1;
            if (processed === allowed.length) {
              renderPhotoPreviews();
            }
          };
          reader.readAsDataURL(file);
        });
      });
  
      $(document).on('click', '.remove-preview-photo-btn', function () {
        const idx = parseInt($(this).attr('data-photo-idx'), 10);
        if (Number.isNaN(idx)) return;
        uploadedAdPhotos.splice(idx, 1);
        renderPhotoPreviews();
      });
  
      $('#postAdForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#postAdAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const brand = ($('#adBrand').val() || '').trim();
        const model = ($('#adModel').val() || '').trim();
        const year = parseInt($('#adYear').val(), 10);
        const price = parseFloat($('#adPrice').val());
        const mileage = parseInt($('#adMileage').val(), 10);
        const color = ($('#adColor').val() || 'Oq').trim();
        const engine = ($('#adEngine').val() || '').trim();
        const fuel = ($('#adFuel').val() || 'Benzin').trim();
        const transmission = ($('#adTransmission').val() || 'Avtomat').trim();
        const paint = ($('#adPaint').val() || '').trim();
        const city = ($('#adCity').val() || 'Toshkent').trim();
        const sellerName = ($('#adSellerName').val() || '').trim();
        const sellerPhone = ($('#adSellerPhone').val() || '').trim();
        const telegram = ($('#adTelegram').val() || '').trim();
        const description = ($('#adDescription').val() || '').trim();
  
        const errors = [];
        if (!brand) errors.push(tr('val.brandRequired'));
        if (!model) errors.push(tr('val.modelRequired'));
        if (Number.isNaN(year) || year < 1990 || year > 2026) errors.push(tr('val.yearInvalid'));
        if (Number.isNaN(price) || price <= 0) errors.push(tr('val.priceInvalid'));
        if (Number.isNaN(mileage) || mileage < 0) errors.push(tr('val.mileageInvalid'));
        if (!engine) errors.push(tr('val.engineRequired'));
        if (!paint) errors.push(tr('val.paintRequired'));
        if (!sellerName) errors.push(tr('val.sellerRequired'));
        if (!isValidPhone(sellerPhone)) errors.push(tr('val.phoneInvalid'));
        if (!telegram) errors.push(tr('val.telegramRequired'));
        if (!description) errors.push(tr('val.descRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const fallbackGallery = BRAND_GALLERIES[brand] || BRAND_GALLERIES.Chevrolet;
        const finalImages = uploadedAdPhotos.length > 0 ? uploadedAdPhotos.slice() : fallbackGallery.slice(0, 5);
  
        const newAd = {
          id: `user_ad_${Date.now()}`,
          brand,
          model,
          year,
          price,
          mileage,
          color,
          engine,
          fuel,
          transmission,
          paint,
          city,
          isDemoSeller: false,
          sellerName,
          sellerPhone,
          telegram,
          images: finalImages,
          description: {
            uz: description,
            en: description,
            ru: description
          }
        };
  
        const existingUserAds = readStorage(STORAGE_KEYS.USER_ADS, []);
        existingUserAds.unshift(newAd);
        writeStorage(STORAGE_KEYS.USER_ADS, existingUserAds);
  
        allCars.unshift(newAd);
        updateCounters();
        renderBrandCategories();
        renderCars();
  
        uploadedAdPhotos = [];
        renderPhotoPreviews();
        $form.removeClass('was-validated')[0].reset();
        $alert.addClass('alert-success').text(tr('postAd.savedDemo')).removeClass('d-none');
      });
    }
  
    /* ------------------------------------------------------------------------
       15. AVTO YANGILIKLAR MODALI
       ------------------------------------------------------------------------ */
    function renderNews() {
      const lang = getLang();
      const html = NEWS_DATA.map((item) => {
        const title = item.title[lang] || item.title.uz;
        const summary = item.summary[lang] || item.summary.uz;
  
        return `
          <div class="col-md-6 col-lg-4">
            <article class="news-card">
              <div class="news-thumb">
                <img
                  src="${escapeHtml(item.image)}"
                  alt="${escapeHtml(title)}"
                  data-fallback="${escapeHtml(item.fallback)}"
                  loading="lazy"
                />
              </div>
              <div class="news-body">
                <h3 class="h6 fw-bold mb-2">${escapeHtml(title)}</h3>
                <p class="small opacity-80 mb-3 flex-grow-1">${escapeHtml(summary)}</p>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-avto open-news-btn align-self-start"
                  data-news-id="${escapeHtml(item.id)}"
                >
                  ${escapeHtml(tr('news.readMore'))}
                </button>
              </div>
            </article>
          </div>
        `;
      }).join('');
  
      $('#newsGrid').html(html);
    }
  
    function initNewsModal() {
      $(document).on('click', '.open-news-btn', function () {
        const id = $(this).attr('data-news-id');
        const item = NEWS_DATA.find((n) => n.id === id);
        if (!item) return;
  
        const lang = getLang();
        const title = item.title[lang] || item.title.uz;
        const fullText = item.fullText[lang] || item.fullText.uz;
  
        $('#newsDetailModalLabel').text(title);
        $('#newsDetailModalBody').html(`
          <div class="rounded-3 overflow-hidden mb-3" style="max-height: 290px;">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(title)}"
              data-fallback="${escapeHtml(item.fallback)}"
              class="w-100 h-100 object-fit-cover"
            />
          </div>
          <p class="mb-0" style="line-height: 1.75;">${escapeHtml(fullText)}</p>
        `);
  
        bootstrap.Modal.getOrCreateInstance(document.getElementById('newsDetailModal')).show();
      });
    }
  
    /* ------------------------------------------------------------------------
       16. RO'YXATDAN O'TISH, KIRISH VA ALOQA FORMALARI
       ------------------------------------------------------------------------ */
    function isValidEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
    }
  
    function isValidPhone(val) {
      const digits = String(val || '').replace(/\D/g, '');
      return digits.length >= 9;
    }
  
    function initAuthAndContactForms() {
      $('#openLoginFromRegBtn').on('click', function () {
        bootstrap.Modal.getInstance(document.getElementById('registerModal'))?.hide();
        $('#loginAlert').addClass('d-none');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).show();
      });
  
      $('#openRegFromLoginBtn').on('click', function () {
        bootstrap.Modal.getInstance(document.getElementById('loginModal'))?.hide();
        $('#registerAlert').addClass('d-none');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('registerModal')).show();
      });
  
      $('#toggleLoginPassBtn').on('click', function () {
        const $inp = $('#loginPassword');
        const $ico = $('#toggleLoginPassIcon');
        const isPass = $inp.attr('type') === 'password';
        $inp.attr('type', isPass ? 'text' : 'password');
        $ico.toggleClass('bi-eye bi-eye-slash');
      });
  
      /* RO'YXATDAN O'TISH */
      $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#registerAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const firstName = ($('#regFirstName').val() || '').trim();
        const lastName = ($('#regLastName').val() || '').trim();
        const phone = ($('#regPhone').val() || '').trim();
        const email = ($('#regEmail').val() || '').trim();
        const password = $('#regPassword').val() || '';
        const passwordConfirm = $('#regPasswordConfirm').val() || '';
  
        const errors = [];
        if (!firstName) errors.push(tr('val.firstNameRequired'));
        if (!lastName) errors.push(tr('val.lastNameRequired'));
        if (!isValidPhone(phone)) errors.push(tr('val.phoneInvalid'));
        if (!isValidEmail(email)) errors.push(tr('val.emailInvalid'));
        if (password.length < 6) errors.push(tr('val.passwordMin'));
        if (password !== passwordConfirm) errors.push(tr('val.passwordMismatch'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const users = readStorage(STORAGE_KEYS.USERS, []);
        users.push({ firstName, lastName, phone, email, password, createdAt: new Date().toISOString() });
        writeStorage(STORAGE_KEYS.USERS, users);
        writeStorage(STORAGE_KEYS.SESSION, { firstName, lastName, email, phone });
  
        $alert.addClass('alert-success').text(tr('reg.successDemo')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* KIRISH / LOGIN */
      $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#loginAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const identifier = ($('#loginIdentifier').val() || '').trim().toLowerCase();
        const password = $('#loginPassword').val() || '';
  
        const errors = [];
        if (!identifier) errors.push(tr('val.identifierRequired'));
        if (!password) errors.push(tr('val.passwordRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const users = readStorage(STORAGE_KEYS.USERS, []);
        const found = users.find((u) => {
          const byEmail = (u.email || '').toLowerCase() === identifier;
          const cleanId = identifier.replace(/\D/g, '');
          const byPhone = cleanId.length >= 9 && (u.phone || '').replace(/\D/g, '') === cleanId;
          return (byEmail || byPhone) && u.password === password;
        });
  
        if (!found) {
          $alert.addClass('alert-danger').text(tr('login.failDemo')).removeClass('d-none');
          return;
        }
  
        writeStorage(STORAGE_KEYS.SESSION, { firstName: found.firstName, lastName: found.lastName, email: found.email });
        $alert
          .addClass('alert-success')
          .text(`${tr('login.successDemo')} ${found.firstName} ${found.lastName}!`)
          .removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* ALOQA FORMASI */
      $('#contactMessageForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#contactFormSuccess');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const name = ($('#msgSenderName').val() || '').trim();
        const email = ($('#msgSenderEmail').val() || '').trim();
        const message = ($('#msgText').val() || '').trim();
  
        const errors = [];
        if (!name) errors.push(tr('val.nameRequired'));
        if (!isValidEmail(email)) errors.push(tr('val.emailInvalid'));
        if (!message) errors.push(tr('val.messageRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const list = readStorage(STORAGE_KEYS.MESSAGES, []);
        list.push({ name, email, message, createdAt: new Date().toISOString() });
        writeStorage(STORAGE_KEYS.MESSAGES, list);
  
        $alert.addClass('alert-success').text(tr('contact.sentDemo')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
    }
  
    /* ------------------------------------------------------------------------
       17. NAVBAR HARAKATI VA MOBIL MENYU
       ------------------------------------------------------------------------ */
    function initNavbarScroll() {
      $('.avto-nav-link').on('click', function () {
        $('.avto-nav-link').removeClass('active');
        $(this).addClass('active');
  
        const $collapse = $('#avtoNavbarCollapse');
        if ($collapse.hasClass('show')) {
          bootstrap.Collapse.getOrCreateInstance($collapse[0]).hide();
        }
      });
  
      $(window).on('scroll', function () {
        const pos = $(window).scrollTop() + 130;
        $('section[id]').each(function () {
          const $sec = $(this);
          const top = $sec.offset().top;
          const bottom = top + $sec.outerHeight();
          const id = $sec.attr('id');
  
          if (pos >= top && pos < bottom) {
            $('.avto-nav-link').removeClass('active');
            $(`.avto-nav-link[href="#${id}"]`).addClass('active');
          }
        });
      });
    }
  
    /* ------------------------------------------------------------------------
       18. BOSHLASH
       ------------------------------------------------------------------------ */
    $(document).ready(function () {
      loadAllState();
      initImageFallback();
      initTheme();
      initLanguage();
      initCardInteractions();
      initCarDetailModal();
      initPostAdModal();
      initNewsModal();
      initAuthAndContactForms();
      initNavbarScroll();
      applyLanguage(getLang());
    });
  })(jQuery);