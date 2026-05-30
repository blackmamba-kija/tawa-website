export interface PrivateZoo {
  id: number;
  name: string;
  location: string;
  contact: string;
}

export interface ZooZone {
  zoneName: string;
  zoos: PrivateZoo[];
}

export const privateZoosData: ZooZone[] = [
  {
    zoneName: "KANDA MAALUM YA MASHARIKI",
    zoos: [
      { id: 1, name: "Highland Estate Ltd", location: "Ubena Zomozi - Pwani", contact: "652879236" },
      { id: 2, name: "Mikumi Snake Park", location: "Mikumi Morogoro", contact: "714251429" },
      { id: 3, name: "Bahari Zoo", location: "Tegeta Dsm", contact: "754542921" },
      { id: 4, name: "Kaole Snake Park & Leisure", location: "Shaurimoyo - Bagamoyo", contact: "767266567" },
      { id: 5, name: "Kiromo Wildlife Kingdom", location: "Kiromo - Bagamoyo", contact: "754755079" },
      { id: 7, name: "Ruvu JKT Company Ltd", location: "Pwani", contact: "655499696" },
      { id: 8, name: "Klebland (AHMED M. SALMIN)", location: "Dar es Salaam", contact: "715307778" },
      { id: 9, name: "Coral Shipping Tanzania Ltd", location: "Dar es Salaam", contact: "785636356" },
      { id: 10, name: "Mbweni JKT Ltd", location: "Dar es Salaam", contact: "759690631" },
      { id: 11, name: "Mtomawe", location: "Morogoro", contact: "766477547" },
      { id: 12, name: "Karimjee Value Chain Ltd", location: "Nyerere Road Dar es Salaam", contact: "654507360" },
      { id: 13, name: "PK Farm", location: "Kunduchi Dar es Salaam", contact: "" },
      { id: 14, name: "Shyma zoo", location: "Madege - Kigamboni", contact: "" },
    ]
  },
  {
    zoneName: "KANDA YA KUSINI MASHARIKI",
    zoos: [
      { id: 15, name: "Lugari Min Zoological Garden", location: "Mbinga Masasi", contact: "784484222" },
      { id: 17, name: "Fanjove Zoo Farm", location: "Kilwa - Lindi", contact: "754484416" },
    ]
  },
  {
    zoneName: "KANDA ZA NYANDA YA JUU KUSINI",
    zoos: [
      { id: 18, name: "Mkwawa Magic Site", location: "Iringa", contact: "754723854" },
      { id: 19, name: "Iziwa", location: "Mbeya", contact: "767266134" },
    ]
  },
  {
    zoneName: "KANDA YA KATI",
    zoos: [
      { id: 20, name: "Chamwino Zoo", location: "Chamwino Dodoma", contact: "" },
      { id: 21, name: "Malaika Village Zoo", location: "Dodoma", contact: "753438498" },
    ]
  },
  {
    zoneName: "KANDA YA ZIWA",
    zoos: [
      { id: 22, name: "Kassa Zoological Garden", location: "Isangijo Mwanza", contact: "754443755" },
      { id: 23, name: "Wag Hill Lodge", location: "Luchele Mwanza", contact: "787192211" },
      { id: 24, name: "Savannah Plains International School", location: "Wiligwamabu Shinyanga", contact: "767659276" },
      { id: 25, name: "Nyamahanga Green Park", location: "Nyamahanga, Biharamulo", contact: "784304856" },
      { id: 26, name: "Jambo Food Products Ltd", location: "Shinyanga", contact: "785710344" },
    ]
  },
  {
    zoneName: "KANDA YA KASKAZINI",
    zoos: [
      { id: 27, name: "Nyamazela Trading Company", location: "Duka Bovu Meserani Arusha", contact: "767766677" },
      { id: 28, name: "Delina General Enterprises Ltd", location: "Mlangarini Arusha", contact: "716006001" },
      { id: 29, name: "Ruhudji Company Ltd", location: "Ngaramtoni ya Chin Arusha", contact: "" },
      { id: 30, name: "Kilimanjaro golf Development Ltd", location: "USA River Arusha", contact: "742013499" },
      { id: 31, name: "Serval Wildlife Limited", location: "Sanya Juu Siha", contact: "718161943" },
      { id: 32, name: "NandN Holdings Ltd", location: "Kipok Village - Arusha", contact: "624298086" },
      { id: 33, name: "Morning Sight Investment", location: "Maji ya Chai - Arusha", contact: "652589800" },
      { id: 34, name: "Under the shades", location: "Burka - Arusha", contact: "" },
      { id: 36, name: "Kigelia Africana", location: "Mawalla Road - Arusha", contact: "" },
      { id: 37, name: "Pro Agro Global Limited", location: "Kiserian - Arusha", contact: "782906985" },
      { id: 38, name: "GGM Wildlife Zoo", location: "Karatu, Arusha", contact: "" },
    ]
  },
  {
    zoneName: "KANDA YA MAGHARIBI",
    zoos: [
      { id: 39, name: "Merzak Wildlife Zoo", location: "Itaga - Tabora", contact: "783796642" },
    ]
  }
];
