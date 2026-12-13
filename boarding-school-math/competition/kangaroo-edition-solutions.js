// Supplemental public worked-solution references. Pages are physical PDF pages.
const SOURCE_DOCS = Object.freeze({
  "france-midi-2019-worked": {
    "url": "https://www.mathkang.org/concours/midi2019s.html",
    "language": "fr"
  },
  "mawhiba-2021-g78-worked": {
    "url": "https://www.kangarooksa.org/media/taxdwoks/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-7-8-2021.pdf",
    "language": "ar"
  },
  "austria-junior-2019-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/2019_Junior_Loesungen.pdf",
    "language": "de"
  },
  "austria-student-2019-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/2019_Student_Loesungen.pdf",
    "language": "de"
  },
  "croatia-B-2019-solutions.pdf": {
    "url": "https://old.matematika.hr/files/3115/5600/1023/LEKT_-_MATEMATICKI_KLOKAN_B_2019_rjesenja.pdf",
    "language": "hr"
  },
  "croatia-C-2019-solutions.pdf": {
    "url": "https://old.matematika.hr/files/8315/5600/1068/LEKT_-_MATEMATICKI_KLOKAN_C_2019_rjesenja.pdf",
    "language": "hr"
  },
  "croatia-E-2019-solutions.pdf": {
    "url": "https://old.matematika.hr/files/1915/5600/0974/LEKT_-_MATEMATICKI_KLOKAN_E_RJESENJA_2019.pdf",
    "language": "hr"
  },
  "croatia-J-2019-solutions.pdf": {
    "url": "https://old.matematika.hr/files/6615/5600/1126/LEKT_-_MATEMATICKI_KLOKAN_J_2019_rjesenja.pdf",
    "language": "hr"
  },
  "croatia-S-2019-solutions.pdf": {
    "url": "https://old.matematika.hr/files/8215/5600/1181/LEKT_-_MATEMATICKI_KLOKAN_S_2019_rjesenja.pdf",
    "language": "hr"
  },
  "finland-benjamin-2019-solutions.pdf": {
    "url": "https://www.mayk.fi/wp-content/uploads/2019/04/Benjamin-2019-ratkaisut-valmis.pdf",
    "language": "fi"
  },
  "finland-student-2019-solutions.pdf": {
    "url": "https://www.mayk.fi/wp-content/uploads/2019/04/Student-2019-ratkaisut.pdf",
    "language": "fi"
  },
  "france-b4-2019-solutions.pdf": {
    "url": "https://www.mathkang.org/pdf/kangourou2019b4corr.pdf",
    "language": "fr"
  },
  "france-c4-2019-solutions.pdf": {
    "url": "https://www.mathkang.org/pdf/kangourou2019c4corr.pdf",
    "language": "fr"
  },
  "france-e4-2019-solutions.pdf": {
    "url": "https://www.mathkang.org/pdf/kangourou2019e4corr.pdf",
    "language": "fr"
  },
  "france-j5-2019-solutions.pdf": {
    "url": "https://www.mathkang.org/pdf/kangourou2019j5corr.pdf",
    "language": "fr"
  },
  "norway-benjamin-2019-solutions.pdf": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Benjamin%202019%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "norway-cadet-2019-solutions.pdf": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Cadet%202019%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "norway-ecolier-2019-solutions.pdf": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Ecolier%202019%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "ukmt-grey-2019-solutions.pdf": {
    "url": "https://ukmt.org.uk/wp-content/uploads/2023/08/grey-2019-s.pdf",
    "language": "en"
  },
  "ukmt-pink-2019-solutions.pdf": {
    "url": "https://ukmt.org.uk/wp-content/uploads/2023/08/pink-2019-s.pdf",
    "language": "en"
  },
  "lithuania-kadetas-2019-worked": {
    "url": "https://kengura.lt/uzduotys/2019/spC.pdf",
    "language": "lt"
  },
  "austria-benjamin-2025-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/2025_Benjamin_Loesungen.pdf",
    "language": "de"
  },
  "austria-junior-2025-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/2025_Junior_Loesungen.pdf",
    "language": "de"
  },
  "austria-kadett-2025-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/2025_Kadett_Loesungen.pdf",
    "language": "de"
  },
  "austria-student-2025-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/2025_Student_Loesungen.pdf",
    "language": "de"
  },
  "croatia-B-2025-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2025/04/LEKT-KLOKAN-B-2025-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-C-2025-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2025/04/LEKT-KLOKAN-C-2025-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-E-2025-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2025/04/LEKT-KLOKAN-E-2025-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-J-2025-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2025/04/LEKT-KLOKAN-J-2025-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-S-2025-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2025/04/LEKT-KLOKAN-S-2025-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-C-2020": {
    "url": "https://old.matematika.hr/files/9916/0286/2129/MATEMATICKI_KLOKAN_C_2020_-_rjesenja.pdf",
    "language": "hr"
  },
  "croatia-S-2022": {
    "url": "https://matematika.hr/wp-content/uploads/2026/03/MATEMATICKI-KLOKAN-S-2022-rjesenja.pdf",
    "language": "hr"
  },
  "ukmt-grey-2024-solutions.pdf": {
    "url": "https://ukmt.org.uk/wp-content/uploads/2024/04/Grey-Kangaroo-2024-Solutions.pdf",
    "language": "en"
  },
  "croatia-S-2024": {
    "url": "https://matematika.hr/wp-content/uploads/2024/04/MATEMATICKI-KLOKAN-S-2024-rjesenja.pdf",
    "language": "hr"
  },
  "norway-cadet-2023": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Cadet%202023%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "ukmt-pink-2023": {
    "url": "https://ukmt.org.uk/wp-content/uploads/2023/08/Pink_Kangaroo_2023_Solutions-1.pdf",
    "language": "en"
  },
  "cyprus-2022-11-12": {
    "url": "https://www.kangarooksa.org/media/p0hi0zg3/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%8811-12-2022.pdf",
    "language": "ar"
  },
  "cyprus-2022-7-8": {
    "url": "https://www.kangarooksa.org/media/5p0bukq4/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-7-8-2022.pdf",
    "language": "ar"
  },
  "croatia-E-2023": {
    "url": "https://matematika.hr/wp-content/uploads/2026/03/MATEMATICKI-KLOKAN-E-2023-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-B-2023": {
    "url": "https://matematika.hr/wp-content/uploads/2026/03/MATEMATICKI-KLOKAN-B-2023-rjesenja.pdf",
    "language": "hr"
  },
  "norway-benjamin-2023": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Benajmin%202023%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "mawhiba-2023-3-4": {
    "url": "https://www.kangarooksa.org/media/ernhrays/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-3-4-2023.pdf",
    "language": "ar"
  },
  "mawhiba-2023-5-6": {
    "url": "https://www.kangarooksa.org/media/jrlfag5l/_%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-5-6-2023.pdf",
    "language": "ar"
  },
  "mawhiba-2023-11-12": {
    "url": "https://www.kangarooksa.org/media/exkfdhdg/_%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-11-12-2023.pdf",
    "language": "ar"
  },
  "cyprus-2024-3-4": {
    "url": "https://www.kangarooksa.org/media/ihub13fz/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-3-4-2024.pdf",
    "language": "ar"
  },
  "cyprus-2024-5-6": {
    "url": "https://www.kangarooksa.org/media/cenbqs3d/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-5-6-2024.pdf",
    "language": "ar"
  },
  "cyprus-2024-7-8": {
    "url": "https://www.kangarooksa.org/media/rtupjdqe/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-7-8-2024.pdf",
    "language": "ar"
  },
  "cyprus-2024-9-10": {
    "url": "https://www.kangarooksa.org/media/smohmbru/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-9-10-2024.pdf",
    "language": "ar"
  },
  "cyprus-2024-11-12": {
    "url": "https://www.kangarooksa.org/media/etlhtmpe/_%D8%A7%D9%84%D8%AD%D9%84%D9%88%D9%84-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%83%D8%A7%D9%86%D8%AC%D8%A7%D8%B1%D9%88-11-12-2024.pdf",
    "language": "ar"
  },
  "dutch-wizbrain-2025-solutions.pdf": {
    "url": "https://www.w4kangoeroe.nl/kangoeroe/application/files/3717/4531/4133/Uitwerkingen_wizBRAIN_2025.pdf",
    "language": "nl"
  },
  "dutch-wizexpert-2025-solutions.pdf": {
    "url": "https://www.w4kangoeroe.nl/kangoeroe/application/files/4317/4531/4133/Uitwerkingen_wizEXPERT_2025.pdf",
    "language": "nl"
  },
  "dutch-wizsmart-2025-solutions.pdf": {
    "url": "https://www.w4kangoeroe.nl/kangoeroe/application/files/4017/4531/4134/Uitwerkingen_wizSMART_2025.pdf",
    "language": "nl"
  },
  "russia-2025-solutions.pdf": {
    "url": "https://drschool.ru/wp-content/uploads/2025/08/2024-2025_Kenguru_razbor.pdf",
    "language": "ru"
  },
  "croatia-E-2026-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-E-2026-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-B-2026-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-B-2026-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-C-2026-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-C-2026-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-J-2026-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-J-2026-rjesenja.pdf",
    "language": "hr"
  },
  "croatia-S-2026-solutions.pdf": {
    "url": "https://matematika.hr/wp-content/uploads/2026/04/LEKT-KLOKAN-S-2026-rjesenja.pdf",
    "language": "hr"
  },
  "austria-ecolier-2026-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/L%C3%B6sungen_Ecolier_2026.pdf",
    "language": "de"
  },
  "austria-benjamin-2026-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/L%C3%B6sungen_Benjamin_2026.pdf",
    "language": "de"
  },
  "austria-kadett-2026-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/L%C3%B6sungen_Kadett_2026.pdf",
    "language": "de"
  },
  "austria-junior-2026-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/L%C3%B6sungen_Junior_2026.pdf",
    "language": "de"
  },
  "austria-student-2026-solutions.pdf": {
    "url": "https://www.kaenguru.at/files/problems/L%C3%B6sungen_Student_2026.pdf",
    "language": "de"
  },
  "norway-benjamin-2026-solutions.pdf": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Kenguru2026/Benjamin%202026%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "norway-cadet-2026-solutions.pdf": {
    "url": "https://www.matematikksenteret.no/sites/default/files/attachments/Kenguru/Kenguru2026/Cadet%202026%20l%C3%B8sninger.pdf",
    "language": "no"
  },
  "dutch-wizbrain-2026-solutions.pdf": {
    "url": "https://www.w4kangoeroe.nl/kangoeroe/application/files/7417/7675/5769/Uitwerkingen_wizBRAIN_2026.pdf",
    "language": "nl"
  },
  "dutch-wizprof-2026-solutions.pdf": {
    "url": "https://www.w4kangoeroe.nl/kangoeroe/application/files/7717/7675/5770/Uitwerkingen_wizPROF_2026.pdf",
    "language": "nl"
  },
  "dutch-wizexpert-2026-solutions.pdf": {
    "url": "https://www.w4kangoeroe.nl/kangoeroe/application/files/2317/7675/5769/Uitwerkingen_wizEXPERT_2026.pdf",
    "language": "nl"
  },
  "ukmt-primary-2026-solutions.pdf": {
    "url": "https://ukmt.org.uk/wp-content/uploads/2026/04/Primary_Kangaroo_Solutions_2026.pdf",
    "language": "en"
  },
  "ukmt-pink-2026-solutions.pdf": {
    "url": "https://ukmt.org.uk/wp-content/uploads/2026/04/Pink_Kangaroo_Solutions_2026-1-1.pdf",
    "language": "en"
  },
  "us-g56-q29": {
    "url": "https://mathkangaroo.org/mks/engaging-problems-and-enjoyable-solutions/",
    "language": "en"
  },
  "montenegro-junior-2019-worked": {
    "url": "https://img1.wsimg.com/blobby/go/2569f01c-cd14-4ae3-9297-418400b5364c/downloads/KENGUR%20zbirka%20zadataka%20JUNIOR_2017_2019_online.pdf?ver=1684226827843",
    "language": "cnr"
  },
  "sweden-benjamin-2024-worked": {
    "url": "https://ncm.gu.se/media/namnaren/kanguru/2024/problem_facit/K2024_benjamin_facit.pdf",
    "language": "sv"
  }
});

const EDITION_BOOKS = Object.freeze({
  "2019": {
    "3-4": {
      "examSha256": "79d85171c1c0ebf6fd50a933c9df734090f9aa28cb423887a236657af3452696",
      "questions": [
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 1,
          "choicesReordered": true
        },
        { "source": "france-e4-2019-solutions.pdf", "page": 2, "editionNote": "fourCakeCuts" },
        {
          "source": "norway-ecolier-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "france-e4-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 2,
          "choicesReordered": true
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 3
        },
        null,
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 6
        },
        { "source": "france-midi-2019-worked", "page": null },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-E-2019-solutions.pdf",
          "page": 7
        }
      ]
    },
    "5-6": {
      "examSha256": "6912a2eb3b1439b80c75e115724fbd37123c5eb909e042a4a43a91b1ddd03972",
      "questions": [
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "france-b4-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 5,
          "choicesReordered": true
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "france-b4-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "france-b4-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "norway-benjamin-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 8
        },
        {
          "source": "finland-benjamin-2019-solutions.pdf",
          "page": 14
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 9
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 9
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 10
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 10
        },
        {
          "source": "croatia-B-2019-solutions.pdf",
          "page": 11
        }
      ]
    },
    "7-8": {
      "examSha256": "8a2fb69fa5c4ba6cc8ad2331578cf351e1aeab9de90df71f5f4ed95244928e7a",
      "questions": [
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "france-c4-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 1
        },
        null,
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 1
        },
        null,
        {
          "source": "norway-cadet-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "norway-cadet-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "lithuania-kadetas-2019-worked",
          "page": 13
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "ukmt-grey-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "montenegro-junior-2019-worked",
          "page": 72,
          "choiceLabelsDiffer": true
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "norway-cadet-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "ukmt-grey-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-C-2019-solutions.pdf",
          "page": 8
        }
      ]
    },
    "9-10": {
      "examSha256": "05b1c423ce18476f17ba9a17cc35f8d8c0c674d28daf456cb0699cb146014576",
      "questions": [
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "ukmt-pink-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-junior-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "ukmt-pink-2019-solutions.pdf",
          "page": 2
        },
        { "source": "france-j5-2019-solutions.pdf", "page": 2, "editionNote": "printedDenominator" },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 3
        },
        null,
        null,
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 5
        },
        { "source": "mawhiba-2021-g78-worked", "page": 24, "editionNote": "mawhiba2021Choices" },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "france-j5-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "finland-student-2019-solutions.pdf",
          "page": 21
        },
        {
          "source": "croatia-J-2019-solutions.pdf",
          "page": 7
        }
      ]
    },
    "11-12": {
      "examSha256": "5c73178e4405b7f94f11c86fcbbc2d2647800ee804b24f69a52886b7616a2589",
      "questions": [
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 2
        },
        null,
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 2
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 2
        },
        null,
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 3
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 4
        },
        {
          "source": "austria-student-2019-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 6
        },
        null,
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-S-2019-solutions.pdf",
          "page": 7
        }
      ]
    }
  },
  "2020": {
    "7-8": {
      "examSha256": "f432e93ce746ed7b83e1d3e17ddc62a025c78391f9551b4c32e1e737172bbd39",
      "questions": Array.from({ length: 30 }, (_, index) => index === 12
        ? { "source": "croatia-C-2020", "page": 3, "choicesReordered": true }
        : null)
    }
  },
  "2022": {
    "11-12": {
      "examSha256": "a50ca2b1945f9bd246f96efa907c9cb6408bc1b49ca8b68e2e86913610007179",
      "questions": [
        {
          "source": "cyprus-2022-11-12",
          "page": 2
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 3
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 4
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 5
        },
        {
          "source": "croatia-S-2022",
          "page": 1,
          "choicesDiffer": true
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 7
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 8
        },
        {
          "source": "croatia-S-2022",
          "page": 2
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 10
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 11
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 12
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 13
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 14
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 15
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 17
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 18
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 19
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 20
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 21
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 22
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 23
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 24
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 25
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 26
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 27
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 28
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 29
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 30
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 31
        },
        {
          "source": "cyprus-2022-11-12",
          "page": 33
        }
      ]
    },
    "7-8": {
      "examSha256": "a47c767096250fa39ba34cd4e1dc4d977901e1ab44b1c1b59e140c1d3ee7d5ea",
      "questions": [
        {
          "source": "cyprus-2022-7-8",
          "page": 2
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 3
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 4
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 5
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 6
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 7
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 8
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 9
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 11
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 12
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 13
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 15
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 17
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 18
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 20
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 21
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 22
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 24
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 25
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 27
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 29
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 30
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 31
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 33
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 35
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 37
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 38
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 39
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 40
        },
        {
          "source": "cyprus-2022-7-8",
          "page": 42
        }
      ]
    }
  },
  "2023": {
    "7-8": {
      "examSha256": "af11ff25e557ecb08bd15b57d14f1e2b259898e6dfbc39985333c2ab643eb409",
      "questions": Array.from({ length: 30 }, (_, index) => index === 2
        ? { "source": "norway-cadet-2023", "page": 2, "choicesReordered": true }
        : null)
    },
    "9-10": {
      "examSha256": "d78c93df11057ed64750ec70c7336ef6f4ab2e8f1b80f8a5f5f42692300d65fd",
      "questions": Array.from({ length: 30 }, (_, index) => index === 4
        ? { "source": "ukmt-pink-2023", "page": 2 }
        : null)
    },
    "3-4": {
      "examSha256": "4442c728618adc49d6c98a8353c94be8518a7f73b6793718e94850676023412b",
      "questions": [
        { "source": "mawhiba-2023-3-4", "page": 2 },
        { "source": "mawhiba-2023-3-4", "page": 3 },
        { "source": "mawhiba-2023-3-4", "page": 4 },
        { "source": "mawhiba-2023-3-4", "page": 5 },
        { "source": "mawhiba-2023-3-4", "page": 6 },
        { "source": "mawhiba-2023-3-4", "page": 7 },
        { "source": "mawhiba-2023-3-4", "page": 8 },
        { "source": "mawhiba-2023-3-4", "page": 9 },
        { "source": "croatia-E-2023", "page": 3 },
        { "source": "mawhiba-2023-3-4", "page": 11 },
        { "source": "mawhiba-2023-3-4", "page": 12 },
        { "source": "mawhiba-2023-3-4", "page": 13 },
        { "source": "mawhiba-2023-3-4", "page": 14 },
        { "source": "mawhiba-2023-3-4", "page": 15 },
        { "source": "mawhiba-2023-3-4", "page": 16 },
        { "source": "mawhiba-2023-3-4", "page": 17 },
        { "source": "mawhiba-2023-3-4", "page": 18 },
        { "source": "mawhiba-2023-3-4", "page": 19 },
        { "source": "mawhiba-2023-3-4", "page": 20 },
        { "source": "mawhiba-2023-3-4", "page": 21 },
        { "source": "mawhiba-2023-3-4", "page": 22 },
        { "source": "mawhiba-2023-3-4", "page": 23 },
        { "source": "mawhiba-2023-3-4", "page": 24 },
        { "source": "mawhiba-2023-3-4", "page": 25 }
      ]
    },
    "5-6": {
      "examSha256": "e05c673647e0b4827f13d8d3eadcdddd7316074385d7f7746440bca32f65183b",
      "questions": [
        { "source": "mawhiba-2023-5-6", "page": 2 },
        { "source": "mawhiba-2023-5-6", "page": 3 },
        { "source": "mawhiba-2023-5-6", "page": 4 },
        { "source": "mawhiba-2023-5-6", "page": 5 },
        { "source": "mawhiba-2023-5-6", "page": 6 },
        { "source": "mawhiba-2023-5-6", "page": 8 },
        { "source": "mawhiba-2023-5-6", "page": 9 },
        { "source": "mawhiba-2023-5-6", "page": 10 },
        { "source": "mawhiba-2023-5-6", "page": 11 },
        { "source": "mawhiba-2023-5-6", "page": 12 },
        { "source": "mawhiba-2023-5-6", "page": 13 },
        { "source": "mawhiba-2023-5-6", "page": 14 },
        { "source": "mawhiba-2023-5-6", "page": 15 },
        { "source": "mawhiba-2023-5-6", "page": 16 },
        { "source": "mawhiba-2023-5-6", "page": 18 },
        { "source": "mawhiba-2023-5-6", "page": 19 },
        { "source": "mawhiba-2023-5-6", "page": 21 },
        { "source": "mawhiba-2023-5-6", "page": 22 },
        { "source": "croatia-B-2023", "page": 5 },
        { "source": "mawhiba-2023-5-6", "page": 24 },
        { "source": "mawhiba-2023-5-6", "page": 26 },
        { "source": "mawhiba-2023-5-6", "page": 28 },
        { "source": "mawhiba-2023-5-6", "page": 30 },
        { "source": "mawhiba-2023-5-6", "page": 32 },
        { "source": "mawhiba-2023-5-6", "page": 33 },
        { "source": "mawhiba-2023-5-6", "page": 34 },
        { "source": "norway-benjamin-2023", "page": 5 },
        { "source": "mawhiba-2023-5-6", "page": 36 },
        { "source": "mawhiba-2023-5-6", "page": 37 },
        { "source": "mawhiba-2023-5-6", "page": 38 }
      ]
    },
    "11-12": {
      "examSha256": "bd195bdb1727ace3aca5d1cfa8bf8f152e62ad5e042edd63b9329f05ab5a932c",
      "questions": [
        { "source": "mawhiba-2023-11-12", "page": 2 },
        { "source": "mawhiba-2023-11-12", "page": 3 },
        { "source": "mawhiba-2023-11-12", "page": 4 },
        { "source": "mawhiba-2023-11-12", "page": 5 },
        { "source": "mawhiba-2023-11-12", "page": 6 },
        { "source": "mawhiba-2023-11-12", "page": 7 },
        { "source": "mawhiba-2023-11-12", "page": 8 },
        { "source": "mawhiba-2023-11-12", "page": 9 },
        { "source": "mawhiba-2023-11-12", "page": 11 },
        { "source": "mawhiba-2023-11-12", "page": 13 },
        { "source": "mawhiba-2023-11-12", "page": 14 },
        { "source": "mawhiba-2023-11-12", "page": 16 },
        { "source": "mawhiba-2023-11-12", "page": 17 },
        { "source": "mawhiba-2023-11-12", "page": 18 },
        { "source": "mawhiba-2023-11-12", "page": 19 },
        { "source": "mawhiba-2023-11-12", "page": 20 },
        { "source": "mawhiba-2023-11-12", "page": 21 },
        { "source": "mawhiba-2023-11-12", "page": 22 },
        { "source": "mawhiba-2023-11-12", "page": 23 },
        { "source": "mawhiba-2023-11-12", "page": 24 },
        { "source": "mawhiba-2023-11-12", "page": 25 },
        { "source": "mawhiba-2023-11-12", "page": 26 },
        { "source": "mawhiba-2023-11-12", "page": 28 },
        { "source": "mawhiba-2023-11-12", "page": 30 },
        { "source": "mawhiba-2023-11-12", "page": 31 },
        { "source": "mawhiba-2023-11-12", "page": 32 },
        { "source": "mawhiba-2023-11-12", "page": 34 },
        { "source": "mawhiba-2023-11-12", "page": 35 },
        { "source": "mawhiba-2023-11-12", "page": 37 },
        { "source": "mawhiba-2023-11-12", "page": 39 }
      ]
    }
  },
  "2024": {
    "3-4": {
      "examSha256": "5d668116f6362dc591f3ad0f312d5808367378d1ab8fb2187eef2fcd89a22615",
      "source": "cyprus-2024-3-4",
      "pages": [2, 3, 4, 5, 7, 8, 9, 10, 12, 14, 16, 18, 19, 21, 22, 24, 25, 26, 27, 28, 29, 31, 32, 33]
    },
    "5-6": {
      "examSha256": "b9cfb1dfaaeb8db70fcc8310bf9907897f4e2bbf42ce1869b302d65b052dab7f",
      "source": "cyprus-2024-5-6",
      "pages": [2, 3, 4, 5, 6, 8, 9, 11, 12, 13, 14, 15, 17, 18, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 33, 35, 36, { "source": "sweden-benjamin-2024-worked", "page": 4, "choicesReordered": true }, 38]
    },
    "7-8": {
      "examSha256": "cc3a9dadad3aa52cba94549fc9d129aebb21b61611e342d214ce87065b358607",
      "source": "cyprus-2024-7-8",
      "pages": [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 26, 28, 29, 31, 32, 33, 34, 35, 37, { "source": "ukmt-grey-2024-solutions.pdf", "page": 13, "choicesDiffer": true }]
    },
    "9-10": {
      "examSha256": "d26b183504f94bf6c55b2262c07d1a1d552efcb20cd1b83e474864ca0290d800",
      "source": "cyprus-2024-9-10",
      "pages": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
    },
    "11-12": {
      "examSha256": "966626c8ac906406792f107a5c008e75790b856c8d010b28b97c6a2a80def7e5",
      "source": "cyprus-2024-11-12",
      "pages": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 23, 25, 27, 28, 30, 31, { "source": "croatia-S-2024", "page": 6, "choicesDiffer": true }, 33, 34, 35, 36]
    }
  },
  "2025": {
    "11-12": {
      "examSha256": "c2faa3b7f6312bb8c941272f18b343bd5df053767e65703b5ddc621fbbbcdeba",
      "questions": [
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "dutch-wizexpert-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "dutch-wizexpert-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "dutch-wizexpert-2025-solutions.pdf",
          "page": 3,
          "choicesReordered": true
        },
        {
          "source": "austria-student-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "dutch-wizexpert-2025-solutions.pdf",
          "page": 3,
          "choicesReordered": true
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "dutch-wizexpert-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "dutch-wizexpert-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-S-2025-solutions.pdf",
          "page": 8
        }
      ]
    },
    "3-4": {
      "examSha256": "62f678dbc9b63386d1efee468bcc925d0896d764b10d2795985c70530885a9c8",
      "questions": [
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 9
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-E-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 10
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 10
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 10
        }
      ]
    },
    "5-6": {
      "examSha256": "625066db7206d2c5558dc6634e3c537df09c44d1da9a26150c17f1f73744bac7",
      "questions": [
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 11
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "austria-benjamin-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "austria-benjamin-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "austria-benjamin-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 14
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "dutch-wizsmart-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 9
        },
        {
          "source": "us-g56-q29",
          "page": null
        },
        {
          "source": "croatia-B-2025-solutions.pdf",
          "page": 9
        }
      ]
    },
    "7-8": {
      "examSha256": "18dcf8795cbc19c064b1d94a53266c6e02894306bad695e0b5a7621676963121",
      "questions": [
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "dutch-wizbrain-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "dutch-wizbrain-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "austria-kadett-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "dutch-wizbrain-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "dutch-wizbrain-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "dutch-wizbrain-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-C-2025-solutions.pdf",
          "page": 9
        },
        {
          "source": "dutch-wizbrain-2025-solutions.pdf",
          "page": 4
        }
      ]
    },
    "9-10": {
      "examSha256": "6471a57c14c57bf9855b9470f76be35f57efcec179dfa0e877290d0960555201",
      "questions": [
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 1
        },
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 3
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 2
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 4
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 5
        },
        {
          "source": "austria-junior-2025-solutions.pdf",
          "page": 11
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 6
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 7
        },
        {
          "source": "croatia-J-2025-solutions.pdf",
          "page": 8
        },
        {
          "source": "russia-2025-solutions.pdf",
          "page": 30
        }
      ]
    }
  },
  "2026": {
    "3-4": {
      "examSha256": "55d2c4b3b535f6987a553c18a8a9a286354980db873486204e4e8dec5dedbde6",
      "questions": [
        { "source": "austria-ecolier-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 1 },
        { "source": "ukmt-primary-2026-solutions.pdf", "page": 6 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 2 },
        { "source": "austria-ecolier-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 5 },
        { "source": "ukmt-primary-2026-solutions.pdf", "page": 14, "editionNote": "thirdGirl" },
        { "source": "croatia-E-2026-solutions.pdf", "page": 6 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 7 },
        { "source": "ukmt-primary-2026-solutions.pdf", "page": 15, "choicesReordered": true },
        { "source": "croatia-E-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 8 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 8 },
        { "source": "croatia-E-2026-solutions.pdf", "page": 9 }
      ]
    },
    "5-6": {
      "examSha256": "965296e94c358a0ab0791cb5b3f6bba3635a8604edfe825b64946b498443db30",
      "questions": [
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 1 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 3 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 2 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 2 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 3 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 3 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 4 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 4, "choicesReordered": true },
        { "source": "croatia-B-2026-solutions.pdf", "page": 4 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 4 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 4 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 4 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 5 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 6 },
        { "source": "austria-benjamin-2026-solutions.pdf", "page": 7 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 6 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 5 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 6 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 6 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 6 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 9 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-B-2026-solutions.pdf", "page": 10 },
        { "source": "norway-benjamin-2026-solutions.pdf", "page": 7 }
      ]
    },
    "7-8": {
      "examSha256": "6a973c1e7b14dbba4fd3d861d2a3edab6079b540e6a5bae35327a52e0c063b51",
      "questions": [
        { "source": "norway-cadet-2026-solutions.pdf", "page": 2 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 2 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 2 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 2 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 2 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 3 },
        { "source": "austria-kadett-2026-solutions.pdf", "page": 2, "choicesReordered": true },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 3 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 3 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 3 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 3 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 4 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 4 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 4 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 5 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-C-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-C-2026-solutions.pdf", "page": 5 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 5 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 5 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 5 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 6 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 6 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 6 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 7 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 7 },
        { "source": "dutch-wizbrain-2026-solutions.pdf", "page": 5 },
        { "source": "norway-cadet-2026-solutions.pdf", "page": 7 },
        { "source": "austria-kadett-2026-solutions.pdf", "page": 8 },
        { "source": "croatia-C-2026-solutions.pdf", "page": 11 }
      ]
    },
    "9-10": {
      "examSha256": "cda14ce2ab0a0c135c99fab43cb0bf399e46a567503a2865edd93ea655594c19",
      "questions": [
        { "source": "austria-junior-2026-solutions.pdf", "page": 1 },
        { "source": "austria-junior-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 1, "editionNote": "allPlums" },
        { "source": "croatia-J-2026-solutions.pdf", "page": 1, "editionNote": "includes2026" },
        { "source": "austria-junior-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 1 },
        { "source": "ukmt-pink-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 3 },
        { "source": "austria-junior-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 3 },
        { "source": "austria-junior-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 6 },
        { "source": "austria-junior-2026-solutions.pdf", "page": 9 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 6 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 6, "choicesReordered": true },
        { "source": "croatia-J-2026-solutions.pdf", "page": 7, "choicesReordered": true },
        { "source": "croatia-J-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-J-2026-solutions.pdf", "page": 6 },
        { "source": "ukmt-pink-2026-solutions.pdf", "page": 14 }
      ]
    },
    "11-12": {
      "examSha256": "9ed57c4e0540124ba5c93adbb2ac06ff47c8f994ca55846166cfea0b7cc52ad3",
      "questions": [
        { "source": "croatia-S-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 1 },
        { "source": "austria-student-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 2 },
        { "source": "dutch-wizexpert-2026-solutions.pdf", "page": 1 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 2 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 3 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 4 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 3 },
        { "source": "austria-student-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 3 },
        { "source": "austria-student-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 5 },
        { "source": "austria-student-2026-solutions.pdf", "page": 8 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 6 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 6 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 5 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 7 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 8 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 6 },
        { "source": "austria-student-2026-solutions.pdf", "page": 9 },
        { "source": "croatia-S-2026-solutions.pdf", "page": 7 },
        { "source": "dutch-wizexpert-2026-solutions.pdf", "page": 5 }
      ]
    }
  }
});

export function solutionBook(year, form) {
  const entry = EDITION_BOOKS[String(year)]?.[form];
  if (!entry) return null;
  const questions = entry.pages
    ? entry.pages.map(page => page === null ? null : (typeof page === "object" ? page : ({ source: entry.source, page })))
    : entry.questions;
  return {
    examSha256: entry.examSha256,
    questions: questions.map(reference => {
      if (reference === null) return null;
      const source = SOURCE_DOCS[reference.source];
      if (!source) return null;
      return {
        url: source.url,
        language: source.language,
        page: reference.page,
        choicesReordered: Boolean(reference.choicesReordered),
        ...(reference.choiceLabelsDiffer === true ? { choiceLabelsDiffer: true } : {}),
        ...(reference.choicesDiffer === true ? { choicesDiffer: true } : {}),
        ...(typeof reference.editionNote === "string" && reference.editionNote.length > 0
          ? { editionNote: reference.editionNote } : {})
      };
    })
  };
}
