const menuData = [
  {
    id: "sicak-kahveler",
    title: "☕ Sıcak Kahveler",
    items: [
      ["Türk Kahvesi", "Lokum ve su eşliğinde geleneksel sunum.", "90 ₺", "🔥 Popüler", "popular", "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=300&q=80"],
      ["Espresso", "Yoğun aromalı klasik espresso.", "90 ₺", "", "", "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=300&q=80"],
      ["Americano", "Espresso üzerine sıcak su ile dengeli lezzet.", "100 ₺", "", "", "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=300&q=80"],
      ["Caffè Latte", "Yumuşak içimli sütlü kahve.", "120 ₺", "⭐ Tavsiye", "new", "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=300&q=80"],
      ["Cappuccino", "Bol köpüklü İtalyan klasiği.", "120 ₺", "", "", "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=300&q=80"],
      ["Flat White", "Yoğun espresso ve kadifemsi süt.", "130 ₺", "", "", "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=300&q=80"],
      ["Mocha", "Espresso, süt ve çikolata uyumu.", "130 ₺", "", "", "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80"],
      ["Caramel Macchiato", "Karamel aromalı özel kahve.", "140 ₺", "🔥 Popüler", "popular", "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80"]
    ]
  },
  {
    id: "soguk-kahveler",
    title: "🧊 Soğuk Kahveler",
    items: [
      ["Ice Americano", "Serin ve sade kahve keyfi.", "110 ₺", "", "", "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80"],
      ["Ice Latte", "Soğuk süt ve espresso.", "130 ₺", "🔥 Popüler", "popular", "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=300&q=80"],
      ["Ice Mocha", "Soğuk çikolatalı kahve.", "140 ₺", "", "", "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80"],
      ["Cold Brew", "Uzun demleme, yumuşak içim.", "130 ₺", "🆕 Yeni", "new", "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=300&q=80"],
      ["Frappe", "Buzlu ve köpüklü kahve.", "130 ₺", "", "", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=300&q=80"],
      ["Caramel Frappe", "Karamelli buzlu kahve.", "140 ₺", "", "", "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80"]
    ]
  },
  {
    id: "icecekler",
    title: "🥤 İçecekler",
    items: [
      ["Limonata", "Taze limonla ferahlatıcı lezzet.", "90 ₺", "🔥 Popüler", "popular", "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=300&q=80"],
      ["Naneli Limonata", "Nane aromalı serinletici içecek.", "100 ₺", "", "", "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=300&q=80"],
      ["Buzlu Çay", "Şeftali veya limon seçeneği.", "80 ₺", "", "", "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=300&q=80"],
      ["Milkshake", "Çikolata, vanilya veya çilek.", "120 ₺", "", "", "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=300&q=80"],
      ["Soda", "Sade veya meyveli.", "40 ₺", "", "", "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=300&q=80"],
      ["Su", "Soğuk servis edilir.", "20 ₺", "", "", "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=300&q=80"]
    ]
  },
  {
    id: "tatlilar",
    title: "🍰 Tatlılar",
    items: [
      ["Cheesecake", "Frambuaz veya limon soslu.", "140 ₺", "", "", "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80"],
      ["Tiramisu", "Espresso ve mascarpone lezzeti.", "140 ₺", "⭐ Tavsiye", "new", "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=300&q=80"],
      ["San Sebastian", "Kremamsı ve yoğun lezzet.", "140 ₺", "🔥 Popüler", "popular", "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=300&q=80"],
      ["Brownie", "Yoğun çikolatalı dilim.", "130 ₺", "", "", "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80"],
      ["Magnolia", "Muzlu veya çilekli.", "120 ₺", "", "", "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=80"],
      ["Sufle", "Sıcak çikolata dolgulu.", "130 ₺", "👨‍🍳 Şef", "chef", "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=300&q=80"]
    ]
  },
  {
    id: "yiyecekler",
    title: "🥪 Yiyecekler",
    items: [
      ["Kaşarlı Tost", "Bol kaşarlı klasik tost.", "130 ₺", "", "", "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80"],
      ["Karışık Tost", "Kaşar ve sucukla hazırlanır.", "140 ₺", "🔥 Popüler", "popular", "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=300&q=80"],
      ["Kulüp Sandviç", "Tavuk, yeşillik ve özel sos.", "160 ₺", "⭐ Tavsiye", "new", "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=300&q=80"],
      ["Patates Kızartması", "Çıtır çıtır servis edilir.", "90 ₺", "", "", "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=300&q=80"],
      ["Çıtır Tavuk", "Özel sos eşliğinde.", "140 ₺", "", "", "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=300&q=80"],
      ["Nachos", "Soslu ve paylaşmalık.", "120 ₺", "🆕 Yeni", "new", "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=300&q=80"]
    ]
  }
];
