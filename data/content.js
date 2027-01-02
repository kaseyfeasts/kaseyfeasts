// Restaurant data managed by Kasey Feasts Admin.
const SPOTS = [
  {
    "id": "passione-panini",
    "name": "Passione (Panini)",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sheung Wan",
    "address": "G/F, 10 Mercer St, Sheung Wan, Hong Kong Island, Hong Kong",
    "lat": 22.28553793797017,
    "lng": 114.15196414409934,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/p/DQMISgiDQFx/",
        "series": "gweilo-grub",
        "ep": 55
      }
    ]
  },
  {
    "id": "vinny-s-cafe",
    "name": "Vinny's Cafe",
    "country": "United States",
    "ne": false,
    "state": "Florida",
    "city": "Boca Raton",
    "address": "3013 Yamato Rd b8, Boca Raton, FL 33434",
    "lat": 26.39604333704113,
    "lng": -80.14925027528065,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/p/DQIRELvEWLS/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "little-greek-fresh-grill",
    "name": "Little Greek Fresh Grill",
    "country": "United States",
    "ne": false,
    "state": "Florida",
    "city": "Boca Raton",
    "address": "21200 St Andrews Blvd, Boca Raton, FL 33433",
    "lat": 26.36227781521269,
    "lng": -80.13683834847284,
    "foods": [
      {
        "cat": "Greek",
        "rating": 70,
        "video": "https://www.instagram.com/p/DQEnqF_kXk6/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "ginza-tsuboyaki-imo",
    "name": "Ginza Tsuboyaki-imo (銀座つぼやきいも)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒104-0061 Tokyo, Chuo City, Ginza, 7 Chome−6−4 GINZA7BLDG 1階",
    "lat": 35.669814272968814,
    "lng": 139.76207041434165,
    "foods": [
      {
        "cat": "Yaki Imo",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DQB1JH0kZwd/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "chuka-soba-rantan",
    "name": "Chuka-Soba Rantan (中華そば らんたん)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "Japan, 〒604-8001 Kyoto, Nakagyo Ward, Kamiosakacho, 528 遊里香ビル 1階",
    "lat": 35.00965212249604,
    "lng": 135.7707270474696,
    "foods": [
      {
        "cat": "Ramen",
        "rating": 77.5,
        "video": "https://www.instagram.com/p/DP3eh1pDXiO/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "oolaa",
    "name": "Oolaa",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Kennedy Town",
    "address": "G/F, 83 Catchick St, Kennedy Town, Hong Kong Island, Hong Kong",
    "lat": 22.283339714268777,
    "lng": 114.12721196727887,
    "foods": [
      {
        "cat": "Western",
        "rating": 72.5,
        "video": "https://www.instagram.com/p/DPvwIXykYaX/",
        "series": "gweilo-grub",
        "ep": 54
      }
    ]
  },
  {
    "id": "seasonal-dishes",
    "name": "Seasonal Dishes (旬肴 ひなか)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "Japan, 〒604-8015 Kyoto, Nakagyo Ward, Nabeyacho, 214-1 朝日先斗ビル 1階奥",
    "lat": 35.00487904684516,
    "lng": 135.77090117561315,
    "foods": [
      {
        "cat": "Japanese",
        "rating": 75,
        "video": "https://www.instagram.com/p/DP05wm8DQtU/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "ginza-petit-custa",
    "name": "GINZA Petit Custa",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒104-0061 Tokyo, Chuo City, Ginza, 4 Chome−14−2 XCDビル 1F",
    "lat": 35.669494727453035,
    "lng": 139.76934970888738,
    "foods": [
      {
        "cat": "Taiyaki",
        "rating": 72.5,
        "video": "https://www.instagram.com/p/DPyU34IjR9o/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "ramuchan",
    "name": "Ramuchan (大衆ジンギスカン酒場 ラムちゃん 有楽町店)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "3 Chome-6-15 Marunouchi, Chiyoda City, Tokyo 100-0005, Japan",
    "lat": 35.675997652557704,
    "lng": 139.76413392235773,
    "foods": [
      {
        "cat": "Yakiniku",
        "rating": 70,
        "video": "https://www.instagram.com/p/DPtH5lmDYnd/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "horai",
    "name": "Horai (おそば宝来)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "338-4 Gionmachi Kitagawa, Higashiyama Ward, Kyoto, 605-0073, Japan",
    "lat": 35.00440593164604,
    "lng": 135.77600787076923,
    "foods": [
      {
        "cat": "Japanese",
        "rating": 70,
        "video": "https://www.instagram.com/p/DPqp9ZtEWZ_/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "gindaco-takoyaki",
    "name": "Gindaco Takoyaki (築地銀だこ 築地本店)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒104-0045 Tokyo, Chuo City, Tsukiji, 4 Chome−7−5 1F",
    "lat": 35.666928599375034,
    "lng": 139.77011455397823,
    "foods": [
      {
        "cat": "Takoyaki",
        "rating": 70,
        "video": "https://www.instagram.com/p/DPoFPJcEUeD/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "narutotaiyaki-honpo-gion-shijo",
    "name": "Narutotaiyaki Honpo Gion Shijo (鳴門鯛焼本舗 祇園四条店)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "Japan, 〒605-0075 Kyoto, Higashiyama Ward, Nakanocho",
    "lat": 35.00410605880684,
    "lng": 135.77275212251726,
    "foods": [
      {
        "cat": "Taiyaki",
        "rating": 62.5,
        "video": "https://www.instagram.com/p/DPgTVCrEXym/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "azabusabo-hokkaido-ice-cream",
    "name": "Azabusabo Hokkaido Ice Cream (麻布茶房 北海道アイスクリーム)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒101-0021 Tokyo, Chiyoda City, Sotokanda, 1 Chome−17−4 Jr東日本ホテルメッツ 秋葉原 1F",
    "lat": 35.69835892445902,
    "lng": 139.7726092032072,
    "foods": [
      {
        "cat": "Ice Cream",
        "rating": 70,
        "video": "https://www.instagram.com/p/DPYoYzhEcKO/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "fuku-cafe",
    "name": "Fuku Cafe (福カフェ)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒111-0031 Tokyo, Taito City, Senzoku, 3 Chome−23−10 野村ビル 1F",
    "lat": 35.73461967468983,
    "lng": 139.79806954631835,
    "foods": [
      {
        "cat": "Cafe",
        "rating": 67.5,
        "video": "https://www.instagram.com/p/DPTe2vJESye/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "waguri-senmon-saori",
    "name": "Waguri Senmon Saori",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "Japan, 〒600-8014 Kyoto, Shimogyo Ward, Izumiyacho, 170-1",
    "lat": 35.00034589734926,
    "lng": 135.76909662316388,
    "foods": [
      {
        "cat": "Cafe",
        "rating": 65,
        "video": "https://www.instagram.com/p/DPQ5_b9EcA5/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "lanikai-juice",
    "name": "Lanikai Juice (ラニカイジュース 表参道店)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒150-0001 Tokyo, Shibuya, Jingumae, 6 Chome−3−5 NCビルディング １F",
    "lat": 35.66809999360982,
    "lng": 139.70573049154743,
    "foods": [
      {
        "cat": "Juice/Smoothie/Bowl",
        "rating": 62.5,
        "video": "https://www.instagram.com/p/DPOOWWtkUiO/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "kurikoan",
    "name": "Kurikoan (横浜くりこ庵 秋葉原店)",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒101-0021 Tokyo, Chiyoda City, Sotokanda, 1 Chome−15−1 1F",
    "lat": 35.697961159016764,
    "lng": 139.77140469076048,
    "foods": [
      {
        "cat": "Taiyaki",
        "rating": 60,
        "video": "https://www.instagram.com/p/DPL3TpSDX_4/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "honky-tonks-tavern",
    "name": "Honky Tonks Tavern",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Honky Tonks Tavern, Man Hing Ln, Central, Hong Kong Island, Hong Kong",
    "lat": 22.283503266105313,
    "lng": 114.1526822804359,
    "foods": [
      {
        "cat": "American",
        "rating": 80,
        "video": "https://www.instagram.com/p/DPGtrboEbd9/",
        "series": "gweilo-grub",
        "ep": 53
      }
    ]
  },
  {
    "id": "top-blade-steak-lab",
    "name": "Top Blade Steak Lab",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "G/f, 11 Stanley St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282505126941505,
    "lng": 114.15580346694095,
    "foods": [
      {
        "cat": "Steakhouse",
        "rating": 85,
        "video": "https://www.instagram.com/p/DPD7OYRkZXQ/",
        "series": "gweilo-grub",
        "ep": 52
      }
    ]
  },
  {
    "id": "check-in-taipei",
    "name": "Check In Taipei",
    "country": "Hong Kong",
    "ne": false,
    "state": "Kowloon",
    "city": "Tsim Sha Tsui",
    "address": "Shop 2204-6, Level, Harbour City, 2 Gateway Blvd, Tsim Sha Tsui, Kowloon, Hong Kong",
    "lat": 22.299068795165507,
    "lng": 114.16837962461148,
    "foods": [
      {
        "cat": "Taiwanese",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DOsv_BBiWFS/",
        "series": "gweilo-grub",
        "ep": 51
      }
    ]
  },
  {
    "id": "c-dessert",
    "name": "C Dessert",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Wan Chai",
    "address": "Shop 1D, G/F, Newman House, 35-45 Johnston Rd, Wan Chai, Hong Kong Island, Hong Kong",
    "lat": 22.2771609529994,
    "lng": 114.17084036509625,
    "foods": [
      {
        "cat": "Cantonese Dessert Shop",
        "rating": 90,
        "video": "https://www.instagram.com/p/DOaudlEiSxK/",
        "series": "gweilo-grub",
        "ep": 50
      }
    ]
  },
  {
    "id": "war-rooms-by-top-blade",
    "name": "War Rooms by Top Blade",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "LG/F, 11 Stanley St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282485271608458,
    "lng": 114.15578200927095,
    "foods": [
      {
        "cat": "Steakhouse",
        "rating": 90,
        "video": "https://www.instagram.com/p/DOXHDM9gScn/",
        "series": "gweilo-grub",
        "ep": 49
      }
    ]
  },
  {
    "id": "the-red-cuisine",
    "name": "The Red Cuisine",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Quarry Bay",
    "address": "Riviera Mansion, 18-22 Hoi Tai St, Quarry Bay, Hong Kong Island, Hong Kong",
    "lat": 22.288257672656606,
    "lng": 114.21126691542642,
    "foods": [
      {
        "cat": "Sichuanese",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DOR7bHMEtDs/",
        "series": "gweilo-grub",
        "ep": 48
      }
    ]
  },
  {
    "id": "teemtonefai",
    "name": "TEEMTONEfai",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Tai Ping Shan",
    "address": "19 Upper Lascar Row, Tai Ping Shan, Hong Kong Island, Hong Kong",
    "lat": 22.28671527744733,
    "lng": 114.14951977351119,
    "foods": [
      {
        "cat": "Gelato",
        "rating": 80,
        "video": "https://www.instagram.com/p/DOGV3HbkZWI/",
        "series": "gweilo-grub",
        "ep": 47
      }
    ]
  },
  {
    "id": "chi-tachinomi",
    "name": "CHI Tachinomi",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Shop A, G/f, Star Ferry Pier, No.7 Ferry Pier, Central, Hong Kong Island, Hong Kong",
    "lat": 22.28723834521249,
    "lng": 114.16101113810629,
    "foods": [
      {
        "cat": "Japanese",
        "rating": 72.5,
        "video": "https://www.instagram.com/p/DN0NYDZWmMq/",
        "series": "gweilo-grub",
        "ep": 46
      }
    ]
  },
  {
    "id": "truffle-bakery",
    "name": "Truffle Bakery",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Causeway Bay",
    "address": "G/F, The Hedon, 11 Matheson St, Causeway Bay, Hong Kong Island, Hong Kong",
    "lat": 22.277949795643828,
    "lng": 114.18241809577593,
    "foods": [
      {
        "cat": "Bakery",
        "rating": 85,
        "video": "https://www.instagram.com/p/DNsgNPM4h0v/",
        "series": "gweilo-grub",
        "ep": 45
      }
    ]
  },
  {
    "id": "la-volta",
    "name": "La Volta",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Causeway Bay",
    "address": "9 Lan Fong Road, Lan Fong Rd, Causeway Bay, Hong Kong Island, Hong Kong",
    "lat": 22.2789012103494,
    "lng": 114.18409340927084,
    "foods": [
      {
        "cat": "Italian",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DNp9qvvRwkr/",
        "series": "gweilo-grub",
        "ep": 44
      }
    ]
  },
  {
    "id": "chicano",
    "name": "Chicano",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "15 Gough St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.284437913049683,
    "lng": 114.15262549577545,
    "foods": [
      {
        "cat": "Mexican",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DNk9xlCR3nv/",
        "series": "gweilo-grub",
        "ep": 43
      }
    ]
  },
  {
    "id": "soft-thunder-bakery-cafe",
    "name": "Soft Thunder Bakery Cafe",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Wan Chai",
    "address": "Shop B, G/F, 31 Queen's Rd E, Wan Chai, Hong Kong Island, Hong Kong",
    "lat": 22.27691818844077,
    "lng": 114.16863782461073,
    "foods": [
      {
        "cat": "Bakery",
        "rating": 80,
        "video": "https://www.instagram.com/p/DNiEhotxKAa/",
        "series": "gweilo-grub",
        "ep": 42
      }
    ]
  },
  {
    "id": "sunset-pier",
    "name": "Sunset Pier",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Hong Kong, Hong Kong Island, Central, 中環3號碼頭花園平台",
    "lat": 22.288519306380934,
    "lng": 114.15755452461121,
    "foods": [
      {
        "cat": "Thai",
        "rating": 75,
        "video": "https://www.instagram.com/p/DNaWm6ENphS/",
        "series": "gweilo-grub",
        "ep": 41
      }
    ]
  },
  {
    "id": "papa-gomes",
    "name": "Papa Gomes",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Mid-Levels",
    "address": "31-37 Mosque St, Mid-Levels, Hong Kong Island, Hong Kong",
    "lat": 22.280535442022884,
    "lng": 114.1512372092713,
    "foods": [
      {
        "cat": "Indian",
        "rating": 85,
        "video": "https://www.instagram.com/p/DNVM91otiCq/",
        "series": "gweilo-grub",
        "ep": 40
      }
    ]
  },
  {
    "id": "sister-wah",
    "name": "Sister Wah",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Causeway Bay",
    "address": "13 Electric Rd, Causeway Bay, Hong Kong Island, Hong Kong",
    "lat": 22.28336800432026,
    "lng": 114.19148482276596,
    "foods": [
      {
        "cat": "Noodle Shop (Chinese)",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DNNelHGujOx/",
        "series": "gweilo-grub",
        "ep": 39
      }
    ]
  },
  {
    "id": "uncle-padak",
    "name": "Uncle Padak",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sheung Wan",
    "address": "59 High St, Sheung Wan, Hong Kong Island, Hong Kong",
    "lat": 22.285497204051406,
    "lng": 114.1419535154253,
    "foods": [
      {
        "cat": "Korean",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DNFwPQMu0ga/",
        "series": "gweilo-grub",
        "ep": 37
      }
    ]
  },
  {
    "id": "elephant-grounds",
    "name": "Elephant Grounds",
    "country": "Hong Kong",
    "ne": false,
    "state": "Kowloon",
    "city": "Tsim Sha Tsui",
    "address": "Shop G73-G77, G/F Tsim Sha Tsui Cente, 66 Mody Rd, Tsim Sha Tsui, Kowloon, Hong Kong",
    "lat": 22.29872988679998,
    "lng": 114.17801187577594,
    "foods": [
      {
        "cat": "Cafe",
        "rating": 75,
        "video": "https://www.instagram.com/p/DM-B2pwOLrt/",
        "series": "gweilo-grub",
        "ep": 36
      }
    ]
  },
  {
    "id": "shop-b",
    "name": "Shop B (路邊攤)",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Ying Pun",
    "address": "Shop B, 10-14 Fuk Sau Ln, Sai Ying Pun, Hong Kong Island, Hong Kong",
    "lat": 22.286192482763045,
    "lng": 114.1404073669409,
    "foods": [
      {
        "cat": "Chinese",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DM45P7ROJwj/",
        "series": "gweilo-grub",
        "ep": 35
      }
    ]
  },
  {
    "id": "law-of-yogurt",
    "name": "Law Of Yogurt",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Ying Pun",
    "address": "Hong Kong, Hong Kong Island, Sai Ying Pun, Second St, 1號, Tung Cheung Building, 地下D號舖",
    "lat": 22.286447509766134,
    "lng": 114.14350753810612,
    "foods": [
      {
        "cat": "Frozen Yogurt",
        "rating": 80,
        "video": "https://www.instagram.com/p/DM2bEXCRsSJ/",
        "series": "gweilo-grub",
        "ep": 34
      }
    ]
  },
  {
    "id": "mendel-s",
    "name": "Mendel's",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Kennedy Town",
    "address": "66-68 Catchick St, Kennedy Town, Hong Kong Island, Hong Kong",
    "lat": 22.283234462690903,
    "lng": 114.12732648843499,
    "foods": [
      {
        "cat": "Western",
        "rating": 77.5,
        "video": "https://www.instagram.com/p/DMoY3IIyqcG/",
        "series": "gweilo-grub",
        "ep": 31
      }
    ]
  },
  {
    "id": "kai-kee-restaurant",
    "name": "Kai Kee Restaurant",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Wan",
    "address": "110-112號 Belcher's St, Sai Wan, Hong Kong Island, Hong Kong",
    "lat": 22.284351137520105,
    "lng": 114.1277922591313,
    "foods": [
      {
        "cat": "Cha Chaan Teng",
        "rating": 80,
        "video": "https://www.instagram.com/p/DMcxSd4u8E6/",
        "series": "gweilo-grub",
        "ep": 30
      }
    ]
  },
  {
    "id": "grindie",
    "name": "Grindie",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Causeway Bay",
    "address": "Empire Court, 2-4 Hysan Ave, Causeway Bay, Hong Kong Island, Hong Kong",
    "lat": 22.278036207509178,
    "lng": 114.1840748497561,
    "foods": [
      {
        "cat": "Cantonese Dessert Shop",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DMVC6VxOG3C/",
        "series": "gweilo-grub",
        "ep": 29
      }
    ]
  },
  {
    "id": "flying-cock",
    "name": "Flying Cock",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Ying Pun",
    "address": "70 High Street G/F, Hang Sing Mansion, Sai Ying Pun, Hong Kong Island, Hong Kong",
    "lat": 22.28538060387192,
    "lng": 114.14135396694122,
    "foods": [
      {
        "cat": "Western",
        "rating": 65,
        "video": "https://www.instagram.com/p/DMSeDpuR01n/",
        "series": "gweilo-grub",
        "ep": 28
      }
    ]
  },
  {
    "id": "hole-foods",
    "name": "Hole Foods",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Kiosk LA15, 1/F, One International Finance Centre, 8 Finance St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.286148019955167,
    "lng": 114.15807735160126,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DMNU97ARPLm/",
        "series": "gweilo-grub",
        "ep": 27
      }
    ],
    "closed": true
  },
  {
    "id": "lin-heung-lau",
    "name": "Lin Heung Lau",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sheung Wan",
    "address": "Hong Kong, Hong Kong Island, Sheung Wan, Des Voeux Rd Central, 249號地下9及10號舖1樓及2樓東寧大廈至253號",
    "lat": 22.286902781652586,
    "lng": 114.15233701111619,
    "foods": [
      {
        "cat": "Dim Sum",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DMDKVplxI1m/",
        "series": "gweilo-grub",
        "ep": 26
      }
    ]
  },
  {
    "id": "tarone",
    "name": "TARONE",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Ying Pun",
    "address": "27 Pan Shui Street, Sai Ying Pun, Hong Kong Island, Hong Kong",
    "lat": 22.28569800117515,
    "lng": 114.13894635160082,
    "foods": [
      {
        "cat": "Shaved Ice Dessert",
        "rating": 80,
        "video": "https://www.instagram.com/p/DMBu6SGR2Hz/",
        "series": "gweilo-grub",
        "ep": 25
      }
    ]
  },
  {
    "id": "cou-cou",
    "name": "Cou Cou {湊湊火鍋 · 茶米茶(南豐店)}",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Hong Kong, Central, Des Voeux Rd Central, 173號HK 香港島 中環Nan Fung Place 1樓1-2號舖",
    "lat": 22.286033781380954,
    "lng": 114.1543127708533,
    "foods": [
      {
        "cat": "Hot Pot",
        "rating": 75,
        "video": "https://www.instagram.com/p/DL-Bl7mRX5i/",
        "series": "gweilo-grub",
        "ep": 24
      }
    ],
    "closed": true
  },
  {
    "id": "tonkatsu-hasegawa-higashi-ginza",
    "name": "Tonkatsu Hasegawa Higashi Ginza",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "Japan, 〒104-0045 Tokyo, Chuo City, Tsukiji, 1 Chome−13−11 高橋ビル 1F",
    "lat": 35.6679343457554,
    "lng": 139.76986341154077,
    "foods": [
      {
        "cat": "Tonkatsu",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DL2ODRFxwFk/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "kobe-beef-steak-mouriya-gion",
    "name": "Kobe Beef Steak Mouriya Gion",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "Japan, 〒605-0802 Kyoto, Higashiyama Ward, Yamatocho, 7−1 祇園モーリヤビル 1F",
    "lat": 35.00355240089323,
    "lng": 135.7727928115149,
    "foods": [
      {
        "cat": "Teppanyaki",
        "rating": 95,
        "video": "https://www.instagram.com/p/DLzrXgSu4PG/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "chullschick",
    "name": "ChullsChick",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Shop D, G/F, 45-53A Graham St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282567550052644,
    "lng": 114.1528143669411,
    "foods": [
      {
        "cat": "Peruvian",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DLxDHK1M5_R/",
        "series": "gweilo-grub",
        "ep": 23
      }
    ]
  },
  {
    "id": "terracotta-lamma",
    "name": "Terracotta Lamma",
    "country": "Hong Kong",
    "ne": false,
    "state": "New Territories",
    "city": "Lamma Island",
    "address": "G/F, 47 Yung Shue Wan Main St, Lamma Island, New Territories, Hong Kong",
    "lat": 22.225950413417692,
    "lng": 114.111413853445,
    "foods": [
      {
        "cat": "Mediterranean",
        "rating": 72.5,
        "video": "https://www.instagram.com/p/DLuhyZ2tlV4/",
        "series": "gweilo-grub",
        "ep": 22
      }
    ]
  },
  {
    "id": "the-grabber-hamburger-pub",
    "name": "The Grabber Hamburger Pub",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Tokyo",
    "address": "1 Chome-12-6 Kanda Sudacho, Chiyoda City, Tokyo 101-0041, Japan",
    "lat": 35.69560002910902,
    "lng": 139.7696496808615,
    "foods": [
      {
        "cat": "Burgers",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DLmoD9nR7x2/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "po-kee-bbq-restaurant",
    "name": "Po Kee BBQ Restaurant",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Shek Tong Tsui",
    "address": "425 Queen's Rd W, Shek Tong Tsui, Hong Kong Island, Hong Kong",
    "lat": 22.28624953750605,
    "lng": 114.13633908043629,
    "foods": [
      {
        "cat": "Cantonese BBQ",
        "rating": 80,
        "video": "https://www.instagram.com/p/DLkE1i3xXQ3/",
        "series": "gweilo-grub",
        "ep": 21
      }
    ]
  },
  {
    "id": "lobster-shack-steak-house",
    "name": "Lobster Shack Steak House",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Ying Pun",
    "address": "G/ F , Hang Sing Mansion , 48-78, 72 High St, Sai Ying Pun, Hong Kong Island, Hong Kong",
    "lat": 22.28534274898301,
    "lng": 114.14132836878599,
    "foods": [
      {
        "cat": "Surf & Turf",
        "rating": 65,
        "video": "https://www.instagram.com/p/DLcc3GuxLIK/",
        "series": "gweilo-grub",
        "ep": 20
      }
    ]
  },
  {
    "id": "new-punjab-club",
    "name": "New Punjab Club",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "World Wide Commercial Building, 34 Wyndham St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.280180464312245,
    "lng": 114.15528342645521,
    "foods": [
      {
        "cat": "Punjabi",
        "rating": 100,
        "video": "https://www.instagram.com/p/DLZ7by3xYjQ/",
        "series": "gweilo-grub",
        "ep": 19
      }
    ]
  },
  {
    "id": "silk",
    "name": "Silk.",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Causeway Bay",
    "address": "Shop B216, 500 Hennessy Rd, Causeway Bay, Hong Kong Island, Hong Kong",
    "lat": 22.27978190916022,
    "lng": 114.18394143810629,
    "foods": [
      {
        "cat": "Boba",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DLPi1OaRWm-/",
        "series": "gweilo-grub",
        "ep": 18
      }
    ],
    "videos": [
      {
        "video": "https://www.instagram.com/p/DODoaazkdNU/",
        "label": "Andrew Yang Collaboration"
      }
    ]
  },
  {
    "id": "le-colvert",
    "name": "Le Colvert",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sai Ying Pun",
    "address": "Shop 3, G/F, 321 Des Voeux Rd W, Sai Ying Pun, Hong Kong Island, Hong Kong",
    "lat": 22.28791047117758,
    "lng": 114.13910496878655,
    "foods": [
      {
        "cat": "French",
        "rating": 77.5,
        "video": "https://www.instagram.com/p/DLH2bkzAPVw/",
        "series": "gweilo-grub",
        "ep": 17
      }
    ]
  },
  {
    "id": "homemade-ramen-aoba",
    "name": "Homemade Ramen Aoba",
    "country": "Japan",
    "ne": false,
    "state": "NA",
    "city": "Kyoto",
    "address": "211-6 Ikedonocho, Higashiyama Ward, Kyoto, 605-0848, Japan",
    "lat": 34.996640529443084,
    "lng": 135.77253095199896,
    "foods": [
      {
        "cat": "Ramen",
        "rating": 100,
        "video": "https://www.instagram.com/p/DK4FG9sMMBs/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "vission-bakery",
    "name": "Vission Bakery",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "LGF, 7 Staunton St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282072906068596,
    "lng": 114.15305969393091,
    "foods": [
      {
        "cat": "Bakery",
        "rating": 90,
        "video": "https://www.instagram.com/p/DKefePURD19/",
        "series": "gweilo-grub",
        "ep": 16
      }
    ]
  },
  {
    "id": "prince-and-the-peacock",
    "name": "Prince and The Peacock",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "2/F, Central Magistracy, Tai Kwun, 1 Arbuthnot Rd, Central, Hong Kong Island, Hong Kong",
    "lat": 22.28140684576201,
    "lng": 114.15396935160096,
    "foods": [
      {
        "cat": "Indian",
        "rating": 90,
        "video": "https://www.instagram.com/p/DKUWiurRyxI/",
        "series": "gweilo-grub",
        "ep": 15
      }
    ]
  },
  {
    "id": "juno",
    "name": "Juno",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Sheung Wan",
    "address": "88 Wing Lok St, Sheung Wan, Hong Kong Island, Hong Kong",
    "lat": 22.28667659155265,
    "lng": 114.15112730927133,
    "foods": [
      {
        "cat": "Mediterranean",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DKCP0UFxhDz/",
        "series": "gweilo-grub",
        "ep": 14
      }
    ]
  },
  {
    "id": "chueca",
    "name": "Chueca",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "8-10 Gough St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.284295123508343,
    "lng": 114.15284932461127,
    "foods": [
      {
        "cat": "Spanish",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DJ-d1YhxO8w/",
        "series": "gweilo-grub",
        "ep": 13
      }
    ]
  },
  {
    "id": "neptune-oyster",
    "name": "Neptune Oyster",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "63 Salem St APT 1, Boston, MA 02113",
    "lat": 42.363552028695615,
    "lng": -71.05613968310534,
    "foods": [
      {
        "cat": "Seafood",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DJrCAKlxS-y/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "soho-banh-mi",
    "name": "SoHo Bánh Mì",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "1/F, 99 Queen's Road Central, Central, Hong Kong Island, Hong Kong",
    "lat": 22.2858400066187,
    "lng": 114.15465416555118,
    "foods": [
      {
        "cat": "Vietnamese",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DInLBO2RaNY/",
        "series": "gweilo-grub",
        "ep": 8
      }
    ]
  },
  {
    "id": "sick-burger",
    "name": "Sick! Burger",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Causeway Bay",
    "address": "31 Haven St, Causeway Bay, Hong Kong Island, Hong Kong",
    "lat": 22.277735180042285,
    "lng": 114.18713665344598,
    "foods": [
      {
        "cat": "Burgers",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DIDsISmxuaG/",
        "series": "gweilo-grub",
        "ep": 7
      },
      {
        "cat": "Sandwiches",
        "rating": 80,
        "video": "",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "chom-chom",
    "name": "Chôm Chôm",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "58 Peel St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282368811864085,
    "lng": 114.15234033810601,
    "foods": [
      {
        "cat": "Vietnamese",
        "rating": 77.5,
        "video": "https://www.instagram.com/p/DJkqcPztcDL/",
        "series": "gweilo-grub",
        "ep": 12
      }
    ]
  },
  {
    "id": "feather-bone",
    "name": "Feather & Bone",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Mid-Levels",
    "address": "G/F, 38 Shelley St, Mid-Levels, Hong Kong Island, Hong Kong",
    "lat": 22.280359364045648,
    "lng": 114.15138256694078,
    "foods": [
      {
        "cat": "Steakhouse",
        "rating": 72.5,
        "video": "https://www.instagram.com/p/DJVvDb3tKPV/",
        "series": "gweilo-grub",
        "ep": 11
      }
    ]
  },
  {
    "id": "little-napoli-pizzeria",
    "name": "Little Napoli Pizzeria",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Wan Chai",
    "address": "6-16 Tai Wong St E, Wan Chai, Hong Kong Island, Hong Kong",
    "lat": 22.275976955017363,
    "lng": 114.17130689577552,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DIxPY6Jz-K1/",
        "series": "gweilo-grub",
        "ep": 9
      }
    ]
  },
  {
    "id": "banh-mi-nem",
    "name": "Bánh Mì Nêm",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "Hong Kong, Hong Kong Island, Central, Chiu Lung St, 3號G/F",
    "lat": 22.282583919109207,
    "lng": 114.15639203076502,
    "foods": [
      {
        "cat": "Vietnamese",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DH0iIjIRquc/",
        "series": "gweilo-grub",
        "ep": 5
      }
    ]
  },
  {
    "id": "lau-kee-boat-noodles",
    "name": "Lau Kee Boat Noodles (流記艇仔粉)",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Aberdeen",
    "address": "Vessel No B145430, Aberdeen New Reclamation Area 2A, Aberdeen, Hong Kong Island, Hong Kong",
    "lat": 22.24739666110312,
    "lng": 114.1537287067006,
    "foods": [
      {
        "cat": "Noodle Shop (Chinese)",
        "rating": 70,
        "video": "https://www.instagram.com/p/DJK6cJxRJtC/",
        "series": "gweilo-grub",
        "ep": 10
      }
    ]
  },
  {
    "id": "hutong",
    "name": "Hutong",
    "country": "Hong Kong",
    "ne": false,
    "state": "Kowloon",
    "city": "Tsim Sha Tsui",
    "address": "H Zentre, 18/F, 15 Middle Rd, Tsim Sha Tsui, Kowloon, Hong Kong",
    "lat": 22.295672848184086,
    "lng": 114.17335781111683,
    "foods": [
      {
        "cat": "Chinese",
        "rating": 85,
        "video": "https://www.instagram.com/p/DH-6GfSxcJb/",
        "series": "gweilo-grub",
        "ep": 6
      }
    ]
  },
  {
    "id": "one-dim-sum",
    "name": "One Dim Sum",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "G/F, 44 Lyndhurst Terrace, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282635091343874,
    "lng": 114.15377784425965,
    "foods": [
      {
        "cat": "Dim Sum",
        "rating": 77.5,
        "video": "https://www.instagram.com/p/DHsw8BtRWDf/",
        "series": "gweilo-grub",
        "ep": 4
      }
    ]
  },
  {
    "id": "zaap-thai",
    "name": "Zaap Thai",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Wan Chai",
    "address": "Hong Kong, Hong Kong Island, Wan Chai, Lun Fat St, 2號Shop C",
    "lat": 22.276246661284826,
    "lng": 114.17041795189064,
    "foods": [
      {
        "cat": "Thai",
        "rating": 97.5,
        "video": "https://www.instagram.com/p/DHi1uLtpWBb/",
        "series": "gweilo-grub",
        "ep": 2
      }
    ]
  },
  {
    "id": "tokyolima",
    "name": "TokyoLima",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "地舖, Car Po Commercial Building, G/F Car Po Commercial Building 18-20, 18-20號 Lyndhurst Terrace, Central, Hong Kong Island, Hong Kong",
    "lat": 22.282362711869514,
    "lng": 114.15454135160097,
    "foods": [
      {
        "cat": "Nikkei",
        "rating": 80,
        "video": "https://www.instagram.com/p/DHn0x0mxtJd/",
        "series": "gweilo-grub",
        "ep": 3
      }
    ],
    "closed": true
  },
  {
    "id": "wang-fu",
    "name": "Wang Fu",
    "country": "Hong Kong",
    "ne": false,
    "state": "Hong Kong Island",
    "city": "Central",
    "address": "168 Wellington St, Central, Hong Kong Island, Hong Kong",
    "lat": 22.284705957561297,
    "lng": 114.15326918043611,
    "foods": [
      {
        "cat": "Dumplings",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DHgRKXwR5U6/",
        "series": "gweilo-grub",
        "ep": 1
      }
    ]
  },
  {
    "id": "bob-s-italian-foods",
    "name": "Bob's Italian Foods",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Medford",
    "address": "324 Main St, Medford, MA 02155",
    "lat": 42.407643151057854,
    "lng": -71.10870396302597,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DJEnKZHS63x/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "volo-craft-pizza",
    "name": "Volo Craft Pizza",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Swampscott",
    "address": "152 Humphrey St, Swampscott, MA 01907",
    "lat": 42.4681814827643,
    "lng": -70.91659798816839,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 95,
        "video": "https://www.instagram.com/p/DH58xwBRP4V/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "yankee-lobster",
    "name": "Yankee Lobster",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "300 Northern Ave, Boston, MA 02210",
    "lat": 42.34804423393785,
    "lng": -71.03601050535876,
    "foods": [
      {
        "cat": "Seafood",
        "rating": 62.5,
        "video": "https://www.instagram.com/p/DGvj0riRGEl/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "the-barking-crab",
    "name": "The Barking Crab",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "88 Sleeper St, Boston, MA 02210",
    "lat": 42.35388707199983,
    "lng": -71.04881074768832,
    "foods": [
      {
        "cat": "Seafood",
        "rating": 85,
        "video": "https://www.instagram.com/p/DHqfRemRV84/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "hart-s-turkey-farm-restaurant",
    "name": "Hart's Turkey Farm Restaurant",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Meredith",
    "address": "233 Daniel Webster Hwy, Meredith, NH 03253",
    "lat": 43.64775314535084,
    "lng": -71.49962561879236,
    "foods": [
      {
        "cat": "American",
        "rating": 70,
        "video": "https://www.instagram.com/p/DITQ0cPxULw/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "quattro",
    "name": "Quattro",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "264 Hanover St, Boston, MA 02113",
    "lat": 42.363905281908806,
    "lng": -71.05488554768796,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 80,
        "video": "",
        "series": "",
        "ep": null
      },
      {
        "cat": "Italian",
        "rating": 75,
        "video": "",
        "series": "",
        "ep": null
      }
    ],
    "videos": [
      {
        "video": "https://www.instagram.com/p/DGdpKUAx6GR/",
        "label": "First Visit"
      }
    ]
  },
  {
    "id": "mariel",
    "name": "Mariel",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "10 Post Office Square, Boston, MA 02109",
    "lat": 42.35735799070019,
    "lng": -71.05593607652297,
    "foods": [
      {
        "cat": "Cuban",
        "rating": 90,
        "video": "https://www.instagram.com/p/DF-wLkhxJBP/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "the-capital-burger",
    "name": "The Capital Burger",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "159 Newbury St, Boston, MA 02116",
    "lat": 42.351104110795134,
    "lng": -71.07859631885353,
    "foods": [
      {
        "cat": "Burgers",
        "rating": 80,
        "video": "",
        "series": "",
        "ep": null
      },
      {
        "cat": "American",
        "rating": 75,
        "video": "",
        "series": "",
        "ep": null
      }
    ],
    "videos": [
      {
        "video": "https://www.instagram.com/p/DGgOeSpxaNr/",
        "label": "First Visit"
      }
    ]
  },
  {
    "id": "crazy-good-kitchen",
    "name": "Crazy Good Kitchen",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "268 Newbury St, Boston, MA 02116",
    "lat": 42.34938471282914,
    "lng": -71.08323974584401,
    "foods": [
      {
        "cat": "Burgers",
        "rating": 80,
        "video": "https://www.instagram.com/p/DF5mh8fxxym/",
        "series": "",
        "ep": null,
        "more": [
          {
            "video": "https://www.instagram.com/p/DQmjDbaEXH0/",
            "ep": null
          }
        ]
      }
    ]
  },
  {
    "id": "levain-bakery",
    "name": "Levain Bakery",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "180 Newbury St, Boston, MA 02116",
    "lat": 42.350618067416825,
    "lng": -71.07930501885367,
    "foods": [
      {
        "cat": "Bakery",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/DGD5N4OxlyA/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "shawsheen-luncheonette",
    "name": "Shawsheen Luncheonette",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Andover",
    "address": "3 Lowell St, Andover, MA 01810",
    "lat": 42.67222197480382,
    "lng": -71.15127707931418,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 70,
        "video": "https://www.instagram.com/p/DFsulEFR1xj/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "the-okipoke",
    "name": "The Okipoke",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Lynnfield",
    "address": "1205 Market St, Lynnfield, MA 01940",
    "lat": 42.52597939618565,
    "lng": -71.03322964795873,
    "foods": [
      {
        "cat": "Poke Bowl",
        "rating": 75,
        "video": "https://www.instagram.com/p/DFqJRMSgUIQ/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "benedetti-s-deli",
    "name": "Benedetti's Deli",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Haverhill",
    "address": "350 Washington St, Haverhill, MA 01832",
    "lat": 42.77092266075102,
    "lng": -71.09258647928144,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 70,
        "video": "https://www.instagram.com/p/DFL8nf2xCXR/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "hokkaido-ramen-santouka",
    "name": "Hokkaido Ramen Santouka",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Allston",
    "address": "169 Brighton Ave, Allston, MA 02134",
    "lat": 42.35360205101033,
    "lng": -71.13298971553704,
    "foods": [
      {
        "cat": "Ramen",
        "rating": 85,
        "video": "https://www.instagram.com/p/DFRD7r3x_Sm/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "billy-s-sub-shop",
    "name": "Billy's Sub Shop",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "57 Berkeley St, Boston, MA 02116",
    "lat": 42.3468508321018,
    "lng": -71.07051830351385,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 67.5,
        "video": "https://www.instagram.com/p/DFa5G-xxJJi/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "monica-s-mercato-salumeria",
    "name": "Monica's Mercato & Salumeria",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "130 Salem St, Boston, MA 02113",
    "lat": 42.36526150322604,
    "lng": -71.05556283519236,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/p/DFvTa1lRrgA/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "bambolina",
    "name": "Bambolina",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Salem",
    "address": "288 Derby St, Salem, MA 01970",
    "lat": 42.52043722977719,
    "lng": -70.89165883418588,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 70,
        "video": "https://www.instagram.com/p/DF3BM8uROth/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "fuddruckers",
    "name": "Fuddruckers",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Reading",
    "address": "50 Walkers Brook Dr, Reading, MA 01867",
    "lat": 42.520616914222195,
    "lng": -71.09000679001079,
    "foods": [
      {
        "cat": "Burgers",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DGyIpJzxmZa/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "tora-ramen",
    "name": "Tora Ramen",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "99 Harrison Ave, Boston, MA 02111",
    "lat": 42.351166180569145,
    "lng": -71.06168044584363,
    "foods": [
      {
        "cat": "Ramen",
        "rating": 90,
        "video": "",
        "series": "",
        "ep": null
      },
      {
        "cat": "Japanese",
        "rating": 90,
        "video": "https://www.instagram.com/p/DFx4Mm4RX3c/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "sunny-girl",
    "name": "Sunny Girl",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "252 Commercial St, Boston, MA 02109",
    "lat": 42.36415751720278,
    "lng": -71.05136700351315,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 100,
        "video": "https://www.instagram.com/p/DF8K0lvR_Kw/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "michael-s-deli",
    "name": "Michael's Deli",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Brookline",
    "address": "256 Harvard St, Brookline, MA 02446",
    "lat": 42.34175806413198,
    "lng": -71.12118934584373,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 92.5,
        "video": "https://www.instagram.com/p/DHlU5eJJc3x/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "parziale-s-bakery",
    "name": "Parziale's Bakery",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "80 Prince St, Boston, MA 02113",
    "lat": 42.36549296811258,
    "lng": -71.05579456125454,
    "foods": [
      {
        "cat": "Bakery",
        "rating": 95,
        "video": "https://www.instagram.com/p/DHBbJlFRapC/",
        "series": "",
        "ep": null
      },
      {
        "cat": "Pizza",
        "rating": 62.5,
        "video": "",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "new-deal-fruit",
    "name": "New Deal Fruit",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Revere",
    "address": "920 Broadway, Revere, MA 02151",
    "lat": 42.42018216526321,
    "lng": -71.00580111349156,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 97.5,
        "video": "https://www.instagram.com/p/DGlQnGuR7Zv/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "frosty-s-donuts",
    "name": "Frosty's Donuts",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Brunswick",
    "address": "54 Maine St, Brunswick, ME 04011",
    "lat": 43.917695224019226,
    "lng": -69.96660450349196,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 90,
        "video": "https://www.instagram.com/reels/DfyFk8SxACB/",
        "series": "best-donuts",
        "ep": 23
      }
    ]
  },
  {
    "id": "congdon-s-doughnuts",
    "name": "Congdon's Doughnuts",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Wells",
    "address": "1090 Post Rd, Wells, ME 04090",
    "lat": 43.30648492509537,
    "lng": -70.58519146120017,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 77.5,
        "video": "https://www.instagram.com/reels/DfmfHJFsyZO/",
        "series": "best-donuts",
        "ep": 22
      }
    ]
  },
  {
    "id": "northwoods-brewing-company",
    "name": "Northwoods Brewing Company",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Northwood",
    "address": "1334 1st New Hampshire Turnpike, Northwood, NH 03261",
    "lat": 43.22350344874478,
    "lng": -71.24992381887746,
    "foods": [
      {
        "cat": "Donuts (Specialty)",
        "rating": 100,
        "video": "https://www.instagram.com/reels/DfCVBWkMs02/",
        "series": "best-donuts",
        "ep": 20
      }
    ]
  },
  {
    "id": "madeleine-s-bakery",
    "name": "Madeleine's Bakery",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Milton",
    "address": "5 Southerberry Dr, Milton, VT 05468",
    "lat": 44.62349109620512,
    "lng": -73.13354753228637,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 72.5,
        "video": "https://www.instagram.com/reels/Deg2sdCM3NR/",
        "series": "best-donuts",
        "ep": 19
      }
    ]
  },
  {
    "id": "north-country-donuts",
    "name": "North Country Donuts",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Morrisville",
    "address": "73 Lower Main St, Morrisville, VT 05661",
    "lat": 44.561564266524094,
    "lng": -72.59971803228991,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DeWjhI3M9AV/",
        "series": "best-donuts",
        "ep": 18
      }
    ]
  },
  {
    "id": "farmer-and-the-bell",
    "name": "Farmer and the Bell",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Woodstock",
    "address": "69 Pleasant St, Woodstock, VT 05091",
    "lat": 43.626538623746015,
    "lng": -72.50713489001764,
    "foods": [
      {
        "cat": "Donuts (Specialty)",
        "rating": 87.5,
        "video": "https://www.instagram.com/reels/Dd_YcJ0M8Wn/",
        "series": "best-donuts",
        "ep": 17
      }
    ]
  },
  {
    "id": "davis-square-hand-crafted-donuts-bagels",
    "name": "Davis Square Hand Crafted Donuts & Bagels",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Somerville",
    "address": "377 Summer St, Somerville, MA 02144",
    "lat": 42.39454398135794,
    "lng": -71.12070927659771,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 65,
        "video": "https://www.instagram.com/reels/DdL75-VshL6/",
        "series": "best-donuts",
        "ep": 16
      }
    ]
  },
  {
    "id": "donuts-with-a-difference",
    "name": "Donuts with a Difference",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Medford",
    "address": "35 Riverside Ave, Medford, MA 02155",
    "lat": 42.41797964545472,
    "lng": -71.10846011521775,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 97.5,
        "video": "https://www.instagram.com/reels/DdENgkCBWcn/",
        "series": "best-donuts",
        "ep": 15
      }
    ]
  },
  {
    "id": "the-common-man-donut-shop",
    "name": "The Common Man Donut Shop",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Hooksett",
    "address": "530 W River Rd, Hooksett, NH 03106",
    "lat": 43.11072969656084,
    "lng": -71.47572054175883,
    "foods": [
      {
        "cat": "Donuts (Specialty)",
        "rating": 87.5,
        "video": "https://www.instagram.com/reels/DclT_y7uehW/",
        "series": "best-donuts",
        "ep": 14
      }
    ]
  },
  {
    "id": "lighthouse-local",
    "name": "Lighthouse Local",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Bedford",
    "address": "21 Kilton Rd, Bedford, NH 03110",
    "lat": 42.9568933342807,
    "lng": -71.48221719527999,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 67.5,
        "video": "https://www.instagram.com/reels/DcdsizLuaiH/",
        "series": "best-donuts",
        "ep": 13
      }
    ]
  },
  {
    "id": "kane-s-donuts",
    "name": "Kane's Donuts",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "90 Oliver St, Boston, MA 02110",
    "lat": 42.36184187829261,
    "lng": -71.05347633244186,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/DcGhWBKOOJf/",
        "series": "best-donuts",
        "ep": 12
      }
    ]
  },
  {
    "id": "cider-bellies-doughnuts",
    "name": "Cider Bellies Doughnuts",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Meredith",
    "address": "18 Quarry Rd, Meredith, NH 03253",
    "lat": 43.677270581129704,
    "lng": -71.47167733234227,
    "foods": [
      {
        "cat": "Donuts (Specialty)",
        "rating": 97.5,
        "video": "https://www.instagram.com/reels/DZ2HF_JOFN0/",
        "series": "best-donuts",
        "ep": 9
      }
    ]
  },
  {
    "id": "donna-s-donuts",
    "name": "Donna's Donuts",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Tewksbury",
    "address": "2106 Main St, Tewksbury, MA 01876",
    "lat": 42.586418354300385,
    "lng": -71.19869568822465,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 65,
        "video": "https://www.instagram.com/reels/DZcXHjRBjCd/",
        "series": "best-donuts",
        "ep": 8
      }
    ]
  },
  {
    "id": "donut-shack",
    "name": "Donut Shack",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Lowell",
    "address": "487 Westford St, Lowell, MA 01851",
    "lat": 42.63503150420391,
    "lng": -71.33332401586667,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 70,
        "video": "https://www.instagram.com/reels/DZGOQ01RqX3/",
        "series": "best-donuts",
        "ep": 7
      }
    ]
  },
  {
    "id": "what-the-fluff-donuts",
    "name": "What The Fluff! Donuts",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Manchester",
    "address": "87 Amherst St, Manchester, NH 03101",
    "lat": 42.99196169960047,
    "lng": -71.46075221703789,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DYnkJ7eR0_B/",
        "series": "best-donuts",
        "ep": 6
      }
    ]
  },
  {
    "id": "somebody-s-place",
    "name": "Somebody's Place",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Andover",
    "address": "38 Andover St #4802, Andover, MA 01810",
    "lat": 42.64390890931134,
    "lng": -71.15424980505509,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 87.5,
        "video": "https://www.instagram.com/reels/DX7rCOvRm0U/",
        "series": "best-donuts",
        "ep": 5
      }
    ]
  },
  {
    "id": "goody-good-donuts",
    "name": "Goody Good Donuts",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Laconia",
    "address": "235 Union Ave, Laconia, NH 03246",
    "lat": 43.531291274298624,
    "lng": -71.46447544733633,
    "foods": [
      {
        "cat": "Donuts",
        "rating": 77.5,
        "video": "",
        "series": "best-donuts",
        "ep": 4
      }
    ]
  },
  {
    "id": "the-natural-pickle",
    "name": "The Natural Pickle",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Laconia",
    "address": "92 Court St, Laconia, NH 03246",
    "lat": 43.52445617387045,
    "lng": -71.47028436112865,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 82.5,
        "video": "https://www.instagram.com/p/Df94j74R72W/",
        "series": "best-sandwiches",
        "ep": 38
      }
    ]
  },
  {
    "id": "palace-diner",
    "name": "Palace Diner",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Biddeford",
    "address": "18 Franklin St, Biddeford, ME 04005",
    "lat": 43.55956755848854,
    "lng": -70.49015803864323,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/reels/DfpD5XsMGRr/",
        "series": "best-sandwiches",
        "ep": 35
      }
    ]
  },
  {
    "id": "finestkind",
    "name": "Finestkind",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Saco",
    "address": "17 Pepperell Square, Saco, ME 04072",
    "lat": 43.500853486327806,
    "lng": -70.44688165847138,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/DfZnFkesNEn/",
        "series": "best-sandwiches",
        "ep": 34
      }
    ]
  },
  {
    "id": "lil-s-cafe",
    "name": "Lil's Cafe",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Kittery",
    "address": "7 Wallingford Square, Kittery, ME 03904",
    "lat": 43.0859998541908,
    "lng": -70.74359868629446,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 72.5,
        "video": "https://www.instagram.com/reels/DfXCSBNshi5/",
        "series": "best-sandwiches",
        "ep": 33
      },
      {
        "cat": "Donuts (Specialty)",
        "rating": 100,
        "video": "https://www.instagram.com/reels/DfUddplsoD_/",
        "series": "best-donuts",
        "ep": 21
      }
    ]
  },
  {
    "id": "henry-s-bagel-deli",
    "name": "Henry's Bagel & Deli",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Kittery",
    "address": "445 US-1, Kittery, ME 03904",
    "lat": 43.12213429051032,
    "lng": -70.71915746114803,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 77.5,
        "video": "https://www.instagram.com/reels/DfR4qFGMnNC/",
        "series": "best-sandwiches",
        "ep": 32
      }
    ]
  },
  {
    "id": "sam-lagrassa-s",
    "name": "Sam LaGrassa's",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "44 Province St, Boston, MA 02108",
    "lat": 42.35701447880687,
    "lng": -71.05997344768805,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/reels/DfKDebHs3AP/",
        "series": "best-sandwiches",
        "ep": 31
      }
    ]
  },
  {
    "id": "dave-s-fresh-pasta",
    "name": "Dave's Fresh Pasta",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Somerville",
    "address": "81 Holland St, Somerville, MA 02144",
    "lat": 42.398930952338,
    "lng": -71.1241815188514,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 85,
        "video": "https://www.instagram.com/reels/DfHeoxUsYsc/",
        "series": "best-sandwiches",
        "ep": 30
      }
    ]
  },
  {
    "id": "diblasi-s-subs",
    "name": "DiBlasi's Subs",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Everett",
    "address": "616 Broadway, Everett, MA 02149",
    "lat": 42.412283438164366,
    "lng": -71.0511450053562,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 67.5,
        "video": "https://www.instagram.com/reels/DfE53s2sPCq/",
        "series": "best-sandwiches",
        "ep": 29
      }
    ]
  },
  {
    "id": "la-cascia-s-bakery",
    "name": "La Cascia's Bakery",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Medford",
    "address": "418 Main St, Medford, MA 02155",
    "lat": 42.403835487145926,
    "lng": -71.10702533350067,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/De6msR4sq3I/",
        "series": "best-sandwiches",
        "ep": 28
      }
    ]
  },
  {
    "id": "martone-s-market-cafe",
    "name": "Martone's Market & Café",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Essex Junction",
    "address": "16 Main St, Essex Junction, VT 05452",
    "lat": 44.49144700812512,
    "lng": -73.11010133229397,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 70,
        "video": "https://www.instagram.com/reels/DejbfCuMM-P/",
        "series": "best-sandwiches",
        "ep": 26
      }
    ]
  },
  {
    "id": "poppy-cafe-market",
    "name": "Poppy Cafe & Market",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Burlington",
    "address": "88 Oak St, Burlington, VT 05401",
    "lat": 44.48984225968533,
    "lng": -73.20996735927709,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 85,
        "video": "https://www.instagram.com/reels/DeMQZaysLPo/",
        "series": "best-sandwiches",
        "ep": 24
      }
    ]
  },
  {
    "id": "gill-s-delicatessen",
    "name": "Gill's Delicatessen",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Rutland",
    "address": "68 Strongs Ave, Rutland, VT 05701",
    "lat": 43.60263204732878,
    "lng": -72.97505364769133,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 70,
        "video": "https://www.instagram.com/reels/Dd83D0isXyJ/",
        "series": "best-sandwiches",
        "ep": 23
      }
    ]
  },
  {
    "id": "calisto-s",
    "name": "Calisto's",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "682 Tremont St, Boston, MA 02118",
    "lat": 42.343558633036615,
    "lng": -71.077698777876,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 80,
        "video": "https://www.instagram.com/reels/Dd6WHjWR4ES/",
        "series": "best-sandwiches",
        "ep": 22
      }
    ]
  },
  {
    "id": "gusto-italian-cafe",
    "name": "Gusto Italian Cafe",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Center Harbor",
    "address": "23 Main St #1b, Center Harbor, NH 03226",
    "lat": 43.70903087984904,
    "lng": -71.46195060350418,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/reels/Ddlr6OMscJr/",
        "series": "best-sandwiches",
        "ep": 21
      },
      {
        "cat": "Cafe",
        "rating": 97.5,
        "video": "https://www.instagram.com/p/DFVyqzExnz7/",
        "series": "",
        "ep": null
      },
      {
        "cat": "Italian",
        "rating": 85,
        "video": "https://www.instagram.com/p/Dayf9_5RUWi/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "benny-s-fresh-eats-market",
    "name": "Benny's Fresh Eats & Market",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Laconia",
    "address": "1198 Weirs Boulevard, Laconia, NH, USA",
    "lat": 43.603074422929986,
    "lng": -71.45494611700184,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 77.5,
        "video": "https://www.instagram.com/reels/DdJXL3phk_I/",
        "series": "best-sandwiches",
        "ep": 20
      }
    ]
  },
  {
    "id": "gilford-village-store",
    "name": "Gilford Village Store",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Gilford",
    "address": "7 Belknap Mountain Rd, Gilford, NH 03249",
    "lat": 43.54802218219663,
    "lng": -71.40709183234986,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 80,
        "video": "https://www.instagram.com/reels/DcivLAzhvTz/",
        "series": "best-sandwiches",
        "ep": 18
      }
    ]
  },
  {
    "id": "mike-patty-s",
    "name": "Mike & Patty's",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "12 Church St, Boston, MA 02116",
    "lat": 42.34941793324535,
    "lng": -71.06787766042994,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/DcV3QYWOR4B/",
        "series": "best-sandwiches",
        "ep": 17
      }
    ]
  },
  {
    "id": "honey-s-country-store-deli",
    "name": "Honey's Country Store & Deli",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "South Tamworth",
    "address": "1004 Bearcamp Hwy, South Tamworth, NH 03883",
    "lat": 43.82796360440478,
    "lng": -71.30846684814547,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 62.5,
        "video": "https://www.instagram.com/reels/Db3ZLfuhpbV/",
        "series": "best-sandwiches",
        "ep": 15
      }
    ]
  },
  {
    "id": "the-boro-baking-co",
    "name": "The Boro Baking Co",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Moultonborough",
    "address": "377 Whittier Hwy, Moultonborough, NH 03254",
    "lat": 43.72318136793487,
    "lng": -71.43201543048666,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DbVYdMsOtpz/",
        "series": "best-sandwiches",
        "ep": 14,
        "more": [
          {
            "video": "https://www.instagram.com/reels/DdBowlVOW8u/",
            "ep": 19
          }
        ]
      },
      {
        "cat": "Cafe",
        "rating": 85,
        "video": "https://www.instagram.com/p/DE3UGKxRa3C/",
        "series": "",
        "ep": null
      }
    ]
  },
  {
    "id": "chichester-country-store",
    "name": "Chichester Country Store",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Chichester",
    "address": "257 Main St, Chichester, NH 03258",
    "lat": 43.25793315599211,
    "lng": -71.3731876477111,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 85,
        "video": "https://www.instagram.com/reels/DbLIwXtOU8G/",
        "series": "best-sandwiches",
        "ep": 13
      },
      {
        "cat": "Donuts (Specialty)",
        "rating": 75,
        "video": "https://www.instagram.com/reels/DbNthSqOjSD/",
        "series": "best-donuts",
        "ep": 10
      }
    ]
  },
  {
    "id": "full-belli-deli",
    "name": "Full Belli Deli",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Wolfeboro",
    "address": "15 Mill St, Wolfeboro, NH 03894",
    "lat": 43.585382428062935,
    "lng": -71.21508480351143,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 65,
        "video": "https://www.instagram.com/reels/DZ4r6oqh_vD/",
        "series": "best-sandwiches",
        "ep": 11
      }
    ]
  },
  {
    "id": "julie-s-kitchen",
    "name": "Julie's Kitchen",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Gilford",
    "address": "1400 Lake Shore Rd, Gilford, NH 03249",
    "lat": 43.65071573237168,
    "lng": -71.4475813810939,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DZUo0DeuMXA/",
        "series": "best-sandwiches",
        "ep": 10,
        "more": [
          {
            "video": "https://www.instagram.com/reels/DcJGGP6OFUR/",
            "ep": 16
          }
        ]
      }
    ]
  },
  {
    "id": "borrelli-s-italian-deli",
    "name": "Borrelli's Italian Deli",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Methuen",
    "address": "322 Merrimack St, Methuen, MA 01844",
    "lat": 42.74328056046822,
    "lng": -71.13133394218228,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 80,
        "video": "https://www.instagram.com/reels/DZH0Kx7uOKX/",
        "series": "best-sandwiches",
        "ep": 9
      }
    ]
  },
  {
    "id": "the-shop-at-dovetail",
    "name": "The Shop at Dovetail",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Charlestown",
    "address": "1 6th St, Charlestown, MA 02129",
    "lat": 42.37555831779268,
    "lng": -71.0542695747457,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 70,
        "video": "https://www.instagram.com/reels/DYwloFzOlqE/",
        "series": "best-sandwiches",
        "ep": 8
      }
    ]
  },
  {
    "id": "sub-crazy",
    "name": "Sub Crazy",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Meredith",
    "address": "5 Mill St, Meredith, NH 03253",
    "lat": 43.65221455005256,
    "lng": -71.49796844583537,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 77.5,
        "video": "https://www.instagram.com/reels/DYNpP6Hxsf-/",
        "series": "best-sandwiches",
        "ep": 6,
        "more": [
          {
            "video": "https://www.instagram.com/reels/Detusj_sAnv/",
            "ep": 27
          }
        ]
      }
    ]
  },
  {
    "id": "all-antico-vinaio",
    "name": "All'Antico Vinaio",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "565 Boylston St, Boston, MA 02116",
    "lat": 42.35111113520844,
    "lng": -71.07637776125539,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 75,
        "video": "https://www.instagram.com/reels/DTFoXGhEWo-/",
        "series": "best-sandwiches",
        "ep": 4
      }
    ]
  },
  {
    "id": "bricco-salumeria-pasta-shop",
    "name": "Bricco Salumeria & Pasta Shop",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "11 Board Alley, Boston, MA 02113",
    "lat": 42.36335852886638,
    "lng": -71.05501701892665,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 90,
        "video": "https://www.instagram.com/reels/DSH8PEckT4z/",
        "series": "best-sandwiches",
        "ep": 3
      }
    ]
  },
  {
    "id": "figaro-s",
    "name": "Figaro's",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "105 Beach St, Boston, MA 02111",
    "lat": 42.35105477176272,
    "lng": -71.05822450358346,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/DR9pCZcjTtG/",
        "series": "best-sandwiches",
        "ep": 2
      }
    ]
  },
  {
    "id": "table-mercato",
    "name": "TABLE Mercato",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Boston",
    "address": "441 Hanover St, Boston, MA 02109",
    "lat": 42.3662423848894,
    "lng": -71.05261601670776,
    "foods": [
      {
        "cat": "Sandwiches",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/DRKJKxlkV2A/",
        "series": "best-sandwiches",
        "ep": 1
      }
    ]
  },
  {
    "id": "monte-s-fine-foods",
    "name": "Monte's Fine Foods",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Portland",
    "address": "788 Washington Ave, Portland, ME 04103",
    "lat": 43.68566135725613,
    "lng": -70.26851027466977,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 95,
        "video": "https://www.instagram.com/reels/DftQzd3RN-Y/",
        "series": "best-pizza",
        "ep": 17
      },
      {
        "cat": "Sandwiches",
        "rating": 90,
        "video": "https://www.instagram.com/reels/DfvO6k5ijf5/",
        "series": "best-sandwiches",
        "ep": 36
      }
    ]
  },
  {
    "id": "peng-s-pizza-pies",
    "name": "Peng's Pizza Pies",
    "country": "United States",
    "ne": true,
    "state": "Maine",
    "city": "Biddeford",
    "address": "128 Main St Ste 102, Biddeford, ME 04005",
    "lat": 43.49304305435661,
    "lng": -70.4538910170086,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 90,
        "video": "https://www.instagram.com/reels/DfhVfYEsXUD/",
        "series": "best-pizza",
        "ep": 16
      }
    ]
  },
  {
    "id": "the-parker-pie-company",
    "name": "The Parker Pie Company",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "West Glover",
    "address": "161 County Rd, West Glover, VT 05875",
    "lat": 44.72897413819905,
    "lng": -72.22726801693538,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 77.5,
        "video": "https://www.instagram.com/reels/DemAUMmMSec/",
        "series": "best-pizza",
        "ep": 15
      }
    ]
  },
  {
    "id": "american-flatbread",
    "name": "American Flatbread",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Stowe",
    "address": "1190 Mountain Rd, Stowe, VT 05672",
    "lat": 44.47521433888224,
    "lng": -72.70251640345892,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 67.5,
        "video": "https://www.instagram.com/reels/DebtJymsKJD/",
        "series": "best-pizza",
        "ep": 14
      }
    ]
  },
  {
    "id": "ida",
    "name": "ida",
    "country": "United States",
    "ne": true,
    "state": "Vermont",
    "city": "Burlington",
    "address": "662 Riverside Ave., Burlington, VT 05401",
    "lat": 44.48922198610948,
    "lng": -73.20734916968445,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 92.5,
        "video": "https://www.instagram.com/reels/DeO1JTDMf-x/",
        "series": "best-pizza",
        "ep": 13
      },
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/reels/DeRZ98OsiuC/",
        "series": "best-sandwiches",
        "ep": 25
      }
    ]
  },
  {
    "id": "tartaglia-s-pizza",
    "name": "Tartaglia's Pizza",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Campton",
    "address": "250 NH-49, Campton, NH 03223",
    "lat": 43.850631627433565,
    "lng": -71.64264473233212,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 72.5,
        "video": "https://www.instagram.com/reels/DdGyWDChJjr/",
        "series": "best-pizza",
        "ep": 12
      }
    ]
  },
  {
    "id": "brewer-s-fork",
    "name": "Brewer's Fork",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Charlestown",
    "address": "7 Moulton St, Charlestown, MA 02129",
    "lat": 42.37689711356876,
    "lng": -71.05662212077911,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 75,
        "video": "https://www.instagram.com/reels/Dc1DSWhR39a/",
        "series": "best-pizza",
        "ep": 11
      }
    ]
  },
  {
    "id": "garlic-breath-pizza",
    "name": "Garlic Breath Pizza",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "North Andover",
    "address": "733 Turnpike St #7, North Andover, MA 01845",
    "lat": 42.66122762425114,
    "lng": -71.11094690356545,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 90,
        "video": "https://www.instagram.com/reels/DcTSejDuekj/",
        "series": "best-pizza",
        "ep": 10
      }
    ]
  },
  {
    "id": "mickey-s-ny-pizza",
    "name": "Mickey's NY Pizza",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Derry",
    "address": "9 Crystal Ave, Derry, NH 03038",
    "lat": 42.883835360616025,
    "lng": -71.32431310355217,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 67.5,
        "video": "https://www.instagram.com/p/Daizd6QqM33/",
        "series": "best-pizza",
        "ep": 9
      },
      {
        "cat": "Sandwiches",
        "rating": 80,
        "video": "https://www.instagram.com/reels/DaJZFbZxoY8/",
        "series": "best-sandwiches",
        "ep": 12
      }
    ]
  },
  {
    "id": "vintage-pizza",
    "name": "Vintage Pizza",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Manchester",
    "address": "241 Candia Rd, Manchester, NH 03109",
    "lat": 42.981018347369954,
    "lng": -71.4258534612191,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 77.5,
        "video": "https://www.instagram.com/reels/DYQVPntRPIJ/",
        "series": "best-pizza",
        "ep": 8
      }
    ]
  },
  {
    "id": "square-deli-pizzeria",
    "name": "Square Deli Pizzeria",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Everett",
    "address": "421 Broadway, Everett, MA 02149",
    "lat": 42.40658679790189,
    "lng": -71.05572705939949,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 95,
        "video": "https://www.instagram.com/reels/DYDYm1oRKNO/",
        "series": "best-pizza",
        "ep": 7
      },
      {
        "cat": "Sandwiches",
        "rating": 95,
        "video": "https://www.instagram.com/reels/DYaiieXhkIi/",
        "series": "best-sandwiches",
        "ep": 7
      }
    ]
  },
  {
    "id": "la-festa-brick-brew",
    "name": "La Festa Brick & Brew",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Dover",
    "address": "300 Central Ave, Dover, NH 03820",
    "lat": 43.194346892440514,
    "lng": -70.87478291702607,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DXeMOEbuZBJ/",
        "series": "best-pizza",
        "ep": 6
      }
    ]
  },
  {
    "id": "pizza-lisa",
    "name": "Pizza Lisa",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Windham",
    "address": "32 Indian Rock Rd, Windham, NH 03087",
    "lat": 42.80504722841264,
    "lng": -71.29641525937643,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DScijTfEUc2/",
        "series": "best-pizza",
        "ep": 5
      }
    ]
  },
  {
    "id": "pie-guys-pizzeria",
    "name": "Pie Guys Pizzeria",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Meredith",
    "address": "71 NH-104, Meredith, NH 03253",
    "lat": 43.641822425399,
    "lng": -71.51079300345314,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 62.5,
        "video": "https://www.instagram.com/reels/DSCyn61keny/",
        "series": "best-pizza",
        "ep": 4
      },
      {
        "cat": "Sandwiches",
        "rating": 82.5,
        "video": "https://www.instagram.com/reels/DfyOyALx6yU/",
        "series": "best-sandwiches",
        "ep": 37
      }
    ]
  },
  {
    "id": "tilton-house-of-pizza",
    "name": "Tilton House of Pizza",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Tilton",
    "address": "298 Main St, Tilton, NH 03276",
    "lat": 43.44286183838886,
    "lng": -71.59122584763739,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 67.5,
        "video": "https://www.instagram.com/reels/DRMt279EQsV/",
        "series": "best-pizza",
        "ep": 3
      }
    ]
  },
  {
    "id": "joanie-s-pizza",
    "name": "Joanie's Pizza",
    "country": "United States",
    "ne": true,
    "state": "Massachusetts",
    "city": "Chelmsford",
    "address": "83 Parkhurst Rd #5, Chelmsford, MA 01824",
    "lat": 42.62523934524758,
    "lng": -71.3584341188406,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 87.5,
        "video": "https://www.instagram.com/p/DQ_17ylEWz_/",
        "series": "best-pizza",
        "ep": 2
      }
    ]
  },
  {
    "id": "elvio-s-pizzeria",
    "name": "Elvio's Pizzeria",
    "country": "United States",
    "ne": true,
    "state": "New Hampshire",
    "city": "Moultonborough",
    "address": "60 Whittier Hwy, Moultonborough, NH 03254",
    "lat": 43.7118353603054,
    "lng": -71.45474355924537,
    "foods": [
      {
        "cat": "Pizza",
        "rating": 70,
        "video": "https://www.instagram.com/p/DQeNSeNkTdH/",
        "series": "best-pizza",
        "ep": 1
      }
    ]
  }
];
