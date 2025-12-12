import React, { useState, useMemo, useEffect, useRef } from 'react';
import { LayoutDashboard, Droplets, Activity, Map as MapIcon, Filter, AlertCircle, CheckCircle2, XCircle, Info, Home } from 'lucide-react';

// --- CONSTANTS & COORDINATES ---

const CITY_COORDS = {
    // Sumatra - Aceh
    "Kota Banda Aceh": [5.5483, 95.3238],
    "Aceh Tengah": [4.6293, 96.8436],
    "Kota Sabang": [5.8925, 95.3204],
    "Kota Lhokseumawe": [5.1804, 97.1503],
    "Kota Langsa": [4.4722, 97.9737],
    "Kota Subulussalam": [2.6393, 98.0076],
    "Aceh Barat": [4.4543, 96.1527],
    "Aceh Besar": [5.3850, 95.4800],
    "Pidie": [5.0833, 95.9500],
    "Pidie Jaya": [5.0833, 96.2000],
    "Aceh Jaya": [4.8600, 95.6400],
    "Aceh Timur": [4.6200, 97.6300],
    "Aceh Barat Daya": [3.8167, 96.8333],
    "Aceh Tenggara": [3.3667, 97.7000],
    "Aceh Selatan": [3.1667, 97.2000],
    "Gayo Lues": [3.9500, 97.3333],
    "Bener Meriah": [4.7500, 96.8500],
    "Simeulue": [2.6167, 96.0833],
    "Aceh Utara": [5.0333, 97.3167],
    "Nagan Raya": [4.1667, 96.5167],
    "Aceh Tamiang": [4.2500, 98.0000],

    // Sumatra - North Sumatra
    "Kota Medan": [3.5952, 98.6722],
    "Kota Tanjung Balai": [2.9652, 99.7997],
    "Kota Binjai": [3.6000, 98.4853],
    "Kota Pematang Siantar": [2.9583, 99.0667],
    "Kota Sibolga": [1.7375, 98.7844],
    "Kota Tebing Tinggi": [3.3287, 99.1623],
    "Deli Serdang": [3.4900, 98.7500],
    "Simalungun": [2.9000, 99.0000],
    "Toba": [2.3333, 99.0667],
    "Samosir": [2.6333, 98.7000],
    "Serdang Bedagai": [3.4333, 99.0333],
    "Dairi": [2.8667, 98.3333],
    "Asahan": [2.9833, 99.5333],
    
    // Sumatra - West Sumatra
    "Kota Padang": [-0.9471, 100.4172],
    "Kota Payakumbuh": [-0.2244, 100.6338],
    "Kota Solok": [-0.7925, 100.6556],
    "Kota Sawahlunto": [-0.6869, 100.7781],
    "Kota Padang Panjang": [-0.4683, 100.3957],
    "Kota Bukittinggi": [-0.3039, 100.3743],
    "Kota Pariaman": [-0.6272, 100.1205],
    "Tanah Datar": [-0.4500, 100.5800],
    "Agam": [-0.2500, 100.1600],
    "Dharmasraya": [-1.0500, 101.3667],

    // Sumatra - Riau & Kepri
    "Kota Pekanbaru": [0.5071, 101.4478],
    "Kota Dumai": [1.6666, 101.4500],
    "Kota Batam": [1.1301, 104.0529],
    "Kota Tanjung Pinang": [0.9165, 104.4462],
    "Indragiri Hulu": [-0.5500, 102.3100],
    "Kampar": [0.3300, 101.0300],
    "Bintan": [1.0800, 104.4800],
    "Natuna": [3.9300, 108.1900],
    "Kuantan Singingi": [-0.5333, 101.4500],
    "Bengkalis": [1.4833, 102.1000],
    "Siak": [0.9500, 101.9667],
    "Rokan Hulu": [0.8833, 100.5167],

    // Sumatra - Jambi & Bengkulu
    "Kota Jambi": [-1.6101, 103.6131],
    "Batang Hari": [-1.7800, 103.1800],
    "Kota Bengkulu": [-3.8004, 102.2655],
    "Rejang Lebong": [-3.4500, 102.5300],
    "Merangin": [-2.2000, 102.1167],
    "Sarolangun": [-2.3000, 102.6500],
    "Tanjung Jabung Timur": [-1.1167, 103.6167],
    "Tebo": [-1.4333, 102.3000],
    "Bungo": [-1.6667, 101.9667],
    "Bengkulu Selatan": [-4.3500, 103.0333],
    "Bengkulu Utara": [-3.4167, 101.9000],
    "Kaur": [-4.5833, 103.4167],

    // Sumatra - South Sumatra & Babel & Lampung
    "Kota Palembang": [-2.9761, 104.7754],
    "Kota Pagar Alam": [-4.0157, 103.2687],
    "Kota Prabumulih": [-3.4336, 104.2323],
    "Kota Lubuklinggau": [-3.2949, 102.8596],
    "Muara Enim": [-3.6500, 103.7700],
    "Banyuasin": [-2.8800, 104.3800],
    "Musi Banyuasin": [-2.8333, 103.8167],
    "Ogan Komering Ulu": [-4.1333, 104.1667],
    "Musi Rawas": [-3.0833, 103.2000],
    "Empat Lawang": [-3.6500, 102.9500],
    "Ogan Ilir": [-3.4333, 104.6333],
    "Kota Pangkal Pinang": [-2.1322, 106.1084],
    "Bangka": [-1.9000, 105.8800],
    "Belitung": [-2.8500, 107.6500],
    "Belitung Timur": [-2.8833, 108.0333],
    "Bangka Barat": [-1.8500, 105.4500],
    "Bangka Tengah": [-2.4167, 106.1333],
    "Bangka Selatan": [-2.9667, 106.3500],
    "Kota Bandar Lampung": [-5.3971, 105.2668],
    "Kota Metro": [-5.1131, 105.3068],
    "Lampung Selatan": [-5.7000, 105.6000],
    "Pringsewu": [-5.3500, 104.9700],
    "Lampung Utara": [-4.8167, 104.8000],
    "Lampung Tengah": [-4.8667, 105.2667],
    "Lampung Barat": [-5.0333, 104.1833],
    "Tanggamus": [-5.3833, 104.6167],

    // Java - West & Banten & DKI Jakarta
    "Kota Tangerang": [-6.1731, 106.6300],
    "Kota DKI Jakarta Selatan": [-6.2615, 106.8106],
    "Kota DKI Jakarta Pusat": [-6.1805, 106.8284],
    "Kota DKI Jakarta Timur": [-6.2250, 106.9004],
    "Kota DKI Jakarta Barat": [-6.1674, 106.7637],
    "Kota DKI Jakarta Utara": [-6.1214, 106.7741],
    "Bandung": [-7.0200, 107.5200], // Regency
    "Kota Bandung": [-6.9175, 107.6191],
    "Cirebon": [-6.7500, 108.5000], // Regency
    "Kota Cirebon": [-6.7063, 108.5570],
    "Kota Bogor": [-6.5971, 106.8060],
    "Kota Depok": [-6.4025, 106.7942],
    "Kota Bekasi": [-6.2383, 106.9756],
    "Kota Sukabumi": [-6.9164, 106.9317],
    "Kota Tasikmalaya": [-7.3274, 108.2207],
    "Kota Banjar": [-7.3746, 108.5320],
    "Kota Cimahi": [-6.8732, 107.5422],
    "Kota Cilegon": [-6.0174, 106.0538],
    "Kota Serang": [-6.1200, 106.1503],
    "Kota Tangerang Selatan": [-6.2886, 106.7179],
    "Pandeglang": [-6.3000, 106.1000],
    "Lebak": [-6.5700, 106.2500],
    "Bogor": [-6.5500, 106.7000],
    "Karawang": [-6.3000, 107.3000],
    "Bekasi": [-6.2400, 107.1000], // Regency
    "Cianjur": [-6.8200, 107.1400],
    "Garut": [-7.2200, 107.9000],
    "Ciamis": [-7.3300, 108.3500],
    "Majalengka": [-6.8400, 108.2300],
    "Sumedang": [-6.8600, 107.9200],
    "Indramayu": [-6.3300, 108.3200],
    "Subang": [-6.5700, 107.7600],
    "Purwakarta": [-6.5600, 107.4500],
    "Pangandaran": [-7.7000, 108.6500],
    "Tangerang": [-6.1800, 106.6300], // Regency

    // Java - Central & DI Yogyakarta
    "Kota Surakarta": [-7.5755, 110.8243],
    "Kota Tegal": [-6.8694, 109.1402],
    "Kota Pekalongan": [-6.8898, 109.6746],
    "Kota Semarang": [-6.9667, 110.4167],
    "Kota Salatiga": [-7.3305, 110.5084],
    "Kota Magelang": [-7.4706, 110.2178],
    "Kota Yogyakarta": [-7.7956, 110.3695],
    "Batang": [-6.9859, 109.8454],
    "Bantul": [-7.8931, 110.3323],
    "Cilacap": [-7.7200, 109.0000],
    "Banyumas": [-7.4200, 109.2300],
    "Sleman": [-7.7000, 110.3500],
    "Gunung Kidul": [-7.9600, 110.6000],
    "Kulon Progo": [-7.8500, 110.1500],
    "Kebumen": [-7.6700, 109.6500],
    "Purworejo": [-7.7200, 110.0000],
    "Wonosobo": [-7.3700, 109.9000],
    "Boyolali": [-7.5300, 110.6000],
    "Klaten": [-7.7000, 110.6000],
    "Sukoharjo": [-7.6800, 110.8300],
    "Wonogiri": [-7.9200, 110.9300],
    "Karanganyar": [-7.6000, 110.9500],
    "Grobogan": [-7.1300, 110.9200],
    "Blora": [-6.9700, 111.4200],
    "Rembang": [-6.7100, 111.3400],
    "Pati": [-6.7500, 111.0400],
    "Kudus": [-6.8100, 110.8400],
    "Jepara": [-6.5800, 110.6700],
    "Demak": [-6.8900, 110.6400],
    "Temanggung": [-7.3200, 110.1700],
    "Pekalongan": [-7.0400, 109.6200], // Regency
    "Pemalang": [-6.8900, 109.3800],
    "Tegal": [-6.9800, 109.1400], // Regency

    // Java - East
    "Kota Surabaya": [-7.2575, 112.7521],
    "Kota Malang": [-7.9666, 112.6326],
    "Kota Batu": [-7.8671, 112.5239],
    "Kota Pasuruan": [-7.6453, 112.9075],
    "Kota Probolinggo": [-7.7543, 113.2159],
    "Kota Mojokerto": [-7.4726, 112.4338],
    "Kota Blitar": [-8.0983, 112.1681],
    "Kota Kediri": [-7.8480, 112.0178],
    "Kota Madiun": [-7.6298, 111.5239],
    "Ponorogo": [-7.8600, 111.4600],
    "Sidoarjo": [-7.4400, 112.7100],
    "Gresik": [-7.1600, 112.6500],
    "Bangkalan": [-7.0300, 112.7400],
    "Tulungagung": [-8.0700, 111.9000],
    "Lumajang": [-8.1300, 113.2200],
    "Jember": [-8.1700, 113.7000],
    "Banyuwangi": [-8.2100, 114.3600],
    "Probolinggo": [-7.8700, 113.3100], // Regency
    "Mojokerto": [-7.5500, 112.5000], // Regency
    "Jombang": [-7.5500, 112.2300],
    "Madiun": [-7.5700, 111.6500], // Regency
    "Ngawi": [-7.4000, 111.4400],
    "Lamongan": [-7.1200, 112.4100],
    "Sumenep": [-7.0100, 113.8600],
    "Malang": [-8.1600, 112.6100], // Regency
    "Pasuruan": [-7.7500, 112.8300], // Regency
    "Magetan": [-7.6500, 111.3300],

    // Bali & Nusa Tenggara
    "Kota Denpasar": [-8.6705, 115.2126],
    "Kota Mataram": [-8.5833, 116.1167],
    "Kota Bima": [-8.4550, 118.7278],
    "Kota Kupang": [-10.1772, 123.6070],
    "Jembrana": [-8.3000, 114.6500],
    "Tabanan": [-8.4800, 115.1000],
    "Klungkung": [-8.5300, 115.4000],
    "Bangli": [-8.3000, 115.3500],
    "Karang Asem": [-8.4000, 115.5100],
    "Buleleng": [-8.1200, 115.0900],
    "Lombok Barat": [-8.6800, 116.1500],
    "Lombok Tengah": [-8.7100, 116.3000],
    "Lombok Timur": [-8.6500, 116.5300],
    "Sumbawa": [-8.5000, 117.4200],
    "Bima": [-8.5500, 118.7000], // Regency
    "Sumbawa Barat": [-8.7500, 116.9200],
    "Lombok Utara": [-8.3500, 116.2000],
    "Sumba Timur": [-9.6500, 120.2600],
    "Belu": [-9.1100, 124.8900],
    "Flores Timur": [-8.2500, 122.9700],
    "Manggarai Barat": [-8.6500, 120.0300],

    // Kalimantan
    "Kota Balikpapan": [-1.2379, 116.8529],
    "Kota Banjarmasin": [-3.3186, 114.5944],
    "Kota Pontianak": [-0.0263, 109.3425],
    "Kota Singkawang": [0.9129, 108.9860],
    "Kota Palangka Raya": [-2.2104, 113.9163],
    "Kota Banjarbaru": [-3.4404, 114.8306],
    "Kota Samarinda": [-0.5021, 117.1536],
    "Kota Bontang": [0.1333, 117.5000],
    "Kota Tarakan": [3.3000, 117.6333],
    "Sambas": [1.4000, 109.3000],
    "Kotawaringin Barat": [-2.4000, 111.7500],
    "Kapuas": [-3.0090, 114.3949],
    "Tanah Laut": [-3.8000, 114.7700],
    "Kutai Kartanegara": [-0.4400, 116.9800],
    "Bulungan": [2.9000, 117.1300],
    "Landak": [0.4300, 109.7500],
    "Kotawaringin Timur": [-2.5300, 112.9600],
    "Barito Selatan": [-1.8300, 114.8300],
    "Sukamara": [-2.6300, 111.2300],
    "Lamandau": [-1.8300, 111.2800],
    "Seruyan": [-2.3300, 112.2500],
    "Gunung Mas": [-1.1600, 113.5000],
    "Banjar": [-3.3800, 115.0800], // Regency
    "Barito Kuala": [-3.0500, 114.6000],
    "Tapin": [-2.9100, 115.0300],
    "Kotabaru": [-3.2300, 116.2200],
    "Hulu Sungai Selatan": [-2.7000, 115.1300],
    "Hulu Sungai Tengah": [-2.6000, 115.4200],
    "Hulu Sungai Utara": [-2.4300, 115.1700],
    "Tabalong": [-1.9000, 115.5000],
    "Tanah Bumbu": [-3.4500, 115.6500],
    "Balangan": [-2.3300, 115.6300],
    "Kutai Barat": [-0.6000, 115.5300],
    "Kutai Timur": [0.9300, 117.8300],
    "Berau": [1.8800, 117.4300],
    "Penajam Paser Utara": [-1.2500, 116.6300],
    "Paser": [-1.9300, 116.0300],
    "Tana Tidung": [3.5500, 117.2500],

    // Sulawesi
    "Kota Makassar": [-5.1477, 119.4327],
    "Kota Manado": [1.4748, 124.8428],
    "Kota Bitung": [1.4404, 125.1217],
    "Kota Tomohon": [1.3241, 124.8393],
    "Kota Kotamobagu": [0.7380, 124.3166],
    "Kota Gorontalo": [0.5405, 123.0595],
    "Kota Palu": [-0.9003, 119.8310],
    "Kota Parepare": [-4.0125, 119.6231],
    "Kota Palopo": [-3.0093, 120.1983],
    "Kota Kendari": [-3.9985, 122.5126],
    "Kota Baubau": [-5.4596, 122.6076],
    "Minahasa": [1.1300, 124.9000],
    "Tolitoli": [1.0300, 120.8100],
    "Majene": [-3.5400, 118.9700],
    "Mamuju": [-2.6700, 118.8800],
    "Maros": [-5.0000, 119.5700],
    "Gowa": [-5.2000, 119.4500],
    "Konawe": [-3.8500, 122.0500],
    "Wakatobi": [-5.3200, 123.5900],
    "Kepulauan Talaud": [4.3300, 126.8300],
    "Minahasa Utara": [1.6500, 124.9600],
    "Bolaang Mongondow Selatan": [0.3500, 123.8000],
    "Boalemo": [0.6500, 122.3300],
    "Gorontalo": [0.6800, 122.8000], // Regency
    "Gorontalo Utara": [0.8800, 122.8000],
    "Tojo Una-Una": [-1.1500, 121.6000],
    "Sigi": [-1.3800, 119.9600],
    "Poso": [-1.4000, 120.7500],
    "Polewali Mandar": [-3.4200, 119.3300],
    "Mamasa": [-2.9300, 119.3700],
    "Pasangkayu": [-1.6000, 119.4300],
    "Mamuju Tengah": [-2.1000, 119.3700],
    "Bulukumba": [-5.5500, 120.2000],
    "Bantaeng": [-5.5500, 119.9500],
    "Jeneponto": [-5.6300, 119.7300],
    "Takalar": [-5.4500, 119.5500],
    "Sinjai": [-5.2000, 120.1500],
    "Barru": [-4.4100, 119.6800],
    "Bone": [-4.5300, 120.3300],
    "Soppeng": [-4.3500, 119.8800],
    "Wajo": [-4.1300, 120.0300],
    "Sidenreng Rappang": [-3.8600, 119.9000],
    "Pinrang": [-3.7800, 119.6500],
    "Luwu Timur": [-2.5800, 121.1700],
    "Kolaka": [-4.0500, 121.6000],
    "Bombana": [-4.7000, 121.8200],
    "Kolaka Utara": [-3.3300, 121.0500],
    "Konawe Utara": [-3.4200, 122.0000],
    "Konawe Selatan": [-4.1800, 122.4200],

    // Maluku & Papua
    "Kota Ambon": [-3.6954, 128.1814],
    "Kota Tual": [-5.6321, 132.7487],
    "Kota Ternate": [0.7906, 127.3842],
    "Kota Tidore Kepulauan": [0.6925, 127.4264],
    "Kota Jayapura": [-2.5337, 140.7181],
    "Kota Sorong": [-0.8761, 131.2558],
    "Maluku Tengah": [-3.2900, 128.9600],
    "Halmahera Utara": [1.3000, 127.9000],
    "Merauke": [-8.4800, 140.3900],
    "Biak Numfor": [-1.0000, 136.0000],
    "Jayapura": [-2.5000, 140.5000], // Regency
    "Nabire": [-3.3600, 135.4900],
    "Mimika": [-4.5400, 136.8000],
    "Maluku Tenggara": [-5.7500, 132.7300],
    "Seram Bagian Barat": [-3.1000, 128.3000],
    "Maluku Barat Daya": [-8.0000, 128.0000],
    "Halmahera Barat": [1.0500, 127.5000],
    "Halmahera Tengah": [0.4800, 127.9500],
    "Kepulauan Sula": [-2.0000, 126.0000],
    "Halmahera Selatan": [-0.6000, 127.5000],
    "Halmahera Timur": [1.3000, 128.3000],
    "Pulau Morotai": [2.3300, 128.5000],
    "Teluk Bintuni": [-2.1300, 133.5000],
    "Manokwari": [-0.8600, 134.0800],
    "Sorong Selatan": [-1.5000, 132.0000],
    "Sorong": [-0.9500, 131.5000], // Regency
    "Raja Ampat": [-0.5000, 130.5000],
};

const PROVINCE_CENTERS = {
    "Aceh": [4.6951, 96.7494],
    "Sumatera Utara": [2.1154, 99.5451],
    "Sumatera Barat": [-0.7399, 100.8000],
    "Riau": [0.2933, 101.7068],
    "Jambi": [-1.4852, 102.4381],
    "Sumatera Selatan": [-3.3194, 104.9145],
    "Bengkulu": [-3.5778, 102.3464],
    "Lampung": [-4.5586, 105.4068],
    "Kepulauan Bangka Belitung": [-2.7411, 106.4406],
    "Kepulauan Riau": [3.9456, 108.1428],
    "DKI Jakarta": [-6.2088, 106.8456],
    "Jawa Barat": [-6.9175, 107.6191],
    "Jawa Tengah": [-7.1510, 110.1403],
    "DI Yogyakarta": [-7.7956, 110.3695],
    "Jawa Timur": [-7.5361, 112.2384],
    "Banten": [-6.4058, 106.0640],
    "Bali": [-8.4095, 115.1889],
    "NTB": [-8.6529, 117.3616],
    "NTT": [-8.6574, 121.0794],
    "Kalimantan Barat": [-0.2787, 111.4753],
    "Kalimantan Tengah": [-1.6815, 113.3824],
    "Kalimantan Selatan": [-3.0926, 115.2838],
    "Kalimantan Timur": [0.5387, 116.4194],
    "Kalimantan Utara": [3.0731, 116.0414],
    "Sulawesi Utara": [0.6247, 123.9750],
    "Sulawesi Tengah": [-1.4300, 121.4456],
    "Sulawesi Selatan": [-3.6687, 119.9740],
    "Sulawesi Tenggara": [-4.1449, 122.1746],
    "Gorontalo": [0.6999, 122.4467],
    "Sulawesi Barat": [-2.8441, 119.2321],
    "Maluku": [-3.2385, 130.1453],
    "Maluku Utara": [1.5709, 127.8087],
    "Papua Barat": [-1.3361, 133.1747],
    "Papua Barat Daya": [-1.5, 131.5],
    "Papua": [-4.2699, 138.0804],
    "Papua Tengah": [-3.8, 136.5],
    "Papua Selatan": [-7.0, 139.5],
};

// --- UPDATED CONFIGURATION ---

// 1. Replace with your actual Spreadsheet ID
const GOOGLE_SHEET_ID = '1CFMj0fmiuKtHm8DGS_7zLRkaMbCL33GfkjsK-R9s9gE';

// 2. Replace these numbers with the actual "gid" from your browser URL for each tab
const SHEET_GIDS = {
  IPAL: '1038073652', // <--- REPLACE THIS with the IPAL gid
  IPLT: '1156541656'        // <--- REPLACE THIS with the IPLT gid
};

// Robust fetch that uses GID instead of sheet name
const fetchSheetCSV = async (gid) => {
  const tryUrls = [
    // Standard export URL using gid
    `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/export?format=csv&gid=${encodeURIComponent(gid)}`,
    // GVIZ URL using gid
    `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:csv&gid=${encodeURIComponent(gid)}`
  ];

  let lastErr = null;
  for (const url of tryUrls) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to fetch gid ${gid}: ${res.status}`);
      let text = await res.text();

      // Remove common gviz prefix like ")]}'\n" and strip BOM
      text = text.replace(/^\)\]\}'\s*\n/, '');
      if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);

      return text;
    } catch (e) {
      lastErr = e;
      console.warn('fetchSheetCSV attempt failed for url', url, e.message);
    }
  }
  throw lastErr || new Error(`Unable to fetch sheet GID: ${gid}`);
};

// Helper to load both sheets and return parsed rows
const loadSheets = async () => {
  const [ipalCsv, ipltCsv] = await Promise.all([
    fetchSheetCSV(SHEET_GIDS.IPAL),
    fetchSheetCSV(SHEET_GIDS.IPLT)
  ]);
  
  // Debug: Check if we are still getting duplicates
  console.log("IPAL CSV Header:", ipalCsv.split('\n')[0]);
  console.log("IPLT CSV Header:", ipltCsv.split('\n')[0]);

  const ipalData = parseCSV(ipalCsv, 'IPAL');
  const ipltData = parseCSV(ipltCsv, 'IPLT');
  return { ipalData, ipltData };
};

// If you want to keep an embedded fallback copy of data, set SAMPLE_DATA_FALLBACK to true and provide CSVs below
const SAMPLE_DATA_FALLBACK = false;

// --- Utils & Helpers ---

// Robust CSV parser that supports quoted fields and builds a header->index map
const parseCSV = (csvText, type) => {
  if (!csvText || !csvText.trim()) return [];

  const parseLine = (line) => {
    const result = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && i + 1 < line.length && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        result.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    result.push(cur);
    return result;
  };

  const lines = csvText.split(/\r?\n/);
  // Trim leading/trailing empty lines
  while (lines.length && lines[0].trim() === '') lines.shift();
  while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();
  if (lines.length === 0) return [];

  // Attempt to find header row: first non-empty line
  let headerLine = 0;
  while (headerLine < lines.length && lines[headerLine].trim() === '') headerLine++;
  if (headerLine >= lines.length) return [];

  const rawHeaders = parseLine(lines[headerLine]).map(h => (h || '').trim());
  const headersNorm = rawHeaders.map(h => (h || '').toLowerCase().replace(/\s+/g, '_'));

  const headerIndex = (needle) => {
    const n = needle.toLowerCase();
    for (let i = 0; i < headersNorm.length; i++) {
      if (headersNorm[i].includes(n)) return i;
    }
    return -1;
  };

  const idxNo = headerIndex('no');
  const idxCity = headerIndex('kabupaten') >= 0 ? headerIndex('kabupaten') : headerIndex('kota');
  const idxProv = headerIndex('provinsi');
  const idxName = headerIndex('infrastruktur') >= 0 ? headerIndex('infrastruktur') : headerIndex('nama');
  const idxYear = headerIndex('tahun');
  const idxCapacity = headerIndex('kapasitas_desain') >= 0 ? headerIndex('kapasitas_desain') : headerIndex('kapasitas');
  const idxUsed = headerIndex('kapasitas_terpakai') >= 0 ? headerIndex('kapasitas_terpakai') : headerIndex('kapasitas_terpakai');
  const idxIdle = headerIndex('idle') >= 0 ? headerIndex('idle') : headerIndex('idle_capacity');
  const idxSr = headerIndex('sr') >= 0 ? headerIndex('sr') : headerIndex('sambungan_rumah');
  const idxKk = headerIndex('kk') >= 0 ? headerIndex('kk') : headerIndex('kepala_keluarga');
  const idxStatus = headerIndex('keberfungsian') >= 0 ? headerIndex('keberfungsian') : headerIndex('status');

  const cleanNumber = (val) => {
    if (val === undefined || val === null) return 0;
    let cleaned = String(val).trim();
    if (cleaned === '' || cleaned === '-' || cleaned.toUpperCase() === 'O') return 0;
    cleaned = cleaned.replace(/\./g, '').replace(/,/g, '.').replace(/\s/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  };

  const data = [];
  for (let i = headerLine + 1; i < lines.length; i++) {
    const row = parseLine(lines[i]);
    if (!row || row.length === 0) continue;
    if (row.every(c => (c || '').trim() === '')) continue;

    const item = {};
    const rawNo = idxNo >= 0 ? (row[idxNo] || '').trim() : String(i);
    item.id = `${type}-${rawNo || i}`;
    item.type = type;
    item.city = idxCity >= 0 ? (row[idxCity] || '').trim() : (row[1] || '').trim();
    item.province = idxProv >= 0 ? (row[idxProv] || '').trim() : (row[2] || '').trim();
    item.name = idxName >= 0 ? (row[idxName] || '').trim() : (row[3] || '').trim();
    item.year = idxYear >= 0 ? (row[idxYear] || '').trim() : '-';

    item.capacity = idxCapacity >= 0 ? cleanNumber(row[idxCapacity]) : 0;
    item.used = idxUsed >= 0 ? cleanNumber(row[idxUsed]) : 0;
    item.idle = idxIdle >= 0 ? cleanNumber(row[idxIdle]) : 0;

    if (type === 'IPAL') {
      item.sr = idxSr >= 0 ? cleanNumber(row[idxSr]) : 0;
    } else {
      item.kk = idxKk >= 0 ? cleanNumber(row[idxKk]) : 0;
    }

    const rawStatus = idxStatus >= 0 ? (row[idxStatus] || '') : '';
    const statusText = String(rawStatus || '').trim();
    item.status = statusText;
    const sLower = statusText.toLowerCase();
    item.isFunctioning = !(sLower.includes('tidak') || sLower.includes('tidak fungsi') || sLower.includes('tidak berfungsi') || sLower.includes('tidak_fungsi'));

    item._raw = row;
    item.coords = getCoordinates(item.city, item.province, item.id);

    data.push(item);
  }

  return data;
};

// Coordinate retrieval with fallback
const getCoordinates = (city, province, id) => {
    if (CITY_COORDS[city]) return CITY_COORDS[city];
    const base = PROVINCE_CENTERS[province] || [-2.5, 118.0];
    let hash = 0;
    const key = String(id || city || province || '');
    for (let i = 0; i < key.length; i++) {
        hash = key.charCodeAt(i) + ((hash << 5) - hash);
        hash = hash & hash;
    }
    const latOffset = ((hash % 100) / 100.0) * 0.8 - 0.4;
    const lngOffset = (((hash >> 8) % 100) / 100.0) * 0.8 - 0.4;
    return [base[0] + latOffset, base[1] + lngOffset];
};

const formatNumber = (num) => {
    if (typeof num !== 'number' || isNaN(num)) return '0';
    return new Intl.NumberFormat('id-ID').format(num);
};

// --- Components ---

const SummaryCard = ({ title, value, subtext, icon: Icon, colorClass }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-start space-x-4">
        <div className={`p-3 rounded-lg ${colorClass}`}>
            <Icon size={24} className="text-white" />
        </div>
        <div>
            <p className="text-sm text-slate-500 font-medium mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
            {subtext && <p className="text-xs text-slate-400 mt-1">{subtext}</p>}
        </div>
    </div>
);

// --- Main App ---

export default function App() {
    const [filterType, setFilterType] = useState('ALL'); // ALL, IPLT, IPAL
    const [filterStatus, setFilterStatus] = useState('ALL'); // ALL, FUNGSI, TIDAK_FUNGSI
    const [filterProv, setFilterProv] = useState('ALL');
    const [filterCity, setFilterCity] = useState('ALL');
    // Live data state (fetched from Google Sheets)
    const [rawData, setRawData] = useState([]);
    const [loadingData, setLoadingData] = useState(false);
    const [lastLoadedAt, setLastLoadedAt] = useState(null);

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            if (!GOOGLE_SHEET_ID || GOOGLE_SHEET_ID === 'REPLACE_WITH_YOUR_SHEET_ID') {
                if (SAMPLE_DATA_FALLBACK) {
                    try {
                        const ipalData = parseCSV(IPAL_CSV, 'IPAL');
                        const ipltData = parseCSV(IPLT_CSV, 'IPLT');
                        if (!mounted) return;
                        setRawData([...ipalData, ...ipltData].map(item => ({
                            ...item,
                            coords: getCoordinates(item.city, item.province, item.id)
                        })));
                        setLastLoadedAt(Date.now());
                    } catch (e) {
                        console.error('Fallback parse error', e);
                    }
                } else {
                    console.warn('GOOGLE_SHEET_ID not configured. Set GOOGLE_SHEET_ID to enable live fetching.');
                }
                return;
            }

            try {
                setLoadingData(true);
                const { ipalData, ipltData } = await loadSheets();
                if (!mounted) return;
                setRawData([...ipalData, ...ipltData].map(item => ({
                    ...item,
                    coords: getCoordinates(item.city, item.province, item.id)
                })));
                setLastLoadedAt(Date.now());
            } catch (err) {
                console.error('Error loading sheets', err);
            } finally {
                if (mounted) setLoadingData(false);
            }
        };

        load();
        const intervalId = setInterval(load, 120000); // Poll every 2 minutes
        return () => { mounted = false; clearInterval(intervalId); };
    }, []);

    // Derived Data for Dropdowns
    const provinces = useMemo(() => [...new Set(rawData.map(d => d.province).filter(Boolean))].sort(), [rawData]);
    const cities = useMemo(() => {
        let filtered = rawData;
        if (filterProv !== 'ALL') {
            filtered = filtered.filter(d => d.province === filterProv);
        }
        return [...new Set(filtered.map(d => d.city).filter(Boolean))].sort();
    }, [rawData, filterProv]);

    // Filter Logic
    const filteredData = useMemo(() => {
        return rawData.filter(item => {
            const typeMatch = filterType === 'ALL' || item.type === filterType;
            const statusMatch = filterStatus === 'ALL' 
                ? true 
                : filterStatus === 'FUNGSI' ? item.isFunctioning : !item.isFunctioning;
            const provMatch = filterProv === 'ALL' || item.province === filterProv;
            const cityMatch = filterCity === 'ALL' || item.city === filterCity;
            
            return typeMatch && statusMatch && provMatch && cityMatch;
        });
    }, [rawData, filterType, filterStatus, filterProv, filterCity]);

    // Statistics Calculation
    const stats = useMemo(() => {
        const s = {
            iplt: { count: 0, func: 0, notFunc: 0, cap: 0, capFunc: 0, capNotFunc: 0, kk: 0, idle: 0, idleKk: 0 },
            ipal: { count: 0, func: 0, notFunc: 0, cap: 0, capFunc: 0, capNotFunc: 0, sr: 0, idle: 0, idleSr: 0 },
        };

        filteredData.forEach(d => {
            const cat = d.type === 'IPLT' ? s.iplt : s.ipal;
            cat.count++;
            cat.cap += (d.capacity || 0);

            if (d.isFunctioning) {
                cat.func++;
                cat.capFunc += (d.capacity || 0);
            } else {
                cat.notFunc++;
                cat.capNotFunc += (d.capacity || 0);
            }
            
            cat.idle += (d.idle || 0);
            
            if (d.type === 'IPLT') {
                cat.kk += (d.kk || 0);
                const idleRatio = d.capacity > 0 ? (d.idle / d.capacity) : 0;
                cat.idleKk += (d.kk || 0) * idleRatio;
            } else {
                cat.sr += (d.sr || 0);
                const idleRatio = d.capacity > 0 ? (d.idle / d.capacity) : 0;
                cat.idleSr += (d.sr || 0) * idleRatio;
            }
        });
        return s;
    }, [filteredData]);

    // Map logic
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markersLayerRef = useRef(null);
    const [leafletLoaded, setLeafletLoaded] = useState(false);

    // Load Leaflet
    useEffect(() => {
        if (window.L && window.L.map) {
            setLeafletLoaded(true);
            return;
        }

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
        document.head.appendChild(link);

        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
        script.async = true;
        script.onload = () => {
            if (window.L && window.L.map) {
                setLeafletLoaded(true);
            }
        };
        document.body.appendChild(script);
        
        return () => {
            if (document.head.contains(link)) document.head.removeChild(link);
            if (document.body.contains(script)) document.body.removeChild(script);
        };
    }, []);

    // Initialize/Update Map
    useEffect(() => {
        if (!leafletLoaded || !mapContainerRef.current) return;

        if (!mapInstanceRef.current && window.L && window.L.map) {
            mapInstanceRef.current = window.L.map(mapContainerRef.current).setView([-2.5, 118.0], 5);
            
            window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors'
            }).addTo(mapInstanceRef.current);

            markersLayerRef.current = window.L.layerGroup().addTo(mapInstanceRef.current);
        }

        if (!mapInstanceRef.current || !markersLayerRef.current) return;

        const layerGroup = markersLayerRef.current;
        layerGroup.clearLayers();

        const bounds = [];

        filteredData.forEach(item => {
            const color = item.isFunctioning ? '#22c55e' : '#ef4444';
            const radius = item.type === 'IPAL' ? 8 : 5;

            const marker = window.L.circleMarker(item.coords, {
                color: color,
                fillColor: color,
                fillOpacity: 0.6,
                weight: 1,
                radius: radius
            });

            const popupContent = `
                <div style="font-family: sans-serif; padding: 4px;">
                    <span style="font-size: 10px; font-weight: bold; padding: 2px 6px; border-radius: 4px; color: white; margin-bottom: 4px; display: inline-block; background-color: ${item.isFunctioning ? '#22c55e' : '#ef4444'};">
                        ${item.isFunctioning ? 'BERFUNGSI' : 'TIDAK BERFUNGSI'}
                    </span>
                    <h3 style="font-weight: bold; font-size: 14px; margin: 4px 0;">${item.name}</h3>
                    <p style="font-size: 12px; color: #64748b; margin: 0 0 8px 0;">${item.city}, ${item.province}</p>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; border-top: 1px solid #e2e8f0; padding-top: 8px; margin-top: 8px;">
                        <div><span style="color: #94a3b8; display: block;">Tipe</span><span style="font-weight: 600;">${item.type}</span></div>
                        <div><span style="color: #94a3b8; display: block;">Tahun</span><span style="font-weight: 600;">${item.year}</span></div>
                        <div><span style="color: #94a3b8; display: block;">Kapasitas</span><span style="font-weight: 600;">${formatNumber(item.capacity)} m³</span></div>
                        <div><span style="color: #94a3b8; display: block;">Idle</span><span style="font-weight: 600; color: #d97706;">${formatNumber(item.idle)} m³</span></div>
                    </div>
                </div>
            `;

            marker.bindPopup(popupContent);
            marker.addTo(layerGroup);
            bounds.push(item.coords);
        });

        if (bounds.length > 0) {
            mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
        } else {
            mapInstanceRef.current.setView([-2.5, 118.0], 5);
        }

    }, [leafletLoaded, filteredData]);

    return (
        <div className="bg-slate-50 min-h-screen font-sans text-slate-900 pb-10">
            {/* Header */}
            <header className="bg-blue-900 text-white p-6 shadow-lg">
                <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-3 mb-4 md:mb-0">
                        <LayoutDashboard size={32} className="text-blue-300" />
                        <div>
                            <h1 className="text-2xl font-bold">Dashboard Sanitasi Nasional</h1>
                            <p className="text-blue-200 text-sm">Monitoring Status IPAL & IPLT</p>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 mt-8 space-y-8">
                {/* Controls & Filters */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex flex-col md:flex-row gap-6 items-end">
                        {/* Type Slicer */}
                        <div className="flex-1 w-full">
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tipe Infrastruktur</label>
                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                {['ALL', 'IPLT', 'IPAL'].map(type => (
                                    <button 
                                        key={type}
                                        onClick={() => setFilterType(type)}
                                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${filterType === type ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                    >
                                        {type === 'ALL' ? 'Semua' : type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Status Slicer */}
                        <div className="flex-1 w-full">
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Status Operasional</label>
                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                {[
                                    { k: 'ALL', l: 'Semua' },
                                    { k: 'FUNGSI', l: 'Berfungsi' },
                                    { k: 'TIDAK_FUNGSI', l: 'Tidak Berfungsi' }
                                ].map(status => (
                                    <button 
                                        key={status.k}
                                        onClick={() => setFilterStatus(status.k)}
                                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${filterStatus === status.k ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                    >
                                        {status.l}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Dropdowns */}
                        <div className="flex-1 w-full">
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Provinsi</label>
                            <select 
                                className="w-full p-2.5 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block"
                                value={filterProv}
                                onChange={(e) => {
                                    setFilterProv(e.target.value);
                                    setFilterCity('ALL');
                                }}
                            >
                                <option value="ALL">Semua Provinsi</option>
                                {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                        <div className="flex-1 w-full">
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Kabupaten/Kota</label>
                            <select 
                                className="w-full p-2.5 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block"
                                value={filterCity}
                                onChange={(e) => setFilterCity(e.target.value)}
                            >
                                <option value="ALL">Semua Kota/Kab</option>
                                {cities.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* IPLT Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 pb-2 border-b border-indigo-100">
                            <h3 className="text-lg font-bold text-indigo-900">Statistik IPLT (Lumpur Tinja)</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <SummaryCard 
                                title="Total Unit IPLT" 
                                value={stats.iplt.count} 
                                subtext={`${stats.iplt.func} Berfungsi / ${stats.iplt.notFunc} Tidak`}
                                icon={Droplets}
                                colorClass="bg-indigo-500"
                            />
                            <SummaryCard 
                                title="Total Kapasitas" 
                                value={`${formatNumber(Math.round(stats.iplt.cap))} m³/hari`} 
                                subtext={`Fungsi: ${formatNumber(Math.round(stats.iplt.capFunc))} | Tidak: ${formatNumber(Math.round(stats.iplt.capNotFunc))}`}
                                icon={Activity}
                                colorClass="bg-indigo-400"
                            />
                            <SummaryCard 
                                title="Idle Capacity" 
                                value={`${formatNumber(Math.round(stats.iplt.idle))} m³/hari`} 
                                subtext={`Potensi: ${formatNumber(Math.round(stats.iplt.idleKk))} KK`}
                                icon={AlertCircle}
                                colorClass="bg-amber-500"
                            />
                             <SummaryCard 
                                title="Cakupan Layanan" 
                                value={`${formatNumber(Math.round(stats.iplt.kk))} KK`} 
                                subtext="Kepala Keluarga Terlayani"
                                icon={Home}
                                colorClass="bg-indigo-300"
                            />
                        </div>
                    </div>

                    {/* IPAL Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 pb-2 border-b border-teal-100">
                            <h3 className="text-lg font-bold text-teal-900">Statistik IPALD (Air Limbah)</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <SummaryCard 
                                title="Total Unit IPALD" 
                                value={stats.ipal.count} 
                                subtext={`${stats.ipal.func} Berfungsi / ${stats.ipal.notFunc} Tidak`}
                                icon={Droplets}
                                colorClass="bg-teal-600"
                            />
                            <SummaryCard 
                                title="Total Kapasitas" 
                                value={`${formatNumber(Math.round(stats.ipal.cap))} m³/hari`} 
                                subtext={`Fungsi: ${formatNumber(Math.round(stats.ipal.capFunc))} | Tidak: ${formatNumber(Math.round(stats.ipal.capNotFunc))}`}
                                icon={Activity}
                                colorClass="bg-teal-500"
                            />
                            <SummaryCard 
                                title="Idle Capacity" 
                                value={`${formatNumber(Math.round(stats.ipal.idle))} m³/hari`} 
                                subtext={`Potensi: ${formatNumber(Math.round(stats.ipal.idleSr))} SR`}
                                icon={AlertCircle}
                                colorClass="bg-amber-600"
                            />
                            <SummaryCard 
                                title="Cakupan Layanan" 
                                value={`${formatNumber(Math.round(stats.ipal.sr))} SR`} 
                                subtext="Sambungan Rumah Terlayani"
                                icon={Home}
                                colorClass="bg-teal-400"
                            />
                        </div>
                    </div>
                </div>

                {/* Map Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <h2 className="font-bold text-slate-700 flex items-center">
                            <MapIcon className="mr-2 text-blue-600" size={20} />
                            Peta Persebaran Fasilitas
                        </h2>
                        <div className="flex space-x-4 text-xs font-semibold">
                            <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-green-500 mr-1"></span> Berfungsi</span>
                            <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-red-500 mr-1"></span> Tidak Berfungsi</span>
                        </div>
                    </div>
                    <div className="h-[500px] w-full relative z-0" ref={mapContainerRef}>
                        {/* Leaflet map will be injected here via ref */}
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <h2 className="font-bold text-slate-700 flex items-center">
                            <Filter className="mr-2 text-blue-600" size={20} />
                            Data Tabular
                        </h2>
                        <span className="text-xs text-slate-400">Menampilkan {filteredData.length} data</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-slate-600">
                            <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                                <tr>
                                    <th className="px-6 py-3">Tipe</th>
                                    <th className="px-6 py-3">Infrastruktur</th>
                                    <th className="px-6 py-3">Lokasi</th>
                                    <th className="px-6 py-3 text-center">Status</th>
                                    <th className="px-6 py-3 text-right">Kapasitas (m³)</th>
                                    <th className="px-6 py-3 text-right">Idle (m³)</th>
                                    <th className="px-6 py-3 text-right">Layanan ({filterType === 'IPAL' ? 'SR' : filterType === 'IPLT' ? 'KK' : 'Unit'})</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.slice(0, 50).map((item) => (
                                    <tr key={item.id} className="bg-white border-b hover:bg-slate-50">
                                        <td className="px-6 py-4 font-medium">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${item.type === 'IPAL' ? 'bg-teal-100 text-teal-800' : 'bg-indigo-100 text-indigo-800'}`}>
                                                {item.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span>{item.city}</span>
                                                <span className="text-xs text-slate-400">{item.province}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {item.isFunctioning ? (
                                                <span className="flex items-center justify-center text-green-600 text-xs font-bold">
                                                    <CheckCircle2 size={16} className="mr-1" /> Berfungsi
                                                </span>
                                            ) : (
                                                <span className="flex items-center justify-center text-red-600 text-xs font-bold">
                                                    <XCircle size={16} className="mr-1" /> Tidak
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right font-mono">{formatNumber(item.capacity)}</td>
                                        <td className="px-6 py-4 text-right font-mono text-amber-600">{formatNumber(item.idle)}</td>
                                        <td className="px-6 py-4 text-right font-mono">
                                            {formatNumber(item.type === 'IPAL' ? item.sr : item.kk)} <span className="text-[10px] text-slate-400">{item.type === 'IPAL' ? 'SR' : 'KK'}</span>
                                        </td>
                                    </tr>
                                ))}
                                {filteredData.length > 50 && (
                                    <tr>
                                        <td colSpan="7" className="text-center py-4 text-slate-400 italic">
                                            ... dan {filteredData.length - 50} data lainnya
                                        </td>
                                    </tr>
                                )}
                                {filteredData.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="text-center py-8 text-slate-400">
                                            Tidak ada data yang cocok dengan filter yang dipilih.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}