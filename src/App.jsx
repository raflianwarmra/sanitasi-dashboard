import React, { useState, useMemo, useEffect, useRef } from 'react';
import { LayoutDashboard, Droplets, Activity, Map as MapIcon, Filter, AlertCircle, CheckCircle2, XCircle, Info, Home } from 'lucide-react';

// --- CONSTANTS & COORDINATES ---

const CITY_COORDS = {
    // --- SUMATRA (154) ---
    // Aceh
    "Aceh Barat": [4.4543, 96.1527],
    "Aceh Barat Daya": [3.8167, 96.8333],
    "Aceh Besar": [5.3850, 95.4800],
    "Aceh Jaya": [4.8600, 95.6400],
    "Aceh Selatan": [3.2592, 97.2132],
    "Aceh Singkil": [2.4167, 97.9167],
    "Aceh Tamiang": [4.2500, 98.0000],
    "Aceh Tengah": [4.6293, 96.8436],
    "Aceh Tenggara": [3.3667, 97.7000],
    "Aceh Timur": [4.6200, 97.6300],
    "Aceh Utara": [5.0333, 97.3167],
    "Bener Meriah": [4.7500, 96.8500],
    "Bireuen": [5.0833, 96.6000],
    "Gayo Lues": [3.9500, 97.3333],
    "Nagan Raya": [4.1667, 96.5167],
    "Pidie": [5.0833, 95.9500],
    "Pidie Jaya": [5.0833, 96.2000],
    "Simeulue": [2.6167, 96.0833],
    "Kota Banda Aceh": [5.5483, 95.3238],
    "Kota Langsa": [4.4722, 97.9737],
    "Kota Lhokseumawe": [5.1804, 97.1503],
    "Kota Sabang": [5.8925, 95.3204],
    "Kota Subulussalam": [2.6393, 98.0076],

    // Sumatera Utara
    "Asahan": [2.9833, 99.5333],
    "Batubara": [3.1667, 99.5000],
    "Dairi": [2.8667, 98.3333],
    "Deli Serdang": [3.4900, 98.7500],
    "Humbang Hasundutan": [2.2600, 98.5000],
    "Karo": [3.1167, 98.3000],
    "Labuhanbatu": [2.2833, 99.8333],
    "Labuhanbatu Selatan": [1.9167, 100.1000],
    "Labuhanbatu Utara": [2.3333, 99.6667],
    "Langkat": [3.7500, 98.2500],
    "Mandailing Natal": [0.8500, 99.5500],
    "Nias": [1.0833, 97.5500],
    "Nias Barat": [0.9500, 97.4500],
    "Nias Selatan": [0.7700, 97.9000],
    "Nias Utara": [1.3300, 97.4000],
    "Padang Lawas": [1.1400, 99.7000],
    "Padang Lawas Utara": [1.4500, 99.6700],
    "Pakpak Bharat": [2.5667, 98.2833],
    "Samosir": [2.6333, 98.7000],
    "Serdang Bedagai": [3.4333, 99.0333],
    "Simalungun": [2.9000, 99.0000],
    "Tapanuli Selatan": [1.5000, 99.2500],
    "Tapanuli Tengah": [1.9167, 98.7500],
    "Tapanuli Utara": [2.0167, 99.0000],
    "Toba": [2.3333, 99.0667], // Formerly Toba Samosir
    "Kota Binjai": [3.6000, 98.4853],
    "Kota Gunungsitoli": [1.2833, 97.6333],
    "Kota Medan": [3.5952, 98.6722],
    "Kota Padangsidimpuan": [1.3737, 99.2734],
    "Kota Pematang Siantar": [2.9583, 99.0667],
    "Kota Sibolga": [1.7375, 98.7844],
    "Kota Tanjung Balai": [2.9652, 99.7997],
    "Kota Tebing Tinggi": [3.3287, 99.1623],

    // Sumatera Barat
    "Agam": [-0.2500, 100.1600],
    "Dharmasraya": [-1.0500, 101.3667],
    "Kepulauan Mentawai": [-2.1500, 99.5000],
    "Lima Puluh Kota": [0.0333, 100.6000],
    "Padang Pariaman": [-0.6000, 100.2000],
    "Pasaman": [0.3500, 100.1333],
    "Pasaman Barat": [0.1667, 99.7833],
    "Pesisir Selatan": [-1.7500, 100.8333],
    "Sijunjung": [-0.7000, 100.9500],
    "Solok": [-0.8833, 100.6833],
    "Solok Selatan": [-1.4500, 101.2000],
    "Tanah Datar": [-0.4500, 100.5800],
    "Kota Bukittinggi": [-0.3039, 100.3743],
    "Kota Padang": [-0.9471, 100.4172],
    "Kota Padang Panjang": [-0.4683, 100.3957],
    "Kota Pariaman": [-0.6272, 100.1205],
    "Kota Payakumbuh": [-0.2244, 100.6338],
    "Kota Sawahlunto": [-0.6869, 100.7781],
    "Kota Solok": [-0.7925, 100.6556],

    // Riau
    "Bengkalis": [1.4833, 102.1000],
    "Indragiri Hilir": [-0.3333, 103.1667],
    "Indragiri Hulu": [-0.5500, 102.3100],
    "Kampar": [0.3300, 101.0300],
    "Kepulauan Meranti": [1.0000, 102.7000],
    "Kuantan Singingi": [-0.5333, 101.4500],
    "Pelalawan": [0.2000, 102.2500],
    "Rokan Hilir": [1.7500, 100.8333],
    "Rokan Hulu": [0.8833, 100.5167],
    "Siak": [0.9500, 101.9667],
    "Kota Dumai": [1.6666, 101.4500],
    "Kota Pekanbaru": [0.5071, 101.4478],

    // Jambi
    "Batang Hari": [-1.7800, 103.1800],
    "Bungo": [-1.6667, 101.9667],
    "Kerinci": [-2.1000, 101.5000],
    "Merangin": [-2.2000, 102.1167],
    "Muaro Jambi": [-1.6500, 103.7000],
    "Sarolangun": [-2.3000, 102.6500],
    "Tanjung Jabung Barat": [-1.0833, 103.1667],
    "Tanjung Jabung Timur": [-1.1167, 103.6167],
    "Tebo": [-1.4333, 102.3000],
    "Kota Jambi": [-1.6101, 103.6131],
    "Kota Sungai Penuh": [-2.0633, 101.3950],

    // Sumatera Selatan
    "Banyuasin": [-2.8800, 104.3800],
    "Empat Lawang": [-3.6500, 102.9500],
    "Lahat": [-3.7833, 103.5333],
    "Muara Enim": [-3.6500, 103.7700],
    "Musi Banyuasin": [-2.8333, 103.8167],
    "Musi Rawas": [-3.0833, 103.2000],
    "Musi Rawas Utara": [-2.5000, 103.0000],
    "Ogan Ilir": [-3.4333, 104.6333],
    "Ogan Komering Ilir": [-3.4000, 105.1000],
    "Ogan Komering Ulu": [-4.1333, 104.1667],
    "Ogan Komering Ulu Selatan": [-4.6500, 104.0000],
    "Ogan Komering Ulu Timur": [-4.0500, 104.6000],
    "Penukal Abab Lematang Ilir": [-3.2500, 103.8500],
    "Kota Lubuklinggau": [-3.2949, 102.8596],
    "Kota Pagar Alam": [-4.0157, 103.2687],
    "Kota Palembang": [-2.9761, 104.7754],
    "Kota Prabumulih": [-3.4336, 104.2323],

    // Bengkulu
    "Bengkulu Selatan": [-4.3500, 103.0333],
    "Bengkulu Tengah": [-3.7000, 102.4000],
    "Bengkulu Utara": [-3.4167, 101.9000],
    "Kaur": [-4.5833, 103.4167],
    "Kepahiang": [-3.6333, 102.5667],
    "Lebong": [-3.1833, 102.2167],
    "Mukomuko": [-2.5833, 101.3000],
    "Rejang Lebong": [-3.4500, 102.5300],
    "Seluma": [-3.9667, 102.6000],
    "Kota Bengkulu": [-3.8004, 102.2655],

    // Lampung
    "Lampung Barat": [-5.0333, 104.1833],
    "Lampung Selatan": [-5.7000, 105.6000],
    "Lampung Tengah": [-4.8667, 105.2667],
    "Lampung Timur": [-5.1000, 105.6833],
    "Lampung Utara": [-4.8167, 104.8000],
    "Mesuji": [-4.0500, 105.4000],
    "Pesawaran": [-5.4167, 105.1333],
    "Pesisir Barat": [-5.2000, 104.0000],
    "Pringsewu": [-5.3500, 104.9700],
    "Tanggamus": [-5.3833, 104.6167],
    "Tulang Bawang": [-4.4667, 105.5000],
    "Tulang Bawang Barat": [-4.5333, 105.0833],
    "Way Kanan": [-4.7000, 104.5333],
    "Kota Bandar Lampung": [-5.3971, 105.2668],
    "Kota Metro": [-5.1131, 105.3068],

    // Bangka Belitung
    "Bangka": [-1.9000, 105.8800],
    "Bangka Barat": [-1.8500, 105.4500],
    "Bangka Selatan": [-2.9667, 106.3500],
    "Bangka Tengah": [-2.4167, 106.1333],
    "Belitung": [-2.8500, 107.6500],
    "Belitung Timur": [-2.8833, 108.0333],
    "Kota Pangkal Pinang": [-2.1322, 106.1084],

    // Kepulauan Riau
    "Bintan": [1.0800, 104.4800],
    "Karimun": [0.9167, 103.4167],
    "Kepulauan Anambas": [3.1667, 106.0000],
    "Lingga": [-0.2000, 104.6167],
    "Natuna": [3.9300, 108.1900],
    "Kota Batam": [1.1301, 104.0529],
    "Kota Tanjung Pinang": [0.9165, 104.4462],

    // --- JAVA (119) ---
    // DKI Jakarta
    "Kepulauan Seribu": [-5.6000, 106.5500],
    "Kota DKI Jakarta Barat": [-6.1674, 106.7637],
    "Kota DKI Jakarta Pusat": [-6.1805, 106.8284],
    "Kota DKI Jakarta Selatan": [-6.2615, 106.8106],
    "Kota DKI Jakarta Timur": [-6.2250, 106.9004],
    "Kota DKI Jakarta Utara": [-6.1214, 106.7741],

    // Jawa Barat
    "Bandung": [-7.0200, 107.5200],
    "Bandung Barat": [-6.8400, 107.5000],
    "Bekasi": [-6.2400, 107.1000],
    "Bogor": [-6.5500, 106.7000],
    "Ciamis": [-7.3300, 108.3500],
    "Cianjur": [-6.8200, 107.1400],
    "Cirebon": [-6.7500, 108.5000],
    "Garut": [-7.2200, 107.9000],
    "Indramayu": [-6.3300, 108.3200],
    "Karawang": [-6.3000, 107.3000],
    "Kuningan": [-6.9800, 108.4800],
    "Majalengka": [-6.8400, 108.2300],
    "Pangandaran": [-7.7000, 108.6500],
    "Purwakarta": [-6.5600, 107.4500],
    "Subang": [-6.5700, 107.7600],
    "Sukabumi": [-7.0000, 106.7000],
    "Sumedang": [-6.8600, 107.9200],
    "Tasikmalaya": [-7.4500, 108.1500],
    "Kota Bandung": [-6.9175, 107.6191],
    "Kota Banjar": [-7.3746, 108.5320],
    "Kota Bekasi": [-6.2383, 106.9756],
    "Kota Bogor": [-6.5971, 106.8060],
    "Kota Cimahi": [-6.8732, 107.5422],
    "Kota Cirebon": [-6.7063, 108.5570],
    "Kota Depok": [-6.4025, 106.7942],
    "Kota Sukabumi": [-6.9164, 106.9317],
    "Kota Tasikmalaya": [-7.3274, 108.2207],

    // Jawa Tengah
    "Banjarnegara": [-7.3800, 109.6300],
    "Banyumas": [-7.4200, 109.2300],
    "Batang": [-6.9859, 109.8454],
    "Blora": [-6.9700, 111.4200],
    "Boyolali": [-7.5300, 110.6000],
    "Brebes": [-6.9500, 108.9500],
    "Cilacap": [-7.7200, 109.0000],
    "Demak": [-6.8900, 110.6400],
    "Grobogan": [-7.1300, 110.9200],
    "Jepara": [-6.5800, 110.6700],
    "Karanganyar": [-7.6000, 110.9500],
    "Kebumen": [-7.6700, 109.6500],
    "Kendal": [-7.0200, 110.2000],
    "Klaten": [-7.7000, 110.6000],
    "Kudus": [-6.8100, 110.8400],
    "Magelang": [-7.4300, 110.1500],
    "Pati": [-6.7500, 111.0400],
    "Pekalongan": [-7.0400, 109.6200],
    "Pemalang": [-6.8900, 109.3800],
    "Purbalingga": [-7.3000, 109.3600],
    "Purworejo": [-7.7200, 110.0000],
    "Rembang": [-6.7100, 111.3400],
    "Semarang": [-7.1300, 110.4500],
    "Sragen": [-7.4200, 111.0200],
    "Sukoharjo": [-7.6800, 110.8300],
    "Tegal": [-6.9800, 109.1400],
    "Temanggung": [-7.3200, 110.1700],
    "Wonogiri": [-7.9200, 110.9300],
    "Wonosobo": [-7.3700, 109.9000],
    "Kota Magelang": [-7.4706, 110.2178],
    "Kota Pekalongan": [-6.8898, 109.6746],
    "Kota Salatiga": [-7.3305, 110.5084],
    "Kota Semarang": [-6.9667, 110.4167],
    "Kota Surakarta": [-7.5755, 110.8243],
    "Kota Tegal": [-6.8694, 109.1402],

    // DI Yogyakarta
    "Bantul": [-7.8931, 110.3323],
    "Gunung Kidul": [-7.9600, 110.6000],
    "Kulon Progo": [-7.8500, 110.1500],
    "Sleman": [-7.7000, 110.3500],
    "Kota Yogyakarta": [-7.7956, 110.3695],

    // Jawa Timur
    "Bangkalan": [-7.0300, 112.7400],
    "Banyuwangi": [-8.2100, 114.3600],
    "Blitar": [-8.1300, 112.2500],
    "Bojonegoro": [-7.1500, 111.8800],
    "Bondowoso": [-7.9100, 113.8200],
    "Gresik": [-7.1600, 112.6500],
    "Jember": [-8.1700, 113.7000],
    "Jombang": [-7.5500, 112.2300],
    "Kediri": [-7.8300, 112.1500],
    "Lamongan": [-7.1200, 112.4100],
    "Lumajang": [-8.1300, 113.2200],
    "Madiun": [-7.5700, 111.6500],
    "Magetan": [-7.6500, 111.3300],
    "Malang": [-8.1600, 112.6100],
    "Mojokerto": [-7.5500, 112.5000],
    "Nganjuk": [-7.6000, 111.9000],
    "Ngawi": [-7.4000, 111.4400],
    "Pacitan": [-8.1500, 111.1500],
    "Pamekasan": [-7.1300, 113.4800],
    "Pasuruan": [-7.7500, 112.8300],
    "Ponorogo": [-7.8600, 111.4600],
    "Probolinggo": [-7.8700, 113.3100],
    "Sampang": [-7.1800, 113.2500],
    "Sidoarjo": [-7.4400, 112.7100],
    "Situbondo": [-7.7000, 114.0000],
    "Sumenep": [-7.0100, 113.8600],
    "Trenggalek": [-8.1700, 111.6200],
    "Tuban": [-6.9000, 112.0500],
    "Tulungagung": [-8.0700, 111.9000],
    "Kota Batu": [-7.8671, 112.5239],
    "Kota Blitar": [-8.0983, 112.1681],
    "Kota Kediri": [-7.8480, 112.0178],
    "Kota Madiun": [-7.6298, 111.5239],
    "Kota Malang": [-7.9666, 112.6326],
    "Kota Mojokerto": [-7.4726, 112.4338],
    "Kota Pasuruan": [-7.6453, 112.9075],
    "Kota Probolinggo": [-7.7543, 113.2159],
    "Kota Surabaya": [-7.2575, 112.7521],

    // Banten
    "Lebak": [-6.5700, 106.2500],
    "Pandeglang": [-6.3000, 106.1000],
    "Serang": [-6.0800, 106.0500],
    "Tangerang": [-6.1800, 106.6300],
    "Kota Cilegon": [-6.0174, 106.0538],
    "Kota Serang": [-6.1200, 106.1503],
    "Kota Tangerang": [-6.1731, 106.6300],
    "Kota Tangerang Selatan": [-6.2886, 106.7179],

    // --- NUSA TENGGARA (41) ---
    // Bali
    "Badung": [-8.5500, 115.1800],
    "Bangli": [-8.3000, 115.3500],
    "Buleleng": [-8.1200, 115.0900],
    "Gianyar": [-8.4800, 115.3000],
    "Jembrana": [-8.3000, 114.6500],
    "Karang Asem": [-8.4000, 115.5100],
    "Klungkung": [-8.5300, 115.4000],
    "Tabanan": [-8.4800, 115.1000],
    "Kota Denpasar": [-8.6705, 115.2126],

    // NTB
    "Bima": [-8.5500, 118.7000],
    "Dompu": [-8.5300, 118.4600],
    "Lombok Barat": [-8.6800, 116.1500],
    "Lombok Tengah": [-8.7100, 116.3000],
    "Lombok Timur": [-8.6500, 116.5300],
    "Lombok Utara": [-8.3500, 116.2000],
    "Sumbawa": [-8.5000, 117.4200],
    "Sumbawa Barat": [-8.7500, 116.9200],
    "Kota Bima": [-8.4550, 118.7278],
    "Kota Mataram": [-8.5833, 116.1167],

    // NTT
    "Alor": [-8.2500, 124.7000],
    "Belu": [-9.1100, 124.8900],
    "Ende": [-8.7500, 121.6500],
    "Flores Timur": [-8.2500, 122.9700],
    "Kupang": [-10.0500, 123.8500],
    "Lembata": [-8.4000, 123.5000],
    "Malaka": [-9.5600, 124.9000],
    "Manggarai": [-8.6000, 120.4500],
    "Manggarai Barat": [-8.6500, 120.0300],
    "Manggarai Timur": [-8.6300, 120.6500],
    "Nagekeo": [-8.7000, 121.2500],
    "Ngada": [-8.7500, 121.0000],
    "Rote Ndao": [-10.7300, 123.1000],
    "Sabu Raijua": [-10.5000, 121.8500],
    "Sikka": [-8.6200, 122.3500],
    "Sumba Barat": [-9.6000, 119.3800],
    "Sumba Barat Daya": [-9.5500, 119.1000],
    "Sumba Tengah": [-9.6300, 119.6200],
    "Sumba Timur": [-9.6500, 120.2600],
    "Timor Tengah Selatan": [-9.8500, 124.3000],
    "Timor Tengah Utara": [-9.3000, 124.5000],
    "Kota Kupang": [-10.1772, 123.6070],

    // --- KALIMANTAN (56) ---
    // Kalimantan Barat
    "Bengkayang": [0.8300, 109.5000],
    "Kapuas Hulu": [0.8500, 112.7600],
    "Kayong Utara": [-1.1600, 110.1600],
    "Ketapang": [-1.5800, 110.5000],
    "Kubu Raya": [-0.3000, 109.5000],
    "Landak": [0.4300, 109.7500],
    "Melawi": [-0.6300, 111.7000],
    "Mempawah": [0.4300, 109.2000],
    "Sambas": [1.4000, 109.3000],
    "Sanggau": [0.1200, 110.5800],
    "Sekadau": [0.1000, 111.0000],
    "Sintang": [0.0800, 111.5000],
    "Kota Pontianak": [-0.0263, 109.3425],
    "Kota Singkawang": [0.9129, 108.9860],

    // Kalimantan Tengah
    "Barito Selatan": [-1.8300, 114.8300],
    "Barito Timur": [-1.9000, 115.1500],
    "Barito Utara": [-0.9000, 115.1000],
    "Gunung Mas": [-1.1600, 113.5000],
    "Kapuas": [-3.0090, 114.3949],
    "Katingan": [-1.9000, 113.4000],
    "Kotawaringin Barat": [-2.4000, 111.7500],
    "Kotawaringin Timur": [-2.5300, 112.9600],
    "Lamandau": [-1.8300, 111.2800],
    "Murung Raya": [-0.3000, 114.2600],
    "Pulang Pisau": [-2.8000, 114.2500],
    "Seruyan": [-2.3300, 112.2500],
    "Sukamara": [-2.6300, 111.2300],
    "Kota Palangka Raya": [-2.2104, 113.9163],

    // Kalimantan Selatan
    "Balangan": [-2.3300, 115.6300],
    "Banjar": [-3.3800, 115.0800],
    "Barito Kuala": [-3.0500, 114.6000],
    "Hulu Sungai Selatan": [-2.7000, 115.1300],
    "Hulu Sungai Tengah": [-2.6000, 115.4200],
    "Hulu Sungai Utara": [-2.4300, 115.1700],
    "Kotabaru": [-3.2300, 116.2200],
    "Tabalong": [-1.9000, 115.5000],
    "Tanah Bumbu": [-3.4500, 115.6500],
    "Tanah Laut": [-3.8000, 114.7700],
    "Tapin": [-2.9100, 115.0300],
    "Kota Banjarbaru": [-3.4404, 114.8306],
    "Kota Banjarmasin": [-3.3186, 114.5944],

    // Kalimantan Timur
    "Berau": [1.8800, 117.4300],
    "Kutai Barat": [-0.6000, 115.5300],
    "Kutai Kartanegara": [-0.4400, 116.9800],
    "Kutai Timur": [0.9300, 117.8300],
    "Mahakam Ulu": [0.6000, 115.0000],
    "Paser": [-1.9300, 116.0300],
    "Penajam Paser Utara": [-1.2500, 116.6300],
    "Kota Balikpapan": [-1.2379, 116.8529],
    "Kota Bontang": [0.1333, 117.5000],
    "Kota Samarinda": [-0.5021, 117.1536],

    // Kalimantan Utara
    "Bulungan": [2.9000, 117.1300],
    "Malinau": [3.2000, 116.0000],
    "Nunukan": [4.1000, 116.8000],
    "Tana Tidung": [3.5500, 117.2500],
    "Kota Tarakan": [3.3000, 117.6333],

    // --- SULAWESI (81) ---
    // Sulawesi Utara
    "Bolaang Mongondow": [0.7000, 124.0000],
    "Bolaang Mongondow Selatan": [0.3500, 123.8000],
    "Bolaang Mongondow Timur": [0.7500, 124.5000],
    "Bolaang Mongondow Utara": [0.8800, 123.3300],
    "Kepulauan Sangihe": [3.5000, 125.5000],
    "Kepulauan Siau Tagulandang Biaro": [2.7500, 125.4000],
    "Kepulauan Talaud": [4.3300, 126.8300],
    "Minahasa": [1.1300, 124.9000],
    "Minahasa Selatan": [1.0000, 124.6000],
    "Minahasa Tenggara": [1.0300, 124.7800],
    "Minahasa Utara": [1.6500, 124.9600],
    "Kota Bitung": [1.4404, 125.1217],
    "Kota Kotamobagu": [0.7380, 124.3166],
    "Kota Manado": [1.4748, 124.8428],
    "Kota Tomohon": [1.3241, 124.8393],

    // Sulawesi Tengah
    "Banggai": [-1.3000, 122.5000],
    "Banggai Kepulauan": [-1.4500, 123.2500],
    "Banggai Laut": [-1.6000, 123.5000],
    "Buol": [1.0000, 121.3000],
    "Donggala": [-0.4000, 119.8000],
    "Morowali": [-2.5000, 121.8000],
    "Morowali Utara": [-1.9000, 121.3000],
    "Parigi Moutong": [0.4000, 120.5000],
    "Poso": [-1.4000, 120.7500],
    "Sigi": [-1.3800, 119.9600],
    "Tojo Una-Una": [-1.1500, 121.6000],
    "Tolitoli": [1.0300, 120.8100],
    "Kota Palu": [-0.9003, 119.8310],

    // Sulawesi Selatan
    "Bantaeng": [-5.5500, 119.9500],
    "Barru": [-4.4100, 119.6800],
    "Bone": [-4.5300, 120.3300],
    "Bulukumba": [-5.5500, 120.2000],
    "Enrekang": [-3.5600, 119.7700],
    "Gowa": [-5.2000, 119.4500],
    "Jeneponto": [-5.6300, 119.7300],
    "Kepulauan Selayar": [-6.1000, 120.4500],
    "Luwu": [-3.3000, 120.3000],
    "Luwu Timur": [-2.5800, 121.1700],
    "Luwu Utara": [-2.3000, 120.2000],
    "Maros": [-5.0000, 119.5700],
    "Pinrang": [-3.7800, 119.6500],
    "Sidenreng Rappang": [-3.8600, 119.9000],
    "Sinjai": [-5.2000, 120.1500],
    "Soppeng": [-4.3500, 119.8800],
    "Takalar": [-5.4500, 119.5500],
    "Tana Toraja": [-3.1000, 119.7500],
    "Toraja Utara": [-2.9000, 119.8500],
    "Wajo": [-4.1300, 120.0300],
    "Kota Makassar": [-5.1477, 119.4327],
    "Kota Palopo": [-3.0093, 120.1983],
    "Kota Parepare": [-4.0125, 119.6231],

    // Sulawesi Tenggara
    "Bombana": [-4.7000, 121.8200],
    "Buton": [-5.2500, 122.9000],
    "Buton Selatan": [-5.7000, 122.6500],
    "Buton Tengah": [-5.3500, 122.3800],
    "Buton Utara": [-4.7000, 123.0500],
    "Kolaka": [-4.0500, 121.6000],
    "Kolaka Timur": [-3.9000, 121.8000],
    "Kolaka Utara": [-3.3300, 121.0500],
    "Konawe": [-3.8500, 122.0500],
    "Konawe Kepulauan": [-4.1000, 123.1000],
    "Konawe Selatan": [-4.1800, 122.4200],
    "Konawe Utara": [-3.4200, 122.0000],
    "Muna": [-4.9000, 122.6000],
    "Muna Barat": [-4.8000, 122.4500],
    "Wakatobi": [-5.3200, 123.5900],
    "Kota Baubau": [-5.4596, 122.6076],
    "Kota Kendari": [-3.9985, 122.5126],

    // Gorontalo
    "Boalemo": [0.6500, 122.3300],
    "Bone Bolango": [0.5500, 123.2000],
    "Gorontalo": [0.6800, 122.8000],
    "Gorontalo Utara": [0.8800, 122.8000],
    "Pohuwato": [0.7000, 121.8000],
    "Kota Gorontalo": [0.5405, 123.0595],

    // Sulawesi Barat
    "Majene": [-3.5400, 118.9700],
    "Mamasa": [-2.9300, 119.3700],
    "Mamuju": [-2.6700, 118.8800],
    "Mamuju Tengah": [-2.1000, 119.3700],
    "Pasangkayu": [-1.6000, 119.4300], // Formerly Mamuju Utara
    "Polewali Mandar": [-3.4200, 119.3300],

    // --- MALUKU & PAPUA (63) ---
    // Maluku
    "Buru": [-3.3000, 126.7000],
    "Buru Selatan": [-3.7000, 126.7000],
    "Kepulauan Aru": [-6.0000, 134.3000],
    "Kepulauan Tanimbar": [-7.5000, 131.5000], // Formerly Maluku Tenggara Barat
    "Maluku Barat Daya": [-8.0000, 128.0000],
    "Maluku Tengah": [-3.2900, 128.9600],
    "Maluku Tenggara": [-5.7500, 132.7300],
    "Seram Bagian Barat": [-3.1000, 128.3000],
    "Seram Bagian Timur": [-3.5000, 130.5000],
    "Kota Ambon": [-3.6954, 128.1814],
    "Kota Tual": [-5.6321, 132.7487],

    // Maluku Utara
    "Halmahera Barat": [1.0500, 127.5000],
    "Halmahera Selatan": [-0.6000, 127.5000],
    "Halmahera Tengah": [0.4800, 127.9500],
    "Halmahera Timur": [1.3000, 128.3000],
    "Halmahera Utara": [1.3000, 127.9000],
    "Kepulauan Sula": [-2.0000, 126.0000],
    "Pulau Morotai": [2.3300, 128.5000],
    "Pulau Taliabu": [-1.8000, 124.6000],
    "Kota Ternate": [0.7906, 127.3842],
    "Kota Tidore Kepulauan": [0.6925, 127.4264],

    // Papua (Includes newer provinces: Papua Selatan, Papua Pegunungan, etc.)
    "Asmat": [-5.5000, 138.5000],
    "Biak Numfor": [-1.0000, 136.0000],
    "Boven Digoel": [-6.0000, 140.4000],
    "Deiyai": [-4.0500, 136.2000],
    "Dogiyai": [-4.0300, 135.9500],
    "Intan Jaya": [-3.6000, 137.0000],
    "Jayapura": [-2.5000, 140.5000],
    "Jayawijaya": [-4.0800, 138.9500],
    "Keerom": [-3.2000, 140.6000],
    "Kepulauan Yapen": [-1.7500, 136.2000],
    "Lanny Jaya": [-3.9000, 138.4000],
    "Mamberamo Raya": [-2.5000, 137.9000],
    "Mamberamo Tengah": [-3.7000, 139.1000],
    "Mappi": [-6.5000, 139.6000],
    "Merauke": [-8.4800, 140.3900],
    "Mimika": [-4.5400, 136.8000],
    "Nabire": [-3.3600, 135.4900],
    "Nduga": [-4.4000, 138.2000],
    "Paniai": [-3.9000, 136.6000],
    "Pegunungan Bintang": [-4.5000, 140.5000],
    "Puncak": [-3.6500, 137.6000],
    "Puncak Jaya": [-3.8000, 137.8000],
    "Sarmi": [-2.2000, 139.3000],
    "Supiori": [-0.7500, 135.6000],
    "Tolikara": [-3.5500, 138.6000],
    "Waropen": [-2.7000, 136.7000],
    "Yahukimo": [-4.5000, 139.5000],
    "Yalimo": [-3.8000, 139.4000],
    "Kota Jayapura": [-2.5337, 140.7181],

    // Papua Barat (Includes Papua Barat Daya)
    "Fakfak": [-2.9300, 132.3000],
    "Kaimana": [-3.6600, 133.7500],
    "Manokwari": [-0.8600, 134.0800],
    "Manokwari Selatan": [-1.3000, 134.1500],
    "Maybrat": [-1.2000, 132.5000],
    "Pegunungan Arfak": [-1.1000, 133.9000],
    "Raja Ampat": [-0.5000, 130.5000],
    "Sorong": [-0.9500, 131.5000],
    "Sorong Selatan": [-1.5000, 132.0000],
    "Tambrauw": [-0.6000, 132.6000],
    "Teluk Bintuni": [-2.1300, 133.5000],
    "Teluk Wondama": [-2.7000, 134.5000],
    "Kota Sorong": [-0.8761, 131.2558]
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