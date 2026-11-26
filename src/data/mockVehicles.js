export const MOCK_VEHICLES = {
  "AB123": {
    chassis: "AB123",
    status: "VALID",
    signature: {
      valid: true,
      issuedBy: "RELAY",
      signedAt: "2024-09-05T14:32:00Z",
      signatureHash: "0x8f2a...c4b1"
    },
    vehicle: {
      oem: "Hero",
      oemLogo: "HERO",
      model: "Splendor Plus i3S (BS6)",
      year: 2021,
      maskedRegistration: "TS 09 ** 4821",
      odometerStatus: "Verified Authentic — Consistent",
      currentOdometer: "34,250 km",
      careScore: 88,
      careScoreLabel: "88/100 (Grade A • Well Maintained)"
    },
    serviceHistory: [
      {
        id: "SRV-101",
        date: "2021-04-10",
        odometer: "1,020 km",
        odometerKm: 1020,
        serviceType: "1st Free Service & Engine Oil Flush",
        serviceTypeTe: "1వ ఉచిత సర్వీస్ & ఇంజిన్ ఆయిల్ ఫ్లష్",
        center: "Hero Authorized — Adarsh Motors, Hyd",
        confirmed: true
      },
      {
        gapMonths: 6
      },
      {
        id: "SRV-102",
        date: "2021-10-15",
        odometer: "4,500 km",
        odometerKm: 4500,
        serviceType: "Periodic Maintenance, Spark Plug & Filter",
        serviceTypeTe: "పీరియాడిక్ మెయింటెనెన్స్, స్పార్క్ ప్లగ్ & ఫిల్టర్",
        center: "Hero Authorized — Adarsh Motors, Hyd",
        confirmed: true
      },
      {
        gapMonths: 18,
        isSignificantGap: true
      },
      {
        id: "SRV-103",
        date: "2023-04-20",
        odometer: "18,200 km",
        odometerKm: 18200,
        serviceType: "Major Overhaul, Brake Shoe & Drive Chain",
        serviceTypeTe: "మేజర్ ఓవర్‌హాల్, బ్రేక్ షూ & డ్రైవ్ చైన్ రీప్లేస్‌మెంట్",
        center: "Bosch Mobility Certified Care Center",
        confirmed: true
      },
      {
        gapMonths: 9
      },
      {
        id: "SRV-104",
        date: "2024-01-12",
        odometer: "26,800 km",
        odometerKm: 26800,
        serviceType: "Routine Fluid Top-up & Electrical Check",
        serviceTypeTe: "ద్రవాల టాప్-అప్ & ఎలక్ట్రికల్ తనిఖీ",
        center: "Local Independent Garage (Kukatpally)",
        confirmed: false
      },
      {
        gapMonths: 8
      },
      {
        id: "SRV-105",
        date: "2024-09-05",
        odometer: "34,250 km",
        odometerKm: 34250,
        serviceType: "RELAY Pre-Sale Comprehensive Inspection",
        serviceTypeTe: "RELAY ప్రీ-సేల్ సమగ్ర తనిఖీ",
        center: "RELAY Certified Hub #04",
        confirmed: true
      }
    ],
    odometerEngineObservations: [
      {
        en: "No reading went backwards across 5 logged intervals.",
        te: "నమోదైన 5 సర్వీస్ వ్యవధులలో ఏ రీడింగ్ కూడా వెనక్కి తగ్గలేదు."
      },
      {
        en: "One gap exceeds 15 months: 18-month unrecorded interval between Oct 2021 and Apr 2023.",
        te: "ఒక గ్యాప్ 15 నెలల కంటే ఎక్కువ: అక్టోబర్ 2021 మరియు ఏప్రిల్ 2023 మధ్య 18 నెలల వ్యవధి ఉంది."
      },
      {
        en: "Average calculated usage is 9,800 km/year, matching authentic urban commuter patterns.",
        te: "సగటు వినియోగం సంవత్సరానికి 9,800 కి.మీ, ఇది నగర ప్రయాణాల విధానంతో సరిపోలుతుంది."
      }
    ],
    fairPrice: {
      min: 52500,
      max: 60500,
      formattedText: "Rs. 52,500 – Rs. 60,500",
      formattedTextTe: "రూ. 52,500 – రూ. 60,500",
      basisNoteEn: "Calculated from Sai Charan's Price Engine based on 34,250 km verified odometer reading, 88/100 care score, 2021 single-owner registration, and active Hyderabad resale market benchmarks.",
      basisNoteTe: "సాయి చరణ్ ప్రైస్ ఇంజిన్ ద్వారా లెక్కించబడింది: 34,250 కి.మీ ధృవీకరించబడిన ఓడోమీటర్, 88/100 కేర్ స్కోరు, 2021 సింగిల్ ఓనర్ మరియు హైదరాబాద్ రీసేల్ మార్కెట్ ఆధారంగా."
    }
  },

  "CD456": {
    chassis: "CD456",
    status: "INVALID",
    signature: {
      valid: false,
      issuedBy: "UNKNOWN / TAMPERED",
      signedAt: null,
      signatureHash: "0xdead...beef"
    },
    vehicle: {
      oem: "Honda",
      oemLogo: "HONDA",
      model: "Activa 6G (Deluxe)",
      year: 2022,
      maskedRegistration: "TS 07 ** 9932",
      odometerStatus: "TAMPERED / ROLLBACK SUSPECTED",
      currentOdometer: "14,000 km (Recorded: 38,000 km in 2023)",
      careScore: 24,
      careScoreLabel: "24/100 (FLAGGED • High Risk)"
    },
    serviceHistory: [
      {
        id: "SRV-201",
        date: "2022-08-10",
        odometer: "8,500 km",
        odometerKm: 8500,
        serviceType: "Periodic Maintenance",
        serviceTypeTe: "సాధారణ సర్వీస్",
        center: "Authorized Honda Workshop",
        confirmed: true
      },
      {
        gapMonths: 11
      },
      {
        id: "SRV-202",
        date: "2023-07-15",
        odometer: "38,100 km",
        odometerKm: 38100,
        serviceType: "Belt & Variator Replacement",
        serviceTypeTe: "బెల్ట్ మార్పిడి",
        center: "Authorized Honda Workshop",
        confirmed: true
      },
      {
        gapMonths: 14,
        isSignificantGap: true
      },
      {
        id: "SRV-203",
        date: "2024-09-01",
        odometer: "14,000 km [ANOMALY DETECTED]",
        odometerKm: 14000,
        serviceType: "Unverified Local Meter Replacement",
        serviceTypeTe: "స్థానిక మీటర్ మార్పు",
        center: "Unregistered Workshop",
        confirmed: false
      }
    ],
    odometerEngineObservations: [
      {
        en: "CRITICAL: Odometer reading decreased from 38,100 km (July 2023) to 14,000 km (Sept 2024). Rollback of 24,100 km detected.",
        te: "హెచ్చరిక: ఓడోమీటర్ రీడింగ్ 38,100 కి.మీ నుండి 14,000 కి.మీకి తగ్గించబడింది. 24,100 కి.మీ రోల్‌బ్యాక్ గుర్తించబడింది."
      },
      {
        en: "Cryptographic payload digest does not match RELAY root certificate.",
        te: "క్రిప్టోగ్రాఫిక్ సమాచారం RELAY సర్టిఫికేట్‌తో సరిపోలలేదు."
      }
    ],
    fairPrice: {
      min: 25000,
      max: 32000,
      formattedText: "Rs. 25,000 – Rs. 32,000 (Substantially Depreciated)",
      formattedTextTe: "రూ. 25,000 – రూ. 32,000 (భారీ తగ్గింపు)",
      basisNoteEn: "Severe deduction applied by Sai Charan's Price Engine due to detected odometer tampering and unverified cryptographic integrity.",
      basisNoteTe: "ఓడోమీటర్ తారుమారు మరియు చెల్లని రికార్డు కారణంగా సాయి చరణ్ ప్రైస్ ఇంజిన్ ద్వారా భారీ తగ్గింపు విధించబడింది."
    }
  },

  "EF789": {
    chassis: "EF789",
    status: "NOT_FOUND"
  }
};
