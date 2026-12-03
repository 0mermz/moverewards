/* ==========================================================================
   AirAsia Rewards — Mobile Screen Logic (Revolut Light UI Kit)
   Includes 3 Intermediary Airline Product Pages:
   1. Companion Pass (8–60d · Forces 2 Pax · Selected Routes Catalogue)
   2. Fixed Points (60d+ · Mobile Map / Catalogue Mode across 129 routes)
   3. Final Call (≤15d · Deadline & Seats-Left Scarcity Catalogue)
   ========================================================================== */
(function () {
  'use strict';

  const ZUS_COFFEE_VOUCHER = {
    id: 'v-zus-10',
    brand: 'ZUS Coffee',
    badge: 'ZUS',
    badgeBg: '#12284C',
    title: 'ZUS Coffee RM 10 Voucher',
    sub: 'In-store QR · Valid at all ZUS outlets',
    code: 'ZUS-AA-849201',
    outlet: 'All ZUS Coffee outlets nationwide',
    expiry: '31 Mar 2027',
    icon: 'meal',
  };

  const TEALIVE_VOUCHER = {
    id: 'v-tealive-10',
    brand: 'Tealive',
    badge: 'TL',
    badgeBg: '#5B21B6',
    title: 'Tealive RM 10 e-Voucher',
    sub: 'In-store QR · Food & Beverage',
    code: 'TLV-AA-510394',
    outlet: 'All Tealive outlets nationwide',
    expiry: '30 Apr 2027',
    icon: 'meal',
  };

  const WATSONS_VOUCHER = {
    id: 'v-watsons-25',
    brand: 'Watsons',
    badge: 'WT',
    badgeBg: '#0D9488',
    title: 'Watsons RM 25 e-Voucher',
    sub: 'In-store QR · Health & Beauty',
    code: 'WAT-AA-773120',
    outlet: 'Watsons stores nationwide',
    expiry: '30 Jun 2027',
    icon: 'shop',
  };

  const SEPHORA_VOUCHER = {
    id: 'v-sephora-50',
    brand: 'Sephora',
    badge: 'SP',
    badgeBg: '#111317',
    title: 'Sephora RM 50 e-Voucher',
    sub: 'In-store QR · Beauty & Skincare',
    code: 'SEP-AA-992410',
    outlet: 'Sephora stores nationwide',
    expiry: '31 Aug 2027',
    icon: 'shop',
  };

  const STARTER_VOUCHERS = [ZUS_COFFEE_VOUCHER];
  const REDPLUS_VOUCHERS = [ZUS_COFFEE_VOUCHER];
  const GOLD_VOUCHERS = [ZUS_COFFEE_VOUCHER];
  const PLATINUM_VOUCHERS = [ZUS_COFFEE_VOUCHER];
  const BLACK_VOUCHERS = [ZUS_COFFEE_VOUCHER];

  const PERSONAS = {
    zero: {
      points: 0,
      tier: 'Red',
      redPlusCount: 0,
      hasGoldPlus: false,
      tierColor: '#E81932',
      nextTier: 'Gold',
      flightsDone: 0,
      flightsTarget: 14,
      spendDone: 0,
      spendTarget: 6000,
      companionPasses: 0,
      vouchers: STARTER_VOUCHERS,
    },
    starter: {
      points: 364,
      tier: 'Red',
      redPlusCount: 0,
      hasGoldPlus: false,
      tierColor: '#E81932',
      nextTier: 'Gold',
      flightsDone: 0,
      flightsTarget: 14,
      spendDone: 184,
      spendTarget: 6000,
      companionPasses: 0,
      vouchers: STARTER_VOUCHERS,
    },
    active: {
      points: 12500,
      tier: 'Red+',
      rateLabel: 'Red+ perks active',
      redPlusCount: 1,
      hasGoldPlus: false,
      tierColor: '#B91C1C',
      nextTier: 'Gold',
      flightsDone: 9,
      flightsTarget: 14,
      spendDone: 2150,
      spendTarget: 6000,
      companionPasses: 0,
      vouchers: REDPLUS_VOUCHERS,
    },
    gold: {
      points: 42800,
      tier: 'Gold',
      rateLabel: '2× tier points boost',
      redPlusCount: 0,
      hasGoldPlus: false,
      tierColor: '#D97706',
      nextTier: 'Platinum',
      flightsDone: 14,
      flightsTarget: 24,
      spendDone: 7400,
      spendTarget: 12000,
      companionPasses: 5,
      vouchers: GOLD_VOUCHERS,
    },
    platinum: {
      points: 88000,
      tier: 'Platinum',
      rateLabel: '4× tier points boost',
      redPlusCount: 0,
      hasGoldPlus: false,
      tierColor: '#4B5563',
      nextTier: 'Black',
      flightsDone: 24,
      flightsTarget: 40,
      spendDone: 18500,
      spendTarget: 30000,
      companionPasses: 10,
      vouchers: PLATINUM_VOUCHERS,
    },
    black: {
      points: 165000,
      tier: 'Black',
      rateLabel: '8× tier points boost',
      redPlusCount: 0,
      hasGoldPlus: false,
      tierColor: '#111317',
      nextTier: null,
      flightsDone: 46,
      flightsTarget: 40,
      spendDone: 34200,
      spendTarget: 30000,
      companionPasses: 20,
      vouchers: BLACK_VOUCHERS,
    },
  };

  /* ==========================================================================
     1. FINAL CALL CATALOGUE (≤15 Days · Deadline & Seats-Left Emphasis)
     ========================================================================== */
  const FINAL_CALL_CATALOGUE = [
    { id: 'fc-lgk', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Langkawi', code: 'LGK', country: 'Malaysia', daysNum: 3, deadline: 'Departs in 3 days · Closes in 24h', seatsLeft: 2, seatsTotal: 10, regularPts: 2100, pts: 950, taxesMyr: 45, bucket: 'urgent' },
    { id: 'fc-sin', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Singapore', code: 'SIN', country: 'Singapore', daysNum: 4, deadline: 'Departs in 4 days · Closes in 42h', seatsLeft: 1, seatsTotal: 8, regularPts: 3200, pts: 1400, taxesMyr: 88, bucket: 'urgent' },
    { id: 'fc-pen', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Penang', code: 'PEN', country: 'Malaysia', daysNum: 5, deadline: 'Departs in 5 days', seatsLeft: 3, seatsTotal: 10, regularPts: 1300, pts: 600, taxesMyr: 45, bucket: 'week1' },
    { id: 'fc-kch', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Kuching', code: 'KCH', country: 'Malaysia', daysNum: 6, deadline: 'Departs in 6 days', seatsLeft: 4, seatsTotal: 12, regularPts: 2100, pts: 900, taxesMyr: 45, bucket: 'week1' },
    { id: 'fc-hkt', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Phuket', code: 'HKT', country: 'Thailand', daysNum: 7, deadline: 'Departs in 7 days', seatsLeft: 3, seatsTotal: 10, regularPts: 3200, pts: 1550, taxesMyr: 112, bucket: 'week1' },
    { id: 'fc-cnx', origin: 'Bangkok DMK', originCode: 'DMK', dest: 'Chiang Mai', code: 'CNX', country: 'Thailand', daysNum: 6, deadline: 'Departs in 6 days', seatsLeft: 2, seatsTotal: 8, regularPts: 5800, pts: 2400, taxesMyr: 68, bucket: 'week1' },
    { id: 'fc-dad', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Da Nang', code: 'DAD', country: 'Vietnam', daysNum: 10, deadline: 'Departs in 10 days', seatsLeft: 5, seatsTotal: 12, regularPts: 4800, pts: 2100, taxesMyr: 118, bucket: 'week2' },
    { id: 'fc-dps', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Bali', code: 'DPS', country: 'Indonesia', daysNum: 12, deadline: 'Departs in 12 days', seatsLeft: 2, seatsTotal: 10, regularPts: 4800, pts: 2250, taxesMyr: 125, bucket: 'week2' },
    { id: 'fc-bki', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Kota Kinabalu', code: 'BKI', country: 'Malaysia', daysNum: 13, deadline: 'Departs in 13 days', seatsLeft: 4, seatsTotal: 12, regularPts: 3200, pts: 1450, taxesMyr: 45, bucket: 'week2' },
    { id: 'fc-sgn', origin: 'Kuala Lumpur', originCode: 'KUL', dest: 'Ho Chi Minh City', code: 'SGN', country: 'Vietnam', daysNum: 14, deadline: 'Departs in 14 days', seatsLeft: 3, seatsTotal: 10, regularPts: 3200, pts: 1500, taxesMyr: 115, bucket: 'week2' },
  ];

  /* ==========================================================================
     2. COMPANION PASS SELECTED ROUTES CATALOGUE (8–60 Days · Forces 2 Pax)
     ========================================================================== */
  const COMPANION_CATALOGUE = {
    'Kuala Lumpur': [
      { id: 'cp-dps', dest: 'Bali', code: 'DPS', country: 'Indonesia', cat: 'beach', window: '10 Dec – 28 Jan (8–60d)', pairsLeft: 3, oneWay2PaxFullPts: 9600, oneWay2PaxCompPts: 4800, taxesPerPaxMyr: 125 },
      { id: 'cp-krabi', dest: 'Krabi', code: 'KBV', country: 'Thailand', cat: 'beach', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 5, oneWay2PaxFullPts: 4200, oneWay2PaxCompPts: 2100, taxesPerPaxMyr: 108 },
      { id: 'cp-tpe', dest: 'Taipei', code: 'TPE', country: 'Taiwan', cat: 'city', window: '12 Dec – 28 Jan (8–60d)', pairsLeft: 2, oneWay2PaxFullPts: 14800, oneWay2PaxCompPts: 7400, taxesPerPaxMyr: 145 },
      { id: 'cp-lgk', dest: 'Langkawi', code: 'LGK', country: 'Malaysia', cat: 'beach', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 6, oneWay2PaxFullPts: 4200, oneWay2PaxCompPts: 2100, taxesPerPaxMyr: 45 },
      { id: 'cp-bkk', dest: 'Bangkok Don Mueang', code: 'DMK', country: 'Thailand', cat: 'city', window: '09 Dec – 28 Jan (8–60d)', pairsLeft: 4, oneWay2PaxFullPts: 9600, oneWay2PaxCompPts: 4800, taxesPerPaxMyr: 115 },
      { id: 'cp-pqc', dest: 'Phu Quoc', code: 'PQC', country: 'Vietnam', cat: 'beach', window: '11 Dec – 28 Jan (8–60d)', pairsLeft: 3, oneWay2PaxFullPts: 6400, oneWay2PaxCompPts: 3200, taxesPerPaxMyr: 112 },
      { id: 'cp-bki', dest: 'Kota Kinabalu', code: 'BKI', country: 'Malaysia', cat: 'short', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 5, oneWay2PaxFullPts: 6400, oneWay2PaxCompPts: 3200, taxesPerPaxMyr: 45 },
      { id: 'cp-hkg', dest: 'Hong Kong', code: 'HKG', country: 'Hong Kong', cat: 'city', window: '14 Dec – 28 Jan (8–60d)', pairsLeft: 2, oneWay2PaxFullPts: 9600, oneWay2PaxCompPts: 4800, taxesPerPaxMyr: 140 },
    ],
    'Bangkok Don Mueang': [
      { id: 'cp-dmk-pqc', dest: 'Phu Quoc', code: 'PQC', country: 'Vietnam', cat: 'beach', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 4, oneWay2PaxFullPts: 4200, oneWay2PaxCompPts: 2100, taxesPerPaxMyr: 110 },
      { id: 'cp-dmk-hkt', dest: 'Phuket', code: 'HKT', country: 'Thailand', cat: 'beach', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 5, oneWay2PaxFullPts: 11600, oneWay2PaxCompPts: 5800, taxesPerPaxMyr: 65 },
      { id: 'cp-dmk-can', dest: 'Guangzhou', code: 'CAN', country: 'China', cat: 'city', window: '10 Dec – 28 Jan (8–60d)', pairsLeft: 3, oneWay2PaxFullPts: 6400, oneWay2PaxCompPts: 3200, taxesPerPaxMyr: 135 },
      { id: 'cp-dmk-icn', dest: 'Seoul', code: 'ICN', country: 'South Korea', cat: 'city', window: '12 Dec – 28 Jan (8–60d)', pairsLeft: 2, oneWay2PaxFullPts: 14800, oneWay2PaxCompPts: 7400, taxesPerPaxMyr: 165 },
    ],
    'Kota Kinabalu': [
      { id: 'cp-bki-sin', dest: 'Singapore', code: 'SIN', country: 'Singapore', cat: 'city', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 4, oneWay2PaxFullPts: 6400, oneWay2PaxCompPts: 3200, taxesPerPaxMyr: 95 },
      { id: 'cp-bki-hkg', dest: 'Hong Kong', code: 'HKG', country: 'Hong Kong', cat: 'city', window: '10 Dec – 28 Jan (8–60d)', pairsLeft: 3, oneWay2PaxFullPts: 9600, oneWay2PaxCompPts: 4800, taxesPerPaxMyr: 130 },
      { id: 'cp-bki-tpe', dest: 'Taipei', code: 'TPE', country: 'Taiwan', cat: 'city', window: '11 Dec – 28 Jan (8–60d)', pairsLeft: 2, oneWay2PaxFullPts: 9600, oneWay2PaxCompPts: 4800, taxesPerPaxMyr: 135 },
    ],
    'Penang': [
      { id: 'cp-pen-sin', dest: 'Singapore', code: 'SIN', country: 'Singapore', cat: 'city', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 4, oneWay2PaxFullPts: 4200, oneWay2PaxCompPts: 2100, taxesPerPaxMyr: 88 },
      { id: 'cp-pen-cgk', dest: 'Jakarta', code: 'CGK', country: 'Indonesia', cat: 'city', window: '09 Dec – 28 Jan (8–60d)', pairsLeft: 3, oneWay2PaxFullPts: 6400, oneWay2PaxCompPts: 3200, taxesPerPaxMyr: 110 },
      { id: 'cp-pen-kul', dest: 'Kuala Lumpur', code: 'KUL', country: 'Malaysia', cat: 'short', window: '08 Dec – 28 Jan (8–60d)', pairsLeft: 6, oneWay2PaxFullPts: 2600, oneWay2PaxCompPts: 1300, taxesPerPaxMyr: 45 },
    ],
  };

  const ACTIVITY_DATA = {
    recent: [
      { title: 'Kuala Lumpur → Penang', sub: '24 Nov · Points Booking base fare', val: '−1,300 pts', cls: '' },
      { title: 'AirAsia Platinum Visa', sub: '19 Nov · Card spend booster', val: '+840 pts', cls: 'plus' },
      { title: 'airasia ride to KLIA T2', sub: '14 Nov · Airport ride', val: '+120 pts', cls: 'plus' },
      { title: 'CIMB Bank Points Code', sub: '04 Nov · Redeemed bank voucher code', val: '+1,500 pts', cls: 'plus' },
    ],
    upcoming: [
      { title: 'Flight KUL → DPS (AK 376)', sub: 'Credits within 24h of 18 Dec flight', val: '+620 pts', cls: 'plus' },
      { title: '50% Pointsback campaign', sub: 'November promo · Credits 10 Dec', val: '+2,400 pts', cls: 'plus' },
      { title: 'OZO Hotel Penang stay', sub: 'Credits after 22 Dec check-out', val: '+450 pts', cls: 'plus' },
    ],
    expiring: [
      { title: 'Expiring on 31 Dec 2026', sub: 'Scheduled year-end expiry', val: '364 pts', cls: 'warn' },
      { title: 'Expiring in Jan 2027', sub: 'No points scheduled to expire', val: '0 pts', cls: '' },
      { title: 'Expiring in Feb 2027', sub: 'No points scheduled to expire', val: '0 pts', cls: '' },
    ],
  };

  const CALC_PARTNERS = {
    cimb: { name: 'CIMB Bank', stepIn: 2000, stepOut: 500, label: 'CIMB pts' },
    petron: { name: 'Petron Miles', stepIn: 500, stepOut: 750, label: 'Petron pts' },
    rakuten: { name: 'Rakuten Trade', stepIn: 500, stepOut: 500, label: 'RT pts' },
    milk: { name: 'MiL.k', stepIn: 6, stepOut: 1250, label: 'MiL.k Coins' },
  };

  const state = {
    releasePhase: 'mvp', // 'mvp' | 'v2' | 'final'
    currentDetailView: null, // 'companion' | 'fixed' | 'finalcall' | 'checkout' | null
    deviceMode: 'mobile', // 'mobile' | 'web'
    persona: 'starter',
    points: PERSONAS.starter.points,
    tier: PERSONAS.starter.tier,
    rateLabel: PERSONAS.starter.rateLabel,
    redPlusCount: PERSONAS.starter.redPlusCount,
    hasGoldPlus: PERSONAS.starter.hasGoldPlus,
    tierColor: PERSONAS.starter.tierColor,
    nextTier: PERSONAS.starter.nextTier,
    flightsDone: PERSONAS.starter.flightsDone,
    flightsTarget: PERSONAS.starter.flightsTarget,
    spendDone: PERSONAS.starter.spendDone,
    spendTarget: PERSONAS.starter.spendTarget,
    companionPasses: PERSONAS.starter.companionPasses,

    // MOVE Homepage & Flight Bundle Interactive State
    moveVertical: 'flights', // 'flights' | 'snap' | 'hotels' | 'ride'
    moveTripType: 'oneway', // 'oneway' | 'return'
    moveOriginIdx: 0,
    moveDestCode: '', // '' defaults to JHB on search so KUL-JHB matches baseline; or 'JHB' | 'LGK' | 'PEN' | 'SIN' | 'HKT' | 'DPS' | 'ICN'
    moveDestOpen: false,
    moveRecentDestCodes: [], // Empty initially; populates with city names as search history
    moveRecentHotelCities: [], // Legacy array
    moveRecentHotelSearches: [], // Empty initially; populates with { kind: 'city'|'hotel', label, city, area, hotelId }
    destPickerMode: 'dest', // 'origin' | 'dest' | 'hotel-city'
    destSearchQuery: '',
    moveDateOffset: 7, // Wed, Dec 9 (Flights Depart)
    moveReturnOffset: 11, // Sun, Dec 13 (Flights Return)
    moveSnapStartOffset: 7, // Wed, Dec 9 (Flight+Hotel Depart/Check-in)
    moveSnapEndOffset: 10, // Sat, Dec 12 (Flight+Hotel Return/Check-out · 3N)
    moveHotelStartOffset: 7, // Wed, Dec 9 (Hotels Check-in)
    moveHotelEndOffset: 9, // Fri, Dec 11 (Hotels Check-out · 2N)
    calDraft: null,
    moveAdults: 1,
    moveChildren: 0,
    moveInfants: 0,
    moveRooms: 1,
    guestsDraft: null,
    movePromoOpen: false,
    movePromoCode: 'MOVE12',
    moveDisplayUnit: 'myr', // 'myr' | 'pts'
    moveSortMode: 'cheapest', // 'cheapest' | 'fastest' | 'earliest'
    moveExpandedFlightIdx: 0,
    moveSelectedFlight: null,
    moveActiveBundleKey: 'value', // 'basic' | 'lite' | 'value' | 'flex' | 'flatbed'
    moveBundleCompareOpen: false,
    moveWatchedRoutes: [
      { code: 'HKT', targetMyr: 165, prevMyr: 195 },
      { code: 'DPS', targetMyr: 220, prevMyr: 249 },
      { code: 'ICN', targetMyr: 399, prevMyr: 449 },
    ],
    moveWatchSearchQuery: '',

    // MOVE Hotel Search, Currency & Reorganized Filter State
    hotelCityKey: 'Kuala Lumpur', // 'Kuala Lumpur' | 'Phuket' | 'Bali' | 'Penang'
    hotelCurrency: 'MYR',
    hotelPriceUnit: 'cash', // 'cash' | 'pts'
    hotelSortMode: 'recommended', // 'recommended' | 'price_asc' | 'rating_desc' | 'stars_desc'
    hotelSearchQuery: '',
    hotelFilters: {
      budgets: [], // 'b1' (0-150) | 'b2' (151-300) | 'b3' (301-450) | 'b4' (451-600) | 'b5' (601+)
      stars: [], // 5, 4, 3, 2, 1
      minRating: 0, // 0 | 3 | 3.5 | 4 | 4.5
      freeBreakfast: false,
      freeCancel: false,
      payAtHotel: false,
      payNow: false,
      promosOnly: false,
      earnsPointsOnly: false,
      maxPriceMyr: 0, // 0 | 250 | 450
      propTypes: [], // 'Hotel' | 'Resort' | 'Apartment' | 'Villa'
      amenities: [], // 'wifi' | 'pool' | 'gym' | 'spa' | 'beach' | 'shuttle' | 'parking' | 'restaurant' | 'family'
      areaTab: 'neighbourhood', // 'neighbourhood' | 'landmark'
      neighbourhood: '',
      landmark: '',
      showMoreAmenities: false,
      showMoreAreas: false,
    },
    hotelFilterDraft: null,
    currencySearchQuery: '',
    subSheetKind: null, // 'hotel-filters' | 'currency' | 'map-preview' | 'dest-picker' | null
    hotelPinnedPropertyId: '', // e.g. 'h-hkt-thanyapura' when user searches & picks a specific hotel
    hotelAvailableOnly: true, // "Show available hotels" toggle in Flyer Discount card
    hotelActiveId: 'h-hkt-thanyapura',
    hotelMapScope: 'city', // 'city' | 'sea' (10-city 200-hotel macro cluster view)
    hotelMapSelectedId: '',
    hotelMapBounds: null, // { south, west, north, east } when "Search this area" is applied
    hotelMapMovedPending: false,
    hotelMapShowPois: true,
    hotelCameFromMap: false,
    hotelPhotoIdx: 0,
    hotelShowAllAmenities: false,
    hotelRoomFilter: 'all', // 'all' | 'breakfast' | 'pay_now' | 'pay_hotel' | 'free_cancel'
    hotelShowAllRoomSpecs: false,
    hotelExpandedInfo: '', // '' | 'desc' | 'policies' | 'important'

    // Dedicated Hotel Booking Flow (Trip Details -> Hotel Checkout -> Vouchers & Max-Points)
    hotelBookingDraft: null,
    hotelSavedGuests: [
      { id: 'g-oli', name: 'Olivier Mermet', dob: '4 Jun 1986', gender: 'Male', nationality: 'France' },
      { id: 'g-aisha', name: 'Aisha Rahman', dob: '19 Sep 1991', gender: 'Female', nationality: 'Malaysia' },
      { id: 'g-daniel', name: 'Daniel Tan', dob: '12 Feb 1988', gender: 'Male', nationality: 'Singapore' },
    ],
    hotelActiveGuestId: 'g-oli',
    hotelGuestEditDraft: null,
    hotelNationalityQuery: '',
    hotelContactEmail: 'olimermet@airasia.com',
    hotelContactPhone: '+60-135900407',
    hotelSpecialRequestsOpen: false,
    hotelSpecialRequests: [], // 'High floor' | 'Quiet room' | 'Early check-in' | 'Late check-out' | 'Airport transfer'
    hotelSpecialNote: '',
    hotelAppliedVoucherCode: '', // '' | 'HOTEL10' | 'HOTEL15' | 'ALLSTARS10' | 'HOTELS5' | 'ALLSTARS' | 'FUCKMINGWAI'
    hotelVoucherDraftCode: '',
    hotelVoucherCodeInput: '',
    hotelVoucherError: '',
    hotelUsePoints: false, // Legacy flag synced with hotelPtsAllocMode
    hotelPointsCapShare: 'max', // Legacy flag
    hotelPtsAllocMode: '0', // '0' (Full Cash) | '25' | '50' | '75' | '100' (All / Full Points) | 'custom' (Choose)
    hotelCustomPct: 50, // 0–100 slider % of maxUsablePts
    hotelCustomPts: null, // Exact points typed by user when mode === 'custom'
    hotelPtsInputRaw: null, // Live typing buffer for exact points input
    hotelPayMethod: 'card', // 'card' | 'fpx'
    hotelStaySummaryOpen: false,

    // MOVETIX & Reorganized MOVE Ecosystem / Intermediary Pages State
    moveHomeTixCat: 'all', // 'all' | 'bundles' | 'music' | 'lifestyle' | 'sports'
    moveMoreDockFilter: 'all', // 'all' | 'trip' | 'experiences' | 'rewards'
    movetixCountry: 'All Countries', // 'All Countries' | 'Malaysia' | 'Indonesia' | 'Thailand' | 'Vietnam'
    movetixCat: 'all', // 'all' | 'bundles' | 'music' | 'lifestyle' | 'sports'
    movetixSearchQuery: '',
    movetixUnit: 'cash', // 'cash' | 'pts'
    movetixSelectedId: 'tix-dwp',
    movetixPkgMode: 'bundle', // 'ticket' | 'bundle'
    moveExpHubTab: 'movetix', // 'movetix' | 'attraction'
    moveAddonsHubTab: 'dutyfree', // 'dutyfree' | 'insurance' | 'esim'
    movePassesHubTab: 'asean', // 'asean' | 'ikhlas' | 'gifts'
    moveGiftTheme: 'voyage', // 'voyage' | 'birthday' | 'thanks' | 'festive'
    moveGiftAmountMyr: 100,

    voucherMode: 'owned',
    activityMode: 'recent',
    tierPerksTab: 'gold', // 'red' | 'redplus' | 'gold' | 'platinum' | 'black'
    tiersShowAllRows: false,
    dealsMode: 'matched', // 'matched' | 'all'
    homeShopCat: 'all',
    affiliateCatFilter: 'all',

    // Intermediary flight search states (Hub Home > Offer Search > Search Results > Payments)
    selectedHub: 'Kuala Lumpur',
    companionTripType: 'oneway', // 'oneway' | 'return'
    companionCatFilter: 'all', // 'all' | 'domestic' | 'asean' | 'midhaul'
    companionSearchQuery: '',
    cpDest: 'Bali',
    cpDepartOffset: 8, // starts on earliest eligible date (8..60 days from today)
    cpReturnOffset: 12, // clamped [cpDepartOffset + 1, 60]
    cpLegStep: 'outbound', // 'outbound' | 'inbound'
    cpOutboundSelection: null,
    cpUsePass: true,
    cpDisplayCurrency: 'myr', // 'myr' | 'pts'
    cpPaxLockHint: false,

    fixedViewMode: 'catalogue', // 'catalogue' | 'map'
    fixedTierFilter: 'all', // 'all' | 't0' | 't1' | 't2' | 't3' | 't4'
    fixedSearchQuery: '',
    fixedSelectedRoute: null,
    fixedDest: 'Bali',
    fixedDepartOffset: 60, // starts on earliest eligible date (60+ days from today)
    fixedPax: 1, // 1..4 passengers

    finalCallFilter: 'all', // 'all' | 'urgent' | 'week1' | 'week2'
    fcRouteId: 'fc-lgk',
    fcDepartOffset: 1, // starts on earliest eligible date (1..15 days from today)
    fcPax: 1,

    flightSortMode: 'cheapest', // 'cheapest' | 'earliest' | 'late'
    rewardsEntitlementDb: [],

    calcPartner: 'binfinite',
    calcSteps: 1,
    xchMethod: 'code', // 'code' (Points Code & Banks — Primary) | 'instant' (Selected API Partners)
    xchCodeSource: 'bank', // 'bank' (Bank-by-bank guide) | 'other' (Gift cards & partner vouchers)
    xchBankCountry: 'all', // 'all' | 'MY' | 'TH' | 'PH' | 'SG' | 'ID'
    xchSelectedBank: 'bk-maybank',
    xchCountryFilter: 'all', // 'all' | 'MY' | 'TH' | 'GLOBAL'
    xchIdCopied: false,
    xchCodeInput: 'MBB-AA-1000',
    xchCodePts: 1000,
    xchCodeSourceLabel: 'Maybank TreatsPoints Code',
    xchLastToast: '',
    xchLinkingPartnerId: null,
    xchAccountInputs: {
      binfinite: '6298 4410 8821 4829',
      petronas: '7083 8100 9942 1104',
      sunway: '8812 0451 3390',
      rakuten: 'RT-904821',
      milk: '082-9410-7721',
      the1: '081-234-5678',
    },
    linkedXchangePartners: {
      binfinite: true,
      petronas: false,
      sunway: false,
      rakuten: false,
      milk: false,
      the1: false,
    },

    checkoutPtsMode: '50', // '0' | '25' | '50' | '75' | '100' | 'custom' (Choose)
    checkoutCustomPct: 50,
    checkoutCustomPts: null, // Exact points typed by user when mode === 'custom'
    checkoutPtsInputRaw: null, // Live typing buffer for exact points input
    checkoutPayMethod: 'card', // 'card' | 'fpx'
    redPlusPlanDur: '1yr', // '1yr' | '2yr'

    // AirAsia Cards Visual Points Value Explorer (airasiacards.com/th/en)
    cardPartnerKey: 'bbl', // 'bbl' (TH) | 'hlb' (MY) | 'rcbc' (PH) | 'permata' (ID)
    cardHomeSpendStep: 3, // 1..6 slider step on home screen
    cardCalcFlightStep: 3, // 1..5 in detail calculator
    cardCalcMoveStep: 3, // 1..5 in detail calculator
    cardCalcDailyStep: 3, // 1..5 in detail calculator

    // AirAsia Kids Club (MVP+ V2 onwards — Ages 2–12 earn & pool points to parent)
    kidsClubMembers: [
      { id: 'kid-mia', name: 'Mia', age: 8, bud: 'pao', pendingPts: 420, totalPooled: 0 },
    ],
    kidsAddOpen: false,
    kidsNewName: '',
    kidsNewAge: 6,
    kidsNewBud: 'ogden',
    kidsSavedVouchers: {},

    activeVoucherId: 'v-zus-10',
    copiedVoucherCode: false,
    ownedVouchers: PERSONAS.starter.vouchers.map((v) => ({ ...v })),

    claimVouchers: [
      { id: 'c-zus', brand: 'ZUS Coffee', badge: 'ZUS', badgeBg: '#12284C', title: 'ZUS Coffee RM 10 Voucher', sub: 'Food & Drink · Scan QR in-store', cost: 950, cashMyr: 10 },
      { id: 'c-tealive', brand: 'Tealive', badge: 'TL', badgeBg: '#5B21B6', title: 'Tealive RM 10 e-Voucher', sub: 'Food & Drink · Scan QR in-store', cost: 950, cashMyr: 10 },
      { id: 'c-fm', brand: 'FamilyMart', badge: 'FM', badgeBg: '#0284C7', title: 'FamilyMart RM 10 Voucher', sub: 'Convenience · Scan QR in-store', cost: 950, cashMyr: 10 },
      { id: 'c-watsons', brand: 'Watsons', badge: 'WT', badgeBg: '#0D9488', title: 'Watsons RM 25 e-Voucher', sub: 'Health & Beauty · Scan QR in-store', cost: 2500, cashMyr: 25 },
    ],
  };

  let mobileLeafletMap = null;
  let mobileMapLayerGroup = null;
  let hotelLandmarkLayerGroup = null;

  function fmt(n) {
    return Number(n).toLocaleString('en-US');
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tierColorForPts(pts) {
    if (pts === 0) return '#0D9488';
    if (pts <= 2500) return '#2563EB';
    if (pts <= 5800) return '#D97706';
    if (pts <= 16800) return '#E81932';
    return '#4338CA';
  }

  function tierBucketForPts(pts) {
    if (pts === 0) return 't0';
    if (pts <= 2500) return 't1';
    if (pts <= 5800) return 't2';
    if (pts <= 16800) return 't3';
    return 't4';
  }

  const CITY_PHOTOS = {
    'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=280&q=80',
    'Langkawi': 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=280&q=80',
    'Singapore': 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=280&q=80',
    'Phuket': 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=280&q=80',
    'Krabi': 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=280&q=80',
    'Penang': 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=280&q=80',
    'Kuching': 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=280&q=80',
    'Chiang Mai': 'https://images.unsplash.com/photo-1512553353614-82a7370096dc?auto=format&fit=crop&w=280&q=80',
    'Da Nang': 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=280&q=80',
    'Kota Kinabalu': 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=280&q=80',
    'Ho Chi Minh City': 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=280&q=80',
    'Taipei': 'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=280&q=80',
    'Bangkok Don Mueang': 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=280&q=80',
    'Phu Quoc': 'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=280&q=80',
    'Hong Kong': 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=280&q=80',
    'Guangzhou': 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=280&q=80',
    'Seoul': 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=280&q=80',
    'Tokyo': 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=280&q=80',
    'Fukuoka': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=280&q=80',
    'Osaka': 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=280&q=80',
    'Johor Bahru': 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=280&q=80',
    'Jakarta': 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=280&q=80',
    'Kuala Lumpur': 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=280&q=80',
    'Manila': 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=280&q=80',
    'Almaty': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=280&q=80',
    'Istanbul': 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=280&q=80',
    'Sydney': 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=280&q=80',
    'Perth': 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=280&q=80',
  };

  const COUNTRY_PHOTOS = {
    'Malaysia': 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=280&q=80',
    'Thailand': 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=280&q=80',
    'Indonesia': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=280&q=80',
    'Vietnam': 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=280&q=80',
    'Philippines': 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=280&q=80',
    'China': 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=280&q=80',
    'Japan': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=280&q=80',
    'South Korea': 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=280&q=80',
    'India': 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=280&q=80',
    'Australia': 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=280&q=80',
    'Taiwan': 'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=280&q=80',
    'Singapore': 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=280&q=80',
  };

  function getDestPhoto(city, country) {
    return (
      CITY_PHOTOS[city] ||
      COUNTRY_PHOTOS[country] ||
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=280&q=80'
    );
  }

  function destThumbHtml(city, country, code) {
    const src = getDestPhoto(city, country);
    return `
      <div class="cat-dest-thumb-wrap">
        <img class="cat-dest-thumb" src="${esc(src)}" alt="${esc(city)}" loading="lazy" onerror="this.style.display='none'" />
        <span class="cat-dest-code-tag">${esc(code)}</span>
      </div>
    `;
  }

  function iconSvg(kind) {
    if (kind === 'ticket' || kind === 'seat') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>';
    }
    if (kind === 'meal') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>';
    }
    if (kind === 'bag' || kind === 'shop') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
    }
    if (kind === 'car') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2-4H8L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>';
    }
    if (kind === 'plane') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>';
    }
    if (kind === 'users') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
    }
    if (kind === 'crown') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 3h12l4 6-10 12L2 9z"/></svg>';
    }
    if (kind === 'card') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>';
    }
    if (kind === 'grid') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/></svg>';
    }
    if (kind === 'lounge') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 11h20v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5Z"/><path d="M6 18v3M18 18v3"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z"/></svg>';
  }

  const els = {
    phoneFrame: document.querySelector('.phone-frame'),
    scrollRoot: document.getElementById('scrollRoot'),
    heroTierDot: document.getElementById('heroTierDot'),
    heroTierLabel: document.getElementById('heroTierLabel'),
    heroUpgradeText: document.getElementById('heroUpgradeText'),
    heroScrolledPtsWrap: document.getElementById('heroScrolledPtsWrap'),
    heroScrolledPtsText: document.getElementById('heroScrolledPtsText'),
    heroHexBadge: document.getElementById('heroHexBadge'),
    heroBalanceCenter: document.getElementById('heroBalanceCenter'),
    balancePtsText: document.getElementById('balancePtsText'),
    companionLabelText: document.getElementById('companionLabelText'),
    zeroCompanionLabelText: document.getElementById('zeroCompanionLabelText'),
    zeroOpenCompanionBtn: document.getElementById('zeroOpenCompanionBtn'),
    zeroHeroUpgradeBtn: document.getElementById('zeroHeroUpgradeBtn'),

    webActivityTopBtn: document.getElementById('webActivityTopBtn'),
    webUpgradeHeroBtn: document.getElementById('webUpgradeHeroBtn'),
    webTierDot: document.getElementById('webTierDot'),
    webTierLabel: document.getElementById('webTierLabel'),
    webUpgradeText: document.getElementById('webUpgradeText'),
    webScrolledPtsWrap: document.getElementById('webScrolledPtsWrap'),
    webScrolledPtsText: document.getElementById('webScrolledPtsText'),

    openCompanionBtn: document.getElementById('openCompanionBtn'),
    openUpgradeHeroBtn: document.getElementById('openUpgradeHeroBtn'),
    webNavTiersBtn: document.getElementById('webNavTiersBtn'),
    openActivityTopBtn: document.getElementById('openActivityTopBtn'),
    studioOpenXchangeBtn: document.getElementById('studioOpenXchangeBtn'),
    openXchangeBannerBtn: document.getElementById('openXchangeBannerBtn'),
    openXchangeMainBtn: document.getElementById('openXchangeMainBtn'),

    cardFinalCall: document.getElementById('cardFinalCall'),
    cardCompanion: document.getElementById('cardCompanion'),
    cardFixedMap: document.getElementById('cardFixedMap'),
    cardKidsClub: document.getElementById('cardKidsClub'),
    cardKidsClubPill: document.getElementById('cardKidsClubPill'),
    cardKidsPoolSub: document.getElementById('cardKidsPoolSub'),
    cardGoldPlus: document.getElementById('cardGoldPlus'),

    openAllDealsBtn: document.getElementById('openAllDealsBtn'),
    dealsRedeemContainer: document.getElementById('dealsRedeemContainer'),
    homeShopCatStrip: document.getElementById('homeShopCatStrip'),
    openAllAffiliatesBtn: document.getElementById('openAllAffiliatesBtn'),
    affiliatePartnersList: document.getElementById('affiliatePartnersList'),
    cardsVisualSectionContainer: document.getElementById('cardsVisualSectionContainer'),

    voucherWalletCountPill: document.getElementById('voucherWalletCountPill'),
    topVoucherCountBadge: document.getElementById('topVoucherCountBadge'),
    voucherListContainer: document.getElementById('voucherListContainer'),
    activityListContainer: document.getElementById('activityListContainer'),

    detailOverlay: document.getElementById('detailOverlay'),
    moveHomeScreen: document.getElementById('moveHomeScreen'),
    moveBrandLogoBtn: document.getElementById('moveBrandLogoBtn'),
    moveHomeRewardsPill: document.getElementById('moveHomeRewardsPill'),
    moveHomeTierDot: document.getElementById('moveHomeTierDot'),
    moveHomeTierLabel: document.getElementById('moveHomeTierLabel'),
    moveHomePtsText: document.getElementById('moveHomePtsText'),
    moveHomePayBtn: document.getElementById('moveHomePayBtn'),
    moveHomeSearchMount: document.getElementById('moveHomeSearchMount'),
    moveHomeRewardsMount: document.getElementById('moveHomeRewardsMount'),
    moveHomeHotelsContainer: document.getElementById('moveHomeHotelsContainer'),
    moveSeeAllHotelsBtn: document.getElementById('moveSeeAllHotelsBtn'),
    moveDropsTrioGrid: document.getElementById('moveDropsTrioGrid'),
    moveHomeMovetixCats: document.getElementById('moveHomeMovetixCats'),
    moveHomeMovetixContainer: document.getElementById('moveHomeMovetixContainer'),
    moveSeeAllMovetixBtn: document.getElementById('moveSeeAllMovetixBtn'),
    moveHomeMoreDockMount: document.getElementById('moveHomeMoreDockMount'),
    moveOpenAllMoreBtn: document.getElementById('moveOpenAllMoreBtn'),
    moveHomePromoBtn: document.getElementById('moveHomePromoBtn'),
    mobileBackToMoveBtn: document.getElementById('mobileBackToMoveBtn'),
    moveNavHomeBtn: document.getElementById('moveNavHomeBtn'),
    moveNavRewardsBtn: document.getElementById('moveNavRewardsBtn'),
    moveCalendarOverlay: document.getElementById('moveCalendarOverlay'),
    moveCalendarBackdrop: document.getElementById('moveCalendarBackdrop'),
    moveCalendarHeaderMount: document.getElementById('moveCalendarHeaderMount'),
    moveCalendarMonthsMount: document.getElementById('moveCalendarMonthsMount'),
    moveCalendarFooterMount: document.getElementById('moveCalendarFooterMount'),
    moveSubSheetOverlay: document.getElementById('moveSubSheetOverlay'),
    moveSubSheetBackdrop: document.getElementById('moveSubSheetBackdrop'),
    moveSubSheetHeaderMount: document.getElementById('moveSubSheetHeaderMount'),
    moveSubSheetBodyMount: document.getElementById('moveSubSheetBodyMount'),
    moveSubSheetFooterMount: document.getElementById('moveSubSheetFooterMount'),
    detailScroll: document.getElementById('detailScroll'),
    detailBackBtn: document.getElementById('detailBackBtn'),
    detailTierPtsBtn: document.getElementById('detailTierPtsBtn'),
    detailTierDot: document.getElementById('detailTierDot'),
    detailTierLabel: document.getElementById('detailTierLabel'),
    detailBalancePill: document.getElementById('detailBalancePill'),
    detailBodyContent: document.getElementById('detailBodyContent'),
    detailFooter: document.getElementById('detailFooter'),
  };

  function getLevelProgressSummary() {
    const xp = state.spendDone;
    if (state.tier === 'Black' || xp >= 30000) {
      return {
        currentLabel: 'Black',
        currentKey: 'black',
        nextLabel: null,
        nextKey: 'black',
        xpDone: xp,
        xpTarget: 30000,
        xpRemaining: 0,
        bandPct: 100,
        overallPct: 100,
        distanceShort: 'Top tier unlocked',
        subLine: `${fmt(xp)} XP earned · Black status active (≥ 30,000 XP)`,
        journeyHint: 'You have unlocked the highest AirAsia Rewards tier.',
      };
    }
    if (state.tier === 'Platinum' || xp >= 12000) {
      const rem = Math.max(0, 30000 - xp);
      const bandPct = Math.max(8, Math.min(100, Math.round(((xp - 12000) / 18000) * 100)));
      return {
        currentLabel: 'Platinum',
        currentKey: 'platinum',
        nextLabel: 'Black',
        nextKey: 'black',
        xpDone: xp,
        xpTarget: 30000,
        xpRemaining: rem,
        bandPct,
        overallPct: Math.min(96, Math.round(66 + ((xp - 12000) / 18000) * 34)),
        distanceShort: `${fmt(rem)} XP to Black`,
        subLine: `${fmt(xp)} / 30,000 XP (RM 1 = 1 XP)`,
        journeyHint: `Spend RM ${fmt(rem)} more on AirAsia flights & MOVE to reach Black.`,
      };
    }
    if (state.tier.startsWith('Gold') || state.hasGoldPlus || xp >= 6000) {
      const effectiveXp = Math.max(6000, xp);
      const rem = Math.max(0, 12000 - effectiveXp);
      const bandPct = Math.max(8, Math.min(100, Math.round(((effectiveXp - 6000) / 6000) * 100)));
      return {
        currentLabel: state.tier,
        currentKey: 'gold',
        nextLabel: 'Platinum',
        nextKey: 'platinum',
        xpDone: effectiveXp,
        xpTarget: 12000,
        xpRemaining: rem,
        bandPct,
        overallPct: Math.min(66, Math.round(33 + ((effectiveXp - 6000) / 6000) * 33)),
        distanceShort: `${fmt(rem)} XP to Platinum`,
        subLine: `${fmt(effectiveXp)} / 12,000 XP (RM 1 = 1 XP)`,
        journeyHint: `Spend RM ${fmt(rem)} more on flights & MOVE — or fast-track via an AirAsia Cobrand card.`,
      };
    }
    const rem = Math.max(0, 6000 - xp);
    const bandPct = Math.max(6, Math.min(100, Math.round((xp / 6000) * 100)));
    return {
      currentLabel: state.tier,
      currentKey: state.redPlusCount > 0 ? 'redplus' : 'red',
      nextLabel: 'Gold',
      nextKey: 'gold',
      xpDone: xp,
      xpTarget: 6000,
      xpRemaining: rem,
      bandPct,
      overallPct: Math.max(4, Math.round((xp / 6000) * 33)),
      distanceShort: `${fmt(rem)} XP to Gold`,
      subLine: `${fmt(xp)} / 6,000 XP (RM 1 = 1 XP)`,
      journeyHint: `Spend RM ${fmt(rem)} more on AirAsia flights & MOVE — or fast-track instantly with Red+ / Gold+.`,
    };
  }

  function syncScrolledBalanceState() {
    if (!els.phoneFrame || !els.scrollRoot) return;
    let passedHeroBalance = els.scrollRoot.scrollTop > 52;
    const anchorEl = state.points <= 0 ? els.heroBalanceCenter : els.balancePtsText;
    if (anchorEl && els.scrollRoot.scrollTop > 4) {
      const balRect = anchorEl.getBoundingClientRect();
      const rootRect = els.scrollRoot.getBoundingClientRect();
      if (balRect.height > 0 && rootRect.height > 0) {
        passedHeroBalance = balRect.bottom <= rootRect.top + 10;
      }
    } else if (els.scrollRoot.scrollTop <= 4) {
      passedHeroBalance = false;
    }
    els.phoneFrame.classList.toggle('is-scrolled', passedHeroBalance);
  }

  function renderHero() {
    const ptsFormatted = fmt(state.points);
    const upgradeLabel = state.tier === 'Black' ? 'Tiers' : 'Upgrade';
    if (els.phoneFrame) {
      els.phoneFrame.classList.toggle('is-zero-points', state.points <= 0);
    }

    els.heroTierDot.style.background = state.tierColor;
    els.heroTierLabel.textContent = state.tier;
    els.heroUpgradeText.textContent = upgradeLabel;
    if (els.heroScrolledPtsText) els.heroScrolledPtsText.textContent = ptsFormatted;
    if (els.heroScrolledPtsWrap) {
      const hex = els.heroScrolledPtsWrap.querySelector('svg');
      if (hex) hex.style.color = state.tierColor;
    }

    if (els.webTierDot) els.webTierDot.style.background = state.tierColor;
    if (els.webTierLabel) els.webTierLabel.textContent = state.tier;
    if (els.webUpgradeText) els.webUpgradeText.textContent = upgradeLabel;
    if (els.webScrolledPtsText) els.webScrolledPtsText.textContent = ptsFormatted;
    if (els.webScrolledPtsWrap) {
      const webHex = els.webScrolledPtsWrap.querySelector('svg');
      if (webHex) webHex.style.color = state.tierColor;
    }

    if (els.detailTierDot) els.detailTierDot.style.background = state.tierColor;
    if (els.detailTierLabel) els.detailTierLabel.textContent = state.tier;
    els.detailBalancePill.textContent = ptsFormatted;
    if (els.detailTierPtsBtn) {
      const detHex = els.detailTierPtsBtn.querySelector('svg');
      if (detHex) detHex.style.color = state.tierColor;
    }

    els.balancePtsText.textContent = ptsFormatted;
    els.heroHexBadge.style.color = state.tierColor;

    const passes = state.companionPasses;
    const passText = passes === 1 ? '1 Pass' : `${passes} Passes`;
    els.companionLabelText.textContent = passText;
    if (els.zeroCompanionLabelText) {
      els.zeroCompanionLabelText.textContent = passText;
    }

    const kidsList = state.kidsClubMembers || [];
    const poolablePts = kidsList.reduce((acc, k) => acc + (k.pendingPts || 0), 0);
    if (els.cardKidsClubPill) {
      els.cardKidsClubPill.textContent =
        poolablePts > 0
          ? `+${fmt(poolablePts)} pts ready`
          : kidsList.length === 1
          ? '1 Kid linked'
          : `${kidsList.length} Kids linked`;
    }
    if (els.cardKidsPoolSub) {
      els.cardKidsPoolSub.textContent = poolablePts > 0 ? `+${fmt(poolablePts)} pts` : '100% pooled';
    }

    // Sync MOVE Home Header Pill & Rewards Wallet Bridge Card
    if (els.moveHomeTierDot) els.moveHomeTierDot.style.background = state.tierColor;
    if (els.moveHomeTierLabel) els.moveHomeTierLabel.textContent = state.tier;
    if (els.moveHomePtsText) els.moveHomePtsText.textContent = ptsFormatted;
    if (els.moveHomeRewardsPill) {
      const mhHex = els.moveHomeRewardsPill.querySelector('.move-rp-hex');
      if (mhHex) mhHex.style.color = state.tierColor;
    }
    renderMoveRewardsBridge();
  }

  function applyPersona(key) {
    const p = PERSONAS[key];
    if (!p) return;
    state.persona = key;
    state.points = p.points;
    state.tier = p.tier;
    state.rateLabel = p.rateLabel;
    state.redPlusCount = p.redPlusCount;
    state.hasGoldPlus = p.hasGoldPlus;
    state.tierColor = p.tierColor;
    state.nextTier = p.nextTier;
    state.flightsDone = p.flightsDone;
    state.flightsTarget = p.flightsTarget;
    state.spendDone = p.spendDone;
    state.spendTarget = p.spendTarget;
    state.companionPasses = p.companionPasses;
    state.ownedVouchers = p.vouchers.map((v) => ({ ...v }));

    const prog = getLevelProgressSummary();
    state.tierPerksTab = prog.nextKey || prog.currentKey;

    document.querySelectorAll('.persona-btn[data-persona]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.persona === key);
    });

    renderHero();
    renderDealsRedeemSection();
    renderAffiliatePartnersSection();
    renderVouchersSection();
    renderActivitySection();

    if (!els.detailOverlay.hidden) {
      if (state.currentDetailView === 'tiers') openTiersUpgradePage(state.tierPerksTab);
      else if (state.currentDetailView === 'companion') openCompanionPassDetail();
      else if (state.currentDetailView === 'cp-results') openCompanionSearchResults();
      else if (state.currentDetailView === 'fixed') openFixedMapDetail();
      else if (state.currentDetailView === 'fixed-results') openFixedSearchResults();
      else if (state.currentDetailView === 'finalcall') openFinalCallDetail();
      else if (state.currentDetailView === 'fc-results') openFinalCallSearchResults();
      else if (state.currentDetailView === 'kidsclub') openKidsClubDetail();
      else if (state.currentDetailView === 'voucher-qr') openVoucherQrDetail();
      else if (state.currentDetailView === 'move-flight-results') openMoveFlightResults();
      else if (state.currentDetailView === 'move-bundle') openMoveBundleSheet(state.moveActiveBundleKey);
      else if (state.currentDetailView === 'move-hotel-results') openMoveHotelResults();
      else if (state.currentDetailView === 'move-hotel-map') refreshHotelMapMarkersAndUi(false);
      else if (state.currentDetailView === 'move-hotel-detail') openMoveHotelDetail(state.hotelActiveId, true);
      else if (state.currentDetailView === 'move-hotel-trip') openMoveHotelTripDetails(true);
      else if (state.currentDetailView === 'move-hotel-checkout') openMoveHotelCheckout(true);
      else if (state.currentDetailView === 'checkout' && state._lastCheckoutOpts) {
        openFlightCheckoutSheet(state._lastCheckoutOpts);
      }
    }
  }

  /* ==========================================================================
     AIRASIA TIERS & UPGRADES PAGE (Light UI Kit · Red · Red+ · Gold · Platinum · Black)
     - Native Light UI kit consistent with the rest of AirAsia Rewards
     - Clear XP distance from current level to next level
     - Accurate AirAsia upgrade mechanics (XP spend vs Red+ booster vs Gold+ 20k
       fast-track vs Cobrand credit cards vs spend-only Black)
     ========================================================================== */
  const AIRASIA_TIERS_DATA = {
    red: {
      key: 'red',
      name: 'Red',
      color: '#E81932',
      tintBg: 'linear-gradient(180deg, #FFF5F6 0%, #FFFFFF 100%)',
      xpRequired: 0,
      tagline: 'Free · 0 – 5,999 XP',
      waysTitle: 'How to get Red',
      ways: [
        { icon: 'points', title: 'Free for all members', sub: 'Automatic when you sign up', badge: 'RM 0' },
      ],
      eligibilityRows: [
        { k: 'Annual spend', v: '0 – 5,999 XP (RM 1 = 1 XP)' },
      ],
      perks: [
        { icon: 'points', title: 'Flight points', sub: 'Earn on every flight', pill: '1× base', cls: '' },
        { icon: 'bag', title: 'Hotels & SNAP', sub: 'Earn on MOVE bookings', pill: 'Included', cls: '' },
        { icon: 'plane', title: 'Fixed points flights', sub: '129 routes', pill: 'Included', cls: '' },
        { icon: 'ticket', title: 'Early sale access', sub: 'Book promos first', pill: 'Included', cls: '' },
      ],
    },
    redplus: {
      key: 'redplus',
      name: 'Red+',
      color: '#B91C1C',
      tintBg: 'linear-gradient(180deg, #FEF2F2 0%, #FFFFFF 100%)',
      xpRequired: null,
      tagline: 'Extra flight perks',
      waysTitle: 'Choose 1 pass',
      ways: [
        { icon: 'ticket', title: '1-year pass', sub: 'Instant perks on Red', badge: 'RM 129', selectDur: '1yr' },
        { icon: 'ticket', title: '2-year pass', sub: 'Save RM 19', badge: 'RM 239', selectDur: '2yr' },
      ],
      eligibilityRows: [
        { k: '1-year pass', v: 'RM 129 (one-off)' },
        { k: '2-year pass', v: 'RM 239 (one-off)' },
      ],
      perks: [
        { icon: 'points', title: 'Welcome bonus', sub: 'Instant points', pill: '+500 pts', cls: 'plus' },
        { icon: 'meal', title: 'Free meal & water*', sub: '4× meal + 4× water', pill: '4× each', cls: '' },
        { icon: 'bag', title: 'Bag & seat off*', sub: 'RM 20 bag + 2× RM 10 seat', pill: '3 vouchers', cls: '' },
        { icon: 'car', title: 'Duty-Free, RIDE & subs', sub: '10% off DF · RIDE · Viu & Game', pill: 'Unlimited', cls: '' },
      ],
    },
    gold: {
      key: 'gold',
      name: 'Gold',
      color: '#D97706',
      tintBg: 'linear-gradient(180deg, #FFFBEB 0%, #FFFFFF 100%)',
      xpRequired: 6000,
      tagline: '6,000 XP/yr · or Gold+',
      waysTitle: '3 ways to get Gold (pick 1)',
      ways: [
        { icon: 'plane', title: 'Fly & book on MOVE', sub: 'RM 1 spent = 1 XP', badge: '6,000 XP', wayAction: 'flights' },
        { icon: 'crown', title: 'Buy Gold+ fast-track', sub: 'First 20,000 passes', badge: 'RM 499', wayAction: 'goldplus' },
        { icon: 'card', title: 'MY AirAsia Card', sub: 'Spend under RM 9,000 / 3 mos', badge: 'Card perk', wayAction: 'card' },
      ],
      eligibilityRows: [
        { k: 'Fly & MOVE', v: '6,000 – 11,999 XP' },
        { k: 'Gold+ pass', v: 'RM 499 (first 20k)' },
        { k: 'MY card', v: 'Under RM 9,000 / 3 mos' },
      ],
      perks: [
        { icon: 'points', title: '2× more points', sub: '+200 bonus pts on upgrade', pill: '2× boost', cls: 'plus' },
        { icon: 'users', title: '50% off for 2 people*', sub: 'Companion Pass (1× on Gold+)', pill: '5× / yr', cls: '' },
        { icon: 'meal', title: 'Free meal & water*', sub: '1× meal + 1× water', pill: '1× each', cls: '' },
        { icon: 'plane', title: 'Early sale access', sub: 'Fixed fares & promos', pill: 'Included', cls: '' },
      ],
    },
    platinum: {
      key: 'platinum',
      name: 'Platinum',
      color: '#475569',
      tintBg: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)',
      xpRequired: 12000,
      tagline: '12,000 XP/yr · or AirAsia Card',
      waysTitle: '2 ways to get Platinum (pick 1)',
      ways: [
        { icon: 'plane', title: 'Fly & book on MOVE', sub: 'RM 1 spent = 1 XP', badge: '12,000 XP', wayAction: 'flights' },
        { icon: 'card', title: 'AirAsia Credit Card', sub: 'MY · TH · ID · PH', badge: 'Fast-track', wayAction: 'card' },
      ],
      eligibilityRows: [
        { k: 'Fly & MOVE', v: '12,000 – 29,999 XP' },
        { k: 'MY card', v: 'RM 9,000 / 3 mos' },
        { k: 'TH card', v: 'THB 100k / yr + 5k MOVE' },
        { k: 'ID card', v: 'IDR 21m / yr' },
        { k: 'PH card', v: 'PHP 200k / yr (or 5k MOVE)' },
      ],
      perks: [
        { icon: 'points', title: '4× flight points', sub: '+300 bonus pts on upgrade', pill: '4× boost', cls: 'plus' },
        { icon: 'users', title: '50% off for 2 people*', sub: 'Companion Pass', pill: '10× / yr', cls: '' },
        { icon: 'plane', title: 'Skip airport queues', sub: 'Fast check-in, board & bag', pill: 'VIP', cls: '' },
        { icon: 'meal', title: 'Free meal & water*', sub: '2× meal + 2× water', pill: '2× each', cls: '' },
      ],
    },
    black: {
      key: 'black',
      name: 'Black',
      color: '#111317',
      tintBg: 'linear-gradient(180deg, #F3F4F6 0%, #FFFFFF 100%)',
      xpRequired: 30000,
      tagline: '30,000+ XP/yr · Top tier',
      waysTitle: 'How to get Black',
      ways: [
        { icon: 'plane', title: 'Fly & book on MOVE', sub: 'Spend only — no shortcuts', badge: '30,000 XP' },
      ],
      eligibilityRows: [
        { k: 'Fly & MOVE', v: '30,000+ XP / year' },
        { k: 'Fast-track', v: 'None (spend only)' },
      ],
      perks: [
        { icon: 'points', title: '8× flight points', sub: '+500 bonus pts on upgrade', pill: '8× boost', cls: 'plus' },
        { icon: 'users', title: '50% off for 2 people*', sub: 'Companion Pass', pill: '20× / yr', cls: '' },
        { icon: 'lounge', title: 'Free airport lounge*', sub: '1× Lounge + VIP airport', pill: '1× pass', cls: '' },
        { icon: 'bag', title: 'Free bag, seats & meals*', sub: '+10kg bag · 2 seats · 4 meals', pill: 'Included', cls: '' },
      ],
    },
  };

  const OFFICIAL_TABLE_ALL_ROWS = [
    {
      label: 'AirAsia Flight Points Multiplier',
      vals: { red: '1× base', redplus: '1× base', gold: '2× boost', platinum: '4× boost', black: '8× boost' },
    },
    {
      label: 'MOVE Points Multiplier (Hotels, SNAP, Duty-Free)',
      vals: { red: 'Base', redplus: 'Base', gold: '4× vs Red', platinum: '7× vs Red', black: '12× vs Red' },
    },
    {
      label: 'Welcome Bonus Points',
      vals: { red: '—', redplus: '500 pts', gold: '200 pts¹', platinum: '300 pts¹', black: '500 pts¹' },
    },
    {
      label: 'Fixed Fares (Defined points per route)',
      vals: { red: 'Included ✓', redplus: 'Included ✓', gold: 'Included ✓', platinum: 'Included ✓', black: 'Included ✓' },
    },
    {
      label: 'Priority Booking for Campaigns',
      vals: { red: 'Included ✓', redplus: 'Included ✓', gold: 'Included ✓', platinum: 'Included ✓', black: 'Included ✓' },
    },
    {
      label: 'Companion Pass* (50% off for 2)',
      vals: { red: '—', redplus: '—', gold: '5× (1× Gold+)', platinum: '10×', black: '20×' },
    },
    {
      label: 'Priority Check-In',
      vals: { red: '—', redplus: '—', gold: '—', platinum: 'Included ✓', black: 'Included ✓' },
    },
    {
      label: 'Priority Boarding',
      vals: { red: '—', redplus: '—', gold: '—', platinum: 'Included ✓', black: 'Included ✓' },
    },
    {
      label: 'Express Baggage',
      vals: { red: '—', redplus: '—', gold: '—', platinum: 'Included ✓', black: 'Included ✓' },
    },
    {
      label: 'Complimentary Hot Meal* (pre-book)',
      vals: { red: '—', redplus: '4×', gold: '1×', platinum: '2×', black: '4×' },
    },
    {
      label: 'Complimentary Mineral Water* (pre-book)',
      vals: { red: '—', redplus: '4×', gold: '1×', platinum: '2×', black: '4×' },
    },
    {
      label: 'Check-in Baggage Perk* (pre-book)',
      vals: { red: '—', redplus: 'RM 20 × 1', gold: '—', platinum: '—', black: '+10kg on 20kg × 1' },
    },
    {
      label: 'Seat Selection Perk* (pre-book)',
      vals: { red: '—', redplus: 'RM 10 × 2', gold: '—', platinum: '—', black: 'Std Seats × 2' },
    },
    {
      label: 'Premium Lounge Access*',
      vals: { red: '—', redplus: '—', gold: '—', platinum: '—', black: '1×' },
    },
    {
      label: 'Unlimited 10% Duty-Free Discount',
      vals: { red: '—', redplus: 'Unlimited', gold: '—', platinum: '—', black: '—' },
    },
    {
      label: 'Unlimited AirAsia RIDE (RM 9 & RM 3 off)',
      vals: { red: '—', redplus: 'Unlimited', gold: '—', platinum: '—', black: '—' },
    },
    {
      label: 'Viu 2-month subscription',
      vals: { red: '—', redplus: '1×', gold: '—', platinum: '—', black: '—' },
    },
    {
      label: 'Mobile Game subscription',
      vals: { red: '—', redplus: '1×', gold: '—', platinum: '—', black: '—' },
    },
  ];

  /* ==========================================================================
     FEATURED REWARDS (Revolut Screenshot 3 Visual Cards + Points Bar)
     ========================================================================== */
  const CURRENT_DEALS_CATALOGUE = [
    {
      id: 'dl-esim',
      title: 'FREE 1GB Klook Travel eSIM',
      sub: 'Travel eSIM · Instant digital activation',
      pts: 5,
      rrpMyr: 6.4,
      icon: 'ticket',
      img: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-zus',
      title: 'RM 10 ZUS Coffee voucher',
      sub: 'Food & Drink · Instant in-app barcode',
      pts: 125,
      rrpMyr: 10.0,
      icon: 'meal',
      img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-ride5',
      title: 'RM 10 airasia ride voucher',
      sub: 'Airport & city rides · Min. spend RM 15',
      pts: 200,
      rrpMyr: 10.0,
      icon: 'car',
      img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-tealive',
      title: 'RM 10 Tealive / FamilyMart',
      sub: 'Food & Drink · Nationwide outlets',
      pts: 350,
      rrpMyr: 10.0,
      icon: 'meal',
      img: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-watsons',
      title: 'RM 25 Watsons gift card',
      sub: 'Health & Beauty · Online & in-store',
      pts: 2500,
      rrpMyr: 25.0,
      icon: 'shop',
      img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-sephora',
      title: 'RM 50 Sephora gift card',
      sub: 'Beauty & Skincare · Instant code',
      pts: 5500,
      rrpMyr: 50.0,
      icon: 'shop',
      img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-lounge',
      title: 'Plaza Premium Lounge Pass',
      sub: 'KLIA T1 / T2 & regional · 3h access',
      pts: 9500,
      rrpMyr: 138.0,
      icon: 'star',
      img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-zalora',
      title: 'RM 300 Zalora / adidas card',
      sub: 'Fashion & Sportswear · Online mall',
      pts: 28000,
      rrpMyr: 300.0,
      icon: 'bag',
      img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=360&q=80',
    },
    {
      id: 'dl-airpods',
      title: 'Apple AirPods 4 (Urban Republic)',
      sub: 'Electronics · Official MY warranty',
      pts: 38000,
      rrpMyr: 599.0,
      icon: 'star',
      img: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=360&q=80',
    },
  ];

  /* ==========================================================================
     SHOPS & AFFILIATE PARTNERS (Revolut Screenshot 1, 2 & 4 Visual Cards)
     ========================================================================== */
  const AFFILIATE_PARTNERS = [
    {
      id: 'aff-adidas',
      name: 'adidas',
      badge: 'ad',
      bg: '#111317',
      color: '#FFFFFF',
      cat: 'fashion',
      sub: 'Earn & redeem',
      promoLine: 'The mid-year sale is here',
      multLabel: '2.5× bonus',
      rate: '2.5× bonus points',
      boosted: true,
      hasGift: true,
      channel: 'Online & App',
      img: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'aff-shopee',
      name: 'Shopee',
      badge: 'SP',
      bg: '#EE4D2D',
      color: '#FFFFFF',
      cat: 'tech',
      sub: 'Earn & redeem',
      promoLine: 'Mall & daily essentials',
      multLabel: '8× bonus',
      rate: 'Up to 8× bonus points',
      boosted: true,
      hasGift: true,
      channel: 'Online & App',
      img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'aff-urban',
      name: 'Apple · Urban Republic',
      badge: 'UR',
      bg: '#1D4ED8',
      color: '#FFFFFF',
      cat: 'tech',
      sub: 'Earn & redeem',
      promoLine: 'iPhone, Mac & AirPods',
      multLabel: '2× bonus',
      rate: '2× bonus points',
      boosted: false,
      hasGift: true,
      channel: 'Online & In-store',
      img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'aff-sephora',
      name: 'Sephora',
      badge: 'SE',
      bg: '#111317',
      color: '#FFFFFF',
      cat: 'food',
      sub: 'Earn & redeem',
      promoLine: 'Skincare & fragrance',
      multLabel: '5× bonus',
      rate: '5× bonus points',
      boosted: false,
      hasGift: true,
      channel: 'Online',
      img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'aff-lazada',
      name: 'Lazada',
      badge: 'LZ',
      bg: '#1E40AF',
      color: '#FFFFFF',
      cat: 'tech',
      sub: 'Earn',
      promoLine: 'LazMall verified brands',
      multLabel: '6× bonus',
      rate: 'Up to 6× bonus points',
      boosted: false,
      hasGift: false,
      channel: 'Online & App',
      img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'aff-klook',
      name: 'Klook',
      badge: 'KL',
      bg: '#EA580C',
      color: '#FFFFFF',
      cat: 'travel',
      sub: 'Earn & redeem',
      promoLine: 'Tours, rail & theme parks',
      multLabel: '8× bonus',
      rate: '8× bonus points',
      boosted: true,
      hasGift: true,
      channel: 'Online & App',
      img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80',
    },
  ];

  function hexTinySvg() {
    return '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z"/></svg>';
  }

  function renderShopLogoInner(p, px = 20) {
    if (p.id === 'aff-shopee') {
      return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8.5 7.5a3.5 3.5 0 0 1 7 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M5.2 7.5h13.6l-.9 11.4a2 2 0 0 1-2 1.85H8.1a2 2 0 0 1-2-1.85L5.2 7.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M14.2 11.8c-.3-.6-1.1-1-2.2-1-1.3 0-2.1.6-2.1 1.45 0 2.05 4.4 1.15 4.4 3.35 0 .95-.95 1.65-2.35 1.65-1.2 0-2.1-.45-2.45-1.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      </svg>`;
    }
    if (p.id === 'aff-adidas') {
      return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <polygon points="4.2,17.5 6.9,15.9 9.2,19.8 5.5,19.8"/>
        <polygon points="8.7,14.2 11.4,12.6 15.6,19.8 11.9,19.8"/>
        <polygon points="13.2,10.8 15.9,9.2 22.1,19.8 18.4,19.8"/>
      </svg>`;
    }
    if (p.id === 'aff-lazada') {
      return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19.2 4.5 14.5V8.4L8.6 6l3.4 2.1L15.4 6l4.1 2.4v6.1L12 19.2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M12 8.1v11.1" stroke="currentColor" stroke-width="1.8"/>
      </svg>`;
    }
    if (p.id === 'aff-klook') {
      return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.5 5.5v13M16.8 6l-6.8 6 6.8 6.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    if (p.id === 'aff-sephora') {
      return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.5 4.5C9.5 7 9 10.2 12 12.2c3 2 2.5 5.2-1.5 7.3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }
    return `<span style="font-weight:800;letter-spacing:-0.03em;">${esc(p.badge)}</span>`;
  }

  function renderFeaturedCardHtml(d, userPts, fullWidthInGrid) {
    const pct = userPts <= 0 ? 0 : Math.max(8, Math.min(100, Math.round((userPts / d.pts) * 100)));
    const ready = userPts >= d.pts;
    return `
      <button type="button" class="rev-feat-card" data-redeem-deal="${esc(d.id)}" ${fullWidthInGrid ? 'style="width:100%;"' : ''}>
        <div class="rev-feat-visual">
          <img src="${esc(d.img)}" alt="${esc(d.title)}" loading="lazy" onerror="this.style.display='none'" />
        </div>
        <div class="rev-feat-icon-badge">${iconSvg(d.icon)}</div>
        <div class="rev-feat-body">
          <div class="rev-feat-title">${esc(d.title)}</div>
          <div class="rev-feat-pts">
            ${hexTinySvg()}
            <span>${fmt(d.pts)}</span>
          </div>
          <div class="rev-feat-bar-track">
            <div class="rev-feat-bar-fill ${ready ? 'ready' : ''}" style="width:${pct}%"></div>
          </div>
        </div>
      </button>
    `;
  }

  function renderShopBrandCardHtml(p) {
    return `
      <button type="button" class="rev-shop-card" data-affiliate-partner="${esc(p.id)}">
        <div class="rev-shop-visual">
          <img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none'" />
        </div>
        <div class="rev-shop-logo" style="background:${p.bg};color:${p.color};">${renderShopLogoInner(p, 18)}</div>
        <div class="rev-shop-body">
          <div class="rev-shop-name">${esc(p.name)}</div>
          <div class="rev-shop-sub">${esc(p.sub)}</div>
          <div class="rev-shop-pills">
            <span class="rev-mult-pill ${p.boosted ? 'boosted' : ''}">
              ${hexTinySvg()}
              <span>${esc(p.multLabel)}</span>
            </span>
            ${
              p.hasGift
                ? `<span class="rev-mult-gift" title="Redeemable vouchers available">${iconSvg('bag')}</span>`
                : ''
            }
          </div>
        </div>
      </button>
    `;
  }

  function renderDealsRedeemSection() {
    if (!els.dealsRedeemContainer) return;
    const userPts = state.points;
    const affordable = CURRENT_DEALS_CATALOGUE.filter((d) => d.pts <= userPts);
    const nextStretch = CURRENT_DEALS_CATALOGUE.filter((d) => d.pts > userPts).slice(0, affordable.length === 0 ? 4 : 2);

    const list = [...affordable, ...nextStretch].slice(0, 4);
    els.dealsRedeemContainer.innerHTML = list.map((d) => renderFeaturedCardHtml(d, userPts, false)).join('');
  }

  function renderAffiliatePartnersSection() {
    if (!els.affiliatePartnersList) return;
    const filtered = AFFILIATE_PARTNERS.filter(
      (p) => state.homeShopCat === 'all' || p.cat === state.homeShopCat
    );
    const preview = filtered.slice(0, 4);
    els.affiliatePartnersList.innerHTML = preview.map((p) => renderShopBrandCardHtml(p)).join('');
  }

  function buildQrCodeSvg(codeStr) {
    const size = 21;
    let seed = 2166136261;
    const s = String(codeStr || 'ZUS-AA-849201');
    for (let i = 0; i < s.length; i++) {
      seed ^= s.charCodeAt(i);
      seed = Math.imul(seed, 16777619) >>> 0;
    }
    function isFinder(r, c) {
      const tl = r < 7 && c < 7;
      const tr = r < 7 && c >= size - 7;
      const bl = r >= size - 7 && c < 7;
      if (!tl && !tr && !bl) return null;
      const lr = tl ? r : tr ? r : r - (size - 7);
      const lc = tl ? c : tr ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    }
    function isQuietBorderAroundFinder(r, c) {
      if (r === 7 && (c <= 7 || c >= size - 8)) return true;
      if (c === 7 && (r <= 7 || r >= size - 8)) return true;
      if (r === size - 8 && c <= 7) return true;
      if (c === size - 8 && r <= 7) return true;
      return false;
    }
    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const f = isFinder(r, c);
        let dark = false;
        if (f !== null) {
          dark = f;
        } else if (isQuietBorderAroundFinder(r, c)) {
          dark = false;
        } else if (r === 6 || c === 6) {
          dark = (r + c) % 2 === 0;
        } else {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          dark = (seed & 3) !== 0 && ((seed >>> 4) & 1) === 1;
        }
        if (dark) {
          rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1" rx="0.18"/>`;
        }
      }
    }
    return `
      <svg class="vqr-svg" viewBox="0 0 25 25" width="184" height="184" fill="#111317" role="img" aria-label="Voucher redemption QR code">
        <rect x="0" y="0" width="25" height="25" rx="2" fill="#FFFFFF"/>
        ${rects}
      </svg>
    `;
  }

  function openVoucherQrDetail(voucherId) {
    state.currentDetailView = 'voucher-qr';
    const list = state.ownedVouchers && state.ownedVouchers.length ? state.ownedVouchers : [ZUS_COFFEE_VOUCHER];
    if (voucherId) {
      state.activeVoucherId = voucherId;
      state.copiedVoucherCode = false;
    }
    const v = list.find((item) => item.id === state.activeVoucherId) || list[0];
    state.activeVoucherId = v.id;

    const badgeBg = v.badgeBg || '#12284C';
    const badgeText = v.badge || (v.title || 'VC').slice(0, 3).toUpperCase();
    const outletText = v.outlet || 'Participating outlets nationwide';
    const expiryText = v.expiry || '31 Dec 2027';

    const switcherHtml =
      list.length > 1
        ? `
          <div class="vqr-switcher" role="tablist" aria-label="Your owned vouchers">
            ${list
              .map(
                (item) => `
                  <button type="button" class="vqr-switch-pill ${item.id === v.id ? 'active' : ''}" data-select-qr-voucher="${esc(item.id)}">
                    ${esc(item.title.replace(' Voucher', '').replace(' e-Voucher', ''))}
                  </button>
                `
              )
              .join('')}
          </div>
        `
        : '';

    openDetail(
      `
        <div class="vqr-page">
          ${switcherHtml}

          <!-- Perforated Merchant QR Voucher Ticket -->
          <div class="vqr-ticket-card">
            <div class="vqr-ticket-head">
              <div class="vqr-brand-row">
                <span class="vqr-brand-logo" style="background:${esc(badgeBg)};">${esc(badgeText)}</span>
                <span class="rev-row-pill plus">Ready to scan</span>
              </div>
              <h2 class="vqr-title">${esc(v.title)}</h2>
              <p class="vqr-sub">Show this QR code at the counter to redeem</p>
            </div>

            <div class="vqr-perf-divider" aria-hidden="true">
              <span class="vqr-notch left"></span>
              <span class="vqr-perf-line"></span>
              <span class="vqr-notch right"></span>
            </div>

            <div class="vqr-code-stage">
              <div class="vqr-frame">
                ${buildQrCodeSvg(v.code)}
              </div>

              <div class="vqr-pin-bar">
                <span class="vqr-pin-code">${esc(v.code)}</span>
                <button type="button" class="vqr-copy-btn ${state.copiedVoucherCode ? 'copied' : ''}" data-copy-vqr="${esc(v.code)}">
                  ${state.copiedVoucherCode ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>

            <div class="vqr-meta-rows">
              <div class="detail-kv-row">
                <span class="detail-kv-label">Where to use</span>
                <span class="detail-kv-val">${esc(outletText)}</span>
              </div>
              <div class="detail-kv-row">
                <span class="detail-kv-label">Valid until</span>
                <span class="detail-kv-val">${esc(expiryText)}</span>
              </div>
            </div>
          </div>
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`
    );
  }

  function renderVouchersSection() {
    if (els.voucherWalletCountPill) {
      els.voucherWalletCountPill.textContent = `${state.ownedVouchers.length} active`;
    }
    if (els.topVoucherCountBadge) {
      els.topVoucherCountBadge.textContent = String(state.ownedVouchers.length);
      els.topVoucherCountBadge.hidden = state.ownedVouchers.length <= 0;
    }

    els.voucherListContainer.innerHTML = state.ownedVouchers
      .map(
        (v) => `
        <button type="button" class="rev-row" data-owned-voucher="${esc(v.id)}">
          ${
            v.badge
              ? `<span class="v-brand-circle" style="background:${esc(v.badgeBg || '#12284C')};">${esc(v.badge)}</span>`
              : `<span class="rev-row-icon">${iconSvg(v.icon || 'ticket')}</span>`
          }
          <span class="rev-row-body">
            <span class="rev-row-title">${esc(v.title)}</span>
            <span class="rev-row-sub">${esc(v.sub)}</span>
          </span>
          <span class="rev-row-right">
            <span class="rev-row-pill">Show QR ›</span>
          </span>
        </button>
      `
      )
      .join('');
  }

  function renderActivitySection() {
    document.querySelectorAll('[data-amode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.amode === state.activityMode);
    });

    let rows = ACTIVITY_DATA[state.activityMode] || [];
    if (state.persona === 'zero' && state.points === 0) {
      if (state.activityMode === 'recent') {
        rows = [
          { title: 'Welcome to AirAsia Rewards', sub: 'Fly, shop or pool Kids Club points to start earning', val: '0 pts', cls: '' },
        ];
      } else if (state.activityMode === 'upcoming') {
        rows = [
          { title: 'No pending points yet', sub: 'Book a flight, hotel or partner offer to earn points', val: '0 pts', cls: '' },
        ];
      }
    }
    if (state.activityMode === 'expiring' && state.persona !== 'starter') {
      rows = [
        { title: 'Expiring on 31 Dec 2026', sub: 'No points scheduled to expire', val: '0 pts', cls: '' },
        { title: 'Expiring in Q1 2027', sub: 'No points scheduled to expire', val: '0 pts', cls: '' },
      ];
    }

    els.activityListContainer.innerHTML = rows
      .map(
        (item) => `
        <div class="rev-row" style="cursor:default;">
          <span class="rev-row-icon">${iconSvg('points')}</span>
          <span class="rev-row-body">
            <span class="rev-row-title">${esc(item.title)}</span>
            <span class="rev-row-sub">${esc(item.sub)}</span>
          </span>
          <span class="rev-row-right">
            <span class="rev-row-pill ${esc(item.cls)}">${esc(item.val)}</span>
          </span>
        </div>
      `
      )
      .join('');
  }

  /* ==========================================================================
     Detail & Intermediary Overlay Engine
     ========================================================================== */
  function destroyMobileMap() {
    if (mobileLeafletMap) {
      mobileLeafletMap.remove();
      mobileLeafletMap = null;
      mobileMapLayerGroup = null;
      hotelLandmarkLayerGroup = null;
    }
  }

  function openDetail(bodyHtml, footerHtml) {
    destroyMobileMap();
    if (els.phoneFrame) els.phoneFrame.classList.add('has-detail-open');
    if (els.detailTierDot) els.detailTierDot.style.background = state.tierColor;
    if (els.detailTierLabel) els.detailTierLabel.textContent = state.tier;
    els.detailBalancePill.textContent = fmt(state.points);
    if (els.detailTierPtsBtn) {
      const detHex = els.detailTierPtsBtn.querySelector('svg');
      if (detHex) detHex.style.color = state.tierColor;
    }
    els.detailBodyContent.innerHTML = bodyHtml;
    els.detailFooter.innerHTML = footerHtml || '';
    els.detailOverlay.hidden = false;
    if (els.detailScroll) els.detailScroll.scrollTop = 0;
  }

  function closeDetail() {
    state.currentDetailView = null;
    destroyMobileMap();
    if (els.phoneFrame) els.phoneFrame.classList.remove('has-detail-open');
    els.detailOverlay.hidden = true;
  }

  function productSwitcherHtml(activeTab) {
    const showFinalCall = state.releasePhase === 'final';
    const showKidsClub = state.releasePhase !== 'mvp';
    const colCount = 2 + (showFinalCall ? 1 : 0) + (showKidsClub ? 1 : 0);
    return `
      <div class="inter-product-switch" role="tablist" aria-label="Switch airline reward product" style="grid-template-columns: repeat(${colCount}, 1fr);">
        ${
          showFinalCall
            ? `
          <button type="button" class="inter-prod-btn ${activeTab === 'finalcall' ? 'active' : ''}" data-switch-prod="finalcall">
            Final Call<br><span style="font-weight:500;font-size:10px;opacity:0.8;">≤ 15d</span>
          </button>
        `
            : ''
        }
        <button type="button" class="inter-prod-btn ${activeTab === 'companion' ? 'active' : ''}" data-switch-prod="companion">
          Companion<br><span style="font-weight:500;font-size:10px;opacity:0.8;">2 pax</span>
        </button>
        <button type="button" class="inter-prod-btn ${activeTab === 'fixed' ? 'active' : ''}" data-switch-prod="fixed">
          Fixed Pts<br><span style="font-weight:500;font-size:10px;opacity:0.8;">60+ days</span>
        </button>
        ${
          showKidsClub
            ? `
          <button type="button" class="inter-prod-btn ${activeTab === 'kidsclub' ? 'active' : ''}" data-switch-prod="kidsclub">
            Kids Club<br><span style="font-weight:500;font-size:10px;opacity:0.8;">Ages 2–12</span>
          </button>
        `
            : ''
        }
      </div>
    `;
  }

  /* ==========================================================================
     INTERMEDIARY PAGE: AIRASIA KIDS CLUB (MVP+ V2 & Final)
     - Kids ages 2–12 earn AirAsia points in Red tier & pool 100% to parents
     - Uses official AirAsia Kids Club logo, 4 Buds characters & warm sand/sky palette
     - Coherent Light UI cards + Unified Checkout on Kids & Family offers
     ========================================================================== */
  const KIDS_CLUB_BUDS = {
    ogden: { id: 'ogden', name: 'Ogden', role: 'Orangutan Pilot', img: './assets/kids-club/bud-ogden-plane.png' },
    pao: { id: 'pao', name: 'Pao', role: 'Sky Elephant', img: './assets/kids-club/bud-pao-balloon.png' },
    syd: { id: 'syd', name: 'Syd', role: 'Captain Cap', img: './assets/kids-club/bud-syd-cap.png' },
    tappy: { id: 'tappy', name: 'Tappy', role: 'Happy Tapir', img: './assets/kids-club/bud-tappy.png' },
  };

  const KIDS_CLUB_VOUCHERS = [
    { id: 'kcv-meal', title: 'Santan Kids Combo RM 5 Off', sub: 'Pre-book flight meal + drink · Free promo code', code: 'AAKIDS-MEAL5', icon: 'meal' },
    { id: 'kcv-bag', title: '10% Off Family Check-in Bag', sub: '20kg+ family baggage add-on · Free promo code', code: 'AAKIDS-BAG10', icon: 'bag' },
    { id: 'kcv-kidz', title: 'KidZania 20% Off Entry', sub: 'KL & Bangkok partner perk · Free promo code', code: 'AAKIDS-KZ20', icon: 'ticket' },
  ];

  const KIDS_CLUB_SHOP_OFFERS = [
    { id: 'kcs-lego', title: 'LEGOLAND Malaysia Kid Pass', sub: '1-Day Entry · +200 bonus family pts', pts: 14900, cashMyr: 149, bonusPts: 200 },
    { id: 'kcs-toys', title: 'Toys "R" Us RM 50 Voucher', sub: 'Instant digital gift card · Earn & burn', pts: 5000, cashMyr: 50, bonusPts: 60 },
    { id: 'kcs-art', title: 'AirAsia Buds Travel Art Kit', sub: 'Stickers & colouring pack · Digital voucher', pts: 3500, cashMyr: 35, bonusPts: 50 },
  ];

  function openKidsClubDetail() {
    state.currentDetailView = 'kidsclub';
    const kids = state.kidsClubMembers || [];
    const totalPending = kids.reduce((acc, k) => acc + (k.pendingPts || 0), 0);

    const budsShowcaseHtml = Object.values(KIDS_CLUB_BUDS)
      .map(
        (b) => `
          <div class="kc-bud-tile">
            <img src="${esc(b.img)}" alt="${esc(b.name)}" loading="lazy" />
            <span class="kc-bud-name">${esc(b.name)}</span>
          </div>
        `
      )
      .join('');

    const kidsRowsHtml = kids
      .map((k) => {
        const bud = KIDS_CLUB_BUDS[k.bud] || KIDS_CLUB_BUDS.pao;
        return `
          <div class="kc-kid-row">
            <div class="kc-kid-left">
              <img class="kc-kid-avatar" src="${esc(bud.img)}" alt="${esc(bud.name)}" loading="lazy" />
              <div>
                <div class="kc-kid-name">${esc(k.name)} · Age ${k.age}</div>
                <div class="kc-kid-meta">Red tier · Buddy: ${esc(bud.name)}</div>
              </div>
            </div>
            <div class="kc-kid-right">
              <button type="button" class="kc-sim-btn" data-kc-sim-kid="${esc(k.id)}" title="Simulate kid flight points">+150 flight</button>
              <span class="rev-row-pill ${k.pendingPts > 0 ? 'plus' : ''}">
                ${k.pendingPts > 0 ? `+${fmt(k.pendingPts)} pts` : 'Pooled ✓'}
              </span>
            </div>
          </div>
        `;
      })
      .join('');

    const addFormHtml = state.kidsAddOpen
      ? `
        <div class="kc-add-form">
          <div style="font-size:12px;font-weight:800;color:#111317;">Link a child (Free · Ages 2–12)</div>
          <div class="kc-form-row">
            <input
              type="text"
              id="kcChildNameInput"
              class="kc-input"
              value="${esc(state.kidsNewName)}"
              placeholder="Child’s first name (e.g. Leo)"
            />
            <select id="kcChildAgeSelect" class="kc-input">
              ${[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                .map((age) => `<option value="${age}" ${Number(state.kidsNewAge) === age ? 'selected' : ''}>Age ${age}</option>`)
                .join('')}
            </select>
          </div>
          <div style="font-size:11px;font-weight:700;color:#686E7A;">Pick their AirAsia Bud</div>
          <div class="kc-bud-picker">
            ${Object.values(KIDS_CLUB_BUDS)
              .map(
                (b) => `
                  <button type="button" class="kc-bud-opt ${state.kidsNewBud === b.id ? 'active' : ''}" data-kc-pick-bud="${esc(b.id)}">
                    <img src="${esc(b.img)}" alt="${esc(b.name)}" />
                    <span>${esc(b.name)}</span>
                  </button>
                `
              )
              .join('')}
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="rev-cta-pill red" style="height:40px;font-size:12.5px;" data-kc-submit-child="1">
              Link child for free (+100 welcome pts)
            </button>
          </div>
        </div>
      `
      : '';

    const vouchersHtml = KIDS_CLUB_VOUCHERS.map((v) => {
      const isSaved = Boolean(state.kidsSavedVouchers[v.id]);
      return `
        <div class="rev-row" style="cursor:default;">
          <span class="rev-row-icon">${iconSvg(v.icon)}</span>
          <span class="rev-row-body">
            <span class="rev-row-title">${esc(v.title)}</span>
            <span class="rev-row-sub">${esc(v.sub)}</span>
          </span>
          <span class="rev-row-right">
            <button type="button" class="kc-voucher-btn ${isSaved ? 'saved' : ''}" data-kc-save-voucher="${esc(v.id)}">
              ${isSaved ? 'In wallet ✓' : 'Save code'}
            </button>
          </span>
        </div>
      `;
    }).join('');

    const shopOffersHtml = KIDS_CLUB_SHOP_OFFERS.map(
      (item) => `
        <button type="button" class="rev-row" data-kc-buy-offer="${esc(item.id)}">
          <span class="rev-row-icon">${iconSvg('shop')}</span>
          <span class="rev-row-body">
            <span class="rev-row-title">${esc(item.title)}</span>
            <span class="rev-row-sub">${esc(item.sub)}</span>
          </span>
          <span class="rev-row-right">
            <span class="rev-row-pill">RM ${item.cashMyr} ›</span>
          </span>
        </button>
      `
    ).join('');

    openDetail(
      `
        <div class="kc-page-wrap">
          ${productSwitcherHtml('kidsclub')}

          <!-- 1. Official Kids Club Pastel Hero + 4 AirAsia Buds -->
          <div class="kc-hero-banner">
            <svg class="kc-loop-thread" viewBox="0 0 380 90" fill="none" preserveAspectRatio="none">
              <path d="M-10 58 C 46 16, 82 12, 98 36 C 110 54, 76 62, 92 28 C 116 -6, 206 70, 274 34 C 312 16, 336 6, 324 32 C 312 52, 346 46, 390 20" stroke="#E81932" stroke-width="2" stroke-linecap="round" opacity="0.26"/>
            </svg>
            <div class="kc-hero-top">
              <img class="kc-hero-logo" src="./assets/kids-club/logo-horizontal.png" alt="AirAsia Kids Club" />
              <span class="kc-age-tag">Ages 2–12 · Free</span>
            </div>
            <h2 class="kc-hero-headline">Kids earn points. You keep them.</h2>
            <p class="kc-hero-sub">Link your kids for free and pool 100% of their points into your wallet.</p>
            <div class="kc-buds-showcase" aria-label="Meet the AirAsia Buds">
              ${budsShowcaseHtml}
            </div>
          </div>

          <!-- 2. Simple 3-Step Visual Journey -->
          <div class="cp-journey-visual-bar" aria-label="How Kids Club works">
            <div class="cp-j-step s1">
              <span class="cp-j-icon">1</span>
              <span class="cp-j-title">Link Kid</span>
              <span class="cp-j-sub">Free · Age 2–12</span>
            </div>
            <span class="cp-j-arrow">→</span>
            <div class="cp-j-step s2">
              <span class="cp-j-icon">${hexTinySvg()}</span>
              <span class="cp-j-title">Kid Earns</span>
              <span class="cp-j-sub">Red tier pts</span>
            </div>
            <span class="cp-j-arrow">→</span>
            <div class="cp-j-step s3">
              <span class="cp-j-icon">100%</span>
              <span class="cp-j-title">Pool to You</span>
              <span class="cp-j-sub">Instant transfer</span>
            </div>
          </div>

          <!-- 3. Family Points Pool & App Signup -->
          <div class="detail-surface">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <span style="font-size:14px;font-weight:800;color:#111317;">My Kids (${kids.length})</span>
              ${
                kids.length < 4
                  ? `<button type="button" class="rev-row-pill" data-kc-toggle-add="1" style="border:none;cursor:pointer;color:#0B5394;background:#EEF5FC;">
                      ${state.kidsAddOpen ? 'Close' : '+ Add child'}
                    </button>`
                  : ''
              }
            </div>

            ${kidsRowsHtml}

            <button
              type="button"
              class="kc-pool-banner-btn ${totalPending === 0 ? 'is-done' : ''}"
              data-kc-pool-all="1"
              ${totalPending === 0 ? 'disabled' : ''}
            >
              ${
                totalPending > 0
                  ? `Pool +${fmt(totalPending)} pts to my wallet →`
                  : 'All kids’ points pooled to your wallet ✓'
              }
            </button>

            ${addFormHtml}
          </div>

          <!-- 4. Free Kids Club Digital Vouchers -->
          <div class="detail-section-label">Free family promo codes</div>
          <div class="detail-surface" style="padding:8px 16px;">
            <div class="rev-list">
              ${vouchersHtml}
            </div>
          </div>

          <!-- 5. Kids & Family Shop Offers (Earn & Burn with Unified Checkout) -->
          <div class="detail-section-label">Kids &amp; Family offers · Points + cash</div>
          <div class="detail-surface" style="padding:8px 16px;">
            <div class="rev-list">
              ${shopOffersHtml}
            </div>
          </div>
        </div>
      `,
      totalPending > 0
        ? ''
        : `<button type="button" class="rev-cta-pill" data-switch-prod="fixed">Book family flight with Fixed Points →</button>`
    );
  }

  /* ==========================================================================
     FLIGHT SEARCH DATE & SCHEDULE HELPERS
     ========================================================================== */
  function getTodayMidnight() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function offsetToIso(daysFromToday) {
    const d = getTodayMidnight();
    d.setDate(d.getDate() + Number(daysFromToday || 0));
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function isoToOffset(isoStr, fallbackOffset) {
    if (!isoStr || typeof isoStr !== 'string') return fallbackOffset;
    const parts = isoStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return fallbackOffset;
    const picked = new Date(parts[0], parts[1] - 1, parts[2]);
    const diff = Math.round((picked.getTime() - getTodayMidnight().getTime()) / 86400000);
    return isNaN(diff) ? fallbackOffset : diff;
  }

  function formatOffsetShort(daysFromToday) {
    const d = getTodayMidnight();
    d.setDate(d.getDate() + Number(daysFromToday || 0));
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  }

  function formatWeekdayShort(daysFromToday) {
    const d = getTodayMidnight();
    d.setDate(d.getDate() + Number(daysFromToday || 0));
    return d.toLocaleDateString('en-GB', { weekday: 'short' });
  }

  function formatOffsetWithWeekday(daysFromToday) {
    const d = getTodayMidnight();
    d.setDate(d.getDate() + Number(daysFromToday || 0));
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' });
  }

  function flightArcTimelineHtml(dep, origAp, durStr, arr, destAp, subLabel, isMoveTheme) {
    const pillCls = isMoveTheme ? 'fl-arc-pill is-move' : 'fl-arc-pill';
    return `
      <div class="fl-timeline-grid is-arc-style">
        <div class="fl-tl-endpoint">
          <div class="fl-tl-time">${esc(dep)}</div>
          <div class="fl-tl-ap">${esc(origAp)}</div>
        </div>

        <div class="fl-arc-mid">
          <div class="fl-arc-graphic" aria-hidden="true">
            <svg class="fl-arc-svg" viewBox="0 0 144 28" fill="none">
              <path d="M 8 23 Q 72 -3 136 23" stroke="#C5CBD6" stroke-width="1.5" stroke-dasharray="3.2 3.4" stroke-linecap="round"/>
              <circle cx="8" cy="23" r="2.6" fill="${isMoveTheme ? '#063F33' : '#111317'}"/>
              <circle cx="136" cy="23" r="2.6" fill="${isMoveTheme ? '#063F33' : '#111317'}"/>
            </svg>
            <span class="${pillCls}">
              <span>${esc(durStr)}</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>
            </span>
          </div>
          <span class="fl-arc-sub">${esc(subLabel || 'Direct')}</span>
        </div>

        <div class="fl-tl-endpoint right">
          <div class="fl-tl-time">${esc(arr)}</div>
          <div class="fl-tl-ap">${esc(destAp)}</div>
        </div>
      </div>
    `;
  }

  function airportTerminalTag(iata) {
    if (iata === 'KUL') return 'T2';
    if (iata === 'SIN') return 'T4';
    if (iata === 'BKK' || iata === 'DMK') return 'T1';
    if (iata === 'MNL') return 'T3';
    if (iata === 'CGK') return 'T2';
    if (iata === 'HND' || iata === 'NRT' || iata === 'ICN') return 'Int';
    return '';
  }

  function dayPriceFactor(daysOffset) {
    const d = getTodayMidnight();
    d.setDate(d.getDate() + Number(daysOffset || 8));
    const dow = d.getDay(); // Fri(5)/Sun(0) slightly higher, Tue(2)/Wed(3) lowest
    if (dow === 5 || dow === 0) return 1.08;
    if (dow === 6) return 1.04;
    if (dow === 2 || dow === 3) return 0.94;
    return 1.0;
  }

  function buildFlightSchedulesForRoute(originCode, destCode, haul, dayOffset) {
    const oCode = originCode || 'KUL';
    const dCode = destCode || 'DPS';
    const codeSeed = (oCode.charCodeAt(0) * 3 + dCode.charCodeAt(0) * 5 + (dCode.charCodeAt(1) || 65)) % 17;
    const dayFac = dayPriceFactor(dayOffset || 8);
    const oTerm = airportTerminalTag(oCode);
    const dTerm = airportTerminalTag(dCode);

    // Pick authentic AirAsia AOC carrier codes
    const isIndo = ['DPS', 'CGK', 'SUB', 'YIA', 'LOP', 'KNO', 'LBJ'].includes(dCode) || ['DPS', 'CGK'].includes(oCode);
    const isThai = ['DMK', 'HKT', 'CNX', 'KBV', 'HDY', 'USM'].includes(dCode) || ['DMK', 'HKT'].includes(oCode);
    const isPhil = ['MNL', 'CEB', 'MPH', 'TAG'].includes(dCode) || ['MNL', 'CEB'].includes(oCode);
    const altCarrier = isIndo ? 'QZ' : isThai ? 'FD' : isPhil ? 'Z2' : 'AK';

    if (haul === 'domestic') {
      return [
        {
          fn: `AK ${6100 + codeSeed}`,
          carrier: 'AK',
          aircraft: 'Airbus A320',
          dep: '06:35',
          arr: '07:40',
          depMin: 395,
          dur: '1h 05m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((0.92 * dayFac).toFixed(3)),
          fixedSeats: 4,
        },
        {
          fn: `AK ${6112 + codeSeed}`,
          carrier: 'AK',
          aircraft: 'Airbus A320neo',
          dep: '10:15',
          arr: '11:20',
          depMin: 615,
          dur: '1h 05m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((1.04 * dayFac).toFixed(3)),
          fixedSeats: 2,
        },
        {
          fn: `AK ${6124 + codeSeed}`,
          carrier: 'AK',
          aircraft: 'Airbus A320',
          dep: '13:45',
          arr: '14:55',
          depMin: 825,
          dur: '1h 10m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((1.14 * dayFac).toFixed(3)),
          fixedSeats: 0, // Sold out on Fixed Points
        },
        {
          fn: `AK ${6136 + codeSeed}`,
          carrier: 'AK',
          aircraft: 'Airbus A321neo',
          dep: '17:30',
          arr: '18:35',
          depMin: 1050,
          dur: '1h 05m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((1.08 * dayFac).toFixed(3)),
          fixedSeats: 1,
        },
        {
          fn: `AK ${6148 + codeSeed}`,
          carrier: 'AK',
          aircraft: 'Airbus A320',
          dep: '21:15',
          arr: '22:20',
          depMin: 1275,
          dur: '1h 05m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((0.95 * dayFac).toFixed(3)),
          fixedSeats: 3,
        },
      ];
    }

    if (haul === 'midhaul') {
      return [
        {
          fn: `D7 ${502 + codeSeed}`,
          carrier: 'D7',
          aircraft: 'Airbus A330-300',
          dep: '08:10',
          arr: '15:30',
          depMin: 490,
          dur: '5h 20m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((1.0 * dayFac).toFixed(3)),
          fixedSeats: 2,
        },
        {
          fn: `D7 ${504 + codeSeed}`,
          carrier: 'D7',
          aircraft: 'Airbus A330-300',
          dep: '11:50',
          arr: '19:15',
          depMin: 710,
          dur: '5h 25m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((1.15 * dayFac).toFixed(3)),
          fixedSeats: 0, // Sold out on Fixed Points
        },
        {
          fn: `D7 ${506 + codeSeed}`,
          carrier: 'D7',
          aircraft: 'Airbus A330-300',
          dep: '15:40',
          arr: '23:00',
          depMin: 940,
          dur: '5h 20m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((1.06 * dayFac).toFixed(3)),
          fixedSeats: 1,
        },
        {
          fn: `D7 ${508 + codeSeed}`,
          carrier: 'D7',
          aircraft: 'Airbus A330-300',
          dep: '23:35',
          arr: '06:55+1',
          depMin: 1415,
          dur: '5h 20m',
          origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
          destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
          mult: Number((0.93 * dayFac).toFixed(3)),
          fixedSeats: 3,
        },
      ];
    }

    return [
      {
        fn: `AK ${370 + codeSeed}`,
        carrier: 'AK',
        aircraft: 'Airbus A320',
        dep: '06:50',
        arr: '09:45',
        depMin: 410,
        dur: '2h 55m',
        origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
        destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
        mult: Number((0.93 * dayFac).toFixed(3)),
        fixedSeats: 3,
      },
      {
        fn: `${altCarrier} ${540 + codeSeed}`,
        carrier: altCarrier,
        aircraft: 'Airbus A320',
        dep: '10:20',
        arr: '13:15',
        depMin: 620,
        dur: '2h 55m',
        origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
        destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
        mult: Number((1.02 * dayFac).toFixed(3)),
        fixedSeats: 2,
      },
      {
        fn: `AK ${376 + codeSeed}`,
        carrier: 'AK',
        aircraft: 'Airbus A320neo',
        dep: '13:45',
        arr: '16:40',
        depMin: 825,
        dur: '2h 55m',
        origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
        destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
        mult: Number((1.14 * dayFac).toFixed(3)),
        fixedSeats: 0, // Sold out on Fixed Points
      },
      {
        fn: `AK ${380 + codeSeed}`,
        carrier: 'AK',
        aircraft: 'Airbus A321neo',
        dep: '17:25',
        arr: '20:20',
        depMin: 1045,
        dur: '2h 55m',
        origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
        destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
        mult: Number((1.07 * dayFac).toFixed(3)),
        fixedSeats: 1,
      },
      {
        fn: `${altCarrier} ${558 + codeSeed}`,
        carrier: altCarrier,
        aircraft: 'Airbus A320',
        dep: '20:50',
        arr: '23:45',
        depMin: 1250,
        dur: '2h 55m',
        origLabel: oTerm ? `${oCode} ${oTerm}` : oCode,
        destLabel: dTerm ? `${dCode} ${dTerm}` : dCode,
        mult: Number((0.96 * dayFac).toFixed(3)),
        fixedSeats: 0, // Sold out on Fixed Points
      },
    ];
  }

  function sortSchedules(list, sortMode) {
    const copy = list.map((item, idx) => ({ ...item, _origIdx: idx }));
    if (sortMode === 'earliest') {
      return copy.sort((a, b) => a.depMin - b.depMin);
    }
    if (sortMode === 'late') {
      return copy.sort((a, b) => b.depMin - a.depMin);
    }
    // 'cheapest' (for Fixed Points puts available flights with more seats first, sold-out last)
    return copy.sort((a, b) => {
      if (a.mult !== b.mult) return a.mult - b.mult;
      return a.depMin - b.depMin;
    });
  }

  /* ==========================================================================
     INTERMEDIARY PAGE 1: COMPANION PASS
     - Dedicated Flight Search: 2 Passengers Locked · 8–60 Days Window
     - Entitlement Count Displayed + User Toggle to Apply Pass
     - Rewards Promo (50% Off Base Fare) Auto-Applied Without Promo Code Entry
     - Flight Search Results in Currency (RM) with 50% Off Base Fare Calculated
     - Payment: Full Points, Hybrid, or Full Cash (Recorded in Rewards DB)
     ========================================================================== */
  function getCompanionLegsForHub(hubName) {
    const baseRoutes = getFixedRoutesForHub(hubName);
    const d = window.AIRASIA_REWARDS_DATA || {};
    const originAp = (d.airports && d.airports[hubName]) || { country: 'Malaysia' };
    const originCountry = originAp.country || 'Malaysia';

    return baseRoutes.map((r) => {
      let onePaxBaseMyr = 240;
      let taxesPerPaxMyr = 95;
      let haul = 'asean';

      if (r.country === originCountry) {
        onePaxBaseMyr = r.points === 0 ? 120 : 160;
        taxesPerPaxMyr = 45;
        haul = 'domestic';
      } else if (r.points <= 2500) {
        onePaxBaseMyr = 220;
        taxesPerPaxMyr = 95;
        haul = 'asean';
      } else if (r.points <= 5800) {
        onePaxBaseMyr = 340;
        taxesPerPaxMyr = 125;
        haul = 'asean';
      } else if (r.points <= 16800) {
        onePaxBaseMyr = 680;
        taxesPerPaxMyr = 155;
        haul = 'midhaul';
      } else {
        onePaxBaseMyr = 960;
        taxesPerPaxMyr = 185;
        haul = 'midhaul';
      }

      return {
        ...r,
        haul,
        onePaxBaseMyr,
        taxesPerPaxMyr,
        taxes2PaxMyr: taxesPerPaxMyr * 2,
        full2PaxBaseMyr: onePaxBaseMyr * 2,
        half2PaxBaseMyr: onePaxBaseMyr,
        savingsMyr: onePaxBaseMyr,
      };
    });
  }

  function openCompanionPassDetail() {
    state.currentDetailView = 'companion';
    state.cpLegStep = 'outbound';
    state.cpOutboundSelection = null;

    const hubs = getAllHubsFromData();
    if (!hubs.includes(state.selectedHub)) state.selectedHub = hubs[0] || 'Kuala Lumpur';
    const allLegs = getCompanionLegsForHub(state.selectedHub);
    if (!allLegs.some((l) => l.destination === state.cpDest) && allLegs.length) {
      state.cpDest = (allLegs.find((l) => l.destination === 'Bali') || allLegs[0]).destination;
    }

    // Start directly on earliest eligible date (8..60 days window)
    state.cpDepartOffset = Math.max(8, Math.min(60, Number(state.cpDepartOffset || 8)));
    if (state.companionTripType === 'return') {
      const minRet = Math.min(60, state.cpDepartOffset + 1);
      state.cpReturnOffset = Math.max(minRet, Math.min(60, Number(state.cpReturnOffset || state.cpDepartOffset + 4)));
    }
    const minIso = offsetToIso(8);
    const maxIso = offsetToIso(60);
    const curIso = offsetToIso(state.cpDepartOffset);
    const retMinIso = offsetToIso(Math.min(60, state.cpDepartOffset + 1));
    const retIso = offsetToIso(state.cpReturnOffset || Math.min(60, state.cpDepartOffset + 4));

    const hasPass = state.companionPasses > 0;
    const passApplied = hasPass ? Boolean(state.cpUsePass) : true;
    const mult = state.companionTripType === 'return' ? 2 : 1;
    // Start directly on earliest eligible date (+8d onwards)
    const quickOffsets = [8, 9, 10, 11, 12, 14, 21];
    const quickRoutes = allLegs.slice(0, 6);

    const isMvp = state.releasePhase === 'mvp';
    const showMapView = !isMvp && state.fixedViewMode === 'map';

    openDetail(
      `
        <div class="fl-page-wrap">
          ${productSwitcherHtml('companion')}

          <div class="detail-hero-box" style="margin-bottom:12px;">
            <h2 class="detail-headline">Companion Pass</h2>
            <p class="detail-subline">Fly 8–60 days ahead · 50% off base fare for 2</p>
          </div>

          <!-- 1. Light Pass Row: Ticket Icon + Minimal Single-Line Label + Switch / CTA -->
          <div
            class="fl-entitlement-bar ${hasPass && passApplied ? 'is-active' : ''}"
            ${
              hasPass
                ? 'data-cp-toggle-pass="1" role="switch" aria-checked="' + Boolean(state.cpUsePass) + '" tabindex="0"'
                : 'data-rp-tier="gold" role="button" tabindex="0"'
            }
          >
            <span class="fl-ent-icon ${hasPass && passApplied ? 'on' : ''}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M9 5v2M9 11v2M9 17v2"/></svg>
            </span>
            <div class="fl-ent-left">
              <span class="fl-ent-title">
                Companion Pass <span class="fl-ent-count">· ${state.companionPasses} left</span>
              </span>
            </div>
            ${
              hasPass
                ? `
                  <span class="fl-ios-switch ${state.cpUsePass ? 'on' : ''}" aria-hidden="true">
                    <i class="fl-ios-knob"></i>
                  </span>
                `
                : `
                  <span class="fl-upgrade-link">
                    <span>Upgrade</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </span>
                `
            }
          </div>

          <!-- 2. Dedicated Companion Pass Flight Search Engine -->
          <div class="fl-search-engine-card">
            <div class="rev-pill-tabs" style="display:grid;grid-template-columns:1fr 1fr;width:100%;padding:3px;">
              <button type="button" class="rev-pill-tab ${state.companionTripType === 'oneway' ? 'active' : ''}" data-cp-trip="oneway">One-way</button>
              <button type="button" class="rev-pill-tab ${state.companionTripType === 'return' ? 'active' : ''}" data-cp-trip="return">Return</button>
            </div>

            <div class="fl-route-pair">
              <div class="fl-field-box">
                <span class="fl-field-kicker">From</span>
                <select id="cpHubSelect" class="fl-select-clean">
                  ${hubs
                    .map((h) => `<option value="${esc(h)}" ${h === state.selectedHub ? 'selected' : ''}>${esc(h)}</option>`)
                    .join('')}
                </select>
              </div>

              <div class="fl-field-box">
                <span class="fl-field-kicker">To</span>
                <select id="cpDestSelect" class="fl-select-clean">
                  ${allLegs
                    .map(
                      (l) =>
                        `<option value="${esc(l.destination)}" ${l.destination === state.cpDest ? 'selected' : ''}>${esc(l.destination)} (${esc(l.destCode)})</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>

            <!-- Standardized Revolut Date Picker Slot (8–60d Window · One-way vs Round trip) -->
            ${
              state.companionTripType === 'return'
                ? `
                  <div class="move-date-split-box rw-date-split-box">
                    <button type="button" class="move-date-slot" data-open-move-cal="cp-start">
                      <span class="move-field-kicker"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> <span>Departure</span></span>
                      <span class="move-meta-val">${esc(formatOffsetWithWeekday(state.cpDepartOffset))}</span>
                    </button>
                    <span class="move-date-span-pill rw-span-pill">${Math.max(1, state.cpReturnOffset - state.cpDepartOffset + 1)}d</span>
                    <button type="button" class="move-date-slot is-right" data-open-move-cal="cp-end">
                      <span class="move-field-kicker">Return</span>
                      <span class="move-meta-val">${esc(formatOffsetWithWeekday(state.cpReturnOffset))}</span>
                    </button>
                  </div>
                `
                : `
                  <div class="move-date-split-box rw-date-split-box">
                    <button type="button" class="move-date-slot" data-open-move-cal="cp-start">
                      <span class="move-field-kicker"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> <span>Departure</span></span>
                      <span class="move-meta-val">${esc(formatOffsetWithWeekday(state.cpDepartOffset))}</span>
                    </button>
                    <span class="move-date-vsep" aria-hidden="true"></span>
                    <button type="button" class="move-date-slot is-right is-add-return" data-open-move-cal="cp-add-return">
                      <span class="move-field-kicker">Return</span>
                      <span class="move-add-ret-label rw-add-ret">+ Add return</span>
                    </button>
                  </div>
                `
            }

            <!-- Locked 2-Guest Control (Companion Pass Rule: Always 2 Guests) -->
            <div class="fl-pax-row">
              <div>
                <div style="font-size:12.5px;font-weight:800;color:#111317;">Guests</div>
                <div style="font-size:11px;color:#686E7A;">2 guests travelling together</div>
              </div>
              <div class="fl-stepper">
                <button type="button" class="fl-step-btn locked" data-try-pax="minus" aria-label="Cannot reduce below 2">−</button>
                <span class="fl-step-val">2 Guests</span>
                <button type="button" class="fl-step-btn locked" data-try-pax="plus" aria-label="Cannot exceed 2">+</button>
              </div>
            </div>
            <div class="fl-lock-toast ${state.cpPaxLockHint ? 'visible' : ''}" id="paxLockToast">
              Companion Pass is for 2 passengers (cannot be 1 or 3+).
            </div>

            <button type="button" class="rev-cta-pill red" data-run-cp-search="1">
              Search flights →
            </button>
          </div>

          <!-- Popular Destinations Quick Search -->
          <div class="detail-section-label">Popular from ${esc(state.selectedHub)}</div>
          <div class="detail-surface" style="padding:8px 16px;">
            <div class="rev-list">
              ${quickRoutes
                .map((leg) => {
                  const fullBase = leg.full2PaxBaseMyr * mult;
                  const halfBase = leg.half2PaxBaseMyr * mult;
                  return `
                    <button type="button" class="rev-row" data-cp-quick-route="${esc(leg.destination)}">
                      ${destThumbHtml(leg.destination, leg.country, leg.destCode)}
                      <span class="rev-row-body">
                        <span class="rev-row-title">${esc(leg.origin)} → ${esc(leg.destination)} (${esc(leg.destCode)})</span>
                        <span class="rev-row-sub">2 pax base · <span style="text-decoration:line-through;">RM ${fmt(fullBase)}</span> → <strong style="color:#0D9488;">RM ${fmt(halfBase)}</strong></span>
                      </span>
                      <span class="rev-row-right">
                        <span class="rev-row-pill plus">−50% ›</span>
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      `,
      ''
    );
  }

  function openCompanionSearchResults() {
    state.currentDetailView = 'cp-results';
    const allLegs = getCompanionLegsForHub(state.selectedHub);
    const leg = allLegs.find((l) => l.destination === state.cpDest) || allLegs[0];
    if (!leg) {
      openCompanionPassDetail();
      return;
    }

    state.cpDepartOffset = Math.max(8, Math.min(60, Number(state.cpDepartOffset || 8)));
    if (state.companionTripType === 'return') {
      const minRet = Math.min(60, state.cpDepartOffset + 1);
      state.cpReturnOffset = Math.max(minRet, Math.min(60, Number(state.cpReturnOffset || state.cpDepartOffset + 4)));
    } else {
      state.cpLegStep = 'outbound';
      state.cpOutboundSelection = null;
    }

    const isReturnTrip = state.companionTripType === 'return';
    const isInboundStep = isReturnTrip && state.cpLegStep === 'inbound' && Boolean(state.cpOutboundSelection);
    const activeDayOffset = isInboundStep ? state.cpReturnOffset : state.cpDepartOffset;
    const minCalOffset = isInboundStep ? Math.min(60, state.cpDepartOffset + 1) : 8;

    const hasPass = state.companionPasses > 0;
    const usePassActive = hasPass ? Boolean(state.cpUsePass) : true;
    const showInPoints = state.cpDisplayCurrency === 'pts';

    const fromCity = isInboundStep ? leg.destination : leg.origin;
    const fromCode = isInboundStep ? leg.destCode : leg.originCode;
    const toCity = isInboundStep ? leg.origin : leg.destination;
    const toCode = isInboundStep ? leg.originCode : leg.destCode;

    // 7-day low-fare calendar strip starting >= earliest eligible date (8..60)
    const startOff = Math.max(minCalOffset, Math.min(54, activeDayOffset - 2));
    const calOffsets = [];
    for (let i = 0; i < 7; i++) {
      const cand = startOff + i;
      if (cand <= 60) calOffsets.push(cand);
    }

    const rawSchedules = buildFlightSchedulesForRoute(fromCode, toCode, leg.haul, activeDayOffset);
    const sortedSchedules = sortSchedules(rawSchedules, state.flightSortMode);

    const lowestTotalMyr = rawSchedules.reduce((minVal, s) => {
      const fb = Math.round(leg.full2PaxBaseMyr * s.mult);
      const db = usePassActive ? Math.round(fb * 0.5) : fb;
      const tot = db + leg.taxes2PaxMyr;
      return tot < minVal ? tot : minVal;
    }, Infinity);

    const isMvp = state.releasePhase === 'mvp';
    const showMapView = !isMvp && state.fixedViewMode === 'map';

    openDetail(
      `
        <div class="fl-page-wrap">
          <!-- Route & Context Header -->
          <div class="fl-res-header-card">
            <div class="fl-res-route-top">
              <div>
                <div class="fl-res-codes">
                  <span>${esc(fromCode)}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:#E81932;"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>
                  <span>${esc(toCode)}</span>
                  ${
                    isReturnTrip
                      ? `<span class="fl-leg-step-pill">${isInboundStep ? 'Return · 2 of 2' : 'Depart · 1 of 2'}</span>`
                      : ''
                  }
                </div>
                <div class="fl-res-sub">
                  ${esc(fromCity)} to ${esc(toCity)} · ${esc(formatOffsetWithWeekday(activeDayOffset))} · <strong>2 Guests</strong>
                </div>
              </div>
              ${
                hasPass
                  ? `
                    <button
                      type="button"
                      class="fl-inline-switch-chip ${usePassActive ? 'on' : ''}"
                      data-cp-toggle-pass-results="1"
                      role="switch"
                      aria-checked="${usePassActive}"
                    >
                      <span>Companion Pass</span>
                      <span class="fl-mini-switch" aria-hidden="true"><i class="fl-mini-knob"></i></span>
                    </button>
                  `
                  : `
                    <button type="button" class="fl-upgrade-link" data-rp-tier="gold">
                      <span>Upgrade</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                  `
              }
            </div>

            ${
              isInboundStep && state.cpOutboundSelection
                ? `
                  <div class="fl-selected-outbound-bar">
                    <span>✓ Outbound: <strong>${esc(state.cpOutboundSelection.fn)}</strong> (${esc(state.cpOutboundSelection.times)}) · ${
                    showInPoints
                      ? `${fmt(state.cpOutboundSelection.totalMyr * 100)} pts`
                      : `RM ${fmt(state.cpOutboundSelection.totalMyr)}`
                  }</span>
                    <button type="button" class="fl-change-leg-btn" data-cp-reset-outbound="1">Change</button>
                  </div>
                `
                : ''
            }
          </div>

          <!-- Currency vs Points Price Toggle -->
          <div class="rev-pill-tabs" style="display:grid;grid-template-columns:1fr 1fr;width:100%;padding:3px;margin-bottom:10px;" role="tablist" aria-label="Display fares in currency or points">
            <button type="button" class="rev-pill-tab ${!showInPoints ? 'active' : ''}" data-cp-price-unit="myr">Currency (RM)</button>
            <button type="button" class="rev-pill-tab ${showInPoints ? 'active' : ''}" data-cp-price-unit="pts">Points</button>
          </div>

          <!-- 7-Day Live Fare Calendar Ribbon + Standardized Calendar Sheet Trigger -->
          <div class="move-cal-ribbon-row">
            <div class="fl-cal-strip" role="tablist" aria-label="Select travel date">
              ${calOffsets
                .map((off) => {
                  const daySchedules = buildFlightSchedulesForRoute(fromCode, toCode, leg.haul, off);
                  const minMult = Math.min(...daySchedules.map((s) => s.mult));
                  const dayFull = Math.round(leg.full2PaxBaseMyr * minMult);
                  const dayDisc = usePassActive ? Math.round(dayFull * 0.5) : dayFull;
                  const dayLowest = dayDisc + leg.taxes2PaxMyr;
                  return `
                    <button
                      type="button"
                      class="fl-cal-tab ${off === activeDayOffset ? 'active' : ''}"
                      data-cp-results-offset="${off}"
                    >
                      <span class="fl-cal-date">${esc(formatWeekdayShort(off))}, ${esc(formatOffsetShort(off))}</span>
                      <strong class="fl-cal-price">${showInPoints ? `${fmt(dayLowest * 100)} pts` : `RM ${fmt(dayLowest)}`}</strong>
                    </button>
                  `;
                })
                .join('')}
            </div>
            <button type="button" class="move-cal-icon-btn rw-cal-icon-btn" data-open-move-cal="${isInboundStep ? 'cp-end' : 'cp-start'}" title="Open calendar" aria-label="Open calendar">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.4"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>
            </button>
          </div>

          <!-- Sort & Flight Count Bar -->
          <div class="fl-sort-bar">
            <span class="fl-count-text">${sortedSchedules.length} flights found</span>
            <div class="fl-sort-pills">
              <button type="button" class="fl-sort-pill ${state.flightSortMode === 'cheapest' ? 'active' : ''}" data-flight-sort="cheapest">Lowest fare</button>
              <button type="button" class="fl-sort-pill ${state.flightSortMode === 'earliest' ? 'active' : ''}" data-flight-sort="earliest">Earliest</button>
              <button type="button" class="fl-sort-pill ${state.flightSortMode === 'late' ? 'active' : ''}" data-flight-sort="late">Evening</button>
            </div>
          </div>

          <!-- AirAsia Flight Schedule Results in Currency (RM) -->
          <div class="fl-flight-list">
            ${sortedSchedules
              .map((fl, idx) => {
                const fullBase2Pax = Math.round(leg.full2PaxBaseMyr * fl.mult);
                const discBase2Pax = usePassActive ? Math.round(fullBase2Pax * 0.5) : fullBase2Pax;
                const savingsMyr = fullBase2Pax - discBase2Pax;
                const taxes2Pax = leg.taxes2PaxMyr;
                const totalPayableMyr = discBase2Pax + taxes2Pax;
                const isLowest = totalPayableMyr === lowestTotalMyr;

                return `
                  <article class="fl-move-card ${isLowest ? 'is-lowest' : ''}">
                    <div class="fl-carrier-row">
                      <div class="fl-carrier-left">
                        <span class="fl-aa-roundel">${esc(fl.carrier)}</span>
                        <span class="fl-fn-code">${esc(fl.fn)}</span>
                        <span class="fl-aircraft-sep">·</span>
                        <span class="fl-aircraft-text">${esc(fl.aircraft)}</span>
                      </div>
                      <div class="fl-carrier-badges">
                        ${
                          usePassActive
                            ? `<span class="fl-lowest-tag">50% off base</span>`
                            : isLowest
                            ? `<span class="fl-lowest-tag">Lowest fare</span>`
                            : `<span class="fl-bag-tag">7kg bag ×2</span>`
                        }
                      </div>
                    </div>

                    ${flightArcTimelineHtml(fl.dep, fl.origLabel, fl.dur, fl.arr, fl.destLabel, 'Direct', false)}

                    <div class="fl-fare-footer">
                      <div class="fl-fare-breakdown">
                        <div class="fl-fb-main">
                          ${
                            showInPoints
                              ? usePassActive
                                ? `Base <span class="fl-strike-inline">${fmt(fullBase2Pax * 100)}</span> <strong>${fmt(discBase2Pax * 100)} pts</strong>`
                                : `Base <strong>${fmt(discBase2Pax * 100)} pts</strong>`
                              : usePassActive
                              ? `Base <span class="fl-strike-inline">RM ${fmt(fullBase2Pax)}</span> <strong>RM ${fmt(discBase2Pax)}</strong>`
                              : `Base <strong>RM ${fmt(discBase2Pax)}</strong>`
                          }
                        </div>
                        <div class="fl-fb-sub">${showInPoints ? `+ ${fmt(taxes2Pax * 100)} pts taxes` : `+ RM ${fmt(taxes2Pax)} taxes`}</div>
                      </div>

                      <div class="fl-fare-cta-col">
                        <div class="fl-total-price-box">
                          <span class="fl-total-amt">${showInPoints ? `${fmt(totalPayableMyr * 100)} pts` : `RM ${fmt(totalPayableMyr)}`}</span>
                          <span class="fl-total-unit">for 2</span>
                        </div>
                        <button
                          type="button"
                          class="fl-select-btn"
                          data-select-cp-flight="${idx}"
                          data-cp-fn="${esc(fl.fn)}"
                          data-cp-times="${esc(fl.dep)}–${esc(fl.arr)}"
                          data-cp-base-full="${fullBase2Pax}"
                          data-cp-base-disc="${discBase2Pax}"
                          data-cp-taxes="${taxes2Pax}"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `,
      ''
    );
  }

  /* ==========================================================================
     INTERMEDIARY PAGE 2: FIXED POINTS (60+ Days Out · Map / Catalogue Mode)
     ========================================================================== */
  function getAllHubsFromData() {
    const d = window.AIRASIA_REWARDS_DATA;
    if (!d || !Array.isArray(d.routes)) return ['Kuala Lumpur', 'Bangkok Don Mueang', 'Kota Kinabalu', 'Penang', 'Jakarta', 'Manila'];
    const counts = {};
    d.routes.forEach((r) => {
      counts[r.origin] = (counts[r.origin] || 0) + 1;
    });
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  }

  function getFixedRoutesForHub(hubName) {
    const d = window.AIRASIA_REWARDS_DATA;
    if (!d || !Array.isArray(d.routes)) return [];
    return d.routes
      .filter((r) => r.origin === hubName)
      .map((r) => {
        const ap = (d.airports && d.airports[r.destination]) || {};
        return {
          origin: r.origin,
          originCode: r.originCode,
          destination: r.destination,
          destCode: r.destCode || ap.code || '',
          country: ap.country || r.region || '',
          region: r.region || '',
          lat: ap.lat,
          lng: ap.lng,
          points: r.points,
          bucket: tierBucketForPts(r.points),
          color: tierColorForPts(r.points),
        };
      })
      .sort((a, b) => a.points - b.points || a.destination.localeCompare(b.destination));
  }

  function renderMobileFixedLeafletMap(routes, hubName) {
    const container = document.getElementById('mobileFixedLeaflet');
    if (!container || typeof window.L === 'undefined') return;

    destroyMobileMap();
    const d = window.AIRASIA_REWARDS_DATA || {};
    const originAp = (d.airports && d.airports[hubName]) || { lat: 2.7456, lng: 101.7072 };

    mobileLeafletMap = window.L.map(container, {
      center: [originAp.lat || 4.2, originAp.lng || 103.5],
      zoom: 4,
      zoomControl: false,
      attributionControl: false,
    });

    window.L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 12 }
    ).addTo(mobileLeafletMap);

    mobileMapLayerGroup = window.L.layerGroup().addTo(mobileLeafletMap);

    // Origin marker
    if (originAp.lat && originAp.lng) {
      window.L.circleMarker([originAp.lat, originAp.lng], {
        radius: 6,
        fillColor: '#111317',
        color: '#FFFFFF',
        weight: 2,
        fillOpacity: 1,
      }).addTo(mobileMapLayerGroup);
    }

    const bounds = [];
    if (originAp.lat && originAp.lng) bounds.push([originAp.lat, originAp.lng]);

    routes.forEach((r) => {
      if (typeof r.lat !== 'number' || typeof r.lng !== 'number') return;
      bounds.push([r.lat, r.lng]);

      const marker = window.L.circleMarker([r.lat, r.lng], {
        radius: 7,
        fillColor: r.color,
        color: '#FFFFFF',
        weight: 2,
        fillOpacity: 0.95,
      }).addTo(mobileMapLayerGroup);

      marker.on('click', () => {
        state.fixedSelectedRoute = r;
        state.fixedDest = r.destination;
        const destSel = document.getElementById('fixedDestSelect');
        if (destSel) destSel.value = r.destination;
        const previewEl = document.getElementById('mobileMapSelectedPreview');
        if (previewEl) {
          previewEl.innerHTML = `
            <div class="cat-flight-card" data-book-fixed="${esc(r.destination)}" style="margin-top:8px;border:1.5px solid #111317;">
              <div class="cat-card-top">
                ${destThumbHtml(r.destination, r.country, r.destCode)}
                <div class="cat-route-main">
                  <div class="cat-route-title">
                    <span class="chip-dot" style="background:${r.color}"></span>
                    <span>${esc(r.origin)} → ${esc(r.destination)}</span>
                  </div>
                  <div class="cat-route-sub">${esc(r.country)} · 60+ days ahead</div>
                </div>
                <div class="cat-price-col">
                  <span class="cat-pts-val">${fmt(r.points)}</span>
                  <span class="cat-pts-unit">pts</span>
                </div>
              </div>
              <div class="cat-card-bottom">
                <span style="font-size:11.5px;font-weight:700;color:#2563EB;">Check 60+d availability</span>
                <span style="font-size:12px;font-weight:800;color:#E81932;">Search flights →</span>
              </div>
            </div>
          `;
        }
      });
    });

    if (bounds.length > 1) {
      mobileLeafletMap.fitBounds(bounds, { padding: [24, 24], maxZoom: 5 });
    }
  }

  function isFixedDateSoldOut(destName, daysOffset) {
    // Earliest dates (+60d, +61d) have flights available; peak dates (+62d, +65d, +68d...) are sold out
    const num = Math.max(60, Number(daysOffset || 60));
    const destShift = ((destName || 'Bali').charCodeAt(0) || 0) % 2;
    return (num - 60 + destShift) % 3 === 2;
  }

  function openFixedMapDetail() {
    state.currentDetailView = 'fixed';
    const hubs = getAllHubsFromData();
    if (!hubs.includes(state.selectedHub)) state.selectedHub = hubs[0] || 'Kuala Lumpur';
    const allHubRoutes = getFixedRoutesForHub(state.selectedHub);
    if (!allHubRoutes.some((r) => r.destination === state.fixedDest) && allHubRoutes.length) {
      state.fixedDest = (allHubRoutes.find((r) => r.destination === 'Bali') || allHubRoutes[0]).destination;
    }

    // Start directly on earliest eligible date (60+ days ahead)
    state.fixedDepartOffset = Math.max(60, Number(state.fixedDepartOffset || 60));
    state.fixedPax = Math.max(1, Math.min(4, Number(state.fixedPax || 1)));
    const minIso = offsetToIso(60);
    const maxIso = offsetToIso(270);
    const curIso = offsetToIso(state.fixedDepartOffset);

    const activeRoute = allHubRoutes.find((r) => r.destination === state.fixedDest) || allHubRoutes[0];
    const quickOffsets = [60, 61, 62, 63, 64, 65, 70];

    const q = state.fixedSearchQuery.trim().toLowerCase();
    const filtered = allHubRoutes.filter((r) => {
      if (state.fixedTierFilter !== 'all' && r.bucket !== state.fixedTierFilter) return false;
      if (q && !r.destination.toLowerCase().includes(q) && !r.country.toLowerCase().includes(q) && !r.destCode.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    const defaultSelected =
      state.fixedSelectedRoute && filtered.find((r) => r.destination === state.fixedSelectedRoute.destination)
        ? state.fixedSelectedRoute
        : activeRoute || filtered[0];

    const isMvp = state.releasePhase === 'mvp';
    const showMapView = !isMvp && state.fixedViewMode === 'map';

    openDetail(
      `
        <div class="fl-page-wrap">
          ${productSwitcherHtml('fixed')}

          <div class="detail-hero-box" style="margin-bottom:12px;">
            <h2 class="detail-headline">Fixed Points</h2>
            <p class="detail-subline">Book 60+ days ahead at fixed points</p>
          </div>

          <!-- Dedicated Fixed Points Flight Search Widget (Starts on Earliest Date +60d) -->
          <div class="fl-search-engine-card">
            <div class="fl-route-pair">
              <div class="fl-field-box">
                <span class="fl-field-kicker">From</span>
                <select id="fixedHubSelect" class="fl-select-clean">
                  ${hubs
                    .map((h) => `<option value="${esc(h)}" ${h === state.selectedHub ? 'selected' : ''}>${esc(h)}</option>`)
                    .join('')}
                </select>
              </div>

              <div class="fl-field-box">
                <span class="fl-field-kicker">To</span>
                <select id="fixedDestSelect" class="fl-select-clean">
                  ${allHubRoutes
                    .map(
                      (r) =>
                        `<option value="${esc(r.destination)}" ${r.destination === state.fixedDest ? 'selected' : ''}>${esc(r.destination)} · ${fmt(r.points)} pts</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>

            <!-- Standardized Revolut Date Picker Slot (60+d Window) -->
            <button type="button" class="rw-single-date-tile" data-open-move-cal="fixed-start">
              <div class="rw-sdt-left">
                <span class="move-field-kicker"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> <span>Departure</span></span>
                <span class="move-meta-val">${esc(formatOffsetWithWeekday(state.fixedDepartOffset))}</span>
              </div>
              <span class="rw-sdt-hint">60+ days <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg></span>
            </button>

            <!-- Unified Guests Tile + Quick Stepper (1–9 Guests) -->
            <button type="button" class="move-pax-wide-tile rw-pax-wide-tile" data-open-guests-sheet="fixed">
              <div>
                <span class="move-field-kicker">Guests</span>
                <span class="move-meta-val">${state.fixedPax} ${state.fixedPax === 1 ? 'Guest' : 'Guests'}${
                  activeRoute && state.fixedPax > 1 ? ` · ${fmt(activeRoute.points * state.fixedPax)} pts` : ''
                }</span>
              </div>
              <span class="move-pax-change-hint">Edit ›</span>
            </button>

            <button type="button" class="rev-cta-pill red" data-run-fixed-search="1">
              Search flights →
            </button>
          </div>

          <!-- Explore Fixed Points Table (& Map in V2/Final) Below Search -->
          <div class="detail-section-label">Routes from ${esc(state.selectedHub)}</div>

          ${
            !isMvp
              ? `
                <div class="mode-seg-bar" role="tablist" aria-label="View mode">
                  <button type="button" class="mode-seg-btn ${state.fixedViewMode === 'catalogue' ? 'active' : ''}" data-fixed-mode="catalogue">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                    <span>Points Table</span>
                  </button>
                  <button type="button" class="mode-seg-btn ${state.fixedViewMode === 'map' ? 'active' : ''}" data-fixed-mode="map">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
                    <span>Map View</span>
                  </button>
                </div>
              `
              : ''
          }

          <div class="cat-filter-strip">
            <button type="button" class="cat-chip ${state.fixedTierFilter === 'all' ? 'active' : ''}" data-fixed-tier="all">All</button>
            <button type="button" class="cat-chip ${state.fixedTierFilter === 't0' ? 'active' : ''}" data-fixed-tier="t0">0 pts</button>
            <button type="button" class="cat-chip ${state.fixedTierFilter === 't1' ? 'active' : ''}" data-fixed-tier="t1">1k–2.5k pts</button>
            <button type="button" class="cat-chip ${state.fixedTierFilter === 't2' ? 'active' : ''}" data-fixed-tier="t2">3.2k–5.8k pts</button>
            <button type="button" class="cat-chip ${state.fixedTierFilter === 't3' ? 'active' : ''}" data-fixed-tier="t3">6.3k–16.8k pts</button>
            <button type="button" class="cat-chip ${state.fixedTierFilter === 't4' ? 'active' : ''}" data-fixed-tier="t4">21k+ pts</button>
          </div>

          ${
            showMapView
              ? `
                <div class="mobile-map-wrap">
                  <div id="mobileFixedLeaflet" class="mobile-leaflet-canvas"></div>
                  <div class="mobile-map-legend">
                    <span class="legend-item"><span class="chip-dot" style="background:#0D9488"></span>0 pts</span>
                    <span class="legend-item"><span class="chip-dot" style="background:#2563EB"></span>1k–2.5k</span>
                    <span class="legend-item"><span class="chip-dot" style="background:#D97706"></span>3.2k–5.8k</span>
                    <span class="legend-item"><span class="chip-dot" style="background:#E81932"></span>6.3k–16.8k</span>
                    <span class="legend-item"><span class="chip-dot" style="background:#4338CA"></span>21k+</span>
                  </div>
                </div>
                <div id="mobileMapSelectedPreview">
                  ${
                    defaultSelected
                      ? `
                      <div class="cat-flight-card" data-book-fixed="${esc(defaultSelected.destination)}" style="border:1.5px solid #111317;">
                        <div class="cat-card-top">
                          ${destThumbHtml(defaultSelected.destination, defaultSelected.country, defaultSelected.destCode)}
                          <div class="cat-route-main">
                            <div class="cat-route-title">
                              <span class="chip-dot" style="background:${defaultSelected.color}"></span>
                              <span>${esc(defaultSelected.origin)} → ${esc(defaultSelected.destination)}</span>
                            </div>
                            <div class="cat-route-sub">${esc(defaultSelected.country)} · Tap to view flights</div>
                          </div>
                          <div class="cat-price-col">
                            <span class="cat-pts-val">${fmt(defaultSelected.points)}</span>
                            <span class="cat-pts-unit">pts</span>
                          </div>
                        </div>
                      </div>
                    `
                      : ''
                  }
                </div>
              `
              : `
                <div class="detail-surface" style="padding:8px 16px;">
                  <div class="rev-list">
                    ${filtered
                      .slice(0, 24)
                      .map(
                        (r) => `
                        <button type="button" class="rev-row" data-book-fixed="${esc(r.destination)}">
                          ${destThumbHtml(r.destination, r.country, r.destCode)}
                          <span class="rev-row-body">
                            <span class="rev-row-title">${esc(r.origin)} → ${esc(r.destination)} (${esc(r.destCode)})</span>
                            <span class="rev-row-sub">${esc(r.country)} · View 60+d flight results</span>
                          </span>
                          <span class="rev-row-right">
                            <span class="rev-row-pill">${fmt(r.points)} pts ›</span>
                          </span>
                        </button>
                      `
                      )
                      .join('')}
                  </div>
                </div>
              `
          }
        </div>
      `,
      ''
    );

    if (showMapView) {
      setTimeout(() => renderMobileFixedLeafletMap(filtered, state.selectedHub), 30);
    }
  }

  function openFixedSearchResults() {
    state.currentDetailView = 'fixed-results';
    const allHubRoutes = getFixedRoutesForHub(state.selectedHub);
    const route = allHubRoutes.find((r) => r.destination === state.fixedDest) || allHubRoutes[0];
    if (!route) {
      openFixedMapDetail();
      return;
    }

    state.fixedDepartOffset = Math.max(60, Number(state.fixedDepartOffset || 60));
    state.fixedPax = Math.max(1, Math.min(4, Number(state.fixedPax || 1)));

    // 7-day calendar strip starting strictly >= 60 days ahead
    const startOff = Math.max(60, state.fixedDepartOffset - 2);
    const calOffsets = [];
    for (let i = 0; i < 7; i++) {
      calOffsets.push(startOff + i);
    }
    const daySoldOut = isFixedDateSoldOut(route.destination, state.fixedDepartOffset);

    const d = window.AIRASIA_REWARDS_DATA || {};
    const originAp = (d.airports && d.airports[state.selectedHub]) || { country: 'Malaysia' };
    const haul = route.country === originAp.country ? 'domestic' : route.points > 5800 ? 'midhaul' : 'asean';
    const rawSchedules = buildFlightSchedulesForRoute(route.originCode, route.destCode, haul, state.fixedDepartOffset);
    const sortedSchedules = sortSchedules(rawSchedules, state.flightSortMode).sort((a, b) => {
      // If sorting by 'cheapest', show available flights before sold-out ones
      if (state.flightSortMode === 'cheapest') {
        const aUnavail = a.fixedSeats < state.fixedPax ? 1 : 0;
        const bUnavail = b.fixedSeats < state.fixedPax ? 1 : 0;
        if (aUnavail !== bUnavail) return aUnavail - bUnavail;
      }
      return 0;
    });

    const taxesPerPax = route.country === originAp.country ? 45 : route.points > 5800 ? 145 : 115;
    const totalFixedPts = route.points * state.fixedPax;
    const totalTaxesMyr = taxesPerPax * state.fixedPax;

    // Next available date if current date is sold out
    let nextAvailOffset = state.fixedDepartOffset + 1;
    while (isFixedDateSoldOut(route.destination, nextAvailOffset)) {
      nextAvailOffset += 1;
    }

    const availCount = daySoldOut
      ? 0
      : sortedSchedules.filter((fl) => fl.fixedSeats >= state.fixedPax).length;

    const resultsBodyHtml = daySoldOut
      ? `
        <div class="fl-soldout-empty">
          <span class="fl-soldout-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
          </span>
          <div class="fl-soldout-title">Sold out on ${esc(formatOffsetWithWeekday(state.fixedDepartOffset))}</div>
          <p class="fl-soldout-desc">
            All Fixed Points reward seats on <strong>${esc(route.origin)} → ${esc(route.destination)}</strong> have been claimed for this date.
          </p>
          <div style="display:flex;flex-direction:column;gap:8px;width:100%;max-width:280px;margin-top:6px;">
            <button type="button" class="rev-cta-pill red" style="min-height:44px;padding:10px 18px;font-size:13px;" data-fixed-results-offset="${nextAvailOffset}">
              View next available (${esc(formatOffsetShort(nextAvailOffset))}) →
            </button>
            <button type="button" class="rev-cta-pill" style="min-height:42px;padding:9px 18px;font-size:12.5px;" data-switch-prod="fixed">
              Modify destination or date
            </button>
          </div>
        </div>
      `
      : `
        <div class="fl-sort-bar">
          <span class="fl-count-text">${availCount} of ${sortedSchedules.length} flights have Fixed seats</span>
          <div class="fl-sort-pills">
            <button type="button" class="fl-sort-pill ${state.flightSortMode === 'cheapest' ? 'active' : ''}" data-flight-sort="cheapest">Available</button>
            <button type="button" class="fl-sort-pill ${state.flightSortMode === 'earliest' ? 'active' : ''}" data-flight-sort="earliest">Earliest</button>
            <button type="button" class="fl-sort-pill ${state.flightSortMode === 'late' ? 'active' : ''}" data-flight-sort="late">Evening</button>
          </div>
        </div>

        <div class="fl-flight-list">
          ${sortedSchedules
            .map((fl, idx) => {
              const seatsRemaining = fl.fixedSeats;
              const slotSoldOut = seatsRemaining <= 0;
              const notEnoughSeatsForPax = !slotSoldOut && state.fixedPax > seatsRemaining;
              const unavailable = slotSoldOut || notEnoughSeatsForPax;

              return `
                <article class="fl-move-card ${unavailable ? 'is-soldout' : ''}">
                  <div class="fl-carrier-row">
                    <div class="fl-carrier-left">
                      <span class="fl-aa-roundel">${esc(fl.carrier)}</span>
                      <span class="fl-fn-code">${esc(fl.fn)}</span>
                      <span class="fl-aircraft-sep">·</span>
                      <span class="fl-aircraft-text">${esc(fl.aircraft)}</span>
                    </div>
                    <div class="fl-carrier-badges">
                      ${
                        slotSoldOut
                          ? `<span class="fl-quota-tag soldout">0 reward seats</span>`
                          : notEnoughSeatsForPax
                          ? `<span class="fl-quota-tag warn">Only ${seatsRemaining} left (need ${state.fixedPax})</span>`
                          : `<span class="fl-quota-tag avail">${seatsRemaining} ${seatsRemaining === 1 ? 'seat' : 'seats'} left</span>`
                      }
                    </div>
                  </div>

                  ${flightArcTimelineHtml(fl.dep, fl.origLabel, fl.dur, fl.arr, fl.destLabel, 'Direct', false)}

                  <div class="fl-fare-footer">
                    <div class="fl-fare-breakdown">
                      <div class="fl-fb-main">7kg cabin bag</div>
                      <div class="fl-fb-sub">+ RM ${fmt(totalTaxesMyr)} taxes</div>
                    </div>

                    <div class="fl-fare-cta-col">
                      <div class="fl-total-price-box">
                        <span class="fl-total-amt">${fmt(totalFixedPts)} pts</span>
                        <span class="fl-total-unit">${state.fixedPax} ${state.fixedPax === 1 ? 'Adult' : 'Adults'}</span>
                      </div>
                      ${
                        unavailable
                          ? `<span class="fl-soldout-pill">Sold out</span>`
                          : `
                            <button
                              type="button"
                              class="fl-select-btn"
                              data-select-fixed-flight="${idx}"
                              data-fixed-fn="${esc(fl.fn)}"
                              data-fixed-times="${esc(fl.dep)}–${esc(fl.arr)}"
                            >
                              Select
                            </button>
                          `
                      }
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      `;

    const isMvp = state.releasePhase === 'mvp';
    const showMapView = !isMvp && state.fixedViewMode === 'map';

    openDetail(
      `
        <div class="fl-page-wrap">
          <div class="fl-res-header-card">
            <div class="fl-res-route-top">
              <div>
                <div class="fl-res-codes">
                  <span>${esc(route.originCode)}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:#E81932;"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>
                  <span>${esc(route.destCode)}</span>
                </div>
                <div class="fl-res-sub">
                  ${esc(route.origin)} to ${esc(route.destination)} · ${esc(formatOffsetWithWeekday(state.fixedDepartOffset))} ·
                  <button type="button" class="move-res-date-link" data-open-guests-sheet="fixed">${state.fixedPax} ${state.fixedPax === 1 ? 'Guest' : 'Guests'}</button>
                </div>
              </div>
              <span class="fl-window-rule-pill">${fmt(route.points)} pts/pax</span>
            </div>
          </div>

          <!-- 7-Day Availability Calendar Ribbon (Starts >= +60d · Shows Sold Out Dates) -->
          <div class="move-cal-ribbon-row">
            <div class="fl-cal-strip" role="tablist" aria-label="Select 60+ day travel date">
              ${calOffsets
                .map((off) => {
                  const isSo = isFixedDateSoldOut(route.destination, off);
                  return `
                    <button type="button" class="fl-cal-tab ${off === state.fixedDepartOffset ? 'active' : ''} ${isSo ? 'is-soldout-day' : ''}" data-fixed-results-offset="${off}">
                      <span class="fl-cal-date">${esc(formatWeekdayShort(off))}, ${esc(formatOffsetShort(off))}</span>
                      <strong class="fl-cal-price">${isSo ? 'Sold out' : `${fmt(totalFixedPts)} pts`}</strong>
                    </button>
                  `;
                })
                .join('')}
            </div>
            <button type="button" class="move-cal-icon-btn rw-cal-icon-btn" data-open-move-cal="fixed-start" title="Open calendar" aria-label="Open calendar">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.4"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>
            </button>
          </div>

          ${resultsBodyHtml}
        </div>
      `,
      ''
    );
  }

  /* ==========================================================================
     INTERMEDIARY PAGE 3: FINAL CALL (1–15 Days · Dedicated Urgent Flight Search)
     ========================================================================== */
  function openFinalCallDetail() {
    state.currentDetailView = 'finalcall';
    state.fcDepartOffset = Math.max(1, Math.min(15, Number(state.fcDepartOffset || 1)));
    state.fcPax = Math.max(1, Math.min(4, Number(state.fcPax || 1)));
    const selectedItem = FINAL_CALL_CATALOGUE.find((f) => f.id === state.fcRouteId) || FINAL_CALL_CATALOGUE[0];
    state.fcRouteId = selectedItem.id;

    const minIso = offsetToIso(1);
    const maxIso = offsetToIso(15);
    const curIso = offsetToIso(state.fcDepartOffset);
    const quickOffsets = [1, 2, 3, 4, 5, 7, 10];

    const filtered = FINAL_CALL_CATALOGUE.filter(
      (f) => state.finalCallFilter === 'all' || f.bucket === state.finalCallFilter
    );

    const isMvp = state.releasePhase === 'mvp';
    const showMapView = !isMvp && state.fixedViewMode === 'map';

    openDetail(
      `
        <div class="fl-page-wrap">
          ${productSwitcherHtml('finalcall')}

          <div class="detail-hero-box" style="margin-bottom:12px;">
            <h2 class="detail-headline">Final Call</h2>
            <p class="detail-subline">Fly in the next 1–15 days · Up to 60% off points</p>
          </div>

          <div class="fl-search-engine-card">
            <div class="fl-field-box">
              <span class="fl-field-kicker">Route</span>
              <select id="fcRouteSelect" class="fl-select-clean">
                ${FINAL_CALL_CATALOGUE.map(
                  (f) =>
                    `<option value="${esc(f.id)}" ${f.id === state.fcRouteId ? 'selected' : ''}>${esc(f.origin)} → ${esc(f.dest)} · ${fmt(f.pts)} pts</option>`
                ).join('')}
              </select>
            </div>

            <button type="button" class="rw-single-date-tile" data-open-move-cal="fc-start">
              <div class="rw-sdt-left">
                <span class="move-field-kicker"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> <span>Departure</span></span>
                <span class="move-meta-val">${esc(formatOffsetWithWeekday(state.fcDepartOffset))}</span>
              </div>
              <span class="rw-sdt-hint">Next 15 days <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg></span>
            </button>

            <button type="button" class="move-pax-wide-tile rw-pax-wide-tile" data-open-guests-sheet="finalcall">
              <div>
                <span class="move-field-kicker">Guests</span>
                <span class="move-meta-val">${Math.max(1, state.fcPax || 1)} ${Math.max(1, state.fcPax || 1) === 1 ? 'Guest' : 'Guests'}</span>
              </div>
              <span class="move-pax-change-hint">Edit ›</span>
            </button>

            <button type="button" class="rev-cta-pill red" data-run-fc-search="1">
              Search flights →
            </button>
          </div>

          <div class="detail-section-label">Urgent routes</div>
          <div class="cat-filter-strip">
            <button type="button" class="cat-chip ${state.finalCallFilter === 'all' ? 'active' : ''}" data-fc-filter="all">All</button>
            <button type="button" class="cat-chip ${state.finalCallFilter === 'urgent' ? 'active' : ''}" data-fc-filter="urgent">&lt; 48h</button>
            <button type="button" class="cat-chip ${state.finalCallFilter === 'week1' ? 'active' : ''}" data-fc-filter="week1">5–7 days</button>
            <button type="button" class="cat-chip ${state.finalCallFilter === 'week2' ? 'active' : ''}" data-fc-filter="week2">8–15 days</button>
          </div>

          <div class="cat-list">
            ${filtered
              .map((f) => {
                const discPct = Math.round((1 - f.pts / f.regularPts) * 100);
                const fillPct = Math.max(15, Math.round(((f.seatsTotal - f.seatsLeft) / f.seatsTotal) * 100));
                return `
                  <div class="cat-flight-card" data-book-finalcall="${esc(f.id)}">
                    <div class="cat-card-top">
                      ${destThumbHtml(f.dest, f.country, f.code)}
                      <div class="cat-route-main">
                        <div class="cat-route-title"><span>${esc(f.origin)} → ${esc(f.dest)}</span></div>
                        <div class="cat-route-sub">${esc(f.country)} · Save ${discPct}%</div>
                      </div>
                      <div class="cat-price-col">
                        <span class="cat-strike">${fmt(f.regularPts)} pts</span>
                        <span class="cat-pts-val">${fmt(f.pts)}</span>
                        <span class="cat-pts-unit">pts</span>
                      </div>
                    </div>
                    <div class="scarcity-bar-wrap">
                      <div class="scarcity-track"><div class="scarcity-fill" style="width:${fillPct}%"></div></div>
                      <span style="font-size:11px;font-weight:800;color:${f.seatsLeft <= 2 ? '#E81932' : '#B45309'};">Only ${f.seatsLeft} left</span>
                    </div>
                    <div class="cat-card-bottom">
                      <span class="deadline-badge"><span>${esc(f.deadline)}</span></span>
                      <span style="font-size:12px;font-weight:800;color:#E81932;">See flights ›</span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `,
      ''
    );
  }

  function openFinalCallSearchResults() {
    state.currentDetailView = 'fc-results';
    state.fcDepartOffset = Math.max(1, Math.min(15, Number(state.fcDepartOffset || 1)));
    const item = FINAL_CALL_CATALOGUE.find((f) => f.id === state.fcRouteId) || FINAL_CALL_CATALOGUE[0];
    const startOff = Math.max(1, Math.min(9, state.fcDepartOffset - 2));
    const calOffsets = [];
    for (let i = 0; i < 7; i++) {
      if (startOff + i <= 15) calOffsets.push(startOff + i);
    }
    const schedules = sortSchedules(
      buildFlightSchedulesForRoute(item.originCode, item.code, 'asean', state.fcDepartOffset),
      state.flightSortMode
    );

    const isMvp = state.releasePhase === 'mvp';
    const showMapView = !isMvp && state.fixedViewMode === 'map';

    const fcPax = Math.max(1, Math.min(4, Number(state.fcPax || 1)));
    const totalFcPts = item.pts * fcPax;
    const totalFcRegPts = item.regularPts * fcPax;
    const totalFcTaxes = item.taxesMyr * fcPax;

    openDetail(
      `
        <div class="fl-page-wrap">
          <div class="fl-res-header-card">
            <div class="fl-res-route-top">
              <div>
                <div class="fl-res-codes">
                  <span>${esc(item.originCode)}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:#E81932;"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>
                  <span>${esc(item.code)}</span>
                </div>
                <div class="fl-res-sub">
                  ${esc(item.origin)} to ${esc(item.dest)} · ${esc(formatOffsetWithWeekday(state.fcDepartOffset))} ·
                  <button type="button" class="move-res-date-link" data-open-guests-sheet="finalcall">${fcPax} ${fcPax === 1 ? 'Guest' : 'Guests'}</button>
                </div>
              </div>
              <span class="rev-row-pill warn">Only ${item.seatsLeft} left</span>
            </div>
          </div>

          <div class="move-cal-ribbon-row">
            <div class="fl-cal-strip" role="tablist" aria-label="Select Final Call date">
              ${calOffsets
                .map(
                  (off) => `
                    <button type="button" class="fl-cal-tab ${off === state.fcDepartOffset ? 'active' : ''}" data-fc-results-offset="${off}">
                      <span class="fl-cal-date">${esc(formatWeekdayShort(off))}, ${esc(formatOffsetShort(off))}</span>
                      <strong class="fl-cal-price">${fmt(totalFcPts)} pts</strong>
                    </button>
                  `
                )
                .join('')}
            </div>
            <button type="button" class="move-cal-icon-btn rw-cal-icon-btn" data-open-move-cal="fc-start" title="Open calendar" aria-label="Open calendar">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.4"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>
            </button>
          </div>

          <div class="fl-flight-list">
            ${schedules
              .map((fl, idx) => {
                const isSoldOut = fl.fixedSeats === 0;
                return `
                  <article class="fl-move-card ${isSoldOut ? 'is-soldout' : ''}">
                    <div class="fl-carrier-row">
                      <div class="fl-carrier-left">
                        <span class="fl-aa-roundel">${esc(fl.carrier)}</span>
                        <span class="fl-fn-code">${esc(fl.fn)}</span>
                        <span class="fl-aircraft-sep">·</span>
                        <span class="fl-aircraft-text">${esc(fl.aircraft)}</span>
                      </div>
                      <div class="fl-carrier-badges">
                        <span class="fl-quota-tag ${isSoldOut ? 'soldout' : 'warn'}">${isSoldOut ? '0 seats left' : `Only ${item.seatsLeft} left`}</span>
                      </div>
                    </div>

                    ${flightArcTimelineHtml(fl.dep, fl.origLabel, fl.dur, fl.arr, fl.destLabel, 'Direct', false)}

                    <div class="fl-fare-footer">
                      <div class="fl-fare-breakdown">
                        <div class="fl-fb-main">Reg. <span class="fl-strike-inline">${fmt(totalFcRegPts)} pts</span></div>
                        <div class="fl-fb-sub">+ RM ${fmt(totalFcTaxes)} taxes</div>
                      </div>
                      <div class="fl-fare-cta-col">
                        <div class="fl-total-price-box">
                          <span class="fl-total-amt">${fmt(totalFcPts)} pts</span>
                          <span class="fl-total-unit">${fcPax} ${fcPax === 1 ? 'Guest' : 'Guests'}</span>
                        </div>
                        ${
                          isSoldOut
                            ? `<span class="fl-soldout-pill">Sold out</span>`
                            : `<button type="button" class="fl-select-btn" data-select-fc-flight="${idx}" data-fc-fn="${esc(fl.fn)}" data-fc-times="${esc(fl.dep)}–${esc(fl.arr)}">Select</button>`
                        }
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `,
      ''
    );
  }

  /* ==========================================================================
     REWARDS-CENTRIC MOBILE CHECKOUT
     - Companion Pass ('any'): Currency fare with 50% off base auto-applied (REWARDS),
       no fee on pass itself, payable in Full Points, Hybrid, or Full Cash,
       recorded in Rewards DB for entitlement count.
     - Fixed Points ('points_or_topup'): Payable ONLY in Points or Points + Top-up
       (no full cash permitted).
     - Red+ & Gold+ (cashOnly): Cash only, no points.
     ========================================================================== */
  function getPointsbackInternalMult() {
    if (state.tier === 'Black' || state.spendDone >= 30000) return 8;
    if (state.tier === 'Platinum' || state.spendDone >= 12000) return 4;
    if (state.tier.startsWith('Gold') || state.hasGoldPlus || state.spendDone >= 6000) return 2;
    return 1;
  }

  function openMembershipCheckout(planKey, durOverride) {
    if (durOverride) state.redPlusPlanDur = durOverride;
    if (planKey === 'goldplus') {
      openFlightCheckoutSheet({
        kind: 'goldplus',
        cashOnly: true,
        productLabel: 'Tier Upgrade',
        title: 'Gold+ Fast-Track',
        sub: 'Instant Gold · 2× points boost + 1× Companion Pass',
        paxLabel: '1 year',
        requiredPts: 0,
        cashPriceMyr: 499,
        taxesMyr: 0,
        welcomeBonusPts: 200,
        includedPerks: [
          'Instant Gold status & 2× points boost',
          '1× Companion Pass (50% off flight for 2)',
          '1× Free Hot Meal + Mineral Water',
        ],
        backAction: 'tiers',
        usesCompanionPass: false,
      });
      return;
    }
    const is2Yr = state.redPlusPlanDur === '2yr';
    const priceMyr = is2Yr ? 239 : 129;
    openFlightCheckoutSheet({
      kind: 'redplus',
      cashOnly: true,
      productLabel: 'Red+',
      title: is2Yr ? 'Red+ (2 Years)' : 'Red+ (1 Year)',
      sub: is2Yr ? 'Save RM 19 · 4× Meals, Bag, Seat, DF & RIDE' : '4× Meals & Water · Bag & Seat · Unlimited DF & RIDE',
      paxLabel: is2Yr ? '2 years' : '1 year',
      requiredPts: 0,
      cashPriceMyr: priceMyr,
      taxesMyr: 0,
      welcomeBonusPts: 500,
      includedPerks: [
        '4× Hot Meals + 4× Mineral Water',
        'RM 20 Baggage + 2× RM 10 Seat vouchers',
        'Unlimited 10% Duty-Free & AirAsia RIDE off',
      ],
      backAction: 'tiers',
      usesCompanionPass: false,
    });
  }

  function openCheckoutSuccessSheet(opts, deductedPts, cashPaidMyr, pointsbackPts) {
    const welcomePts = Number(opts.welcomeBonusPts || 0);
    const isCashOnly = Boolean(opts.cashOnly || opts.kind === 'goldplus' || opts.kind === 'redplus');
    const isVoucherLike = opts.kind === 'shopping' || opts.kind === 'voucher';
    const isFlightBooking = Boolean(
      opts.pnrCode || opts.kind === 'companion-flight' || opts.kind === 'fixed-flight' || opts.kind === 'finalcall-flight'
    );

    openDetail(
      `
        <div class="detail-hero-box" style="text-align:center;margin-top:8px;">
          <div class="detail-emblem teal" style="margin:0 auto 12px;">✓</div>
          <h2 class="detail-headline">${isFlightBooking ? 'Booking Confirmed' : 'Payment Confirmed'}</h2>
          <p class="detail-subline">${esc(opts.title)}${opts.paxLabel ? ` · ${esc(opts.paxLabel)}` : ''}</p>
        </div>

        <div class="detail-surface">
          ${
            opts.pnrCode
              ? `
                <div class="detail-kv-row">
                  <span class="detail-kv-label">Booking reference (PNR)</span>
                  <span class="detail-kv-val" style="font-family:monospace;letter-spacing:0.04em;">${esc(opts.pnrCode)}</span>
                </div>
              `
              : ''
          }
          ${
            opts.usedCompanionEntitlement
              ? `
                <div class="detail-kv-row">
                  <span class="detail-kv-label">Companion Pass</span>
                  <span class="detail-kv-val">1 used · ${state.companionPasses} left</span>
                </div>
              `
              : ''
          }
          ${
            isCashOnly
              ? ''
              : `
                <div class="detail-kv-row">
                  <span class="detail-kv-label">Points used</span>
                  <span class="detail-kv-val">${deductedPts > 0 ? `−${fmt(deductedPts)} pts` : '0 pts'}</span>
                </div>
              `
          }
          <div class="detail-kv-row">
            <span class="detail-kv-label">Cash paid</span>
            <span class="detail-kv-val">RM ${Number(cashPaidMyr || 0).toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}</span>
          </div>
          ${
            pointsbackPts > 0
              ? `
                <div class="detail-kv-row">
                  <span class="detail-kv-label">Points earned back</span>
                  <span class="rev-row-pill plus">+${fmt(pointsbackPts)} pts</span>
                </div>
              `
              : ''
          }
          ${
            welcomePts > 0
              ? `
                <div class="detail-kv-row">
                  <span class="detail-kv-label">${opts.kind === 'goldplus' || opts.kind === 'redplus' ? 'Welcome bonus' : 'Bonus points'}</span>
                  <span class="rev-row-pill plus">+${fmt(welcomePts)} pts</span>
                </div>
              `
              : ''
          }
          <div class="detail-kv-row">
            <span class="detail-kv-label">Updated balance</span>
            <span class="detail-kv-val">${fmt(state.points)} pts</span>
          </div>
        </div>
      `,
      isVoucherLike
        ? `<button type="button" class="rev-cta-pill red" data-open-latest-qr="1">Show QR to redeem →</button>`
        : `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`
    );
  }

  function openFlightCheckoutSheet(opts, preserveScroll) {
    const prevScroll = preserveScroll && els.detailScroll ? els.detailScroll.scrollTop : 0;
    const isSameSession = Boolean(preserveScroll);
    if (!isSameSession) {
      state.checkoutCustomPts = null;
      state.checkoutPtsInputRaw = null;
    }
    state.currentDetailView = 'checkout';
    state._lastCheckoutOpts = opts;
    const isCashOnly = Boolean(opts.cashOnly || opts.kind === 'goldplus' || opts.kind === 'redplus');
    const policy = isCashOnly ? 'cash_only' : opts.paymentPolicy || 'standard';
    const isCompanionPolicy = policy === 'any';
    const isFixedPolicy = policy === 'points_or_topup';
    const lockedForNoPass = Boolean(opts.usesCompanionPass && state.companionPasses <= 0);
    const taxesMyr = Number(opts.taxesMyr || 0);

    const fullCashBaseMyr =
      typeof opts.cashPriceMyr === 'number'
        ? opts.cashPriceMyr
        : opts.requiredPts === 0
        ? 0
        : Number(((opts.requiredPts || 0) * 0.028).toFixed(2));

    const totalCurrencyMyr = Number((fullCashBaseMyr + taxesMyr).toFixed(2));

    // Determine item's full points equivalent (internal only; never expose per-point RM value)
    let fullPtsEquivalent = 0;
    if (isCashOnly) {
      fullPtsEquivalent = 0;
    } else if (isCompanionPolicy) {
      // Companion Pass flight is priced in currency (50% off base + taxes); points can cover up to 100% of total
      fullPtsEquivalent = Math.max(100, Math.round(totalCurrencyMyr * 100));
    } else if (typeof opts.requiredPts === 'number' && opts.requiredPts > 0) {
      fullPtsEquivalent = opts.requiredPts;
    } else {
      fullPtsEquivalent = Math.max(500, Math.round((fullCashBaseMyr || taxesMyr || 30) * 50));
    }

    const maxUsablePts = isCashOnly ? 0 : Math.min(state.points, fullPtsEquivalent);
    const minAllowedPts = isFixedPolicy && opts.requiredPts > 0 ? Math.max(1, Math.round(maxUsablePts * 0.05)) : 0;
    const minSliderPct = isFixedPolicy && opts.requiredPts > 0 ? 5 : 0;

    // Fixed Points rule: NO full cash allowed when requiredPts > 0
    const blockedFixedNoPoints = Boolean(isFixedPolicy && opts.requiredPts > 0 && state.points <= 0);

    // Normalize checkoutPtsMode for current product policy
    let mode = String(state.checkoutPtsMode || '50');
    if (isCashOnly) {
      mode = '0';
    } else if (isFixedPolicy && opts.requiredPts > 0) {
      if (mode === '0') mode = '100';
      if (state.checkoutCustomPct < minSliderPct) state.checkoutCustomPct = 50;
    } else if (maxUsablePts === 0) {
      mode = '0';
    }
    state.checkoutPtsMode = mode;

    let ptsUsed = 0;
    let pct = 0;
    if (!isCashOnly && maxUsablePts > 0) {
      if (mode === '0') {
        ptsUsed = 0;
        pct = 0;
      } else if (mode === 'custom') {
        if (typeof state.checkoutCustomPts === 'number' && !Number.isNaN(state.checkoutCustomPts)) {
          ptsUsed = Math.max(minAllowedPts, Math.min(maxUsablePts, Math.round(state.checkoutCustomPts)));
          pct = Math.max(minSliderPct, Math.min(100, Math.round((ptsUsed / maxUsablePts) * 100)));
          state.checkoutCustomPct = pct;
        } else {
          pct = Math.max(minSliderPct, Math.min(100, Number(state.checkoutCustomPct) || 50));
          ptsUsed = Math.max(minAllowedPts, Math.round((maxUsablePts * pct) / 100));
        }
      } else {
        pct = Number(mode) || 0;
        ptsUsed = Math.round((maxUsablePts * pct) / 100);
        if (isFixedPolicy && opts.requiredPts > 0 && ptsUsed <= 0) {
          ptsUsed = minAllowedPts;
        }
      }
    }

    if (
      state.checkoutPtsInputRaw !== null &&
      state.checkoutPtsInputRaw !== '' &&
      Number(state.checkoutPtsInputRaw) > maxUsablePts
    ) {
      state.checkoutPtsInputRaw = String(maxUsablePts);
    }
    const ptsInputDisplayVal =
      state.checkoutPtsInputRaw !== null ? state.checkoutPtsInputRaw : String(ptsUsed);

    // Calculate cash to pay (and top-up on Fixed Points)
    let cashTopUpMyr = 0;
    let totalCashMyr = 0;
    if (isCashOnly) {
      totalCashMyr = totalCurrencyMyr;
    } else if (isCompanionPolicy) {
      const coveredFrac = fullPtsEquivalent > 0 ? ptsUsed / fullPtsEquivalent : 0;
      totalCashMyr = Number(Math.max(0, totalCurrencyMyr * (1 - coveredFrac)).toFixed(2));
    } else if (isFixedPolicy) {
      if (opts.requiredPts === 0) {
        const taxOffsetFrac = fullPtsEquivalent > 0 ? ptsUsed / fullPtsEquivalent : 0;
        totalCashMyr = Number(Math.max(0, taxesMyr * (1 - taxOffsetFrac)).toFixed(2));
      } else {
        const shortfallPts = Math.max(0, fullPtsEquivalent - ptsUsed);
        cashTopUpMyr = Number((shortfallPts * 0.028).toFixed(2));
        totalCashMyr = Number((cashTopUpMyr + taxesMyr).toFixed(2));
      }
    } else if (opts.requiredPts === 0 && taxesMyr > 0 && typeof opts.cashPriceMyr !== 'number') {
      const taxOffsetFrac = fullPtsEquivalent > 0 ? ptsUsed / fullPtsEquivalent : 0;
      totalCashMyr = Number(Math.max(0, taxesMyr * (1 - taxOffsetFrac)).toFixed(2));
    } else {
      const coveredFrac = fullPtsEquivalent > 0 ? ptsUsed / fullPtsEquivalent : 0;
      const cashBasePortion = Math.max(0, fullCashBaseMyr * (1 - coveredFrac));
      totalCashMyr = Number((cashBasePortion + taxesMyr).toFixed(2));
    }

    const mult = getPointsbackInternalMult();
    const earnedPtsOnCash = !isCashOnly && totalCashMyr > 0 ? Math.max(1, Math.round(totalCashMyr * mult)) : 0;
    const welcomeBonusPts = Number(opts.welcomeBonusPts || 0);

    // Split button previews
    const p25 = maxUsablePts > 0 ? Math.round(maxUsablePts * 0.25) : 0;
    const p50 = maxUsablePts > 0 ? Math.max(1, Math.round(maxUsablePts * 0.5)) : 0;
    const p75 = maxUsablePts > 0 ? Math.max(1, Math.round(maxUsablePts * 0.75)) : 0;
    const p100 = maxUsablePts;

    const fmtMyr = (val) =>
      Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const truePtsSharePct =
      fullPtsEquivalent > 0 ? Math.round((ptsUsed / fullPtsEquivalent) * 100) : pct;

    const ptsVisualShare =
      ptsUsed === 0 && totalCashMyr > 0
        ? 0
        : totalCashMyr === 0 && ptsUsed > 0
        ? 100
        : Math.max(14, Math.min(86, truePtsSharePct));

    // Companion Pass visual banner
    const companionTopBlock =
      opts.kind === 'companion-flight' || opts.usesCompanionPass
        ? `
          <div class="cp-chosen-hero">
            <div class="cp-chosen-photo">
              <img src="${esc(opts.photoUrl || getDestPhoto('Bali', 'Indonesia'))}" alt="${esc(opts.title)}" loading="lazy" onerror="this.style.display='none'" />
              <div class="cp-leg-photo-top">
                <span class="cp-pax-badge-floating">2 passengers</span>
                <span class="cp-save-badge-floating">${
                  opts.usesCompanionPass
                    ? `Save RM ${fmt(opts.savingsMyr || Math.max(0, (opts.full2PaxBaseMyr || 0) - fullCashBaseMyr))}`
                    : 'Regular 2-pax fare'
                }</span>
              </div>
              <div class="cp-leg-photo-bottom">
                <span style="font-size:16px;font-weight:800;">${esc(opts.title)}</span>
              </div>
            </div>
          </div>
        `
        : '';

    const redPlusDurationSwitchHtml = '';

    const isThreeStepFlight =
      opts.kind === 'companion-flight' || opts.kind === 'fixed-flight' || opts.kind === 'finalcall-flight';

    const stepCrumbsHtml = isThreeStepFlight
      ? `
        <div class="fl-step-crumbs" style="margin-bottom:10px;">
          <span>1. Search</span>
          <span>›</span>
          <span>2. Select flight</span>
          <span>›</span>
          <span class="active">3. Pay</span>
        </div>
      `
      : '';

    const backChipHtml =
      opts.backAction && opts.backAction !== 'close'
        ? `<button type="button" class="rev-row-pill" data-return-catalogue="${esc(opts.backAction)}" style="border:none;cursor:pointer;">← Back</button>`
        : '';

    const canCoverFullPtsGlobal = maxUsablePts > 0 && state.points >= fullPtsEquivalent;
    const isUsingAllEligiblePts = maxUsablePts > 0 && ptsUsed >= maxUsablePts;

    const renderUseAllPointsBarHtml = () => {
      if (isCashOnly || maxUsablePts <= 0) return '';
      if (isUsingAllEligiblePts) {
        const usedAllWallet = state.points <= fullPtsEquivalent;
        return `
          <div class="ps-use-all-bar is-active">
            <span class="ps-ua-left">
              <i class="ps-ua-chk">✓</i>
              <span><strong>Using ${usedAllWallet ? 'all your points' : 'full points cover'}</strong> (${fmt(ptsUsed)} pts${
                canCoverFullPtsGlobal ? ' · Covers bill' : ''
              })</span>
            </span>
            <button type="button" class="ps-ua-reset" data-pts-alloc="${
              isFixedPolicy && opts.requiredPts > 0 ? 'custom' : '0'
            }">${isFixedPolicy && opts.requiredPts > 0 ? 'Choose' : 'Reset'}</button>
          </div>
        `;
      }
      const subTxt = canCoverFullPtsGlobal
        ? `Covers full bill (${fmt(fullPtsEquivalent)} pts)`
        : `Apply all ${fmt(maxUsablePts)} pts available`;
      return `
        <button type="button" class="ps-use-all-bar" data-pts-alloc="100">
          <span class="ps-ua-left">
            ${hexTinySvg()}
            <span><strong>Use all my points</strong> · ${esc(subTxt)}</span>
          </span>
          <span class="ps-ua-action">Use all</span>
        </button>
      `;
    };

    const renderChoosePanelHtml = () => `
      <div class="ps-choose-box">
        <div class="ps-choose-input-row">
          <label class="ps-choose-lbl" for="checkoutCustomPtsInput">
            <strong>Points to use</strong>
            <span>Up to ${fmt(maxUsablePts)} pts</span>
          </label>
          <div class="ps-pts-field">
            <input
              type="text"
              inputmode="numeric"
              id="checkoutCustomPtsInput"
              class="ps-pts-input"
              value="${esc(ptsInputDisplayVal)}"
              aria-label="Enter exact points to use"
            />
            <span class="ps-pts-unit">pts</span>
          </div>
        </div>
        <div class="ps-slide-block">
          <div class="ps-slide-head">
            <span>Slide to choose</span>
            <strong>${pct}%</strong>
          </div>
          <input
            type="range"
            id="checkoutCustomSlider"
            min="${minSliderPct}"
            max="100"
            step="1"
            value="${pct}"
            style="width:100%;accent-color:#E81932;"
          />
        </div>
      </div>
    `;

    // Build product-specific payment selector card (reuses unified Payment setup component)
    let paymentSelectorHtml = '';
    if (isCashOnly) {
      paymentSelectorHtml = `
        <!-- Unified Payment Setup Component (Cash Only — Hybrid & Full Points Disabled) -->
        <div class="detail-surface ck-split-card">
          <div class="ck-card-head">
            <span class="ck-card-title">Payment setup</span>
          </div>

          <div class="rev-pill-tabs" style="display:grid;grid-template-columns:repeat(3,1fr);width:100%;padding:3px;margin-bottom:10px;">
            <button type="button" class="rev-pill-tab active" data-pts-alloc="0">Full Cash</button>
            <button type="button" class="rev-pill-tab" disabled>Hybrid</button>
            <button type="button" class="rev-pill-tab" disabled>Full Points</button>
          </div>

          <div class="ck-visual-bar">
            <div class="ck-vb-pts" style="width:0%"></div>
            <div class="ck-vb-cash" style="width:100%"></div>
          </div>
          <div class="ck-visual-legend">
            <span class="ck-vl-pts"><i style="background:#E81932;"></i>Points: <strong>0 pts</strong></span>
            <span class="ck-vl-cash"><i style="background:#111317;"></i>Cash: <strong>RM ${fmtMyr(totalCashMyr)}</strong></span>
          </div>
        </div>
      `;
    } else if (isFixedPolicy && opts.requiredPts > 0) {
      const canCoverFullPts = state.points >= fullPtsEquivalent;
      const isHybridActive = !canCoverFullPts || mode !== '100';
      paymentSelectorHtml = `
        <!-- Unified Payment Setup Component (Points / Hybrid Only) -->
        <div class="detail-surface ck-split-card">
          <div class="ck-card-head">
            <span class="ck-card-title">Payment setup</span>
            <span class="ck-wallet-pill">${hexTinySvg()} ${fmt(state.points)} pts</span>
          </div>

          ${
            blockedFixedNoPoints
              ? `
                <div style="padding:12px;border-radius:14px;background:#FFF1F3;border:1px solid rgba(232,25,50,0.2);font-size:12px;color:#9F1239;font-weight:700;line-height:1.4;">
                  You need points in your wallet to book this ${fmt(fullPtsEquivalent)} pts flight.
                </div>
              `
              : `
                <div class="rev-pill-tabs" style="display:grid;grid-template-columns:repeat(2,1fr);width:100%;padding:3px;margin-bottom:8px;">
                  <button type="button" class="rev-pill-tab ${isHybridActive ? 'active' : ''}" data-pts-alloc="${canCoverFullPts ? '50' : '100'}">Hybrid</button>
                  <button type="button" class="rev-pill-tab ${!isHybridActive ? 'active' : ''}" data-pts-alloc="100" ${!canCoverFullPts ? 'disabled' : ''}>Full Points</button>
                </div>

                ${renderUseAllPointsBarHtml()}

                ${
                  isHybridActive
                    ? canCoverFullPts
                      ? `
                        <div class="pts-alloc-grid ck-alloc-grid" style="margin-bottom:4px;">
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '25' ? 'active' : ''}" data-pts-alloc="25">
                            <strong>25%</strong>
                            <span>${fmt(p25)} pts</span>
                          </button>
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '50' ? 'active' : ''}" data-pts-alloc="50">
                            <strong>50%</strong>
                            <span>${fmt(p50)} pts</span>
                          </button>
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '75' ? 'active' : ''}" data-pts-alloc="75">
                            <strong>75%</strong>
                            <span>${fmt(p75)} pts</span>
                          </button>
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === 'custom' ? 'active' : ''}" data-pts-alloc="custom">
                            <strong>Choose</strong>
                            <span>${mode === 'custom' ? `${fmt(ptsUsed)} pts` : 'Enter / slide'}</span>
                          </button>
                        </div>
                      `
                      : `
                        <div class="pts-alloc-grid ck-alloc-grid" style="margin-bottom:4px;">
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '25' ? 'active' : ''}" data-pts-alloc="25">
                            <strong>25%</strong>
                            <span>${fmt(p25)} pts</span>
                          </button>
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '50' ? 'active' : ''}" data-pts-alloc="50">
                            <strong>50%</strong>
                            <span>${fmt(p50)} pts</span>
                          </button>
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '100' ? 'active' : ''}" data-pts-alloc="100">
                            <strong>All pts</strong>
                            <span>${fmt(p100)} pts</span>
                          </button>
                          <button type="button" class="pts-alloc-btn ck-split-btn ${mode === 'custom' ? 'active' : ''}" data-pts-alloc="custom">
                            <strong>Choose</strong>
                            <span>${mode === 'custom' ? `${fmt(ptsUsed)} pts` : 'Enter / slide'}</span>
                          </button>
                        </div>
                      `
                    : ''
                }

                ${mode === 'custom' ? renderChoosePanelHtml() : ''}

                <div class="ck-visual-bar">
                  <div class="ck-vb-pts" style="width:${ptsVisualShare}%"></div>
                  <div class="ck-vb-cash" style="width:${100 - ptsVisualShare}%"></div>
                </div>
                <div class="ck-visual-legend">
                  <span class="ck-vl-pts"><i style="background:#E81932;"></i>Points: <strong>${fmt(ptsUsed)} pts</strong></span>
                  <span class="ck-vl-cash"><i style="background:#111317;"></i>Cash: <strong>RM ${fmtMyr(totalCashMyr)}</strong></span>
                </div>
              `
          }
        </div>
      `;
    } else {
      const canCoverFullPts = maxUsablePts > 0 && state.points >= fullPtsEquivalent;
      const isHybridActive =
        mode === '25' || mode === '50' || mode === '75' || mode === 'custom' || (mode === '100' && !canCoverFullPts && maxUsablePts > 0);
      paymentSelectorHtml = `
        <!-- Unified Payment Setup Component (Full Cash · Hybrid · Full Points) -->
        <div class="detail-surface ck-split-card">
          <div class="ck-card-head">
            <span class="ck-card-title">Payment setup</span>
            <span class="ck-wallet-pill">${hexTinySvg()} ${fmt(state.points)} pts</span>
          </div>

          <div class="rev-pill-tabs" style="display:grid;grid-template-columns:repeat(3,1fr);width:100%;padding:3px;margin-bottom:8px;">
            <button type="button" class="rev-pill-tab ${mode === '0' ? 'active' : ''}" data-pts-alloc="0">Full Cash</button>
            <button type="button" class="rev-pill-tab ${isHybridActive ? 'active' : ''}" data-pts-alloc="${canCoverFullPts ? '50' : '100'}" ${maxUsablePts === 0 ? 'disabled' : ''}>Hybrid</button>
            <button type="button" class="rev-pill-tab ${mode === '100' && canCoverFullPts ? 'active' : ''}" data-pts-alloc="100" ${!canCoverFullPts ? 'disabled' : ''}>Full Points</button>
          </div>

          ${renderUseAllPointsBarHtml()}

          ${
            isHybridActive && maxUsablePts > 0
              ? canCoverFullPts
                ? `
                  <div class="pts-alloc-grid ck-alloc-grid" style="margin-bottom:4px;">
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '25' ? 'active' : ''}" data-pts-alloc="25">
                      <strong>25%</strong>
                      <span>${fmt(p25)} pts</span>
                    </button>
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '50' ? 'active' : ''}" data-pts-alloc="50">
                      <strong>50%</strong>
                      <span>${fmt(p50)} pts</span>
                    </button>
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '75' ? 'active' : ''}" data-pts-alloc="75">
                      <strong>75%</strong>
                      <span>${fmt(p75)} pts</span>
                    </button>
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === 'custom' ? 'active' : ''}" data-pts-alloc="custom">
                      <strong>Choose</strong>
                      <span>${mode === 'custom' ? `${fmt(ptsUsed)} pts` : 'Enter / slide'}</span>
                    </button>
                  </div>
                `
                : `
                  <div class="pts-alloc-grid ck-alloc-grid" style="margin-bottom:4px;">
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '25' ? 'active' : ''}" data-pts-alloc="25">
                      <strong>25%</strong>
                      <span>${fmt(p25)} pts</span>
                    </button>
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '50' ? 'active' : ''}" data-pts-alloc="50">
                      <strong>50%</strong>
                      <span>${fmt(p50)} pts</span>
                    </button>
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === '100' ? 'active' : ''}" data-pts-alloc="100">
                      <strong>All pts</strong>
                      <span>${fmt(p100)} pts</span>
                    </button>
                    <button type="button" class="pts-alloc-btn ck-split-btn ${mode === 'custom' ? 'active' : ''}" data-pts-alloc="custom">
                      <strong>Choose</strong>
                      <span>${mode === 'custom' ? `${fmt(ptsUsed)} pts` : 'Enter / slide'}</span>
                    </button>
                  </div>
                `
              : ''
          }

          ${maxUsablePts > 0 && mode === 'custom' ? renderChoosePanelHtml() : ''}

          <div class="ck-visual-bar">
            <div class="ck-vb-pts" style="width:${ptsVisualShare}%"></div>
            <div class="ck-vb-cash" style="width:${100 - ptsVisualShare}%"></div>
          </div>
          <div class="ck-visual-legend">
            <span class="ck-vl-pts"><i style="background:#E81932;"></i>Points: <strong>${fmt(ptsUsed)} pts</strong></span>
            <span class="ck-vl-cash"><i style="background:#111317;"></i>Cash: <strong>RM ${fmtMyr(totalCashMyr)}</strong></span>
          </div>
        </div>
      `;
    }

    let ctaLabel = '';
    if (ptsUsed > 0 && totalCashMyr > 0) {
      ctaLabel = `Pay ${fmt(ptsUsed)} pts + RM ${fmtMyr(totalCashMyr)}`;
    } else if (totalCashMyr > 0) {
      ctaLabel = `Pay RM ${fmtMyr(totalCashMyr)}`;
    } else {
      ctaLabel = `Pay ${fmt(ptsUsed)} pts`;
    }

    openDetail(
      `
        <div class="ck-sheet">
          <!-- 1. Clean Item Header -->
          <div class="detail-hero-box" style="margin-bottom:12px;">
            <div style="margin-bottom:8px;">
              <span class="rev-row-pill">${esc(opts.productLabel || 'Checkout')}</span>
            </div>
            <h2 class="detail-headline">${esc(opts.title)}</h2>
            <p class="detail-subline">${esc(opts.sub)}${opts.paxLabel ? ` · <strong>${esc(opts.paxLabel)}</strong>` : ''}</p>
          </div>

          ${redPlusDurationSwitchHtml}
          ${companionTopBlock}
          ${paymentSelectorHtml}

          <!-- 3. Clean Payment Receipt + Flush Points Earned Footer -->
          <div class="detail-surface ck-summary-card">
            ${
              isCompanionPolicy
                ? `
                  <div class="detail-kv-row">
                    <span class="detail-kv-label">Base fare (2 pax)</span>
                    <span class="detail-kv-val">
                      ${
                        opts.usesCompanionPass && opts.full2PaxBaseMyr > fullCashBaseMyr
                          ? `<span style="text-decoration:line-through;color:#8E95A2;font-weight:600;margin-right:4px;">RM ${opts.full2PaxBaseMyr.toFixed(2)}</span>`
                          : ''
                      }RM ${fullCashBaseMyr.toFixed(2)}
                    </span>
                  </div>
                `
                : isFixedPolicy
                ? `
                  <div class="detail-kv-row">
                    <span class="detail-kv-label">Fixed Points seat fare</span>
                    <span class="detail-kv-val">${fmt(opts.requiredPts || 0)} pts</span>
                  </div>
                `
                : ''
            }
            ${
              isCashOnly
                ? `
                  <div class="detail-kv-row">
                    <span class="detail-kv-label">Plan duration</span>
                    <span class="detail-kv-val">${esc(opts.paxLabel || '1 year')}</span>
                  </div>
                  ${
                    welcomeBonusPts > 0
                      ? `
                        <div class="detail-kv-row">
                          <span class="detail-kv-label">Welcome bonus</span>
                          <span class="rev-row-pill plus">+${fmt(welcomeBonusPts)} pts</span>
                        </div>
                      `
                      : ''
                  }
                `
                : `
                  <div class="detail-kv-row">
                    <span class="detail-kv-label">Points used</span>
                    <span class="detail-kv-val">${ptsUsed > 0 ? `−${fmt(ptsUsed)} pts` : '0 pts'}</span>
                  </div>
                `
            }
            ${
              isFixedPolicy && cashTopUpMyr > 0
                ? `
                  <div class="detail-kv-row">
                    <span class="detail-kv-label">Points top-up</span>
                    <span class="detail-kv-val">RM ${fmtMyr(cashTopUpMyr)}</span>
                  </div>
                `
                : ''
            }
            ${
              taxesMyr > 0
                ? `
                  <div class="detail-kv-row">
                    <span class="detail-kv-label">Airport taxes (${isCompanionPolicy ? '2 pax' : opts.paxLabel || 'included'})</span>
                    <span class="detail-kv-val ck-val-muted">RM ${fmtMyr(taxesMyr)}</span>
                  </div>
                `
                : ''
            }
            <div class="detail-kv-row ck-total-row">
              <span class="ck-total-label">Cash to pay</span>
              <span class="ck-total-val">RM ${fmtMyr(totalCashMyr)}</span>
            </div>

            ${
              isCashOnly
                ? ''
                : `
                  <div class="ck-earn-footer ${earnedPtsOnCash === 0 && welcomeBonusPts === 0 ? 'is-zero' : ''}">
                    <div class="ck-earn-row">
                      <span class="ck-earn-label">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z"/></svg>
                        <span>Points earned back</span>
                        ${mult > 1 && earnedPtsOnCash > 0 ? `<em class="ck-tier-mult">${mult}×</em>` : ''}
                      </span>
                      <span class="ck-earn-val">${earnedPtsOnCash > 0 ? `+${fmt(earnedPtsOnCash)} pts` : '0 pts'}</span>
                    </div>
                    ${
                      welcomeBonusPts > 0
                        ? `
                          <div class="ck-earn-row ck-earn-bonus">
                            <span class="ck-earn-label">
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z"/></svg>
                              <span>${opts.kind === 'goldplus' || opts.kind === 'redplus' ? 'Welcome bonus' : 'Bonus family points'}</span>
                            </span>
                            <span class="ck-earn-val">+${fmt(welcomeBonusPts)} pts</span>
                          </div>
                        `
                        : ''
                    }
                  </div>
                `
            }
          </div>

          ${
            totalCashMyr > 0 && !lockedForNoPass && !blockedFixedNoPoints
              ? `
                <!-- 4. One-Tap Payment Method -->
                <div class="ck-pay-methods" role="radiogroup" aria-label="Payment method">
                  <button type="button" class="ck-pay-pill ck-pm-pill ${state.checkoutPayMethod !== 'fpx' ? 'active' : ''}" data-pay-method="card">Card •• 4821</button>
                  <button type="button" class="ck-pay-pill ck-pm-pill ${state.checkoutPayMethod === 'fpx' ? 'active' : ''}" data-pay-method="fpx">FPX</button>
                </div>
              `
              : ''
          }
        </div>
      `,
      lockedForNoPass
        ? `<button type="button" class="rev-cta-pill red" data-rp-tier="gold">Get a Companion Pass</button>`
        : blockedFixedNoPoints
        ? `<button type="button" class="rev-cta-pill red" data-open-upgrade="1">Get Red+ or Gold+</button>`
        : `<button type="button" class="rev-cta-pill red" data-confirm-flight-book="1" data-deduct-pts="${ptsUsed}" data-cash-paid="${totalCashMyr.toFixed(2)}" data-earn-pts="${earnedPtsOnCash}" data-book-title="${esc(opts.title)}" data-use-pass="${opts.usesCompanionPass ? '1' : '0'}">
            ${esc(ctaLabel)}
          </button>`
    );

    if (preserveScroll && els.detailScroll) {
      els.detailScroll.scrollTop = prevScroll;
    }
  }

  function openTiersUpgradePage(requestedTab) {
    state.currentDetailView = 'tiers';
    const prog = getLevelProgressSummary();
    if (requestedTab && AIRASIA_TIERS_DATA[requestedTab]) {
      state.tierPerksTab = requestedTab;
    } else if (!AIRASIA_TIERS_DATA[state.tierPerksTab]) {
      state.tierPerksTab = prog.nextKey || prog.currentKey || 'gold';
    }

    const activeKey = state.tierPerksTab;
    const tierObj = AIRASIA_TIERS_DATA[activeKey];
    const tabOrder = ['red', 'redplus', 'gold', 'platinum', 'black'];
    const currentXp = prog.xpDone;

    // Status pill & XP distance for the selected tab
    let statusPillText = 'Included';
    let statusPillClass = '';
    let selectedGapHtml = '';

    if (activeKey === 'redplus') {
      if (state.redPlusCount > 0) {
        statusPillText = 'Active';
        statusPillClass = 'plus';
      } else {
        statusPillText = 'Paid add-on';
      }
    } else if (tierObj.xpRequired === 0) {
      statusPillText = prog.currentKey === 'red' ? 'Current tier' : 'Unlocked';
      statusPillClass = 'plus';
    } else {
      const needed = Math.max(0, tierObj.xpRequired - currentXp);
      const isCurrent = prog.currentKey === activeKey;
      if (isCurrent) {
        statusPillText = 'Current tier';
        statusPillClass = 'plus';
      } else if (needed === 0) {
        statusPillText = 'Unlocked';
        statusPillClass = 'plus';
      } else {
        statusPillText = `${fmt(needed)} XP away`;
        statusPillClass = 'warn';
        const tabPct = Math.max(5, Math.min(100, Math.round((currentXp / tierObj.xpRequired) * 100)));
        selectedGapHtml = `
          <div class="aa-tier-gap-box">
            <div class="aa-tier-gap-row">
              <span>Progress to ${esc(tierObj.name)}: <strong>${fmt(currentXp)} / ${fmt(tierObj.xpRequired)} XP</strong></span>
              <strong>${fmt(needed)} XP needed</strong>
            </div>
            <div class="aa-tier-gap-track">
              <span class="aa-tier-gap-fill" style="width:${tabPct}%;background:${tierObj.color};"></span>
            </div>
          </div>
        `;
      }
    }

    // Contextual footer CTA matching AirAsia's real upgrade paths
    let footerCtaHtml = '';
    const isRedLevel = prog.currentKey === 'red' || prog.currentKey === 'redplus';
    const canBuyRedPlus = isRedLevel && !state.hasGoldPlus && state.redPlusCount < 2;
    const canBuyGoldPlus = isRedLevel && !state.hasGoldPlus;

    if (activeKey === 'red') {
      footerCtaHtml = prog.nextLabel
        ? `<button type="button" class="rev-cta-pill" data-rp-tier="${esc(prog.nextKey)}">View next tier: ${esc(prog.nextLabel)} (${fmt(prog.xpRemaining)} XP to go) →</button>`
        : `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`;
    } else if (activeKey === 'redplus') {
      const selDur2Yr = state.redPlusPlanDur === '2yr';
      const selPrice = selDur2Yr ? 239 : 129;
      const selDurTag = selDur2Yr ? '2 Years' : '1 Year';
      footerCtaHtml = canBuyRedPlus
        ? `<button type="button" class="rev-cta-pill red" data-activate-plan="redplus">${state.redPlusCount === 1 ? `Add 2nd Red+ (${selDurTag}) · RM ${selPrice} (+500 pts)` : `Add Red+ (${selDurTag}) · RM ${selPrice} (+500 pts)`}</button>`
        : `<button type="button" class="rev-cta-pill" disabled>${ !isRedLevel ? 'Already on higher tier (' + esc(prog.currentLabel) + ')' : 'Max 2/2 Red+ Active' }</button>`;
    } else if (activeKey === 'gold') {
      if (canBuyGoldPlus) {
        footerCtaHtml = `<button type="button" class="rev-cta-pill red" data-activate-plan="goldplus">Fast-track to Gold+ · RM 499 (+200 pts)</button>`;
      } else if (prog.currentKey === 'gold') {
        footerCtaHtml = `<button type="button" class="rev-cta-pill" data-rp-tier="platinum">View next tier: Platinum (${fmt(prog.xpRemaining)} XP to go) →</button>`;
      } else {
        footerCtaHtml = `<button type="button" class="rev-cta-pill" disabled>Gold status unlocked</button>`;
      }
    } else if (activeKey === 'platinum') {
      if (prog.currentKey === 'platinum') {
        footerCtaHtml = `<button type="button" class="rev-cta-pill" data-rp-tier="black">View next tier: Black (${fmt(prog.xpRemaining)} XP to go) →</button>`;
      } else if (prog.currentKey === 'black') {
        footerCtaHtml = `<button type="button" class="rev-cta-pill" disabled>Platinum status unlocked</button>`;
      } else {
        footerCtaHtml = `<button type="button" class="rev-cta-pill red" data-open-card-from-tier="hlb">Fast-track with AirAsia Credit Card →</button>`;
      }
    } else {
      const neededBlack = Math.max(0, 30000 - currentXp);
      footerCtaHtml = neededBlack > 0
        ? `<button type="button" class="rev-cta-pill" data-switch-prod="fixed">Browse flights to earn XP (${fmt(neededBlack)} XP to go) →</button>`
        : `<button type="button" class="rev-cta-pill" disabled>Black Top Tier Active</button>`;
    }

    const fullBreakdownHtml = state.tiersShowAllRows
      ? `
        <div class="detail-surface" style="margin-top:12px;">
          <div class="aa-sub-kicker">Eligibility (${esc(tierObj.name)})</div>
          ${(tierObj.eligibilityRows || [])
            .map(
              (er) => `
              <div class="detail-kv-row">
                <span class="detail-kv-label">${esc(er.k)}</span>
                <span class="detail-kv-val">${esc(er.v)}</span>
              </div>
            `
            )
            .join('')}

          <div class="aa-sub-kicker" style="margin-top:14px;">All ${esc(tierObj.name)} benefits</div>
          ${OFFICIAL_TABLE_ALL_ROWS.map((row) => {
            const v = row.vals[activeKey];
            const isDash = v === '—';
            return `
              <div class="detail-kv-row" style="${isDash ? 'opacity:0.42;' : ''}">
                <span class="detail-kv-label">${esc(row.label)}</span>
                <span class="detail-kv-val">${esc(v)}</span>
              </div>
            `;
          }).join('')}
          <div style="margin-top:10px;font-size:11px;color:#8C929E;">
            *Coming Soon · ¹1st Time Upgrade · RM 1 spent on AirAsia flights &amp; MOVE = 1 XP
          </div>
        </div>
      `
      : '';

    const tabSubLabels = {
      red: 'Base',
      redplus: 'Perks',
      gold: '2× pts',
      platinum: '4× pts',
      black: '8× pts',
    };

    openDetail(
      `
        <div class="aa-tiers-page">
          <!-- 1. Live Level & Distance to Next Tier Card (Light UI Kit) -->
          <div class="detail-surface aa-level-progress-card">
            <div class="aa-lp-head">
              <div>
                <div class="aa-lp-kicker">Your current level</div>
                <div class="aa-lp-current">
                  <span class="aa-lp-dot" style="background:${state.tierColor};"></span>
                  <strong>${esc(prog.currentLabel)}</strong>
                  <span class="aa-lp-xp">${fmt(currentXp)} XP</span>
                </div>
              </div>
              <span class="rev-row-pill ${prog.nextLabel ? '' : 'plus'}" style="font-weight:800;">
                ${esc(prog.distanceShort)}
              </span>
            </div>

            <div class="aa-ladder-track">
              <div class="aa-ladder-fill" style="width:${prog.overallPct}%;background:${state.tierColor};"></div>
            </div>
            <div class="aa-ladder-stops">
              <button type="button" class="aa-stop ${activeKey === 'red' ? 'is-viewing' : ''} active" data-rp-tier="red">Red · 0</button>
              <button type="button" class="aa-stop ${activeKey === 'gold' ? 'is-viewing' : ''} ${currentXp >= 6000 ? 'active' : prog.nextKey === 'gold' ? 'target' : ''}" data-rp-tier="gold">Gold · 6k</button>
              <button type="button" class="aa-stop ${activeKey === 'platinum' ? 'is-viewing' : ''} ${currentXp >= 12000 ? 'active' : prog.nextKey === 'platinum' ? 'target' : ''}" data-rp-tier="platinum">Platinum · 12k</button>
              <button type="button" class="aa-stop ${activeKey === 'black' ? 'is-viewing' : ''} ${currentXp >= 30000 ? 'active' : prog.nextKey === 'black' ? 'target' : ''}" data-rp-tier="black">Black · 30k</button>
            </div>
            <div class="aa-lp-foot">RM 1 spent on AirAsia flights &amp; MOVE = 1 XP</div>
          </div>

          <!-- 2. Thick, Thumb-Friendly Segmented Tier Switcher (Red to Black) -->
          <div class="aa-tier-tabs" role="tablist" aria-label="Select membership tier">
            ${tabOrder
              .map((k) => {
                const item = AIRASIA_TIERS_DATA[k];
                const isActive = k === activeKey;
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive ? 'true' : 'false'}"
                    class="aa-tier-nav-btn ${isActive ? 'active' : ''}"
                    style="${isActive ? `--tier-accent:${item.color};` : ''}"
                    data-rp-tier="${k}"
                  >
                    <span class="aa-tier-nav-top">
                      <span class="aa-tab-dot" style="background:${item.color};"></span>
                      <span class="aa-tier-nav-name">${esc(item.name)}</span>
                    </span>
                    <span class="aa-tier-nav-sub">${esc(tabSubLabels[k] || '')}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <!-- 3. Single-Tier Perks & Upgrade Card (Light UI Kit) -->
          <div class="aa-tier-card" style="background:${tierObj.tintBg};">
            <div class="aa-tier-card-top">
              <div>
                <div class="aa-tier-title-row">
                  <span class="aa-tier-badge" style="background:${tierObj.color};">${esc(tierObj.name)}</span>
                  <span class="rev-row-pill ${esc(statusPillClass)}">${esc(statusPillText)}</span>
                </div>
                <div class="aa-tier-tagline">${esc(tierObj.tagline)}</div>
              </div>
            </div>

            ${selectedGapHtml}

            <div class="rev-list aa-tier-perk-list">
              ${tierObj.perks
                .map(
                  (p) => `
                  <div class="rev-row" style="cursor:default;">
                    <span class="rev-row-icon">${iconSvg(p.icon)}</span>
                    <span class="rev-row-body">
                      <span class="rev-row-title">${esc(p.title)}</span>
                      <span class="rev-row-sub">${esc(p.sub)}</span>
                    </span>
                    <span class="rev-row-right">
                      <span class="rev-row-pill ${esc(p.cls)}">${esc(p.pill)}</span>
                    </span>
                  </div>
                `
                )
                .join('')}
            </div>

            <div class="aa-upgrade-ways">
              <span class="aa-howto-label">${esc(tierObj.waysTitle)}</span>
              <div class="aa-ways-list">
                ${(tierObj.ways || [])
                  .map((w, idx) => {
                    const orDivider = idx > 0 ? '<div class="aa-way-or"><span>OR</span></div>' : '';
                    if (w.selectDur) {
                      const isSelected = (state.redPlusPlanDur || '1yr') === w.selectDur;
                      return `
                        ${orDivider}
                        <button
                          type="button"
                          class="aa-way-item is-selectable ${isSelected ? 'selected' : ''}"
                          data-select-redplus-dur="${esc(w.selectDur)}"
                          role="radio"
                          aria-checked="${isSelected ? 'true' : 'false'}"
                        >
                          <span class="aa-way-icon">${iconSvg(w.icon)}</span>
                          <span class="aa-way-body">
                            <strong class="aa-way-title">${esc(w.title)}</strong>
                            <span class="aa-way-sub">${esc(w.sub)}</span>
                          </span>
                          <span class="aa-way-badge">${esc(w.badge)}</span>
                          <span class="aa-way-radio ${isSelected ? 'checked' : ''}" aria-hidden="true">
                            ${isSelected ? '✓' : ''}
                          </span>
                        </button>
                      `;
                    }
                    if (w.wayAction) {
                      const actionAttr =
                        w.wayAction === 'goldplus' && canBuyGoldPlus
                          ? 'data-activate-plan="goldplus"'
                          : w.wayAction === 'card'
                          ? 'data-open-card-from-tier="hlb"'
                          : w.wayAction === 'flights'
                          ? 'data-switch-prod="fixed"'
                          : '';
                      if (actionAttr) {
                        return `
                          ${orDivider}
                          <button type="button" class="aa-way-item is-selectable" ${actionAttr}>
                            <span class="aa-way-icon">${iconSvg(w.icon)}</span>
                            <span class="aa-way-body">
                              <strong class="aa-way-title">${esc(w.title)}</strong>
                              <span class="aa-way-sub">${esc(w.sub)}</span>
                            </span>
                            <span class="aa-way-badge">${esc(w.badge)} ›</span>
                          </button>
                        `;
                      }
                    }
                    return `
                      ${orDivider}
                      <div class="aa-way-item">
                        <span class="aa-way-icon">${iconSvg(w.icon)}</span>
                        <span class="aa-way-body">
                          <strong class="aa-way-title">${esc(w.title)}</strong>
                          <span class="aa-way-sub">${esc(w.sub)}</span>
                        </span>
                        <span class="aa-way-badge">${esc(w.badge)}</span>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          </div>

          <!-- 4. Clean Light Disclosure for Full 18-Row Table Data -->
          <button type="button" class="rev-see-all-btn" style="margin-top:10px;background:#FFFFFF;border:1px solid #E8EAEE;" data-toggle-all-benefits="1">
            ${state.tiersShowAllRows ? 'Hide full eligibility & benefit list' : 'See full eligibility & all 18 benefits'}
          </button>

          ${fullBreakdownHtml}
        </div>
      `,
      footerCtaHtml
    );
  }

  function openPaidMembershipDetail() {
    const prog = getLevelProgressSummary();
    openTiersUpgradePage(prog.nextKey || 'gold');
  }

  function openProgressDetail() {
    const prog = getLevelProgressSummary();
    openTiersUpgradePage(prog.nextKey || prog.currentKey);
  }

  /* ==========================================================================
     RETHOUGHT POINTS XCHANGE ARCHITECTURE
     1. Primary Channel (`code`): Points Code Redemption — covers BOTH:
        - Banks (user initiates redemption in their bank app/portal to obtain an AirAsia Points Code, explained bank-by-bank)
        - Other Partners (Gift cards, telco rewards, promo & corporate voucher codes)
     2. Secondary Channel (`instant`): API-to-API Direct Conversion — selected lifestyle partners only, linked via partner Account / Card Number.
     ========================================================================== */
  const INSTANT_XCHANGE_PARTNERS = [
    {
      id: 'binfinite',
      name: 'B Infinite',
      badge: 'Bi',
      bg: '#FDF2F8',
      color: '#DB2777',
      country: 'MY',
      countryLabel: 'Malaysia',
      stepIn: 3000,
      inLabel: 'BPoints',
      stepOut: 1000,
      acctLabel: '16-digit B Infinite Card No.',
    },
    {
      id: 'petronas',
      name: 'PETRONAS Mesra',
      badge: 'PM',
      bg: '#F0FDFA',
      color: '#0D9488',
      country: 'MY',
      countryLabel: 'Malaysia',
      stepIn: 2000,
      inLabel: 'Mesra Points',
      stepOut: 500,
      acctLabel: '17-digit Mesra Card No.',
    },
    {
      id: 'sunway',
      name: 'Sunway Pals',
      badge: 'SW',
      bg: '#FEF2F2',
      color: '#DC2626',
      country: 'MY',
      countryLabel: 'Malaysia',
      stepIn: 1500,
      inLabel: 'Pals Points',
      stepOut: 500,
      acctLabel: 'Sunway Pals Member No.',
    },
    {
      id: 'rakuten',
      name: 'Rakuten Trade',
      badge: 'RT',
      bg: '#FFF1F2',
      color: '#E11D48',
      country: 'MY',
      countryLabel: 'Malaysia',
      stepIn: 1000,
      inLabel: 'RT Points',
      stepOut: 1000,
      acctLabel: 'Rakuten Trade Client ID',
    },
    {
      id: 'the1',
      name: 'The 1 (Central Thailand)',
      badge: 'T1',
      bg: '#F3F4F6',
      color: '#111317',
      country: 'TH',
      countryLabel: 'Thailand',
      stepIn: 1000,
      inLabel: 'The 1 Points',
      stepOut: 500,
      acctLabel: 'The 1 Member No. / Mobile',
    },
    {
      id: 'milk',
      name: 'MiL.k',
      badge: 'ML',
      bg: '#ECFEFF',
      color: '#0891B2',
      country: 'GLOBAL',
      countryLabel: 'Global',
      stepIn: 6,
      inLabel: 'MiL.k Coins',
      stepOut: 1250,
      acctLabel: 'MiL.k Account ID',
    },
  ];

  const BANK_CODE_GUIDES = [
    {
      id: 'bk-maybank',
      shortName: 'Maybank',
      name: 'Maybank TreatsPoints',
      badge: 'MBB',
      bg: '#FFFBEB',
      color: '#B45309',
      country: 'MY',
      countryLabel: 'Malaysia',
      appName: 'MAE App · myTREATS Portal',
      bundleText: '7,420 TreatsPoints → 1,000 AA pts code',
      denominations: '500 · 1,000 · 5,000 pts codes',
      deliveryBadge: 'SMS / My Vouchers',
      sampleCode: 'MBB-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open MAE App or myTREATS web',
          desc: 'Go to Cards / TreatsPoints → Redeem Rewards → Travel & E-Vouchers → select AirAsia Points Code.',
        },
        {
          title: 'Confirm & obtain your Points Code',
          desc: 'Pick your voucher size (500, 1,000 or 5,000 pts), approve Secure2u, and copy the alphanumeric code from My Vouchers or SMS.',
        },
        {
          title: 'Redeem your code above',
          desc: 'Paste the Maybank voucher code into the Redeem box above — points credit to your AirAsia balance immediately.',
        },
      ],
    },
    {
      id: 'bk-cimb',
      shortName: 'CIMB Bank',
      name: 'CIMB Bonus Points',
      badge: 'CIMB',
      bg: '#FEF2F2',
      color: '#DC2626',
      country: 'MY',
      countryLabel: 'Malaysia',
      appName: 'CIMB OCTO · Member Rewards',
      bundleText: '4,000 Bonus Points → 1,000 AA pts code',
      denominations: '500 · 1,000 · 3,000 pts codes',
      deliveryBadge: 'Instant e-Voucher SMS',
      sampleCode: 'CIMB-AA-1500',
      samplePts: 1500,
      steps: [
        {
          title: 'Log in to CIMB OCTO / Clicks',
          desc: 'Open Rewards Catalogue → e-Vouchers & Travel → search "AirAsia Points e-Voucher".',
        },
        {
          title: 'Checkout with Bonus Points',
          desc: 'Approve SecureTAC to generate your 12-digit AirAsia Points Code (sent via SMS & e-Voucher inbox).',
        },
        {
          title: 'Paste Points Code above',
          desc: 'Enter the CIMB code in the Redeem box above and tap Claim to credit your points.',
        },
      ],
    },
    {
      id: 'bk-uob',
      shortName: 'UOB / Citi',
      name: 'UOB TMRW UNI$ (incl. ex-Citi)',
      badge: 'UOB',
      bg: '#EFF6FF',
      color: '#1D4ED8',
      country: 'MY',
      countryLabel: 'MY · SG · TH',
      appName: 'UOB TMRW App',
      bundleText: '2,500 UNI$ → 1,000 AA pts code',
      denominations: '1,000 · 2,500 · 5,000 pts codes',
      deliveryBadge: 'In-app Rewards+ Wallet',
      sampleCode: 'UOB-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open UOB TMRW → Rewards+',
          desc: 'Tap Browse Coupons → Travel & Airlines → choose AirAsia Points Voucher Code.',
        },
        {
          title: 'Redeem with UNI$ balance',
          desc: 'Tap Redeem Now, then open "My Coupons" in UOB TMRW and tap Copy Voucher Code.',
        },
        {
          title: 'Redeem your code here',
          desc: 'Paste your UOB voucher code in the box above to credit AirAsia points right away.',
        },
      ],
    },
    {
      id: 'bk-pbb',
      shortName: 'Public Bank',
      name: 'Public Bank VIP / Air Miles',
      badge: 'PBB',
      bg: '#FFF1F2',
      color: '#BE123C',
      country: 'MY',
      countryLabel: 'Malaysia',
      appName: 'MyPB App · PBe Portal',
      bundleText: '6,000 VIP Points → 1,000 AA pts code',
      denominations: '1,000 · 3,000 pts codes',
      deliveryBadge: 'Email / SMS code',
      sampleCode: 'PBB-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open MyPB / PBe Card Rewards',
          desc: 'Navigate to Credit Card → Redeem Points → Lifestyle & Travel e-Codes → AirAsia Rewards.',
        },
        {
          title: 'Request Points Code',
          desc: 'Confirm PB SecureSign; your AirAsia Points Code is delivered to your registered SMS / email.',
        },
        {
          title: 'Claim points above',
          desc: 'Copy the code from your SMS/email and paste it into the Redeem box above.',
        },
      ],
    },
    {
      id: 'bk-hlb',
      shortName: 'Hong Leong',
      name: 'HLB Reward Points',
      badge: 'HLB',
      bg: '#EEF2FF',
      color: '#3730A3',
      country: 'MY',
      countryLabel: 'Malaysia',
      appName: 'HLB Connect App',
      bundleText: '5,500 HLB Pts → 1,000 AA pts code',
      denominations: '500 · 1,000 · 5,000 pts codes',
      deliveryBadge: 'In-app Voucher Code',
      sampleCode: 'HLB-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open HLB Connect → Card Rewards',
          desc: 'Select your credit card → Redeem Points → e-Vouchers → AirAsia Points Code.',
        },
        {
          title: 'Approve AppAuthorise',
          desc: 'Once approved, view your e-Voucher details in HLB Connect and copy the Points Code.',
        },
        {
          title: 'Paste code above',
          desc: 'Paste the HLB Points Code in the Redeem box above for instant points credit.',
        },
      ],
    },
    {
      id: 'bk-bbl',
      shortName: 'Bangkok Bank',
      name: 'Bangkok Bank ThankYou Rewards',
      badge: 'BBL',
      bg: '#EFF6FF',
      color: '#1E40AF',
      country: 'TH',
      countryLabel: 'Thailand',
      appName: 'Bangkok Bank Mobile Banking',
      bundleText: '2,000 ThankYou Pts → 1,000 AA pts code',
      denominations: '500 · 1,000 · 2,500 pts codes',
      deliveryBadge: 'In-app My Rewards',
      sampleCode: 'BBL-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open Bangkok Bank Mobile Banking',
          desc: 'Select Credit Card → Redeem Points / Coupons → Travel → AirAsia Points Code.',
        },
        {
          title: 'Redeem e-Coupon code',
          desc: 'Confirm redemption with your mobile PIN; open My Rewards to reveal & copy the code.',
        },
        {
          title: 'Redeem in AirAsia Xchange',
          desc: 'Paste the code in the Redeem box above to add points to your balance.',
        },
      ],
    },
    {
      id: 'bk-kbank',
      shortName: 'KBank',
      name: 'Kasikornbank K Point',
      badge: 'KBK',
      bg: '#ECFDF5',
      color: '#047857',
      country: 'TH',
      countryLabel: 'Thailand',
      appName: 'K PLUS App · K+ market',
      bundleText: '2,000 K Points → 1,000 AA pts code',
      denominations: '500 · 1,000 · 5,000 pts codes',
      deliveryBadge: 'K+ Coupon History',
      sampleCode: 'KBK-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open K PLUS → K Point',
          desc: 'Tap Point Transfer / Travel Coupons → choose AirAsia Points Voucher.',
        },
        {
          title: 'Copy code from Coupon History',
          desc: 'Confirm with K PLUS PIN and copy your 12-character AirAsia Points Code.',
        },
        {
          title: 'Paste & claim above',
          desc: 'Enter the K Point voucher code in the Redeem box above for immediate credit.',
        },
      ],
    },
    {
      id: 'bk-rcbc',
      shortName: 'RCBC / BDO',
      name: 'RCBC & BDO Credit Card Rewards',
      badge: 'RCBC',
      bg: '#F0F9FF',
      color: '#0369A1',
      country: 'PH',
      countryLabel: 'Philippines',
      appName: 'RCBC Pulz · BDO Pay Deals',
      bundleText: '5,000 Rewards Pts → 1,000 AA pts code',
      denominations: '500 · 1,000 pts codes',
      deliveryBadge: 'SMS / Email e-Code',
      sampleCode: 'RCBC-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: 'Open RCBC Pulz or BDO Deals',
          desc: 'Go to Rewards Catalogue → Miles & Travel Vouchers → AirAsia Points e-Voucher.',
        },
        {
          title: 'Receive Points Code via SMS',
          desc: 'Submit your points redemption request and copy the e-Voucher code sent to your mobile/email.',
        },
        {
          title: 'Redeem code above',
          desc: 'Paste your e-Voucher code into the Redeem box above to credit AirAsia points.',
        },
      ],
    },
    {
      id: 'bk-dbs',
      shortName: 'DBS / POSB',
      name: 'DBS Points (Singapore)',
      badge: 'DBS',
      bg: '#FFF1F2',
      color: '#E11D48',
      country: 'SG',
      countryLabel: 'Singapore',
      appName: 'DBS PayLah! Rewards',
      bundleText: '1,000 DBS Points → 1,500 AA pts code',
      denominations: '1,500 · 3,000 pts codes',
      deliveryBadge: 'PayLah! My Vouchers',
      sampleCode: 'DBS-AA-1500',
      samplePts: 1500,
      steps: [
        {
          title: 'Open DBS PayLah! → Rewards',
          desc: 'Browse Travel Catalogue → select AirAsia Rewards Points Voucher.',
        },
        {
          title: 'Redeem & copy Serial Code',
          desc: 'Redeem with DBS Points, open My Vouchers, and copy the AirAsia Points Code.',
        },
        {
          title: 'Claim points above',
          desc: 'Paste the code into the Redeem box above to credit your AirAsia balance.',
        },
      ],
    },
    {
      id: 'bk-mandiri',
      shortName: 'Mandiri',
      name: 'Bank Mandiri Livin\'poin',
      badge: 'BMRI',
      bg: '#F0F9FF',
      color: '#0284C7',
      country: 'ID',
      countryLabel: 'Indonesia',
      appName: "Livin' by Mandiri",
      bundleText: "3,000 Livin'poin → 1,000 AA pts code",
      denominations: '500 · 1,000 · 2,500 pts codes',
      deliveryBadge: "Livin' Voucher Inbox",
      sampleCode: 'MDR-AA-1000',
      samplePts: 1000,
      steps: [
        {
          title: "Open Livin' by Mandiri → Livin'poin",
          desc: 'Tap Travel & Airlines → select AirAsia Points e-Voucher.',
        },
        {
          title: 'Confirm & copy voucher code',
          desc: "Approve with Livin' PIN and copy your AirAsia Points Code from My Vouchers.",
        },
        {
          title: 'Paste code above',
          desc: 'Enter the code in the Redeem box above to credit your AirAsia points.',
        },
      ],
    },
  ];

  const OTHER_POINTS_CODE_SOURCES = [
    {
      id: 'src-giftcard',
      svcKey: 'gifts',
      ink: '#7C3AED',
      accent: '#EC4899',
      wash: '#F5F3FF',
      ring: 'rgba(124, 58, 237, 0.20)',
      title: 'Gift Cards',
      sub: 'e-Gift & retail PIN cards · Copy 12-digit PIN',
      sampleCode: 'GIFT-AA-1000',
      samplePts: 1000,
    },
    {
      id: 'src-telco',
      svcKey: 'esim',
      ink: '#0891B2',
      accent: '#10B981',
      wash: '#ECFEFF',
      ring: 'rgba(8, 145, 178, 0.22)',
      title: 'Telco & Superapps',
      sub: 'Maxis, CelcomDigi, AIS, True & Globe vouchers',
      sampleCode: 'TELCO-AA-500',
      samplePts: 500,
    },
    {
      id: 'src-promo',
      svcKey: 'deals',
      ink: '#E11D48',
      accent: '#F59E0B',
      wash: '#FFF1F2',
      ring: 'rgba(225, 29, 72, 0.20)',
      title: 'Promos & Corporate',
      sub: 'Campaign giveaways, events & employee codes',
      sampleCode: 'PROMO-AA-500',
      samplePts: 500,
    },
  ];

  function inferCodePts(rawCode) {
    const clean = String(rawCode || '').trim().toUpperCase();
    const match = clean.match(/-(\d{3,5})$/);
    if (match) {
      const n = Number(match[1]);
      if (n >= 100 && n <= 50000) return n;
    }
    return state.xchCodePts || 1000;
  }

  function maskPartnerAccount(raw) {
    const clean = String(raw || '').replace(/\s+/g, '');
    if (clean.length <= 4) return clean || '4829';
    return `•••• ${clean.slice(-4)}`;
  }

  function openExchangeDetail() {
    state.currentDetailView = 'xchange';
    if (state.xchMethod !== 'code' && state.xchMethod !== 'instant') {
      state.xchMethod = 'code';
    }
    const activePartner =
      INSTANT_XCHANGE_PARTNERS.find((p) => p.id === state.calcPartner) || INSTANT_XCHANGE_PARTNERS[0];

    const filteredBanks = BANK_CODE_GUIDES.filter(
      (b) => state.xchBankCountry === 'all' || b.country === state.xchBankCountry
    );
    const activeBank =
      filteredBanks.find((b) => b.id === state.xchSelectedBank) ||
      filteredBanks[0] ||
      BANK_CODE_GUIDES[0];

    const filteredInstantPartners = INSTANT_XCHANGE_PARTNERS.filter(
      (p) => state.xchCountryFilter === 'all' || p.country === state.xchCountryFilter
    );

    const codePtsPreview = inferCodePts(state.xchCodeInput);

    const bankCountries = [
      { key: 'all', label: 'All countries' },
      { key: 'MY', label: 'Malaysia' },
      { key: 'TH', label: 'Thailand' },
      { key: 'PH', label: 'Philippines' },
      { key: 'SG', label: 'Singapore' },
      { key: 'ID', label: 'Indonesia' },
    ];

    let methodSectionHtml = '';

    if (state.xchMethod === 'code') {
      const sourceBodyHtml =
        state.xchCodeSource === 'bank'
          ? `
            <!-- Circular Color-Coded Bank Selector (Matches Homepage & Rewards Hub Kit) -->
            <div class="xch-circle-bank-strip" role="tablist" aria-label="Choose your bank">
              ${filteredBanks
                .map((b) => {
                  const isAct = activeBank.id === b.id;
                  return `
                    <button type="button" class="xch-circle-bank-item ${isAct ? 'active' : ''}" data-xch-select-bank="${esc(b.id)}">
                      <span class="move-svc-circle xch-bank-circle" style="--svc-ink:${b.color};--svc-wash:${b.bg};--svc-ring:${isAct ? b.color : 'rgba(15,23,42,0.10)'};">
                        <span class="xch-bank-circle-txt">${esc(b.badge)}</span>
                      </span>
                      <span class="xch-circle-bank-lbl">${esc(b.shortName)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <!-- Light Walkthrough Inside Same White Surface -->
            <div class="xch-light-bank-body">
              <div class="xch-light-bank-head">
                <div class="xch-light-bank-meta">
                  <div class="xch-light-bank-name">${esc(activeBank.name)}</div>
                  <div class="xch-light-bank-sub">${esc(activeBank.appName)} · ${esc(activeBank.bundleText)}</div>
                </div>
                <button
                  type="button"
                  class="rev-row-pill xch-try-pill"
                  data-xch-load-sample="${esc(activeBank.sampleCode)}"
                  data-xch-sample-pts="${activeBank.samplePts}"
                  data-xch-sample-label="${esc(activeBank.shortName)} Points Code"
                >
                  Try code ›
                </button>
              </div>

              <div class="xch-light-steps">
                ${activeBank.steps
                  .map(
                    (st, idx) => `
                  <div class="xch-light-step">
                    <span class="xch-light-step-num">${idx + 1}</span>
                    <div class="xch-light-step-copy">
                      <span class="xch-light-step-title">${esc(st.title)}</span>
                      <span class="xch-light-step-desc">${esc(st.desc)}</span>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
          : `
            <div class="rev-list" style="margin-top:4px;">
              ${OTHER_POINTS_CODE_SOURCES.map(
                (src) => `
                <div class="rev-row" style="cursor:default;">
                  <span class="move-svc-circle is-sm" style="--svc-ink:${src.ink};--svc-accent:${src.accent};--svc-wash:${src.wash};--svc-ring:${src.ring};">
                    ${moveServiceSvg(src.svcKey, 19)}
                  </span>
                  <span class="rev-row-body">
                    <span class="rev-row-title">${esc(src.title)}</span>
                    <span class="rev-row-sub">${esc(src.sub)}</span>
                  </span>
                  <button
                    type="button"
                    class="rev-row-pill xch-try-pill"
                    data-xch-load-sample="${esc(src.sampleCode)}"
                    data-xch-sample-pts="${src.samplePts}"
                    data-xch-sample-label="${esc(src.title)}"
                  >
                    Try code ›
                  </button>
                </div>
              `
              ).join('')}
            </div>
          `;

      methodSectionHtml = `
        <!-- Surface 1: Clean White Points Code Input Card -->
        <div class="detail-surface" id="xchRedeemCardAnchor" style="padding:14px 16px;">
          <div class="ck-card-head" style="margin-bottom:8px;">
            <span class="ck-card-title">Redeem code</span>
            <span class="rev-meta-static">Banks, gift cards &amp; vouchers</span>
          </div>

          <div class="xch-light-code-bar">
            <input
              type="text"
              id="xchCodeField"
              class="xch-light-code-input"
              value="${esc(state.xchCodeInput)}"
              placeholder="Enter Points Code"
              autocomplete="off"
              spellcheck="false"
            />
            <button type="button" class="xch-light-apply-btn" data-redeem-xch-code="1">
              Apply
            </button>
          </div>

          ${
            state.xchLastToast
              ? `<div class="xch-light-toast">✓ ${esc(state.xchLastToast)}</div>`
              : ''
          }
        </div>

        <!-- Surface 2: Clean White "How to get a code" Card (Banks vs Gift & Promos) -->
        <div class="detail-surface" style="padding:14px 16px;">
          <div class="ck-card-head" style="margin-bottom:10px;">
            <div class="rev-pill-tabs" role="tablist" aria-label="Code source">
              <button type="button" class="rev-pill-tab ${state.xchCodeSource === 'bank' ? 'active' : ''}" data-xch-code-source="bank">By bank</button>
              <button type="button" class="rev-pill-tab ${state.xchCodeSource === 'other' ? 'active' : ''}" data-xch-code-source="other">Gift &amp; promos</button>
            </div>
            ${
              state.xchCodeSource === 'bank'
                ? `
                  <select id="xchBankCountrySelect" class="inter-select" style="padding:4px 9px;font-size:11.5px;">
                    ${bankCountries
                      .map(
                        (c) => `<option value="${esc(c.key)}" ${state.xchBankCountry === c.key ? 'selected' : ''}>${esc(c.label)}</option>`
                      )
                      .join('')}
                  </select>
                `
                : `<span class="rev-meta-static">Same code box</span>`
            }
          </div>

          ${sourceBodyHtml}
        </div>
      `;
    } else {
      // Secondary Tab: Selected API Partners (Account Number Linked)
      methodSectionHtml = `
        <div class="detail-surface" style="padding:14px 16px;">
          <div class="ck-card-head" style="margin-bottom:4px;">
            <span class="ck-card-title">Selected partners</span>
            <select id="xchCountrySelect" class="inter-select" style="padding:4px 9px;font-size:11.5px;">
              <option value="all" ${state.xchCountryFilter === 'all' ? 'selected' : ''}>All countries</option>
              <option value="MY" ${state.xchCountryFilter === 'MY' ? 'selected' : ''}>Malaysia</option>
              <option value="TH" ${state.xchCountryFilter === 'TH' ? 'selected' : ''}>Thailand</option>
              <option value="GLOBAL" ${state.xchCountryFilter === 'GLOBAL' ? 'selected' : ''}>Global</option>
            </select>
          </div>
          <p class="xch-light-sec-sub">Link your partner card or account number once to convert directly without a code.</p>

          ${
            state.xchLastToast
              ? `<div class="xch-light-toast" style="margin:0 0 8px;">✓ ${esc(state.xchLastToast)}</div>`
              : ''
          }

          <div class="rev-list">
            ${filteredInstantPartners
              .map((p) => {
                const isLinked = !!state.linkedXchangePartners[p.id];
                const isLinking = state.xchLinkingPartnerId === p.id && !isLinked;
                const acctVal = state.xchAccountInputs[p.id] || '';
                return `
                  <div class="xch-api-partner-block">
                    <div class="rev-row" style="cursor:default;border-bottom:none;">
                      <span class="move-svc-circle is-sm" style="--svc-ink:${p.color};--svc-wash:${p.bg};--svc-ring:rgba(15,23,42,0.10);">
                        <span class="xch-bank-circle-txt">${esc(p.badge)}</span>
                      </span>
                      <span class="rev-row-body">
                        <span class="rev-row-title">
                          ${esc(p.name)}
                          ${isLinked ? `<span class="xch-light-acct-span">${esc(maskPartnerAccount(acctVal))}</span>` : ''}
                        </span>
                        <span class="rev-row-sub">${fmt(p.stepIn)} ${esc(p.inLabel)} → +${fmt(p.stepOut)} pts</span>
                      </span>
                      ${
                        isLinked
                          ? `<button type="button" class="rev-row-pill plus xch-pill-btn" data-xch-pull="${esc(p.id)}">+${fmt(p.stepOut)} pts</button>`
                          : `<button type="button" class="rev-row-pill xch-pill-btn" data-xch-open-link="${esc(p.id)}">${isLinking ? 'Cancel' : 'Link ›'}</button>`
                      }
                    </div>
                    ${
                      isLinking
                        ? `
                      <div class="xch-light-link-drawer">
                        <input
                          type="text"
                          id="xchAcctInput_${esc(p.id)}"
                          class="xch-light-acct-input"
                          data-xch-acct-partner="${esc(p.id)}"
                          value="${esc(acctVal)}"
                          placeholder="${esc(p.acctLabel)}"
                        />
                        <button type="button" class="xch-light-apply-btn is-sm" data-xch-link="${esc(p.id)}">
                          Link
                        </button>
                      </div>
                    `
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="detail-surface" style="padding:10px 16px;">
          <div class="detail-kv-row" style="padding:4px 0;">
            <span class="detail-kv-label">Member ID</span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <span class="detail-kv-val" style="font-size:12.5px;">9999990047448637</span>
              <button type="button" class="xch-copy-btn" data-copy-member-id="1">
                ${state.xchIdCopied ? '✓ Copied' : 'Copy'}
              </button>
            </span>
          </div>
          <div class="detail-kv-row" style="padding:6px 0 2px;border-top:1px solid #F2F3F6;">
            <span class="detail-kv-label">Converting from a bank?</span>
            <button type="button" class="xch-switch-to-bank-link" data-xch-method="code" data-xch-force-bank="1">
              Use Points Code ›
            </button>
          </div>
        </div>
      `;
    }

    openDetail(
      `
        <div class="fl-page-wrap">
          <div class="detail-hero-box" style="margin-bottom:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h2 class="detail-headline" style="margin:0;">Points Xchange</h2>
              <span class="ck-wallet-pill">${hexTinySvg()} ${fmt(state.points)} pts</span>
            </div>
            <p class="detail-subline" style="margin-top:4px;">Redeem bank &amp; partner codes, or link loyalty accounts.</p>
          </div>

          <div class="rev-pill-tabs" style="display:grid;grid-template-columns:1fr 1fr;width:100%;padding:3px;margin-bottom:12px;" role="tablist" aria-label="Exchange mode">
            <button type="button" class="rev-pill-tab ${state.xchMethod === 'code' ? 'active' : ''}" data-xch-method="code">Points Code</button>
            <button type="button" class="rev-pill-tab ${state.xchMethod === 'instant' ? 'active' : ''}" data-xch-method="instant">Linked Partners</button>
          </div>

          ${methodSectionHtml}
        </div>
      `,
      state.xchMethod === 'code'
        ? `<button type="button" class="rev-cta-pill" data-redeem-xch-code="1">Apply code · +${fmt(codePtsPreview)} pts</button>`
        : `<button type="button" class="rev-cta-pill" data-xch-pull="${esc(activePartner.id)}" data-xch-mult="1">Convert +${fmt(activePartner.stepOut)} pts · ${esc(activePartner.name)}</button>`
    );
  }

  /* ==========================================================================
     AIRASIA CARDS · VISUAL POINTS VALUE & FREE VOUCHER BUNDLE
     Source: https://www.airasiacards.com/th/en (+ MY, PH, ID CMS data)
     ========================================================================== */
  const CREDIT_CARD_PARTNERS = {
    bbl: {
      key: 'bbl',
      badge: 'TH',
      flag: '🇹🇭',
      shortLabel: '🇹🇭 TH',
      bankName: 'Bangkok Bank · Thailand',
      title: 'Bangkok Bank AirAsia Platinum MasterCard',
      country: 'Thailand',
      currency: '฿',
      currencyCode: 'THB',
      cardImg:
        'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltda6ccc0ae4afe495/AA-Card-BBL.png',
      applyUrl: 'https://www.bangkokbank.com/en/Form-Register/Credit-Card-Form?campaignid=10',
      multPills: ['✈️ 7× Flights', '📱 3× MOVE', '🛍️ 1 pt / ฿20', '0% × 3 mo'],
      welcomeBonusPts: 0,
      welcomeTag: '6× Free Vouchers + Instant Platinum',
      voucherBundleValue: '฿8,400',
      // Monthly spend steps on home slider -> annual points & flight redemption value
      homeSpendSteps: [
        { spendLabel: '฿5,000/mo', annualPts: 7800, flightValLabel: '฿9,400' },
        { spendLabel: '฿10,000/mo', annualPts: 14600, flightValLabel: '฿17,500' },
        { spendLabel: '฿15,000/mo', annualPts: 22200, flightValLabel: '฿26,600' },
        { spendLabel: '฿25,000/mo', annualPts: 34800, flightValLabel: '฿41,800' },
        { spendLabel: '฿40,000/mo', annualPts: 52000, flightValLabel: '฿62,400' },
        { spendLabel: '฿60,000/mo', annualPts: 76000, flightValLabel: '฿91,200' },
      ],
      // 3-category calculator from airasiacards.com/th/en (aac_pointscalculator)
      calcCats: {
        flight: {
          title: 'AirAsia Flights',
          mult: '7× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt5c5722bd9a36f1d8/RE-STYLE-aacc_bottom_banner_icon_01.png',
          steps: [2000, 4000, 6000, 10000, 15000],
          ptsPerUnit: 1.083, // official TH ratio
        },
        move: {
          title: 'AirAsia MOVE & Hotels',
          mult: '3× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt12dcc9354993541b/aa_superapp.png',
          steps: [1500, 3000, 5000, 8000, 12000],
          ptsPerUnit: 0.15, // official TH 3x (1 pt / 20 THB * 3)
        },
        daily: {
          title: 'Dining, Groceries, Petrol & Overseas',
          mult: '1 pt / ฿20',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltcd8a37dda322cc06/cart_icon.png',
          steps: [5000, 10000, 18000, 30000, 50000],
          ptsPerUnit: 0.05, // official TH 1 pt / 20 THB
        },
      },
      ptsToCashFactor: 1.2, // ~1.2 THB flight value per redeemed point
      // 4 Visual Destination Redemptions showing real flight value of points
      destValueCards: [
        {
          city: 'Krabi',
          code: 'KBV',
          country: 'Thailand',
          pts: 1500,
          worthLabel: '฿1,890',
          img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Chiang Mai',
          code: 'CNX',
          country: 'Thailand',
          pts: 2000,
          worthLabel: '฿2,450',
          img: 'https://images.unsplash.com/photo-1512553353614-82a7370096dc?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Bali',
          code: 'DPS',
          country: 'Indonesia',
          pts: 4800,
          worthLabel: '฿4,900',
          img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Tokyo',
          code: 'NRT',
          country: 'Japan',
          pts: 10500,
          worthLabel: '฿11,200',
          img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=360&q=80',
        },
      ],
      // 6 Visual Icon Perks on Home (Zero Paragraphs)
      homePerks: [
        { icon: '🧳', title: '20kg Bag', badge: 'Free Voucher' },
        { icon: '💺', title: 'Hot Seat', badge: 'Free Voucher' },
        { icon: '☕', title: '6× Drinks', badge: '฿360 Free' },
        { icon: '👑', title: 'Platinum', badge: 'Instant VIP' },
        { icon: '⚡', title: 'Xpress Trio', badge: 'Zone 1 + Bag' },
        { icon: '💳', title: '0% × 3 mo', badge: 'Be Smart' },
      ],
      // 6 Official Photo Cards from airasiacards.com/th/en CMS
      photoPerks: [
        {
          pill: 'FREE VOUCHERS',
          pillCls: 'teal',
          title: 'Free 15–20kg Checked Baggage',
          sub: 'Domestic (15kg) & Intl (20kg) on FD / XJ',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltea7a8c4bf784930a/vouchersforcheck-inbaggages.jpg',
        },
        {
          pill: 'FREE VOUCHERS',
          pillCls: 'teal',
          title: 'Complimentary Hot Seats',
          sub: 'Priority legroom & upfront seats (FD / XJ)',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blte5ce2aeb64ab5120/hotseatvouchers.jpg',
        },
        {
          pill: '6× ฿60 FREE',
          pillCls: 'teal',
          title: '6× Free In-Flight Drinks',
          sub: 'Hot or cold Santan beverages onboard',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltf7c020f260f19c8b/vouchersforin-flightbeverages.jpg',
        },
        {
          pill: 'INSTANT TIER',
          pillCls: '',
          title: 'Fast Track to Platinum',
          sub: 'Instant VIP upgrade + 7× pts on flights',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltf55aa16e6f87470d/FasttracktoPlatinumstatus.jpg',
        },
        {
          pill: 'VIP AIRPORT',
          pillCls: '',
          title: 'Xpress Check-In, Board & Bag',
          sub: 'DMK, HKT, CNX, KBV, HDY & UTP counters',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt4e4b9696f9b3c898/Boarding.jpg',
        },
        {
          pill: '0% × 3 MONTHS',
          pillCls: '',
          title: 'Be Smart 0% Installment',
          sub: '0% for 3 mos on AirAsia & MOVE (min ฿3,000)',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt2e47d3f453527ae7/Installmentplan.jpg',
        },
      ],
    },

    hlb: {
      key: 'hlb',
      badge: 'MY',
      flag: '🇲🇾',
      shortLabel: '🇲🇾 MY',
      bankName: 'Hong Leong Bank · Malaysia',
      title: 'Hong Leong AirAsia Platinum Visa',
      country: 'Malaysia',
      currency: 'RM ',
      currencyCode: 'MYR',
      cardImg:
        'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blte8ab40bb735435fa/MY-Cobrand-Platinum.png',
      applyUrl: 'https://www.airasiacards.com/my/en',
      multPills: ['✈️ 7× Flights', '🎁 +25,000 Bonus', '👑 Platinum', '0% × 12 mo'],
      welcomeBonusPts: 25000,
      welcomeTag: '+25,000 Welcome & Quarterly Bonus Pts',
      voucherBundleValue: 'RM 1,450',
      homeSpendSteps: [
        { spendLabel: 'RM 1,000/mo', annualPts: 31000, flightValLabel: 'RM 4,300' },
        { spendLabel: 'RM 2,000/mo', annualPts: 42000, flightValLabel: 'RM 5,880' },
        { spendLabel: 'RM 3,500/mo', annualPts: 54000, flightValLabel: 'RM 7,560' },
        { spendLabel: 'RM 5,000/mo', annualPts: 68000, flightValLabel: 'RM 9,520' },
        { spendLabel: 'RM 8,500/mo', annualPts: 96000, flightValLabel: 'RM 13,400' },
        { spendLabel: 'RM 12,000/mo', annualPts: 128000, flightValLabel: 'RM 17,900' },
      ],
      calcCats: {
        flight: {
          title: 'AirAsia Flights & MOVE',
          mult: 'Up to 7× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt5c5722bd9a36f1d8/RE-STYLE-aacc_bottom_banner_icon_01.png',
          steps: [300, 600, 1000, 2000, 3500],
          ptsPerUnit: 6,
        },
        move: {
          title: 'Overseas Spend',
          mult: '2× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltbe1c913ce70a32b4/globe_icon.png',
          steps: [200, 500, 1000, 2000, 4000],
          ptsPerUnit: 1,
        },
        daily: {
          title: 'Everyday Retail, Dining & Groceries',
          mult: '1× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltcd8a37dda322cc06/cart_icon.png',
          steps: [1000, 2000, 3500, 5000, 8000],
          ptsPerUnit: 0.5,
        },
      },
      ptsToCashFactor: 0.14,
      destValueCards: [
        {
          city: 'Penang',
          code: 'PEN',
          country: 'Malaysia',
          pts: 1300,
          worthLabel: 'RM 190',
          img: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Phuket',
          code: 'HKT',
          country: 'Thailand',
          pts: 3200,
          worthLabel: 'RM 440',
          img: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Bali',
          code: 'DPS',
          country: 'Indonesia',
          pts: 4800,
          worthLabel: 'RM 680',
          img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Seoul',
          code: 'ICN',
          country: 'South Korea',
          pts: 10500,
          worthLabel: 'RM 1,480',
          img: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=360&q=80',
        },
      ],
      homePerks: [
        { icon: '🎁', title: '+25,000 pts', badge: 'Welcome + Qtr' },
        { icon: '👑', title: 'Platinum', badge: 'Instant Tier' },
        { icon: '⚡', title: 'Priority VIP', badge: 'Check-in & Board' },
        { icon: '🧳', title: 'Xpress Bag', badge: 'Priority Belt' },
        { icon: '💳', title: '0% × 12 mo', badge: 'Flexi Pay' },
        { icon: '✨', title: 'RM 0 Fee', badge: '1st Yr Waived' },
      ],
      photoPerks: [
        {
          pill: '+25,000 PTS',
          pillCls: 'teal',
          title: 'Welcome & Quarterly Bonus',
          sub: '5,000 Welcome pts + 5,000 pts every quarter',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltf55aa16e6f87470d/FasttracktoPlatinumstatus.jpg',
        },
        {
          pill: 'INSTANT VIP',
          pillCls: '',
          title: 'Instant Platinum Status',
          sub: 'Automatic upgrade to AirAsia Platinum tier',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt7599f52c7c53ed24/Mobile.jpg',
        },
        {
          pill: 'PRIORITY TRIO',
          pillCls: 'teal',
          title: 'Priority Check-In, Board & Bag',
          sub: 'Skip airport queues & get Xpress Baggage',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt84a0437ba501f36c/CoBrand-BottomBanner-Priority.jpg',
        },
        {
          pill: '0% × 12 MOS',
          pillCls: '',
          title: '0% Flexi Payment Plan',
          sub: 'Spread flight bookings up to 12 months at 0%',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blta023d4d2a584f2be/CoBrand-BottomBanner-0EasypPayment.jpg',
        },
      ],
    },

    rcbc: {
      key: 'rcbc',
      badge: 'PH',
      flag: '🇵🇭',
      shortLabel: '🇵🇭 PH',
      bankName: 'RCBC Bankard · Philippines',
      title: 'RCBC AirAsia Platinum Visa',
      country: 'Philippines',
      currency: '₱',
      currencyCode: 'PHP',
      cardImg:
        'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt6feaf3b15f7fa42b/PH_Header_AA_Plat.png',
      applyUrl: 'https://www.airasiacards.com/ph/en',
      multPills: ['🎁 +15,000 Welcome', '👑 Platinum', '🛋️ Airport Lounge', '1.85% Low FX'],
      welcomeBonusPts: 15000,
      welcomeTag: '+15,000 Welcome Gift + 500 pts/mo',
      voucherBundleValue: '₱16,500',
      homeSpendSteps: [
        { spendLabel: '₱15,000/mo', annualPts: 24000, flightValLabel: '₱28,800' },
        { spendLabel: '₱30,000/mo', annualPts: 33000, flightValLabel: '₱39,600' },
        { spendLabel: '₱50,000/mo', annualPts: 45000, flightValLabel: '₱54,000' },
        { spendLabel: '₱75,000/mo', annualPts: 60000, flightValLabel: '₱72,000' },
        { spendLabel: '₱100,000/mo', annualPts: 78000, flightValLabel: '₱93,600' },
        { spendLabel: '₱150,000/mo', annualPts: 108000, flightValLabel: '₱129,600' },
      ],
      calcCats: {
        flight: {
          title: 'AirAsia Flights & MOVE',
          mult: '5× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt5c5722bd9a36f1d8/RE-STYLE-aacc_bottom_banner_icon_01.png',
          steps: [3000, 6000, 10000, 20000, 35000],
          ptsPerUnit: 0.22,
        },
        move: {
          title: 'Overseas & Low 1.85% FX Spend',
          mult: '2× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltbe1c913ce70a32b4/globe_icon.png',
          steps: [3000, 6000, 12000, 25000, 40000],
          ptsPerUnit: 0.08,
        },
        daily: {
          title: 'Dining, Groceries & Shopping',
          mult: '1 pt / ₱22',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltcd8a37dda322cc06/cart_icon.png',
          steps: [10000, 20000, 35000, 60000, 90000],
          ptsPerUnit: 0.045,
        },
      },
      ptsToCashFactor: 1.2,
      destValueCards: [
        {
          city: 'Boracay (Caticlan)',
          code: 'MPH',
          country: 'Philippines',
          pts: 1500,
          worthLabel: '₱2,200',
          img: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Taipei',
          code: 'TPE',
          country: 'Taiwan',
          pts: 3200,
          worthLabel: '₱4,800',
          img: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Bangkok DMK',
          code: 'DMK',
          country: 'Thailand',
          pts: 4800,
          worthLabel: '₱6,900',
          img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Tokyo',
          code: 'NRT',
          country: 'Japan',
          pts: 10500,
          worthLabel: '₱14,500',
          img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=360&q=80',
        },
      ],
      homePerks: [
        { icon: '🎁', title: '+15,000 pts', badge: 'Welcome Gift' },
        { icon: '👑', title: 'Platinum', badge: 'Instant VIP' },
        { icon: '🛋️', title: 'Airport Lounge', badge: 'World-Class' },
        { icon: '💱', title: '1.85% FX', badge: 'Low All-In' },
        { icon: '🛡️', title: 'Travel Ins.', badge: 'Free Cover' },
        { icon: '✨', title: '+500 pts/mo', badge: 'Monthly Bonus' },
      ],
      photoPerks: [
        {
          pill: '+15,000 PTS',
          pillCls: 'teal',
          title: '15,000 Points Welcome Gift',
          sub: 'Enough for a free return holiday right away',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt68ba2cf964ea5bae/RE-STYLE-aacc_WELCOME_BONUS_PH.jpg',
        },
        {
          pill: '1.85% LOW FX',
          pillCls: 'teal',
          title: 'Lowest Overseas FX Rate',
          sub: '1.85% all-in FX + earn points worldwide',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltcc4ba1e77700e1e9/RE-STYLE-aacc_FREE_HOLIDAY_PH.jpg',
        },
        {
          pill: 'INSTANT VIP',
          pillCls: '',
          title: 'Platinum + Airport Lounges',
          sub: 'Priority Check-In, Boarding, Bag & Lounge access',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt65cafb87d3dc697f/RE-STYLE-aacc_VIP_PH.jpg',
        },
        {
          pill: '0% INSTALLMENT',
          pillCls: '',
          title: '0% Installment Plan',
          sub: 'Convert AirAsia flights to 0% easy payments',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt4ee6d9b79d819523/RE-STYLE-aacc_0_INSTALMENT_PLAN_PH.jpg',
        },
      ],
    },

    permata: {
      key: 'permata',
      badge: 'ID',
      flag: '🇮🇩',
      shortLabel: '🇮🇩 ID',
      bankName: 'PermataBank · Indonesia',
      title: 'Permata AirAsia Platinum Card',
      country: 'Indonesia',
      currency: 'Rp ',
      currencyCode: 'IDR',
      cardImg:
        'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt83feca968e9712dc/aac_PERMATA_CREDIT_ID.png',
      applyUrl: 'https://www.airasiacards.com/id/en',
      multPills: ['✈️ 7× MOVE & Flights', '🎁 +3,000 Bonus', '👑 Platinum', '0% × 3 mo'],
      welcomeBonusPts: 3000,
      welcomeTag: '+3,000 Welcome Points + Hotel & DF Discounts',
      voucherBundleValue: 'Rp 2.4 Jt',
      homeSpendSteps: [
        { spendLabel: 'Rp 3 Jt/mo', annualPts: 12600, flightValLabel: 'Rp 4.2 Jt' },
        { spendLabel: 'Rp 6 Jt/mo', annualPts: 22200, flightValLabel: 'Rp 7.4 Jt' },
        { spendLabel: 'Rp 10 Jt/mo', annualPts: 34800, flightValLabel: 'Rp 11.6 Jt' },
        { spendLabel: 'Rp 15 Jt/mo', annualPts: 49800, flightValLabel: 'Rp 16.6 Jt' },
        { spendLabel: 'Rp 20 Jt/mo', annualPts: 64800, flightValLabel: 'Rp 21.6 Jt' },
        { spendLabel: 'Rp 30 Jt/mo', annualPts: 94800, flightValLabel: 'Rp 31.6 Jt' },
      ],
      calcCats: {
        flight: {
          title: 'AirAsia Flights & MOVE',
          mult: '7× pts',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt12dcc9354993541b/aa_superapp.png',
          steps: [1000000, 2500000, 4000000, 7000000, 10000000],
          ptsPerUnit: 0.0007,
        },
        move: {
          title: 'Overseas & Travel Spend',
          mult: '1 pt / Rp 10k',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltbe1c913ce70a32b4/globe_icon.png',
          steps: [1000000, 2500000, 4000000, 7000000, 10000000],
          ptsPerUnit: 0.0001,
        },
        daily: {
          title: 'Dining, Groceries & Petrol',
          mult: '1 pt / Rp 10k',
          iconUrl:
            'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt106278ec5956cac2/dining_icon.png',
          steps: [2000000, 4000000, 6000000, 10000000, 15000000],
          ptsPerUnit: 0.0001,
        },
      },
      ptsToCashFactor: 330,
      destValueCards: [
        {
          city: 'Bali',
          code: 'DPS',
          country: 'Indonesia',
          pts: 1500,
          worthLabel: 'Rp 780rb',
          img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Singapore',
          code: 'SIN',
          country: 'Singapore',
          pts: 2500,
          worthLabel: 'Rp 1.1 Jt',
          img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Kuala Lumpur',
          code: 'KUL',
          country: 'Malaysia',
          pts: 3200,
          worthLabel: 'Rp 1.35 Jt',
          img: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=360&q=80',
        },
        {
          city: 'Perth',
          code: 'PER',
          country: 'Australia',
          pts: 6300,
          worthLabel: 'Rp 2.4 Jt',
          img: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=360&q=80',
        },
      ],
      homePerks: [
        { icon: '🎁', title: '+3,000 pts', badge: 'Welcome Gift' },
        { icon: '👑', title: 'Platinum', badge: 'Instant VIP' },
        { icon: '🏨', title: 'Rp 200rb Off', badge: 'Hotel Voucher' },
        { icon: '🛍️', title: '15% Off DF', badge: 'Duty-Free' },
        { icon: '💳', title: '0% × 3 mo', badge: 'Permata ME' },
        { icon: '✨', title: 'Rp 0 Fee', badge: '1st Yr Free' },
      ],
      photoPerks: [
        {
          pill: '+3,000 PTS',
          pillCls: 'teal',
          title: 'Welcome Bonus Points',
          sub: '3,000 AirAsia points on card activation spend',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blta5d005a6359b0ac3/RE-STYLE-aacc_WELCOME_BONUS_ID.jpg',
        },
        {
          pill: '7× ON MOVE',
          pillCls: 'teal',
          title: '7× Points on AirAsia MOVE',
          sub: 'Fastest way to earn free flights & stays',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt2fe585fcc8e34c2f/RE-STYLE-aacc_FREE_HOLIDAY_ID.jpg',
        },
        {
          pill: 'INSTANT VIP',
          pillCls: '',
          title: 'Platinum Priority Airport Lane',
          sub: 'Priority Check-In, Boarding & Xpress Baggage',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/bltf63364a689fb83d4/RE-STYLE-aacc_VIP_ID.jpg',
        },
        {
          pill: '0% × 3 MONTHS',
          pillCls: '',
          title: '0% Installment via Permata ME',
          sub: 'Plus Rp 200k hotel & 15% Duty-Free welcome discount',
          img: 'https://storage.googleapis.com/cms-assets-prd/airasiacards_entries/blt186da8f7f38f2d02/RE-STYLE-aacc_0_INSTALMENT_PLAN_ID.jpg',
        },
      ],
    },
  };

  function renderVisualBankCardHtml(c, extraStyle) {
    const clsMap = { bbl: 'card-bbl', hlb: 'card-hlb', rcbc: 'card-rcbc', permata: 'card-permata' };
    const cardDataMap = {
      bbl: {
        issuer: 'Bangkok Bank · TH',
        mult: '7× PTS',
        pills: ['Platinum', '20kg Bag', '0% × 3m'],
        name: 'AirAsia MasterCard',
        net: 'PLATINUM',
      },
      hlb: {
        issuer: 'Hong Leong Bank · MY',
        mult: '7× PTS',
        pills: ['Platinum', '+25k pts', '0% × 12m'],
        name: 'AirAsia Platinum',
        net: 'VISA',
      },
      rcbc: {
        issuer: 'RCBC Bankard · PH',
        mult: '5× PTS',
        pills: ['Platinum', '+15k pts', '1.85% FX'],
        name: 'AirAsia Credit',
        net: 'VISA',
      },
      permata: {
        issuer: 'PermataBank · ID',
        mult: '7× PTS',
        pills: ['Platinum', '+3k pts', '0% × 3m'],
        name: 'AirAsia Platinum',
        net: 'VISA',
      },
    };
    const d = cardDataMap[c.key] || cardDataMap.bbl;
    return `
      <button type="button" class="visual-bank-card ${clsMap[c.key] || 'card-bbl'}" data-open-card-detail="${esc(c.key)}" ${extraStyle ? `style="${extraStyle}"` : ''}>
        <div class="vbc-top">
          <span class="vbc-issuer">${esc(d.issuer)}</span>
          <span class="vbc-chip"></span>
        </div>
        <div class="vbc-Multiplier">${esc(d.mult)}</div>
        <div class="vbc-perks">
          ${d.pills.map((p) => `<span class="vbc-pill">${esc(p)}</span>`).join('')}
        </div>
        <div class="vbc-bottom">
          <span>${esc(d.name)}</span>
          <strong>${esc(d.net)}</strong>
        </div>
      </button>
    `;
  }

  function renderCardsSection() {
    if (!els.cardsVisualSectionContainer) return;
    const order = ['bbl', 'hlb', 'rcbc', 'permata'];

    els.cardsVisualSectionContainer.innerHTML = `
      <div class="rev-clean-sec-head">
        <span class="rev-sec-badge-icon">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
        </span>
        <span class="rev-clean-sec-title">Banking cards</span>
        <span class="rev-clean-sec-meta">Up to 7× pts</span>
      </div>

      <div class="bank-card-carousel">
        ${order.map((k) => renderVisualBankCardHtml(CREDIT_CARD_PARTNERS[k])).join('')}
      </div>

      <button type="button" class="rev-see-all-btn" data-open-card-detail="${esc(state.cardPartnerKey || 'bbl')}">Points calculator &amp; privileges →</button>
    `;
  }

  function openAffiliatePartnerDetail(affId) {
    state.currentDetailView = 'shop-detail';
    const p = AFFILIATE_PARTNERS.find((a) => a.id === affId) || AFFILIATE_PARTNERS[0];
    const voucherAmounts = [50, 100, 200];

    openDetail(
      `
        <div class="detail-hero-box">
          <div class="detail-emblem" style="background:${p.bg};color:${p.color};box-shadow:0 6px 16px rgba(17,19,23,0.14);font-size:17px;">${renderShopLogoInner(p, 26)}</div>
          <h2 class="detail-headline">${esc(p.name)}</h2>
          <p class="detail-subline">${esc(p.sub)} · ${esc(p.rate)}</p>
        </div>

        <div class="detail-section-label">Buy ${esc(p.name)} voucher (Points + Cash)</div>
        <div class="detail-surface" style="padding:8px 16px;">
          <div class="rev-list">
            ${voucherAmounts
              .map(
                (amt) => `
                <button type="button" class="rev-row" data-buy-shop-voucher="${esc(p.id)}" data-voucher-amt="${amt}">
                  <span class="rev-row-icon">${iconSvg('bag')}</span>
                  <span class="rev-row-body">
                    <span class="rev-row-title">RM ${amt} ${esc(p.name)} Gift Card</span>
                    <span class="rev-row-sub">Pay with 25%–75% points + earn pointsback</span>
                  </span>
                  <span class="rev-row-right">
                    <span class="rev-row-pill">RM ${amt} ›</span>
                  </span>
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="detail-section-label">Or shop online &amp; earn bonus points</div>
        <div class="detail-surface">
          <div class="detail-kv-row">
            <span class="detail-kv-label">Booster rate</span>
            <span class="rev-row-pill plus">${esc(p.rate)}</span>
          </div>
          <div class="detail-kv-row">
            <span class="detail-kv-label">Channel</span>
            <span class="detail-kv-val">${esc(p.channel)}</span>
          </div>
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-activate-affiliate="${esc(p.id)}">Activate &amp; shop at ${esc(p.name)}</button>`
    );
  }

  function openAllDealsDirectory() {
    state.currentDetailView = 'deals-dir';
    const userPts = state.points;
    openDetail(
      `
        <div class="detail-hero-box">
          <h2 class="detail-headline">Featured rewards</h2>
          <p class="detail-subline">Pay with points or points + cash.</p>
        </div>

        <div class="rev-shop-grid">
          ${CURRENT_DEALS_CATALOGUE.map((d) => renderFeaturedCardHtml(d, userPts, true)).join('')}
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`
    );
  }

  function openAllAffiliatesDirectory() {
    const filtered = AFFILIATE_PARTNERS.filter(
      (p) => state.affiliateCatFilter === 'all' || p.cat === state.affiliateCatFilter
    );
    openDetail(
      `
        <div class="detail-hero-box" style="margin-bottom:12px;">
          <h2 class="detail-headline">Shops</h2>
        </div>

        <!-- Elementary Categories -->
        <div class="cat-filter-strip" style="margin-bottom:14px;">
          <button type="button" class="cat-chip ${state.affiliateCatFilter === 'all' ? 'active' : ''}" data-aff-cat="all">All (${AFFILIATE_PARTNERS.length})</button>
          <button type="button" class="cat-chip ${state.affiliateCatFilter === 'fashion' ? 'active' : ''}" data-aff-cat="fashion">Fashion</button>
          <button type="button" class="cat-chip ${state.affiliateCatFilter === 'tech' ? 'active' : ''}" data-aff-cat="tech">Tech</button>
          <button type="button" class="cat-chip ${state.affiliateCatFilter === 'travel' ? 'active' : ''}" data-aff-cat="travel">Travel</button>
          <button type="button" class="cat-chip ${state.affiliateCatFilter === 'food' ? 'active' : ''}" data-aff-cat="food">Food &amp; Beauty</button>
        </div>

        <!-- Revolut Screenshot 1 Spotlight Hero Card -->
        <div class="shops-spotlight-card" data-affiliate-partner="aff-urban">
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80" alt="Apple Urban Republic" loading="lazy" />
          <div class="shops-spotlight-content">
            <span class="rev-mult-pill boosted" style="margin-bottom:8px;">
              ${hexTinySvg()}
              <span>2× bonus</span>
            </span>
            <div style="font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.1;margin-bottom:4px;">Urban Republic</div>
            <div style="font-size:13.5px;font-weight:500;opacity:0.9;">Shop Apple &amp; tech with bonus points</div>
          </div>
        </div>

        <!-- Revolut Screenshot 1 "Top brands" 2x4 Circular Grid -->
        <div class="detail-section-label" style="margin-top:4px;">Top brands</div>
        <div class="top-brands-grid">
          ${AFFILIATE_PARTNERS.map(
            (p) => `
            <button type="button" class="top-brand-circle-item" data-affiliate-partner="${esc(p.id)}">
              <span class="top-brand-circle-logo" style="background:${p.bg};color:${p.color};">${renderShopLogoInner(p, 22)}</span>
              <span class="top-brand-circle-name">${esc(p.name.split(' ')[0])}</span>
            </button>
          `
          ).join('')}
        </div>

        <!-- Revolut Screenshot 2 "Discover more" 2-Column Visual Grid -->
        <div class="detail-section-label">Discover more</div>
        <div class="rev-shop-grid">
          ${filtered.map((p) => renderShopBrandCardHtml(p)).join('')}
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`
    );
  }

  function openCreditCardPartnerDetail(cardKey) {
    if (cardKey && CREDIT_CARD_PARTNERS[cardKey]) {
      state.cardPartnerKey = cardKey;
    }
    const c = CREDIT_CARD_PARTNERS[state.cardPartnerKey] || CREDIT_CARD_PARTNERS.bbl;
    const stepIdx = Math.max(0, Math.min(c.homeSpendSteps.length - 1, (state.cardHomeSpendStep || 3) - 1));
    const stepObj = c.homeSpendSteps[stepIdx];
    const annualPts = stepObj.annualPts;

    openDetail(
      `
        <div class="cat-filter-strip" style="margin-bottom:14px;">
          <button type="button" class="cat-chip ${c.key === 'bbl' ? 'active' : ''}" data-switch-card="bbl">Thailand (BBL)</button>
          <button type="button" class="cat-chip ${c.key === 'hlb' ? 'active' : ''}" data-switch-card="hlb">Malaysia (HLB)</button>
          <button type="button" class="cat-chip ${c.key === 'rcbc' ? 'active' : ''}" data-switch-card="rcbc">Philippines (RCBC)</button>
          <button type="button" class="cat-chip ${c.key === 'permata' ? 'active' : ''}" data-switch-card="permata">Indonesia (Permata)</button>
        </div>

        <div class="detail-hero-box">
          ${renderVisualBankCardHtml(c, 'cursor:default;margin-bottom:12px;')}
          <h2 class="detail-headline">${esc(c.title)}</h2>
          <p class="detail-subline">${esc(c.bankName)}</p>
        </div>

        <div class="detail-section-label">Points estimator</div>
        <div class="detail-surface" style="margin-bottom:14px;">
          <div class="detail-kv-row">
            <span class="detail-kv-label">Monthly card spend</span>
            <span class="detail-kv-val">${esc(stepObj.spendLabel)}</span>
          </div>
          <div class="detail-kv-row">
            <span class="detail-kv-label">Estimated annual points</span>
            <span class="rev-row-pill plus">+${fmt(annualPts)} pts / yr</span>
          </div>
          <input
            type="range"
            id="aacSimpleSpendSlider"
            class="calc-range-slider"
            min="1"
            max="${c.homeSpendSteps.length}"
            step="1"
            value="${stepIdx + 1}"
            style="margin:8px 0 2px;"
          />
        </div>

        <div class="detail-section-label">Card privileges</div>
        <div class="detail-surface">
          ${c.photoPerks
            .map(
              (pp) => `
            <div class="detail-kv-row">
              <span class="detail-kv-label">${esc(pp.title)}</span>
              <span class="rev-row-pill ${pp.pillCls === 'teal' ? 'plus' : ''}">${esc(pp.pill)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      `,
      `<a href="${esc(c.applyUrl)}" target="_blank" rel="noopener" class="rev-cta-pill red">Apply with ${esc(c.bankName.split('·')[0].trim())} →</a>`
    );
  }

  function openAirAsiaBoosterDetail(type) {
    if (type === 'card-booster') {
      openDetail(
        `
          <div class="detail-hero-box">
            <div class="detail-emblem">7×</div>
            <h2 class="detail-headline">AirAsia Credit Card</h2>
            <p class="detail-subline">Card Booster · Earn points at a boosted rate on everyday spend and flights.</p>
          </div>

          <div class="detail-surface">
            <div class="detail-kv-row"><span class="detail-kv-label">Booster rate</span><span class="rev-row-pill">Up to 7× pts</span></div>
            <div class="detail-kv-row"><span class="detail-kv-label">Tier upgrade</span><span class="detail-kv-val">Instant Platinum</span></div>
            <div class="detail-kv-row"><span class="detail-kv-label">Welcome bonus</span><span class="detail-kv-val">Up to 25,000 pts</span></div>
          </div>

          <div class="detail-section-label">Instructions</div>
          <div class="detail-surface">
            <div class="step-row"><span class="step-num">1</span><span>Apply with your AirAsia Member ID linked on the application form.</span></div>
            <div class="step-row"><span class="step-num">2</span><span>Activate your card to unlock Platinum tier and automatic monthly points credits.</span></div>
          </div>
        `,
        `<button type="button" class="rev-cta-pill" data-close-detail="1">Apply &amp; activate booster</button>`
      );
      return;
    }

    openDetail(
      `
        <div class="detail-hero-box">
          <div class="detail-emblem">AA</div>
          <h2 class="detail-headline">AirAsia</h2>
          <p class="detail-subline">Flight, Stay &amp; Ride Booster · Earn points and qualifying sectors on every booking.</p>
        </div>

        <div class="detail-surface">
          <div class="detail-kv-row"><span class="detail-kv-label">Red tier rate</span><span class="rev-row-pill">Up to 2× pts</span></div>
          <div class="detail-kv-row"><span class="detail-kv-label">Gold+ tier rate</span><span class="rev-row-pill">Up to 4× pts</span></div>
          <div class="detail-kv-row"><span class="detail-kv-label">Available</span><span class="detail-kv-val">Flights, Hotels &amp; RIDE</span></div>
          <div class="detail-kv-row"><span class="detail-kv-label">Status</span><span class="detail-kv-val">Active on your account</span></div>
        </div>

        <div class="detail-section-label">Instructions</div>
        <div class="detail-surface">
          <div class="step-row"><span class="step-num">1</span><span>Stay signed in to your AirAsia member account when booking flights, stays or rides.</span></div>
          <div class="step-row"><span class="step-num">2</span><span>Upgrade to Gold+ anytime to double your flight earning rate to 4× points immediately.</span></div>
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-switch-prod="fixed">Explore flights on Fixed Points</button>`
    );
  }

  const PROMO_1212_SLIDES = [
    {
      title: '12.12 Points Drop',
      sub: 'Get 50% pointsback on flight redemptions & 12× shop bonus',
      backTag: '50% BACK',
      kicker: 'MEGA SALE',
      num: '12:12',
    },
    {
      title: '12.12 Zero Points Seats',
      sub: 'Redeem domestic & ASEAN fixed points flights from 0 pts',
      backTag: 'FROM 0 PTS',
      kicker: 'FLIGHTS',
      num: '12:12',
    },
    {
      title: '12.12 Xchange +50% Bonus',
      sub: 'Convert bank & lifestyle points into AirAsia points with +50% extra',
      backTag: '+50% PTS',
      kicker: 'XCHANGE',
      num: '12:12',
    },
    {
      title: '12.12 Companion Pass',
      sub: '50% off base fare for 2 travellers · Book 8–60 days ahead',
      backTag: '50% × 2',
      kicker: '2 PAX',
      num: '12:12',
    },
    {
      title: '12.12 Shops 12× Multiplier',
      sub: 'Earn up to 12× bonus points across featured partner brands',
      backTag: '12× PTS',
      kicker: 'SHOPS',
      num: '12:12',
    },
  ];

  function openPromo1212Detail() {
    openDetail(
      `
        <div class="detail-hero-box">
          <div class="detail-emblem">12.12</div>
          <h2 class="detail-headline">12.12 Points Drop</h2>
          <p class="detail-subline">Limited-time year-end campaign across flights, points exchange, and partner shops.</p>
        </div>

        <div class="detail-surface">
          <div class="detail-kv-row">
            <span class="detail-kv-label">Flight redemptions</span>
            <span class="rev-row-pill plus">50% Pointsback</span>
          </div>
          <div class="detail-kv-row">
            <span class="detail-kv-label">Fixed points seats</span>
            <span class="rev-row-pill">From 0 pts</span>
          </div>
          <div class="detail-kv-row">
            <span class="detail-kv-label">Points Xchange bonus</span>
            <span class="rev-row-pill plus">+50% extra pts</span>
          </div>
          <div class="detail-kv-row">
            <span class="detail-kv-label">Partner shops</span>
            <span class="rev-row-pill">Up to 12× pts</span>
          </div>
        </div>
      `,
      `<button type="button" class="rev-cta-pill red" data-switch-prod="fixed">Explore 12.12 flights</button>`
    );
  }

  /* ==========================================================================
     MOVE HOMEPAGE MOCKUP (Revolut Light UI Kit + MOVE Forest/Green Palette)
     ========================================================================== */
  const MOVE_HUBS = [
    { city: 'Kuala Lumpur', code: 'KUL', country: 'Malaysia' },
    { city: 'Penang', code: 'PEN', country: 'Malaysia' },
    { city: 'Bangkok', code: 'DMK', country: 'Thailand' },
    { city: 'Singapore', code: 'SIN', country: 'Singapore' },
    { city: 'Jakarta', code: 'CGK', country: 'Indonesia' },
    { city: 'Manila', code: 'MNL', country: 'Philippines' },
    { city: 'Ho Chi Minh City', code: 'SGN', country: 'Vietnam' },
    { city: 'Kota Kinabalu', code: 'BKI', country: 'Malaysia' },
  ];

  const MOVE_DESTS = [
    { city: 'Johor Bahru', code: 'JHB', country: 'Malaysia', baseFareMyr: 100, taxesMyr: 45, dur: '55m', durMins: 55, co2Kg: 38, flightsCount: 23, bundleScale: 1.0 },
    { city: 'Kuala Lumpur', code: 'KUL', country: 'Malaysia', baseFareMyr: 79, taxesMyr: 45, dur: '1h 00m', durMins: 60, co2Kg: 41, flightsCount: 28, bundleScale: 1.0 },
    { city: 'Langkawi', code: 'LGK', country: 'Malaysia', baseFareMyr: 79, taxesMyr: 45, dur: '1h 05m', durMins: 65, co2Kg: 44, flightsCount: 18, bundleScale: 1.0 },
    { city: 'Penang', code: 'PEN', country: 'Malaysia', baseFareMyr: 69, taxesMyr: 45, dur: '1h 00m', durMins: 60, co2Kg: 41, flightsCount: 21, bundleScale: 1.0 },
    { city: 'Singapore', code: 'SIN', country: 'Singapore', baseFareMyr: 109, taxesMyr: 88, dur: '1h 10m', durMins: 70, co2Kg: 46, flightsCount: 26, bundleScale: 1.2 },
    { city: 'Phuket', code: 'HKT', country: 'Thailand', baseFareMyr: 149, taxesMyr: 112, dur: '1h 25m', durMins: 85, co2Kg: 58, flightsCount: 14, bundleScale: 1.25 },
    { city: 'Bali', code: 'DPS', country: 'Indonesia', baseFareMyr: 199, taxesMyr: 125, dur: '3h 05m', durMins: 185, co2Kg: 118, flightsCount: 16, bundleScale: 1.35 },
    { city: 'Bangkok', code: 'DMK', country: 'Thailand', baseFareMyr: 169, taxesMyr: 115, dur: '2h 15m', durMins: 135, co2Kg: 89, flightsCount: 19, bundleScale: 1.25 },
    { city: 'Ho Chi Minh City', code: 'SGN', country: 'Vietnam', baseFareMyr: 159, taxesMyr: 110, dur: '2h 05m', durMins: 125, co2Kg: 82, flightsCount: 15, bundleScale: 1.25 },
    { city: 'Jakarta', code: 'CGK', country: 'Indonesia', baseFareMyr: 145, taxesMyr: 105, dur: '2h 10m', durMins: 130, co2Kg: 85, flightsCount: 20, bundleScale: 1.2 },
    { city: 'Da Nang', code: 'DAD', country: 'Vietnam', baseFareMyr: 189, taxesMyr: 115, dur: '2h 40m', durMins: 160, co2Kg: 104, flightsCount: 9, bundleScale: 1.3 },
    { city: 'Manila', code: 'MNL', country: 'Philippines', baseFareMyr: 229, taxesMyr: 130, dur: '3h 55m', durMins: 235, co2Kg: 152, flightsCount: 11, bundleScale: 1.4 },
    { city: 'Seoul', code: 'ICN', country: 'South Korea', baseFareMyr: 429, taxesMyr: 165, dur: '6h 30m', durMins: 390, co2Kg: 265, flightsCount: 6, bundleScale: 1.85 },
  ];

  /* Exact AirAsia MOVE Bundle Contents (Basic · Value Pack Lite · Value Pack · Premium Flex · Premium Flatbed)
     Aligned to KUL–JHB baseline: MYR 145 / MYR 193 / MYR 240 / MYR 286 / Flatbed */
  const MOVE_BUNDLES_ORDER = ['basic', 'lite', 'value', 'flex', 'flatbed'];

  const MOVE_BUNDLES_DATA = {
    basic: {
      key: 'basic',
      shortTab: 'Basic',
      name: 'Basic',
      color: '#063F33',
      tintBg: 'linear-gradient(180deg, #F3F8F6 0%, #FFFFFF 100%)',
      addOnBaseMyr: 0,
      savingsTag: 'No add-ons',
      savingsPillCls: '',
      recommended: false,
      quickChips: ['7kg carry-on', '1× Zero change fee'],
      perks: [
        { icon: 'carryon', title: 'Carry-on', sub: 'Cabin bag + small personal item', pill: '7kg', cls: 'plus' },
        { icon: 'checked', title: 'Checked baggage', sub: 'Add later or upgrade bundle', pill: '—', cls: 'muted' },
        { icon: 'seat', title: 'Seat selection', sub: 'Assigned automatically at check-in', pill: '—', cls: 'muted' },
        { icon: 'meal', title: 'In-flight meal', sub: 'Santan pre-booked hot meal', pill: '—', cls: 'muted' },
        { icon: 'change', title: 'Change date & time^', sub: '1× Zero change fee promo (fare diff. applies)', pill: '1× promo', cls: '' },
        { icon: 'shield', title: 'Travel & delay cover*', sub: 'Tune Protect & On-time Guarantee', pill: '—', cls: 'muted' },
      ],
      extraProtections: [],
    },
    lite: {
      key: 'lite',
      shortTab: 'Lite',
      name: 'Value Pack Lite',
      color: '#14B8C4',
      tintBg: 'linear-gradient(180deg, #F0FBFD 0%, #FFFFFF 100%)',
      addOnBaseMyr: 48,
      savingsTag: 'Save up to 30%',
      savingsPillCls: 'plus',
      recommended: false,
      quickChips: ['7kg carry-on', '15kg baggage', 'Standard seat'],
      perks: [
        { icon: 'carryon', title: 'Carry-on', sub: 'Cabin bag + small personal item', pill: '7kg', cls: 'plus' },
        { icon: 'checked', title: 'Checked baggage', sub: 'Check-in baggage allowance', pill: '15kg', cls: 'plus' },
        { icon: 'seat', title: 'Seat selection', sub: 'Pick your preferred Standard seat', pill: 'Standard', cls: 'plus' },
        { icon: 'meal', title: 'In-flight meal', sub: 'Santan pre-booked hot meal', pill: '—', cls: 'muted' },
        { icon: 'change', title: 'Change date & time^', sub: 'Fare difference & standard fee apply', pill: '—', cls: 'muted' },
        { icon: 'shield', title: 'Travel & delay cover*', sub: 'Tune Protect & On-time Guarantee', pill: '—', cls: 'muted' },
      ],
      extraProtections: [],
    },
    value: {
      key: 'value',
      shortTab: 'Value',
      name: 'Value Pack',
      color: '#D97706',
      tintBg: 'linear-gradient(180deg, #FFF9EE 0%, #FFFFFF 100%)',
      addOnBaseMyr: 95,
      savingsTag: 'Save up to 30%',
      savingsPillCls: 'warn',
      recommended: true,
      quickChips: ['7kg carry-on', '20kg baggage', '1 meal', 'Standard seat', 'Cover*'],
      perks: [
        { icon: 'carryon', title: 'Carry-on', sub: 'Cabin bag + small personal item', pill: '7kg', cls: 'plus' },
        { icon: 'checked', title: 'Checked baggage', sub: '20kg check-in baggage included', pill: '20kg', cls: 'plus' },
        { icon: 'seat', title: 'Seat selection', sub: 'Pick your preferred Standard seat', pill: 'Standard', cls: 'plus' },
        { icon: 'meal', title: 'In-flight meal', sub: '1 Santan hot meal + drink', pill: '1 meal', cls: 'plus' },
        { icon: 'change', title: 'Change date & time^', sub: 'Standard change rules apply', pill: '—', cls: 'muted' },
        { icon: 'shield', title: 'Travel Inconvenience Cover*', sub: 'Cancellation Lite, On-time & Baggage Delay', pill: 'Included', cls: 'plus' },
      ],
      extraProtections: [
        { title: 'Travel Inconvenience Cover*', sub: 'Trip protection included automatically with Value Pack' },
        { title: 'Flexible Cancellation Lite*', sub: 'Excl. China departure & KT flights' },
        { title: 'On-time Guarantee (1h) & Lounge access (2h delay)*', sub: 'Excl. China & KT flights' },
        { title: 'Baggage Delay by Tune Protect*', sub: 'Excl. China departure & KT flights' },
      ],
    },
    flex: {
      key: 'flex',
      shortTab: 'Flex',
      name: 'Premium Flex',
      color: '#B91C1C',
      tintBg: 'linear-gradient(180deg, #FFF4F5 0%, #FFFFFF 100%)',
      addOnBaseMyr: 141,
      savingsTag: 'Save up to 20%',
      savingsPillCls: '',
      recommended: false,
      quickChips: ['7kg carry-on', '20kg baggage', '1 meal', 'Hot Seat', 'Flex changes'],
      perks: [
        { icon: 'carryon', title: 'Carry-on', sub: 'Cabin bag + Xpress cabin priority', pill: '7kg', cls: 'plus' },
        { icon: 'checked', title: 'Checked baggage', sub: '20kg check-in + Xpress baggage delivery', pill: '20kg', cls: 'plus' },
        { icon: 'seat', title: 'Seat selection', sub: 'Hot Seat or Standard seat selection', pill: 'Hot Seat', cls: 'plus' },
        { icon: 'meal', title: 'In-flight meal', sub: '1 Santan hot meal + drink', pill: '1 meal', cls: 'plus' },
        { icon: 'change', title: 'Change date & time^', sub: 'Up to 2× flight changes (fare diff. applies)', pill: '2× changes', cls: 'plus' },
        { icon: 'shield', title: 'Priority & delay cover*', sub: 'Xpress Boarding + On-time & Tune Protect', pill: 'Included', cls: 'plus' },
      ],
      extraProtections: [
        { title: 'Xpress Check-in, Boarding & Baggage', sub: 'Dedicated counter, priority boarding & fast bag claim' },
        { title: 'On-time Guarantee & Lounge access (2h delay)*', sub: 'Excl. China & KT flights' },
        { title: 'Baggage Delay by Tune Protect*', sub: 'Excl. China departure & KT flights' },
      ],
    },
    flatbed: {
      key: 'flatbed',
      shortTab: 'Flatbed',
      name: 'Premium Flatbed',
      color: '#0EA5B7',
      tintBg: 'linear-gradient(180deg, #EFFAFC 0%, #FFFFFF 100%)',
      addOnBaseMyr: 445,
      savingsTag: 'Widebody luxury',
      savingsPillCls: 'plus',
      recommended: false,
      quickChips: ['7kg carry-on', '40kg baggage', 'Flatbed', '1 meal', 'Unlimited changes'],
      perks: [
        { icon: 'carryon', title: 'Carry-on', sub: 'Cabin bag + priority boarding', pill: '7kg', cls: 'plus' },
        { icon: 'checked', title: 'Checked baggage', sub: '40kg check-in + Xpress baggage delivery', pill: '40kg', cls: 'plus' },
        { icon: 'seat', title: 'Seat selection', sub: 'Lie-flat Premium Flatbed cabin seat', pill: 'Flatbed', cls: 'plus' },
        { icon: 'meal', title: 'In-flight meal', sub: 'Complimentary Santan meal + pillow & duvet', pill: '1 meal', cls: 'plus' },
        { icon: 'change', title: 'Change date & time^', sub: 'Unlimited date & time changes (fare diff. applies)', pill: 'Unlimited', cls: 'plus' },
        { icon: 'shield', title: 'Lounge & delay cover*', sub: 'Premium Lounge + On-time & Tune Protect', pill: 'Included', cls: 'plus' },
      ],
      extraProtections: [
        { title: 'Premium Lounge Access & Xpress Lane', sub: 'Complimentary pre-flight lounge where available' },
        { title: 'Unlimited Flight Date & Time Changes^', sub: 'Zero change fee · Fare difference applies' },
        { title: 'On-time Guarantee & Baggage Delay by Tune Protect*', sub: 'Excl. China departure & KT flights' },
      ],
    },
  };

  const MOVE_BUNDLE_COMPARE_ROWS = [
    { label: 'Carry-on baggage', icon: 'carryon', vals: { basic: '7kg', lite: '7kg', value: '7kg', flex: '7kg', flatbed: '7kg' } },
    { label: 'Checked baggage', icon: 'checked', vals: { basic: '—', lite: '15kg', value: '20kg', flex: '20kg', flatbed: '40kg' } },
    { label: 'In-flight meal', icon: 'meal', vals: { basic: '—', lite: '—', value: '✓', flex: '✓', flatbed: '✓' } },
    { label: 'Seat selection', icon: 'seat', vals: { basic: '—', lite: 'Standard', value: 'Standard', flex: 'Hot Seat', flatbed: 'Flatbed' } },
    { label: '^Change date & time (Fare diff. applies)', icon: 'change', vals: { basic: '1×', lite: '—', value: '—', flex: '2×', flatbed: 'Unlimited' } },
    { label: '*Travel Inconvenience Cover', icon: 'shield', vals: { basic: '—', lite: '—', value: '✓', flex: '✓', flatbed: '✓' } },
    { label: '*Flexible Cancellation Lite (Excl. China & KT)', icon: 'shield', vals: { basic: '—', lite: '—', value: '✓', flex: '—', flatbed: '—' } },
    { label: '*On-time Guarantee (1h) & Lounge (2h delay)', icon: 'shield', vals: { basic: '—', lite: '—', value: '✓', flex: '✓', flatbed: '✓' } },
    { label: '*Baggage Delay by Tune Protect (Excl. China & KT)', icon: 'shield', vals: { basic: '—', lite: '—', value: '✓', flex: '✓', flatbed: '✓' } },
  ];

  function bundleIconSvg(kind) {
    if (kind === 'carryon') {
      return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><path d="M9 20v1M15 20v1"/></svg>';
    }
    if (kind === 'checked') {
      return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="6" width="14" height="15" rx="2.2"/><path d="M9 6V3.5A1.5 1.5 0 0 1 10.5 2h3A1.5 1.5 0 0 1 15 3.5V6"/><path d="M9 10v7M15 10v7"/></svg>';
    }
    if (kind === 'seat') {
      return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v9a3 3 0 0 0 3 3h7"/><path d="M5 19h12"/><path d="M10 11h6"/></svg>';
    }
    if (kind === 'meal') {
      return iconSvg('meal');
    }
    if (kind === 'change') {
      return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m14 14 2 2-2 2M10 16h6"/></svg>';
    }
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
  }

  function getMoveGuestCounts() {
    const adults = Math.max(1, Math.min(9, Number(state.moveAdults || 1)));
    const children = Math.max(0, Math.min(6, Number(state.moveChildren || 0)));
    const infants = Math.max(0, Math.min(adults, Number(state.moveInfants || 0)));
    const rooms = Math.max(1, Math.min(5, Number(state.moveRooms || 1)));
    const seated = adults + children;
    return { adults, children, infants, rooms, seated, total: seated + infants };
  }

  function formatMoveGuestsSummary(mode) {
    const g = getMoveGuestCounts();
    if (mode === 'hotels') {
      return `${g.seated} ${g.seated === 1 ? 'Guest' : 'Guests'} · ${g.rooms} ${g.rooms === 1 ? 'Room' : 'Rooms'}`;
    }
    if (mode === 'snap') {
      const snapGuests = Math.max(2, g.seated);
      return `${snapGuests} Guests · ${g.rooms} ${g.rooms === 1 ? 'Room' : 'Rooms'}`;
    }
    if (mode === 'ride') {
      return `${g.seated} ${g.seated === 1 ? 'Guest' : 'Guests'} · ${g.seated > 3 ? '6-Seater MPV' : '4-Seater JustRide'}`;
    }
    if (g.children === 0 && g.infants === 0) {
      return `${g.adults} ${g.adults === 1 ? 'Guest' : 'Guests'}`;
    }
    const parts = [`${g.adults} ${g.adults === 1 ? 'Adult' : 'Adults'}`];
    if (g.children > 0) parts.push(`${g.children} ${g.children === 1 ? 'Child' : 'Children'}`);
    if (g.infants > 0) parts.push(`${g.infants} ${g.infants === 1 ? 'Infant' : 'Infants'}`);
    return parts.join(', ');
  }

  const MOVE_HOTELS = [
    {
      id: 'mh-parkroyal',
      name: 'PARKROYAL COLLECTION Kuala Lumpur',
      area: 'Bukit Bintang · 0.6 km',
      rating: '4.8',
      priceMyr: 248,
      ptsReq: 24800,
      photo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=420&q=80',
    },
    {
      id: 'mh-chowkit',
      name: 'The Chow Kit – an Ormond Hotel',
      area: 'City Centre · 1.4 km',
      rating: '4.7',
      priceMyr: 189,
      ptsReq: 18900,
      photo: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=420&q=80',
    },
    {
      id: 'mh-tune',
      name: 'Tune Hotel KLIA-KLIA2',
      area: 'KLIA Terminal 2 · Direct walk',
      rating: '4.4',
      priceMyr: 155,
      ptsReq: 15500,
      photo: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=420&q=80',
    },
    {
      id: 'mh-ozo',
      name: 'OZO George Town Penang',
      area: 'George Town · Sea view',
      rating: '4.6',
      priceMyr: 220,
      ptsReq: 22000,
      photo: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=420&q=80',
    },
  ];

  const MOVE_DROPS = [
    { city: 'Langkawi', code: 'LGK', dur: '1h 05m', tag: 'Direct', fareLabel: 'RM 79' },
    { city: 'Singapore', code: 'SIN', dur: '1h 10m', tag: 'Daily', fareLabel: 'RM 109' },
    { city: 'Phuket', code: 'HKT', dur: '1h 25m', tag: 'Hot deal', fareLabel: 'RM 149' },
  ];

  function getMoveOriginObj() {
    return MOVE_HUBS[state.moveOriginIdx % MOVE_HUBS.length] || MOVE_HUBS[0];
  }

  function getMoveDestObj() {
    if (!state.moveDestCode) return null;
    return MOVE_DESTS.find((d) => d.code === state.moveDestCode) || null;
  }

  function recordMoveDestHistory(code) {
    if (!code) return;
    const destObj = MOVE_DESTS.find((d) => d.code === code);
    if (!destObj) return;
    state.moveRecentDestCodes = [
      destObj.code,
      ...(state.moveRecentDestCodes || []).filter((c) => c !== destObj.code),
    ].slice(0, 6);
  }

  function recordMoveHotelHistory(entry) {
    if (!entry) return;
    const item =
      typeof entry === 'string'
        ? { kind: 'city', label: entry, city: entry, area: '', hotelId: '' }
        : entry;
    if (!item.label) return;
    state.moveRecentHotelSearches = [
      item,
      ...(state.moveRecentHotelSearches || []).filter((x) => x.label !== item.label),
    ].slice(0, 6);
  }

  function renderMoveSearchCard() {
    if (!els.moveHomeSearchMount) return;
    const v = state.moveVertical || 'flights';
    const origin = getMoveOriginObj();
    const dest = getMoveDestObj();
    const gCounts = getMoveGuestCounts();

    document.querySelectorAll('[data-move-vertical]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.moveVertical === v);
    });

    const calMiniIcon =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';

    const histClockIcon =
      '<svg class="move-hist-clock" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

    if (v === 'hotels') {
      const targetCity = state.hotelCityKey || 'Kuala Lumpur';
      const pinnedHotel = state.hotelPinnedPropertyId
        ? MOVE_HOTEL_CATALOGUE.find((x) => x.id === state.hotelPinnedPropertyId)
        : null;
      const activeArea = state.hotelFilters.neighbourhood || '';
      const fieldDisplay = pinnedHotel
        ? `${pinnedHotel.name}`
        : activeArea
        ? `${activeArea} · ${targetCity}`
        : `${targetCity} · All areas`;
      const recentHotelItems = state.moveRecentHotelSearches || [];
      const hStart = state.moveHotelStartOffset;
      const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
      const hNights = hEnd - hStart;
      els.moveHomeSearchMount.innerHTML = `
        <div class="move-search-card">
          <div class="move-sc-top">
            <div class="move-trip-seg">
              <button type="button" class="move-trip-btn active">Overnight stays</button>
              <button type="button" class="move-trip-btn" data-move-switch-vert="snap">Flight + Hotel</button>
            </div>
            <span class="move-loc-chip">+Bonus pts</span>
          </div>

          <button type="button" class="move-field-tile" data-move-cycle-hotel-city="1" style="padding-right:14px;">
            <span class="move-field-kicker">City, area or hotel name</span>
            <span class="move-field-val" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${esc(fieldDisplay)}</span>
          </button>

          <!-- Split Check-in / Check-out Date Pair with Live Night Badge -->
          <div class="move-date-split-box">
            <button type="button" class="move-date-slot" data-open-move-cal="hotels-start">
              <span class="move-field-kicker">${calMiniIcon} <span>Check-in</span></span>
              <span class="move-meta-val">${esc(formatOffsetWithWeekday(hStart))}</span>
            </button>
            <span class="move-date-span-pill">${hNights}N</span>
            <button type="button" class="move-date-slot is-right" data-open-move-cal="hotels-end">
              <span class="move-field-kicker">Check-out</span>
              <span class="move-meta-val">${esc(formatOffsetWithWeekday(hEnd))}</span>
            </button>
          </div>

          <button type="button" class="move-pax-wide-tile" data-open-guests-sheet="hotels">
            <div>
              <span class="move-field-kicker">Rooms &amp; guests</span>
              <span class="move-meta-val">${esc(formatMoveGuestsSummary('hotels'))} · ${hNights} ${hNights === 1 ? 'night' : 'nights'}</span>
            </div>
            <span class="move-pax-change-hint">Edit ›</span>
          </button>

          <div class="move-hotel-cta-split">
            <button type="button" class="move-search-cta" data-move-run-hotels="1">
              <span>Search stays · ${hNights} ${hNights === 1 ? 'night' : 'nights'}</span>
            </button>
            <button type="button" class="move-search-map-btn" data-move-run-hotel-map="1" title="Explore 200 stays on map">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
              <span>Map</span>
            </button>
          </div>
        </div>
      `;
      return;
    }

    if (v === 'ride') {
      els.moveHomeSearchMount.innerHTML = `
        <div class="move-search-card">
          <div class="move-sc-top">
            <div class="move-trip-seg">
              <button type="button" class="move-trip-btn active">Airport transfer</button>
              <button type="button" class="move-trip-btn">Schedule</button>
            </div>
            <span class="move-loc-chip">Fixed fare</span>
          </div>

          <div class="move-route-pair">
            <div class="move-field-tile" style="cursor:default;">
              <span class="move-field-kicker">Pick-up</span>
              <span class="move-field-val">Bukit Bintang, Kuala Lumpur</span>
            </div>
            <div class="move-field-tile" style="cursor:default;">
              <span class="move-field-kicker">Drop-off</span>
              <span class="move-field-val">KLIA Terminal 2 <span class="move-field-code">KUL</span></span>
            </div>
          </div>

          <div class="move-meta-grid">
            <div class="move-meta-tile" style="cursor:default;">
              <span class="move-field-kicker">Pick-up time</span>
              <span class="move-meta-val">Today · In 15 mins</span>
            </div>
            <button type="button" class="move-meta-tile" data-open-guests-sheet="ride">
              <span class="move-field-kicker">Guests</span>
              <span class="move-meta-val">${esc(formatMoveGuestsSummary('ride'))}</span>
            </button>
          </div>

          <button type="button" class="move-search-cta" data-move-run-ride="1">
            <span>Book airport ride · RM ${gCounts.seated > 3 ? '95' : '65'}</span>
          </button>
        </div>
      `;
      return;
    }

    const isSnap = v === 'snap';
    const destDisplay = dest || (isSnap ? MOVE_DESTS[5] : null);
    const recentDests = (state.moveRecentDestCodes || [])
      .map((code) => MOVE_DESTS.find((d) => d.code === code))
      .filter((d) => d && d.code !== origin.code);

    const snapStart = state.moveSnapStartOffset;
    const snapEnd = Math.max(snapStart + 1, state.moveSnapEndOffset);
    const snapNights = snapEnd - snapStart;

    const fStart = state.moveDateOffset;
    const fEnd = Math.max(fStart, state.moveReturnOffset);
    const fTripDays = fEnd - fStart + 1;

    els.moveHomeSearchMount.innerHTML = `
      <div class="move-search-card">
        <div class="move-sc-top">
          ${
            isSnap
              ? `
            <div class="move-trip-seg">
              <button type="button" class="move-trip-btn active">Flight + ${snapNights}N Stay</button>
              <button type="button" class="move-trip-btn" data-move-switch-vert="flights">Flights only</button>
            </div>
            <span class="move-loc-chip">Save up to 30%</span>
          `
              : `
            <div class="move-trip-seg" role="tablist" aria-label="Trip type">
              <button type="button" class="move-trip-btn ${state.moveTripType === 'oneway' ? 'active' : ''}" data-move-trip="oneway">One-way</button>
              <button type="button" class="move-trip-btn ${state.moveTripType === 'return' ? 'active' : ''}" data-move-trip="return">Round trip</button>
            </div>
            <button type="button" class="move-promo-chip-btn ${state.movePromoOpen ? 'active' : ''}" data-move-toggle-promo="1">
              <span>${state.movePromoOpen ? '✓ Promo active' : '+ Promo code'}</span>
            </button>
          `
          }
        </div>

        <div class="move-route-pair">
          <button type="button" class="move-field-tile" data-move-cycle-origin="1">
            <span class="move-field-kicker">From</span>
            <span class="move-field-val">${esc(origin.city)} <span class="move-field-code">(${esc(origin.code)})</span></span>
          </button>

          <button type="button" class="move-swap-btn" data-move-swap-route="1" aria-label="Swap origin and destination">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/></svg>
          </button>

          <button type="button" class="move-field-tile ${state.moveDestOpen ? 'is-open' : ''}" data-move-toggle-dest="1">
            <span class="move-field-kicker">To</span>
            ${
              destDisplay
                ? `<span class="move-field-val">${esc(destDisplay.city)} <span class="move-field-code">(${esc(destDisplay.code)})</span></span>`
                : `<span class="move-field-val is-placeholder">Select</span>`
            }
          </button>
        </div>

        ${
          recentDests.length > 0
            ? `
          <div class="move-hist-row-wrap">
            <div class="move-quick-dests is-history" aria-label="Recent searches">
              ${recentDests
                .map(
                  (d) => `
                <button type="button" class="move-qdest-pill is-history ${destDisplay && destDisplay.code === d.code ? 'active' : ''}" data-move-pick-dest="${d.code}">
                  ${histClockIcon}
                  <span>${esc(d.city)}</span>
                </button>
              `
                )
                .join('')}
            </div>
            <button type="button" class="move-hist-clear-btn" data-clear-dest-history="1" title="Clear search history" aria-label="Clear search history">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        `
            : ''
        }

        <!-- Best-in-Class Date Selection Pair (One-way with +Add Return vs Round-trip / SNAP Range) -->
        ${
          isSnap
            ? `
          <div class="move-date-split-box">
            <button type="button" class="move-date-slot" data-open-move-cal="snap-start">
              <span class="move-field-kicker">${calMiniIcon} <span>Depart · Check-in</span></span>
              <span class="move-meta-val">${esc(formatOffsetWithWeekday(snapStart))}</span>
            </button>
            <span class="move-date-span-pill">${snapNights}N</span>
            <button type="button" class="move-date-slot is-right" data-open-move-cal="snap-end">
              <span class="move-field-kicker">Return · Check-out</span>
              <span class="move-meta-val">${esc(formatOffsetWithWeekday(snapEnd))}</span>
            </button>
          </div>
        `
            : state.moveTripType === 'return'
            ? `
          <div class="move-date-split-box">
            <button type="button" class="move-date-slot" data-open-move-cal="flights-start">
              <span class="move-field-kicker">${calMiniIcon} <span>Departure</span></span>
              <span class="move-meta-val">${esc(formatOffsetWithWeekday(fStart))}</span>
            </button>
            <span class="move-date-span-pill">${fTripDays}d</span>
            <div class="move-date-slot-wrap">
              <button type="button" class="move-date-slot is-right has-clear" data-open-move-cal="flights-end">
                <span class="move-field-kicker">Return</span>
                <span class="move-meta-val">${esc(formatOffsetWithWeekday(fEnd))}</span>
              </button>
              <button type="button" class="move-clear-ret-btn" data-move-clear-return="1" title="Switch to One-way" aria-label="Remove return date">×</button>
            </div>
          </div>
        `
            : `
          <div class="move-date-split-box">
            <button type="button" class="move-date-slot" data-open-move-cal="flights-start">
              <span class="move-field-kicker">${calMiniIcon} <span>Departure</span></span>
              <span class="move-meta-val">${esc(formatOffsetWithWeekday(fStart))}</span>
            </button>
            <span class="move-date-vsep" aria-hidden="true"></span>
            <button type="button" class="move-date-slot is-right is-add-return" data-open-move-cal="flights-add-return">
              <span class="move-field-kicker">Return</span>
              <span class="move-add-ret-label">+ Add return</span>
            </button>
          </div>
        `
        }

        <button type="button" class="move-pax-wide-tile" data-open-guests-sheet="${isSnap ? 'snap' : 'flights'}">
          <div>
            <span class="move-field-kicker">${isSnap ? 'Guests &amp; rooms' : 'Guests'}</span>
            <span class="move-meta-val">${esc(formatMoveGuestsSummary(isSnap ? 'snap' : 'flights'))}</span>
          </div>
          <span class="move-pax-change-hint">Edit ›</span>
        </button>

        ${
          !isSnap && state.movePromoOpen
            ? `
          <div class="move-promo-input-row">
            <input type="text" class="move-promo-input" id="movePromoCodeInput" value="${esc(state.movePromoCode)}" placeholder="Enter promo code" aria-label="AirAsia flight promo code" />
            <span class="move-promo-tag">Applied</span>
          </div>
        `
            : ''
        }

        <button type="button" class="move-search-cta" data-move-run-search="1">
          <span>${isSnap ? 'Search Flight + Hotel' : 'Search flights'}</span>
        </button>
      </div>
    `;
  }

  function renderMoveRewardsBridge() {
    if (!els.moveHomeRewardsMount) return;
    const pts = Math.max(0, Math.floor(state.points || 0));
    const ptsFormatted = fmt(pts);
    const passCount = state.companionPasses || 0;
    const hasRedPlus = (state.redPlusCount || 0) > 0 || state.tier === 'Red+';

    // Stage 1 (0 pts): Visual Bank & Partner Points Code Conversion Card
    if (pts <= 0 && passCount === 0 && !hasRedPlus) {
      els.moveHomeRewardsMount.innerHTML = `
        <article class="rev-feature-card move-status-rw-card" data-move-open-rewards="xchange" tabindex="0" role="button">
          <div class="rev-card-top">
            <span class="rev-card-badge">
              <span class="badge-icon" style="color:${esc(state.tierColor)};">${hexTinySvg()}</span>
              <span>Points Xchange · ${esc(state.tier)}</span>
            </span>
            <span class="rev-card-pill move-mint-pill">Bank &amp; Gift Codes</span>
          </div>

          <div class="xchange-home-banner move-xch-stage" aria-hidden="true">
            <div class="xch-visual-flow">
              <div class="xch-flow-logos">
                <span class="xch-logo-bubble" style="background:#FFFBEB;color:#B45309;">MB</span>
                <span class="xch-logo-bubble" style="background:#FEF2F2;color:#DC2626;">CB</span>
                <span class="xch-logo-bubble" style="background:#EFF6FF;color:#1D4ED8;">UB</span>
                <span class="xch-logo-bubble" style="background:#F5F3FF;color:#7C3AED;">GC</span>
              </div>
              <div class="xch-flow-arrow">
                <span>Code</span>
                <svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 6h24M19 1l5 5-5 5"/></svg>
              </div>
              <div class="xch-aa-target">
                ${hexTinySvg()}
                <span>AA Pts</span>
              </div>
            </div>

            <div class="xchange-mini-partners" style="margin-top:10px;">
              <span class="xchange-mini-pill"><strong>Maybank</strong> code</span>
              <span class="xchange-mini-pill"><strong>CIMB</strong> code</span>
              <span class="xchange-mini-pill"><strong>Gift Cards</strong></span>
            </div>
          </div>

          <div class="rev-card-bottom">
            <h2 class="rev-card-title">Turn bank points &amp; codes into flights</h2>
            <p class="rev-card-sub">Step-by-step bank guides · Gift cards &amp; partner points</p>
          </div>
        </article>
      `;
      return;
    }

    // Stage 2 (Starter Red < 5,000 pts, 0 passes): Visual Fanned Red+ & Gold+ Fast-Track Card
    if (pts < 5000 && passCount === 0 && !hasRedPlus) {
      els.moveHomeRewardsMount.innerHTML = `
        <article class="rev-feature-card move-status-rw-card card-goldplus" data-move-open-rewards="tiers" tabindex="0" role="button">
          <div class="rev-card-top">
            <span class="rev-card-badge">
              <span class="badge-icon" style="color:${esc(state.tierColor)};">${hexTinySvg()}</span>
              <span>${esc(state.tier)} · ${ptsFormatted} pts</span>
            </span>
            <span class="rev-card-pill">Red+ &amp; Gold+</span>
          </div>

          <div class="rev-card-visual fanned-cards-stage" aria-hidden="true">
            <div class="fanned-pass pass-red">
              <span class="pass-chip">Red</span>
              <span class="pass-rate">${ptsFormatted} pts</span>
            </div>
            <div class="fanned-pass pass-redplus">
              <span class="pass-chip">Red+</span>
              <span class="pass-rate">Bonus pts</span>
            </div>
            <div class="fanned-pass pass-goldplus">
              <div class="pass-top-row">
                <span class="pass-chip">Gold+</span>
                <span class="pass-tag">FLY FOR 2</span>
              </div>
              <div class="pass-main-perk">2× BOOST + PASS</div>
              <div class="pass-sub-perk">Instant Gold + 5 Companion Passes</div>
            </div>
          </div>

          <div class="rev-card-bottom">
            <h2 class="rev-card-title">Fast-track with Red+ &amp; Gold+</h2>
            <p class="rev-card-sub">Boost your points with Red+ or fly for 2 on Gold+</p>
          </div>
        </article>
      `;
      return;
    }

    // Stage 3 (Active Companion Passes, < 70k pts): Visual Twin Boarding Tickets Card
    if (passCount > 0 && pts < 70000) {
      els.moveHomeRewardsMount.innerHTML = `
        <article class="rev-feature-card move-status-rw-card card-companion" data-move-open-rewards="companion" tabindex="0" role="button">
          <div class="rev-card-top">
            <span class="rev-card-badge">
              <span class="badge-icon" style="color:${esc(state.tierColor)};">${hexTinySvg()}</span>
              <span>${esc(state.tier)} · ${passCount} ${passCount === 1 ? 'Pass' : 'Passes'}</span>
            </span>
            <span class="rev-card-pill">50% off for 2</span>
          </div>

          <div class="cp-visual-stage" aria-hidden="true">
            <div class="cp-ticket-pair">
              <div class="cp-mini-ticket t-left">
                <div class="cp-t-head">
                  <span>PAX 1 · YOU</span>
                  <span class="cp-t-code">KUL → DPS</span>
                </div>
                <div class="cp-t-disc">50% OFF</div>
                <div class="cp-t-sub">Base fare</div>
              </div>

              <div class="cp-plus-circle">+</div>

              <div class="cp-mini-ticket t-right">
                <div class="cp-t-head">
                  <span>PAX 2 · GUEST</span>
                  <span class="cp-t-code">KUL → DPS</span>
                </div>
                <div class="cp-t-disc">50% OFF</div>
                <div class="cp-t-sub">Base fare</div>
              </div>
            </div>

            <div class="cp-savings-pill-bar">
              <span class="cp-Save-strike">RM 680</span>
              <span class="cp-Save-arrow">→</span>
              <strong class="cp-Save-now">RM 340</strong>
              <span class="cp-Save-tag">Save RM 340</span>
            </div>
          </div>

          <div class="rev-card-bottom">
            <h2 class="rev-card-title">Fly for 2 · Companion Pass</h2>
            <p class="rev-card-sub">50% off base fare for 2 · Book 8–60 days ahead</p>
          </div>
        </article>
      `;
      return;
    }

    // Stage 4 (Red+ / ≥5k pts or Platinum / Black): Visual 2x2 Fixed Points Destination Grid
    els.moveHomeRewardsMount.innerHTML = `
      <article class="rev-feature-card move-status-rw-card card-fixedmap" data-move-open-rewards="fixed" tabindex="0" role="button">
        <div class="rev-card-top">
          <span class="rev-card-badge">
            <span class="badge-icon" style="color:${esc(state.tierColor)};">${hexTinySvg()}</span>
            <span>${esc(state.tier)} · ${ptsFormatted} pts</span>
          </span>
          <span class="rev-card-pill move-mint-pill">Fly in 60+ days</span>
        </div>

        <div class="fixed-visual-grid">
          <div class="fv-tile">
            <img src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=240&q=80" alt="Johor Bahru" loading="lazy" />
            <span class="fv-pin" style="background:#0D9488">0 pts</span>
            <span class="fv-name">Johor Bahru</span>
          </div>
          <div class="fv-tile">
            <img src="https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=240&q=80" alt="Penang" loading="lazy" />
            <span class="fv-pin" style="background:#2563EB">1,300 pts</span>
            <span class="fv-name">Penang</span>
          </div>
          <div class="fv-tile">
            <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=240&q=80" alt="Bali" loading="lazy" />
            <span class="fv-pin" style="background:#D97706">4,800 pts</span>
            <span class="fv-name">Bali</span>
          </div>
          <div class="fv-tile">
            <img src="https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=240&q=80" alt="Seoul" loading="lazy" />
            <span class="fv-pin" style="background:#063F33">10,500 pts</span>
            <span class="fv-name">Seoul</span>
          </div>
        </div>

        <div class="rev-card-bottom">
          <h2 class="rev-card-title">Use your ${ptsFormatted} pts · Plan ahead</h2>
          <p class="rev-card-sub">Fixed-rate flights from 0 pts · Book 60+ days ahead</p>
        </div>
      </article>
    `;
  }

  function renderMoveHotels() {
    if (!els.moveHomeHotelsContainer) return;
    els.moveHomeHotelsContainer.innerHTML = MOVE_HOTELS.map(
      (h) => `
      <button type="button" class="rev-feat-card move-hotel-card" data-move-book-hotel="${esc(h.id)}">
        <div class="rev-feat-visual">
          <img src="${esc(h.photo)}" alt="${esc(h.name)}" loading="lazy" />
          <span class="move-hotel-rating">★ ${esc(h.rating)}</span>
          <span class="move-hotel-pts-tag">+Bonus pts</span>
        </div>
        <div class="move-hotel-body">
          <div class="move-hotel-name">${esc(h.name)}</div>
          <div class="move-hotel-area">${esc(h.area)}</div>
          <div class="move-hotel-price-row">
            <span class="move-hotel-price">RM ${fmt(h.priceMyr)}</span>
            <span class="move-hotel-night">/ night</span>
          </div>
        </div>
      </button>
    `
    ).join('');
  }

  /* ==========================================================================
     MOVETIX LIVE EVENTS & REORGANIZED 10-ICON MOVE ECOSYSTEM DATA
     ========================================================================== */
  function moveServiceSvg(key, sz = 20) {
    const base = `width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
    if (key === 'dutyfree') {
      // Boutique travel tote + sculpted perfume flacon with amber-gold atomizer cap & jewel
      return `<svg ${base}>
        <path d="M4.5 8.5h10l.8 11H3.7l.8-11Z" fill="currentColor" fill-opacity="0.14"/>
        <path d="M13.5 8.5H4.5l-.8 11h7.8"/>
        <path d="M7 8.5V6.8a2.5 2.5 0 0 1 5 0v1.7"/>
        <rect x="13" y="11.5" width="7" height="8.5" rx="2" fill="#FFFFFF" stroke="currentColor"/>
        <rect x="15" y="8.5" width="3" height="2.6" rx="0.6" fill="var(--svc-accent, #F59E0B)" stroke="none"/>
        <path d="M16.5 7v1.5M18.2 9.6h1.8"/>
        <circle cx="16.5" cy="15.8" r="1.25" fill="var(--svc-accent, #F59E0B)" stroke="none"/>
      </svg>`;
    }
    if (key === 'insurance') {
      // Sculpted travel umbrella canopy + sky-accented finial
      return `<svg ${base}>
        <path d="M3 12a9 9 0 0 1 18 0Z" fill="currentColor" fill-opacity="0.15"/>
        <path d="M3 12a9 9 0 0 1 18 0c-1.8-.9-3.9-.9-6 0-2.1-.9-3.9-.9-6 0-2.1-.9-4.2-.9-6 0Z"/>
        <path d="M12 3v1.2"/>
        <path d="M12 12v6.2a2.3 2.3 0 0 1-4.6 0v-.7"/>
        <circle cx="12" cy="3" r="1.2" fill="var(--svc-accent, #0EA5E9)" stroke="none"/>
      </svg>`;
    }
    if (key === 'esim') {
      // Chamfered eSIM module with solid chip core + live emerald 5G signal arcs
      return `<svg ${base}>
        <path d="M5.5 4.5h7.2L16.5 8.3V19a1.8 1.8 0 0 1-1.8 1.8H5.5A1.8 1.8 0 0 1 3.7 19V6.3a1.8 1.8 0 0 1 1.8-1.8Z" fill="currentColor" fill-opacity="0.14"/>
        <rect x="6.8" y="11.2" width="6.6" height="6.2" rx="1.3" fill="currentColor" stroke="none"/>
        <path d="M10.1 11.2v6.2M6.8 14.3h6.6" stroke="#FFFFFF" stroke-width="1.3"/>
        <path d="M17.2 4.8a3.8 3.8 0 0 1 2.8 2.8" stroke="var(--svc-accent, #10B981)" stroke-width="1.95"/>
        <path d="M17.6 2.2a6.6 6.6 0 0 1 4.8 4.8" stroke="var(--svc-accent, #10B981)" stroke-width="1.75"/>
      </svg>`;
    }
    if (key === 'attraction') {
      // Sculpted hot-air balloon with golden center panel & gondola basket
      return `<svg ${base}>
        <path d="M12 2.8c-4.2 0-7.2 3-7.2 6.8 0 3.3 2.7 6.1 4.6 8.1h5.2c1.9-2 4.6-4.8 4.6-8.1 0-3.8-3-6.8-7.2-6.8Z" fill="currentColor" fill-opacity="0.15"/>
        <path d="M12 2.8c-2 0-3.5 3-3.5 6.8 0 3.1 1.2 5.9 2.2 8.1h2.6c1-2.2 2.2-5 2.2-8.1 0-3.8-1.5-6.8-3.5-6.8Z" fill="var(--svc-accent, #F59E0B)" fill-opacity="0.28"/>
        <rect x="9.6" y="19.5" width="4.8" height="2.4" rx="0.8" fill="var(--svc-accent, #F59E0B)" stroke="none"/>
        <path d="M10.2 17.7v1.8M13.8 17.7v1.8"/>
      </svg>`;
    }
    if (key === 'aseanpass') {
      // Passport booklet + solid soaring jet + AirAsia crimson route pin
      return `<svg ${base}>
        <rect x="4.5" y="3" width="13.5" height="18" rx="2.3" fill="currentColor" fill-opacity="0.15"/>
        <path d="M8 17.5h6.5"/>
        <g transform="translate(8.4, 4.6) scale(0.54)">
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z" fill="currentColor" stroke="none"/>
        </g>
        <circle cx="18.6" cy="6.4" r="2.2" fill="var(--svc-accent, #E81932)" stroke="#FFFFFF" stroke-width="1.2"/>
      </svg>`;
    }
    if (key === 'movetix') {
      // Twin layered perforated concert tickets + electric green stage play mark
      return `<svg ${base}>
        <path d="M4.2 7.2 17.8 4.4a1.6 1.6 0 0 1 1.9 1.2l.5 2.4" opacity="0.48"/>
        <path d="M2.5 10.2a2.2 2.2 0 0 1 0 4.4v2.1a1.7 1.7 0 0 0 1.7 1.7h15.6a1.7 1.7 0 0 0 1.7-1.7v-2.1a2.2 2.2 0 0 1 0-4.4V8.3a1.7 1.7 0 0 0-1.7-1.7H4.2a1.7 1.7 0 0 0-1.7 1.7v1.9Z" fill="currentColor" fill-opacity="0.15"/>
        <path d="M15.2 6.8v2M15.2 11.6v1.6M15.2 16.2v2"/>
        <path d="m8.2 10.2 4.3 2.3-4.3 2.3v-4.6Z" fill="var(--svc-accent, #00B84C)" stroke="none"/>
      </svg>`;
    }
    if (key === 'ikhlas') {
      // Smooth sculpted crescent moon + warm gold 4-point star jewel
      return `<svg ${base}>
        <path d="M15.8 18.4A7.6 7.6 0 0 1 9.6 4.2a6.5 6.5 0 1 0 9.6 9.6 7.5 7.5 0 0 1-3.4 4.6Z" fill="currentColor" fill-opacity="0.16"/>
        <path d="m16.8 4.2.95 2.15 2.15.95-2.15.95-.95 2.15-.95-2.15-2.15-.95 2.15-.95.95-2.15Z" fill="var(--svc-accent, #D97706)" stroke="none"/>
      </svg>`;
    }
    if (key === 'exchange') {
      // Teal bank coin orbiting into solid AirAsia Red Points hexagon
      return `<svg ${base}>
        <circle cx="8.5" cy="9" r="4.6" fill="currentColor" fill-opacity="0.16"/>
        <path d="M15.6 10.2 20 12.7v5L15.6 20.2l-4.4-2.5v-5l4.4-2.5Z" fill="var(--svc-accent, #E81932)" stroke="#FFFFFF" stroke-width="1.3"/>
        <path d="M14.5 4.2h4.3v4.3" stroke="currentColor" stroke-width="1.8"/>
        <path d="M18.6 4.4 14.8 8.2" stroke="currentColor" stroke-width="1.8"/>
        <path d="M9.2 19.5H5v-4.2" opacity="0.6"/>
      </svg>`;
    }
    if (key === 'deals') {
      // Angled die-cut crimson voucher tag with amber % dot
      return `<svg ${base}>
        <path d="M12.4 3.5H5.3A1.8 1.8 0 0 0 3.5 5.3v7.1a1.8 1.8 0 0 0 .53 1.27l7.4 7.4a1.8 1.8 0 0 0 2.54 0l6.96-6.96a1.8 1.8 0 0 0 0-2.54l-7.4-7.4A1.8 1.8 0 0 0 12.4 3.5Z" fill="currentColor" fill-opacity="0.15"/>
        <circle cx="7.6" cy="7.6" r="1.25" fill="currentColor" stroke="none"/>
        <path d="m10.5 15.2 4.7-4.7"/>
        <circle cx="11" cy="11.2" r="1.25" fill="var(--svc-accent, #F59E0B)" stroke="none"/>
        <circle cx="14.7" cy="14.7" r="1.15" fill="currentColor" stroke="none"/>
      </svg>`;
    }
    if (key === 'gifts') {
      // Sleek violet e-Gift Card with sculpted rose satin ribbon knot
      return `<svg ${base}>
        <rect x="3" y="6.5" width="18" height="12.5" rx="2.4" fill="currentColor" fill-opacity="0.15"/>
        <path d="M3 11.8h18M9.5 6.5V19"/>
        <path d="M9.5 6.5c-1.8-2.6-4.4-2.3-4.4-.5 0 1.4 2.4 1.6 4.4.5Zm0 0c1.8-2.6 4.4-2.3 4.4-.5 0 1.4-2.4 1.6-4.4.5Z" fill="var(--svc-accent, #EC4899)" fill-opacity="0.22"/>
        <circle cx="9.5" cy="11.8" r="1.75" fill="var(--svc-accent, #EC4899)" stroke="none"/>
      </svg>`;
    }
    return `<svg ${base}><circle cx="12" cy="12" r="8"/></svg>`;
  }

  // All 10 Ecosystem Services — Color-Coded Circular Kit (Top-Lit Porcelain Circles + Duo-Tone Icons)
  const MOVE_ECOSYSTEM_SERVICES = [
    {
      key: 'dutyfree',
      label: 'Duty-free',
      caption: 'Tax-free',
      badge: '-25%',
      title: 'Travel Duty-Free',
      sub: 'Pre-book tax-free · Seat or airport pickup',
      pill: '-25% pre-book',
      group: 'trip',
      ink: '#4338CA',
      accent: '#F59E0B',
      wash: '#EEF2FF',
      ring: 'rgba(67, 56, 202, 0.20)',
    },
    {
      key: 'insurance',
      label: 'Insurance',
      caption: 'Trip cover',
      badge: '',
      title: 'Travel Protection',
      sub: 'Delay lounge access, medical & baggage cover',
      pill: 'From RM 24',
      group: 'trip',
      ink: '#2563EB',
      accent: '#0EA5E9',
      wash: '#EFF6FF',
      ring: 'rgba(37, 99, 235, 0.20)',
    },
    {
      key: 'esim',
      label: 'eSIM',
      caption: '5G data',
      badge: '5G',
      title: '5G Travel eSIM',
      sub: 'Instant QR roaming across 10+ Asian countries',
      pill: 'From RM 18',
      group: 'trip',
      ink: '#0891B2',
      accent: '#10B981',
      wash: '#ECFEFF',
      ring: 'rgba(8, 145, 178, 0.22)',
    },
    {
      key: 'attraction',
      label: 'Attractions',
      caption: 'City passes',
      badge: '',
      title: 'Attractions & Parks',
      sub: 'Fast-track theme parks, city passes & day tours',
      pill: '+Bonus pts',
      group: 'experiences',
      ink: '#EA580C',
      accent: '#F59E0B',
      wash: '#FFF7ED',
      ring: 'rgba(234, 88, 12, 0.20)',
    },
    {
      key: 'aseanpass',
      label: 'ASEAN Pass',
      caption: 'RM 0 base',
      badge: '',
      title: 'ASEAN Explorer Pass',
      sub: 'Fly across 10 ASEAN nations on a fixed annual pass',
      pill: 'RM 0 base fare',
      group: 'experiences',
      ink: '#B45309',
      accent: '#E81932',
      wash: '#FFFBEB',
      ring: 'rgba(180, 83, 9, 0.22)',
    },
    {
      key: 'movetix',
      label: 'MOVETIX',
      caption: 'Live shows',
      badge: '-20%',
      title: 'MOVETIX Events',
      sub: 'Concerts, festivals & Event + Flight bundles',
      pill: 'Bundle -20%',
      group: 'experiences',
      ink: '#065F46',
      accent: '#00B84C',
      wash: '#ECFDF5',
      ring: 'rgba(5, 150, 105, 0.22)',
    },
    {
      key: 'ikhlas',
      label: 'Ikhlas',
      caption: 'Umrah',
      badge: '',
      title: 'Ikhlas Muslim Travel',
      sub: 'Umrah packages, halal tours & digital lifestyle',
      pill: '12D10N Umrah',
      group: 'experiences',
      ink: '#047857',
      accent: '#D97706',
      wash: '#ECFDF5',
      ring: 'rgba(4, 120, 87, 0.22)',
    },
    {
      key: 'exchange',
      label: 'Xchange',
      caption: 'Bank codes',
      badge: '',
      title: 'Points Xchange',
      sub: 'Redeem bank points codes, gift cards & partner pts',
      pill: 'Bank & codes',
      group: 'rewards',
      ink: '#0D9488',
      accent: '#E81932',
      wash: '#F0FDFA',
      ring: 'rgba(13, 148, 136, 0.22)',
    },
    {
      key: 'deals',
      label: 'Deals',
      caption: 'Up to -50%',
      badge: '',
      title: 'Lifestyle Deals',
      sub: 'Up to 50% off dining, wellness & retail vouchers',
      pill: 'Up to -50%',
      group: 'rewards',
      ink: '#E11D48',
      accent: '#F59E0B',
      wash: '#FFF1F2',
      ring: 'rgba(225, 29, 72, 0.20)',
    },
    {
      key: 'gifts',
      label: 'Gifts',
      caption: 'e-Vouchers',
      badge: '',
      title: 'MOVE e-Gift Cards',
      sub: 'Send flights, stays & event credit instantly',
      pill: 'RM 50–500',
      group: 'rewards',
      ink: '#7C3AED',
      accent: '#EC4899',
      wash: '#F5F3FF',
      ring: 'rgba(124, 58, 237, 0.20)',
    },
  ];

  function moveSvcStyleAttr(svc) {
    if (!svc || !svc.ink) return '';
    return `--svc-ink:${svc.ink};--svc-accent:${svc.accent};--svc-wash:${svc.wash};--svc-ring:${svc.ring};`;
  }

  function moveSvcStyleByKey(key) {
    const found = MOVE_ECOSYSTEM_SERVICES.find((s) => s.key === key);
    return moveSvcStyleAttr(found);
  }

  const MOVE_TIX_EVENTS = [
    {
      id: 'tix-dwp',
      title: 'DWP 2026 Jakarta [Event + Flight]',
      shortTitle: 'DWP 2026 Jakarta',
      organizer: 'Ismaya Live',
      city: 'Jakarta',
      country: 'Indonesia',
      dates: '11 Dec – 13 Dec',
      cat: 'music',
      hasBundle: true,
      ribbon: 'Travel Bundle · -20%',
      ribbonTone: 'bundle',
      ticketMyr: 690,
      bundleMyr: 1350,
      fromMyr: 1350,
      photo: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=560&q=80',
      desc: 'Afrojack, Alok, Axwell, Sebastian Ingrosso & R3HAB · 3-Day GA Pass + Return AirAsia flights.',
    },
    {
      id: 'tix-unkonscious',
      title: 'UnKonscious Beach Festival 2027',
      shortTitle: 'UnKonscious Festival 2027',
      organizer: 'UnKonscious',
      city: 'Pattaya',
      country: 'Thailand',
      dates: '29 Jan – 31 Jan',
      cat: 'music',
      hasBundle: true,
      ribbon: "Today's Pick",
      ribbonTone: 'forest',
      ticketMyr: 347,
      bundleMyr: 790,
      fromMyr: 347,
      photo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=560&q=80',
      desc: '10th Year Anniversary Beach Trance Festival in Pattaya · Ticket only or Flight Bundle.',
    },
    {
      id: 'tix-hyper',
      title: 'Hyper Freedom Festival 2026',
      shortTitle: 'Hyper Freedom Festival',
      organizer: 'Hyper Freedom',
      city: 'Kuching',
      country: 'Malaysia',
      dates: '05 Dec – 06 Dec',
      cat: 'music',
      hasBundle: true,
      ribbon: 'Music · Showtek',
      ribbonTone: 'teal',
      ticketMyr: 266,
      bundleMyr: 520,
      fromMyr: 266,
      photo: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=560&q=80',
      desc: 'Headlined by Showtek at Kuching Waterfront Esplanade · 2-Day Arena Pass.',
    },
    {
      id: 'tix-rugby',
      title: 'KL Tigers International Rugby [Ticket + Flight]',
      shortTitle: 'KL Tigers Rugby 2027',
      organizer: 'KL Tigers RFC',
      city: 'Kuala Lumpur',
      country: 'Malaysia',
      dates: '16 Jan – 17 Jan',
      cat: 'sports',
      hasBundle: true,
      ribbon: 'Ticket + Flight',
      ribbonTone: 'bundle',
      ticketMyr: 85,
      bundleMyr: 480,
      fromMyr: 480,
      photo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=560&q=80',
      desc: 'Junior International Rugby Tournament at Bukit Kiara + Return Flight Bundle.',
    },
    {
      id: 'tix-winefair',
      title: 'Bangcork Wine Fair x theCOMMONS',
      shortTitle: 'Bangcork Wine Fair',
      organizer: 'theCOMMONS',
      city: 'Bangkok',
      country: 'Thailand',
      dates: '04 Dec – 06 Dec',
      cat: 'lifestyle',
      hasBundle: false,
      ribbon: 'Lifestyle',
      ribbonTone: 'rose',
      ticketMyr: 101,
      bundleMyr: 0,
      fromMyr: 101,
      photo: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=560&q=80',
      desc: 'Natural wine tasting, vinyl DJs & artisan bites at theCOMMONS Thonglor.',
    },
    {
      id: 'tix-pilates',
      title: 'OFTG Pick Your Pilates',
      shortTitle: 'Pick Your Pilates',
      organizer: 'One For The Girls',
      city: 'Bangkok',
      country: 'Thailand',
      dates: '06 Dec',
      cat: 'sports',
      hasBundle: false,
      ribbon: 'Sports & Fitness',
      ribbonTone: 'forest',
      ticketMyr: 121,
      bundleMyr: 0,
      fromMyr: 121,
      photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=560&q=80',
      desc: 'Morning Reformer or Mat Pilates flow at Phrom Phong + wellness social.',
    },
    {
      id: 'tix-limpbizkit',
      title: 'Limp Bizkit Live in Malaysia',
      shortTitle: 'Limp Bizkit KL',
      organizer: 'Hitman Solutions',
      city: 'Kuala Lumpur',
      country: 'Malaysia',
      dates: '09 Dec',
      cat: 'music',
      hasBundle: false,
      ribbon: 'Only on MOVETIX',
      ribbonTone: 'forest',
      ticketMyr: 398,
      bundleMyr: 0,
      fromMyr: 398,
      photo: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=560&q=80',
      desc: 'One-night live arena concert in Kuala Lumpur · Instant mobile QR entry.',
    },
    {
      id: 'tix-womens',
      title: "December's Women's Circle",
      shortTitle: "December Women's Circle",
      organizer: "Women's Circle",
      city: 'Kuala Lumpur',
      country: 'Malaysia',
      dates: '03 Dec',
      cat: 'lifestyle',
      hasBundle: false,
      ribbon: 'Wellness',
      ribbonTone: 'teal',
      ticketMyr: 92,
      bundleMyr: 0,
      fromMyr: 92,
      photo: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=560&q=80',
      desc: 'Guided mindfulness circle, sound bath & community connection session.',
    },
    {
      id: 'tix-vinpalace',
      title: 'Đất Nước Thiên Hùng Ca',
      shortTitle: 'Đất Nước Thiên Hùng Ca',
      organizer: 'VINPALACE',
      city: 'Hanoi',
      country: 'Vietnam',
      dates: '11 Jul – 31 Aug',
      cat: 'music',
      hasBundle: false,
      ribbon: 'Cultural Stage',
      ribbonTone: 'amber',
      ticketMyr: 33,
      bundleMyr: 0,
      fromMyr: 33,
      photo: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=560&q=80',
      desc: 'Epic open-air water & light theatrical spectacle at Ocean City.',
    },
  ];

  function renderMoveHomeMovetix() {
    if (!els.moveHomeMovetixCats || !els.moveHomeMovetixContainer) return;
    const activeCat = state.moveHomeTixCat || 'all';
    const cats = [
      { key: 'all', label: 'Hot Right Now' },
      { key: 'bundles', label: 'Event + Flight' },
      { key: 'music', label: 'Music' },
      { key: 'lifestyle', label: 'Lifestyle' },
      { key: 'sports', label: 'Sports' },
    ];

    els.moveHomeMovetixCats.innerHTML = cats
      .map(
        (c) => `
      <button type="button" class="mtix-cat-pill ${activeCat === c.key ? 'active' : ''}" data-home-tix-cat="${esc(c.key)}">
        ${esc(c.label)}
      </button>
    `
      )
      .join('');

    const items = MOVE_TIX_EVENTS.filter((ev) => {
      if (activeCat === 'bundles') return ev.hasBundle;
      if (activeCat === 'all') return true;
      return ev.cat === activeCat;
    }).slice(0, 6);

    els.moveHomeMovetixContainer.innerHTML = items
      .map(
        (ev) => `
      <button type="button" class="mtix-poster-card" data-open-movetix-event="${esc(ev.id)}">
        <div class="mtix-poster-media">
          <img src="${esc(ev.photo)}" alt="${esc(ev.shortTitle)}" loading="lazy" />
          <span class="mtix-poster-ribbon tone-${esc(ev.ribbonTone)}">${esc(ev.ribbon)}</span>
          <span class="mtix-poster-date">${esc(ev.dates)} · ${esc(ev.city)}</span>
        </div>
        <div class="mtix-poster-body">
          <span class="mtix-org-chip">${esc(ev.organizer)}</span>
          <div class="mtix-poster-title">${esc(ev.title)}</div>
          <div class="mtix-poster-price-row">
            <span class="mtix-from-lbl">From</span>
            <strong class="mtix-from-val">RM ${fmt(ev.fromMyr)}</strong>
          </div>
        </div>
      </button>
    `
      )
      .join('');
  }

  function renderMoveHomeMoreDock() {
    if (!els.moveHomeMoreDockMount) return;
    const f = state.moveMoreDockFilter || 'all';
    const tabs = [
      { key: 'all', label: 'All', dot: '' },
      { key: 'trip', label: 'Trip add-ons', dot: '#2563EB' },
      { key: 'experiences', label: 'Events & passes', dot: '#059669' },
      { key: 'rewards', label: 'Partner offers', dot: '#E11D48' },
    ];

    const tabsHtml = `
      <div class="mtix-home-cats" style="margin-bottom:10px;">
        ${tabs
          .map(
            (t) => `
          <button type="button" class="mtix-cat-pill ${f === t.key ? 'active' : ''}" data-home-more-filter="${esc(t.key)}">
            ${t.dot ? `<span class="mtix-cat-dot" style="background:${t.dot};"></span>` : ''}
            <span>${esc(t.label)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    if (f === 'all') {
      // Cohesive 5x2 Color-Coded Circular Action Grid
      els.moveHomeMoreDockMount.innerHTML = `
        ${tabsHtml}
        <div class="move-ten-grid">
          ${MOVE_ECOSYSTEM_SERVICES.map(
            (svc) => `
            <button type="button" class="move-ten-tile" data-open-move-service="${esc(svc.key)}">
              <span class="move-svc-circle" style="${moveSvcStyleAttr(svc)}">
                ${moveServiceSvg(svc.key, 21)}
                ${svc.badge ? `<span class="move-svc-micro-tag">${esc(svc.badge)}</span>` : ''}
              </span>
              <span class="move-ten-copy">
                <span class="move-ten-label">${esc(svc.label)}</span>
                <span class="move-ten-caption">${esc(svc.caption)}</span>
              </span>
            </button>
          `
          ).join('')}
        </div>
      `;
      return;
    }

    const subset = MOVE_ECOSYSTEM_SERVICES.filter((s) => s.group === f);
    els.moveHomeMoreDockMount.innerHTML = `
      ${tabsHtml}
      <div class="move-more-filtered-list">
        ${subset
          .map(
            (svc) => `
          <button type="button" class="move-eco-row" style="${moveSvcStyleAttr(svc)}" data-open-move-service="${esc(svc.key)}">
            <span class="move-svc-circle is-sm">
              ${moveServiceSvg(svc.key, 19)}
            </span>
            <span class="move-eco-copy">
              <strong class="move-eco-title">${esc(svc.title)}</strong>
              <span class="move-eco-sub">${esc(svc.sub)}</span>
            </span>
            <span class="move-eco-pill">${esc(svc.pill)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  function getWatchedRouteMetrics(item) {
    const dest = MOVE_DESTS.find((d) => d.code === item.code) || MOVE_DESTS[0];
    const nowMyr = dest.baseFareMyr;
    const prevMyr = item.prevMyr || Math.round(nowMyr * 1.24);
    const targetMyr = item.targetMyr || Math.round(nowMyr * 0.95);
    const isDropped = nowMyr <= targetMyr;
    const dropDeltaMyr = Math.max(10, prevMyr - nowMyr);
    return {
      dest,
      code: dest.code,
      city: dest.city,
      country: dest.country,
      nowMyr,
      prevMyr,
      targetMyr,
      isDropped,
      dropDeltaMyr,
    };
  }

  function renderMoveDrops() {
    if (!els.moveDropsTrioGrid) return;
    const origin = getMoveOriginObj();
    const originTxtEl = document.getElementById('moveWatchOriginText');
    const titleEl = document.getElementById('moveWatchCardTitle');
    const subEl = document.getElementById('moveWatchCardSub');

    if (originTxtEl) {
      originTxtEl.textContent = `Price watch · ${origin.city}`;
    }

    const validWatched = (state.moveWatchedRoutes || [])
      .filter((w) => w && w.code !== origin.code && MOVE_DESTS.some((d) => d.code === w.code))
      .slice(0, 3);

    const metricsList = validWatched.map((w) => getWatchedRouteMetrics(w));
    const dropCount = metricsList.filter((m) => m.isDropped).length;

    if (titleEl && subEl) {
      if (metricsList.length === 0) {
        titleEl.textContent = 'Monitor flight price drops';
        subEl.textContent = 'Pick up to 3 destinations to get alerted when fares drop';
      } else if (dropCount > 0) {
        titleEl.textContent =
          dropCount === 1 ? '1 watched fare dropped' : `${dropCount} watched fares dropped`;
        subEl.textContent = 'Tap a dropped route to book now, or edit your monitored cities';
      } else {
        titleEl.textContent = `Monitoring ${metricsList.length} chosen ${
          metricsList.length === 1 ? 'destination' : 'destinations'
        }`;
        subEl.textContent = 'Tracking live fares — we’ll flag as soon as prices hit your target';
      }
    }

    const slotsHtml = [];
    metricsList.forEach((m) => {
      slotsHtml.push(`
        <button type="button" class="move-route-fare-tile ${m.isDropped ? 'is-dropped' : 'is-watching'}" data-move-drop-dest="${esc(m.code)}">
          <div class="mrft-top">
            <span class="mrft-codes">${esc(origin.code)} <em>→</em> ${esc(m.code)}</span>
            <span class="mrft-tag ${m.isDropped ? 'is-hot' : 'is-watch'}">
              ${m.isDropped ? `↓ RM ${fmt(m.dropDeltaMyr)}` : 'Watching'}
            </span>
          </div>
          <div class="mrft-mid">
            <strong class="mrft-city">${esc(m.city)}</strong>
            <span class="mrft-dur">
              ${
                m.isDropped
                  ? `<s>RM ${fmt(m.prevMyr)}</s> · Alert hit`
                  : `Alert ≤ RM ${fmt(m.targetMyr)}`
              }
            </span>
          </div>
          <div class="mrft-foot">
            <span class="mrft-from">${m.isDropped ? 'Now' : 'Current'}</span>
            <strong class="mrft-price">RM ${fmt(m.nowMyr)}</strong>
          </div>
        </button>
      `);
    });

    while (slotsHtml.length < 3) {
      slotsHtml.push(`
        <button type="button" class="move-watch-empty-tile" data-open-price-watch="1">
          <span class="mwet-plus">+</span>
          <strong class="mwet-title">Track city</strong>
          <span class="mwet-sub">Set price alert</span>
        </button>
      `);
    }

    els.moveDropsTrioGrid.innerHTML = slotsHtml.join('');
  }

  function openMovePriceWatchSheet() {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'move-price-watch';
    state.moveWatchSearchQuery = '';
    els.moveSubSheetOverlay.hidden = false;
    renderMovePriceWatchSheet();
  }

  function renderMovePriceWatchSheet() {
    if (
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount
    ) {
      return;
    }
    const origin = getMoveOriginObj();
    const watched = (state.moveWatchedRoutes || []).filter(
      (w) => w && w.code !== origin.code && MOVE_DESTS.some((d) => d.code === w.code)
    );
    const watchedCodes = watched.map((w) => w.code);
    const q = String(state.moveWatchSearchQuery || '').trim().toLowerCase();

    const availableDests = MOVE_DESTS.filter((d) => {
      if (d.code === origin.code || watchedCodes.includes(d.code)) return false;
      if (!q) return true;
      return (
        d.city.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q)
      );
    });

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Price drop alerts · From ${esc(origin.code)}</strong>
        <span style="width:34px;"></span>
      </div>
    `;

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="mpw-sheet-body">
        <div class="mpw-sec-head">
          <span>Monitored destinations (${watched.length}/3)</span>
          <span>Alert threshold</span>
        </div>

        ${
          watched.length === 0
            ? `<div class="mpw-empty-note">No destinations monitored yet — choose up to 3 cities below to track price drops.</div>`
            : `
              <div class="mpw-watched-list">
                ${watched
                  .map((w) => {
                    const m = getWatchedRouteMetrics(w);
                    return `
                      <div class="mpw-watched-row ${m.isDropped ? 'is-dropped' : ''}">
                        <div class="mpw-wr-left">
                          <div class="mpw-wr-title">
                            <strong>${esc(m.city)}</strong>
                            <span class="mpw-code-tag">${esc(origin.code)} → ${esc(m.code)}</span>
                          </div>
                          <span class="mpw-wr-status ${m.isDropped ? 'is-hit' : ''}">
                            ${
                              m.isDropped
                                ? `↓ Dropped to RM ${fmt(m.nowMyr)} (was RM ${fmt(m.prevMyr)})`
                                : `Current from RM ${fmt(m.nowMyr)} · Monitoring`
                            }
                          </span>
                        </div>

                        <div class="mpw-wr-controls">
                          <div class="mpw-target-stepper">
                            <button type="button" class="mpw-step-btn" data-mpw-step="${esc(m.code)}|-10" aria-label="Lower target">−</button>
                            <span class="mpw-target-val">≤ RM ${fmt(m.targetMyr)}</span>
                            <button type="button" class="mpw-step-btn" data-mpw-step="${esc(m.code)}|10" aria-label="Raise target">+</button>
                          </div>
                          <button type="button" class="mpw-remove-btn" data-mpw-remove="${esc(m.code)}" aria-label="Stop monitoring ${esc(m.city)}">×</button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
        }

        <div class="mpw-sec-head" style="margin-top:14px;">
          <span>Choose destination to monitor</span>
          <span>${watched.length >= 3 ? 'Replaces slot 3' : `${3 - watched.length} open`}</span>
        </div>

        <div class="mpw-search-wrap">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            type="text"
            id="mpwSearchInput"
            placeholder="Search city or airport code..."
            value="${esc(state.moveWatchSearchQuery || '')}"
          />
        </div>

        <div class="mpw-dest-list">
          ${availableDests
            .map(
              (d) => `
              <button type="button" class="mpw-dest-row" data-mpw-add="${esc(d.code)}">
                <span class="mpw-dest-info">
                  <strong>${esc(d.city)} <em>(${esc(d.code)})</em></strong>
                  <span>${esc(d.country)} · Current from RM ${fmt(d.baseFareMyr)}</span>
                </span>
                <span class="mpw-add-pill">+ Watch</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = `
      <div style="padding:10px 16px 16px;background:#FFFFFF;border-top:1px solid rgba(15,23,42,0.08);">
        <button type="button" class="move-search-cta" style="width:100%;height:42px;" data-msheet-close="1">
          Done
        </button>
      </div>
    `;
  }

  function renderMoveHome() {
    renderMoveSearchCard();
    renderMoveRewardsBridge();
    renderMoveHotels();
    renderMoveDrops();
    renderMoveHomeMovetix();
    renderMoveHomeMoreDock();
  }

  function buildMoveFlightList(origin, dest, dayOffset) {
    const durMins = dest.durMins || 60;
    const raw = [
      { fn: 'AK 6034', depH: 7, depM: 20, aircraft: 'Airbus A320neo', factor: 1.0, extraMins: 0 },
      { fn: 'AK 6038', depH: 8, depM: 15, aircraft: 'Airbus A320', factor: 1.0, extraMins: 0 },
      { fn: 'AK 6042', depH: 11, depM: 40, aircraft: 'Airbus A320neo', factor: 1.09, extraMins: 5 },
      { fn: 'AK 6048', depH: 15, depM: 50, aircraft: 'Airbus A321neo', factor: 1.16, extraMins: 0 },
      { fn: 'AK 6054', depH: 20, depM: 15, aircraft: 'Airbus A320', factor: 1.05, extraMins: 5 },
    ];
    const dayBump = dayOffset === 7 || dayOffset === 8 || dayOffset === 9 ? 0 : (dayOffset % 3) * 12;
    return raw.map((r, idx) => {
      const totalMins = r.depH * 60 + r.depM + durMins + r.extraMins;
      const arrH = Math.floor((totalMins / 60) % 24);
      const arrM = totalMins % 60;
      const pad = (n) => String(n).padStart(2, '0');
      const flightMins = durMins + r.extraMins;
      const durStr =
        flightMins < 60
          ? `${flightMins}m`
          : `${Math.floor(flightMins / 60)}h ${pad(flightMins % 60)}m`;
      return {
        idx,
        fn: r.fn,
        dep: `${pad(r.depH)}:${pad(r.depM)}`,
        arr: `${pad(arrH)}:${pad(arrM)}`,
        depSort: r.depH * 60 + r.depM,
        durMins: flightMins,
        durStr,
        aircraft: r.aircraft,
        co2Kg: dest.co2Kg || 38,
        factor: r.factor,
        dayBump,
      };
    });
  }

  function formatMovePrice(myrAmount, showPts) {
    if (showPts) {
      return `${fmt(Math.round(myrAmount * 100))} pts`;
    }
    return `RM ${fmt(Math.round(myrAmount))}`;
  }

  function openMoveFlightResults() {
    state.currentDetailView = 'move-flight-results';
    const origin = getMoveOriginObj();
    const dest = getMoveDestObj() || MOVE_DESTS.find((d) => d.code !== origin.code) || MOVE_DESTS[0];
    state.moveDestCode = dest.code;
    recordMoveDestHistory(dest.code);
    renderMoveSearchCard();

    const gCounts = getMoveGuestCounts();
    const paxCount = gCounts.seated;
    const isRound = state.moveTripType === 'return';
    const legMult = isRound ? 2 : 1;
    const promoMult = state.movePromoOpen ? 0.92 : 1;
    const showPts = state.moveDisplayUnit === 'pts';
    const bScale = dest.bundleScale || 1;
    const liteDeltaPerGuest = Math.round(MOVE_BUNDLES_DATA.lite.addOnBaseMyr * bScale) * legMult;

    const rawFlights = buildMoveFlightList(origin, dest, state.moveDateOffset);
    const sorted = [...rawFlights].sort((a, b) => {
      if (state.moveSortMode === 'fastest') return a.durMins - b.durMins || a.depSort - b.depSort;
      if (state.moveSortMode === 'earliest') return a.depSort - b.depSort;
      return a.factor - b.factor || a.depSort - b.depSort;
    });

    if (
      typeof state.moveExpandedFlightIdx !== 'number' ||
      !sorted.some((f) => f.idx === state.moveExpandedFlightIdx)
    ) {
      state.moveExpandedFlightIdx = sorted[0].idx;
    }

    const minFactor = Math.min(...sorted.map((s) => s.factor));
    const calOffsets = [];
    const startOff = Math.max(1, state.moveDateOffset - 1);
    for (let i = 0; i < 6; i++) {
      calOffsets.push(startOff + i);
    }

    const originTerm = airportTerminalTag(origin.code);
    const destTerm = airportTerminalTag(dest.code);

    openDetail(
      `
        <div class="fl-page-wrap move-results-page">
          <!-- 1. Revolut-Vibe Route & Context Header Card -->
          <div class="fl-res-header-card move-res-head">
            <div class="fl-res-route-top">
              <div>
                <div class="fl-res-codes">
                  <span>${esc(origin.code)}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:#063F33;"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>
                  <span>${esc(dest.code)}</span>
                  ${isRound ? '<span class="fl-leg-step-pill">Round trip</span>' : ''}
                </div>
                <div class="fl-res-sub">
                  ${esc(origin.city)} to ${esc(dest.city)} ·
                  <button type="button" class="move-res-date-link" data-open-move-cal="flights-start">
                    ${
                      isRound
                        ? `${esc(formatOffsetShort(state.moveDateOffset))} – ${esc(formatOffsetShort(Math.max(state.moveDateOffset, state.moveReturnOffset)))}`
                        : esc(formatOffsetWithWeekday(state.moveDateOffset))
                    }
                  </button>
                  · <button type="button" class="move-res-date-link" data-open-guests-sheet="flights">${esc(formatMoveGuestsSummary('flights'))}</button>
                </div>
              </div>
              <div style="display:inline-flex;align-items:center;gap:6px;flex-shrink:0;">
                ${
                  (() => {
                    const isWatched = (state.moveWatchedRoutes || []).some((w) => w.code === dest.code);
                    return `
                      <button
                        type="button"
                        class="move-watch-toggle-pill ${isWatched ? 'is-on' : ''}"
                        data-toggle-flight-watch="${esc(dest.code)}"
                        title="Monitor price drops for ${esc(dest.city)}"
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                        <span>${isWatched ? 'Watching' : 'Track'}</span>
                      </button>
                    `;
                  })()
                }
                <button type="button" class="move-edit-search-pill" data-move-edit-search="1">Edit</button>
              </div>
            </div>
          </div>

          <!-- 2. Clean Currency (RM) vs Points Segmented Toggle -->
          <div class="rev-pill-tabs move-unit-tabs" role="tablist" aria-label="Display fares in currency or points">
            <button type="button" class="rev-pill-tab ${!showPts ? 'active' : ''}" data-move-price-unit="myr">Currency (RM)</button>
            <button type="button" class="rev-pill-tab ${showPts ? 'active' : ''}" data-move-price-unit="pts">Points (${fmt(state.points)} pts)</button>
          </div>

          <!-- 3. 6-Day Rounded Low-Fare Calendar Ribbon + Full Calendar Trigger -->
          <div class="move-cal-ribbon-row">
            <div class="fl-cal-strip move-cal-strip" role="tablist" aria-label="Select travel date">
              ${calOffsets
                .map((off) => {
                  const dayList = buildMoveFlightList(origin, dest, off);
                  const dayBase = Math.round(dest.baseFareMyr * promoMult) * legMult + dayList[0].dayBump;
                  const dayPerGuest = dayBase + dest.taxesMyr * legMult;
                  return `
                    <button
                      type="button"
                      class="fl-cal-tab ${off === state.moveDateOffset ? 'active' : ''}"
                      data-move-res-offset="${off}"
                    >
                      <span class="fl-cal-date">${esc(formatWeekdayShort(off))}, ${esc(formatOffsetShort(off))}</span>
                      <strong class="fl-cal-price">${esc(formatMovePrice(dayPerGuest, showPts))}</strong>
                    </button>
                  `;
                })
                .join('')}
            </div>
            <button type="button" class="move-cal-icon-btn" data-open-move-cal="flights-start" title="Open full calendar" aria-label="Open full calendar">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.4"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>
            </button>
          </div>

          <!-- 4. Departing Flights Count & Clean Sort Pills (Cheapest · Fastest · Earliest) -->
          <div class="fl-sort-bar">
            <span class="fl-count-text">${dest.flightsCount || 23} flights found</span>
            <div class="fl-sort-pills">
              <button type="button" class="fl-sort-pill ${state.moveSortMode === 'cheapest' ? 'active' : ''}" data-move-sort="cheapest">Cheapest</button>
              <button type="button" class="fl-sort-pill ${state.moveSortMode === 'fastest' ? 'active' : ''}" data-move-sort="fastest">Fastest</button>
              <button type="button" class="fl-sort-pill ${state.moveSortMode === 'earliest' ? 'active' : ''}" data-move-sort="earliest">Earliest</button>
            </div>
          </div>

          <!-- 5. Flight Cards with Inline Bundle Drawer (Basic + Value Pack Lite + Compare All) -->
          <div class="fl-flight-list">
            ${sorted
              .map((s) => {
                const basePerGuest = Math.round(dest.baseFareMyr * s.factor * promoMult) * legMult + s.dayBump;
                const taxesPerGuest = dest.taxesMyr * legMult;
                const basicPerGuest = basePerGuest + taxesPerGuest;
                const litePerGuest = basicPerGuest + liteDeltaPerGuest;
                const isLowest = s.factor === minFactor;
                const isExpanded = s.idx === state.moveExpandedFlightIdx;

                return `
                  <div class="fl-move-card move-flight-card ${isLowest ? 'is-lowest' : ''} ${isExpanded ? 'is-expanded' : ''}" data-move-expand-card="${s.idx}">
                    <div class="fl-carrier-row">
                      <div class="fl-carrier-left">
                        <span class="fl-aa-roundel">AK</span>
                        <span class="fl-fn-code">${esc(s.fn)}</span>
                        <span class="fl-aircraft-sep">·</span>
                        <span class="fl-aircraft-text">${s.co2Kg}kg CO₂</span>
                      </div>
                      <div class="fl-carrier-badges">
                        <span class="move-zero-fee-pill">1× Zero change fee</span>
                        ${isLowest ? '<span class="fl-lowest-tag">Lowest</span>' : ''}
                      </div>
                    </div>

                    ${flightArcTimelineHtml(
                      s.dep,
                      `${origin.code}${originTerm ? " " + originTerm : ""}`,
                      s.durStr,
                      s.arr,
                      `${dest.code}${destTerm ? " " + destTerm : ""}`,
                      "Direct",
                      true
                    )}

                    ${
                      isExpanded
                        ? `
                      <div class="move-inline-bundles">
                        <button
                          type="button"
                          class="move-quick-bundle-tile b-basic"
                          data-move-open-bundles="basic"
                          data-move-flight-idx="${s.idx}"
                        >
                          <span class="mqb-accent" style="background:#063F33;"></span>
                          <div class="mqb-main">
                            <div class="mqb-top">
                              <div>
                                <span class="mqb-name">Basic</span>
                                <span class="mqb-tag">No add-ons</span>
                              </div>
                              <div class="mqb-price-col">
                                <strong class="mqb-price">${esc(formatMovePrice(basicPerGuest, showPts))}</strong>
                                <span class="mqb-unit">/1 guest</span>
                              </div>
                            </div>
                            <div class="mqb-chips">
                              <span class="mqb-chip">7kg carry-on</span>
                              <span class="mqb-chip">1× Zero change fee</span>
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          class="move-quick-bundle-tile b-lite"
                          data-move-open-bundles="lite"
                          data-move-flight-idx="${s.idx}"
                        >
                          <span class="mqb-accent" style="background:#14B8C4;"></span>
                          <div class="mqb-main">
                            <div class="mqb-top">
                              <div>
                                <span class="mqb-name">Value Pack Lite</span>
                                <span class="mqb-tag is-teal">Save up to 30%</span>
                              </div>
                              <div class="mqb-price-col">
                                <strong class="mqb-price">${esc(formatMovePrice(litePerGuest, showPts))}</strong>
                                <span class="mqb-unit">/1 guest</span>
                              </div>
                            </div>
                            <div class="mqb-chips">
                              <span class="mqb-chip">7kg carry-on</span>
                              <span class="mqb-chip">15kg baggage</span>
                              <span class="mqb-chip">Standard seat</span>
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          class="move-compare-bundles-btn"
                          data-move-open-bundles="value"
                          data-move-flight-idx="${s.idx}"
                        >
                          <span>See more &amp; compare all bundles</span>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m9 18 6-6-6-6"/></svg>
                        </button>
                      </div>
                    `
                        : `
                      <div class="fl-fare-footer">
                        <div class="fl-fare-breakdown">
                          <span class="fl-fb-main">7kg carry-on included</span>
                          <span class="fl-fb-sub">Tap to compare bundles</span>
                        </div>
                        <div class="fl-fare-cta-col">
                          <div class="fl-total-price-box">
                            <span class="fl-total-amt">${esc(formatMovePrice(basicPerGuest, showPts))}</span>
                            <span class="fl-total-unit">/1 guest</span>
                          </div>
                          <button
                            type="button"
                            class="fl-select-btn move-green-select"
                            data-move-open-bundles="value"
                            data-move-flight-idx="${s.idx}"
                          >Select</button>
                        </div>
                      </div>
                    `
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `,
      ''
    );
  }

  function openMoveBundleSheet(requestedBundleKey) {
    state.currentDetailView = 'move-bundle';
    if (requestedBundleKey && MOVE_BUNDLES_DATA[requestedBundleKey]) {
      state.moveActiveBundleKey = requestedBundleKey;
    } else if (!MOVE_BUNDLES_DATA[state.moveActiveBundleKey]) {
      state.moveActiveBundleKey = 'value';
    }

    const origin = getMoveOriginObj();
    const dest = getMoveDestObj() || MOVE_DESTS[0];
    const gCounts = getMoveGuestCounts();
    const paxCount = gCounts.seated;
    const isRound = state.moveTripType === 'return';
    const legMult = isRound ? 2 : 1;
    const promoMult = state.movePromoOpen ? 0.92 : 1;
    const showPts = state.moveDisplayUnit === 'pts';
    const bScale = dest.bundleScale || 1;

    const flights = buildMoveFlightList(origin, dest, state.moveDateOffset);
    const fl =
      flights.find((f) => f.idx === state.moveExpandedFlightIdx) ||
      state.moveSelectedFlight ||
      flights[0];
    state.moveSelectedFlight = fl;

    const basePerGuest = Math.round(dest.baseFareMyr * fl.factor * promoMult) * legMult + fl.dayBump;
    const taxesPerGuest = dest.taxesMyr * legMult;
    const basicPerGuest = basePerGuest + taxesPerGuest;

    const activeKey = state.moveActiveBundleKey;
    const bundleObj = MOVE_BUNDLES_DATA[activeKey];
    const activeDeltaPerGuest = Math.round(bundleObj.addOnBaseMyr * bScale) * legMult;
    const activePerGuestMyr = basicPerGuest + activeDeltaPerGuest;
    const totalAllGuestsBase = (basePerGuest + activeDeltaPerGuest) * paxCount;
    const totalAllGuestsTaxes = taxesPerGuest * paxCount;
    const totalAllGuestsMyr = totalAllGuestsBase + totalAllGuestsTaxes;

    const originTerm = airportTerminalTag(origin.code);

    const compareMatrixHtml = state.moveBundleCompareOpen
      ? `
        <div class="detail-surface move-bundle-matrix-card" style="margin-top:12px;">
          <div class="aa-sub-kicker">Side-by-side bundle comparison</div>
          <div class="mbm-col-legend">
            ${MOVE_BUNDLES_ORDER.map((k) => {
              const b = MOVE_BUNDLES_DATA[k];
              const isSel = k === activeKey;
              return `
                <button type="button" class="mbm-head-pill ${isSel ? 'active' : ''}" style="${isSel ? `--b-col:${b.color};` : ''}" data-move-bundle-tab="${k}">
                  <span class="aa-tab-dot" style="background:${b.color};"></span>
                  <span>${esc(b.shortTab)}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="mbm-rows">
            ${MOVE_BUNDLE_COMPARE_ROWS.map(
              (row) => `
              <div class="mbm-row">
                <div class="mbm-row-title">
                  <span class="mbm-row-icon">${bundleIconSvg(row.icon)}</span>
                  <span>${esc(row.label)}</span>
                </div>
                <div class="mbm-cells">
                  ${MOVE_BUNDLES_ORDER.map((k) => {
                    const val = row.vals[k];
                    const isDash = val === '—';
                    const isSel = k === activeKey;
                    return `
                      <button
                        type="button"
                        class="mbm-cell ${isSel ? 'is-selected' : ''} ${isDash ? 'is-dash' : 'is-inc'}"
                        data-move-bundle-tab="${k}"
                      >
                        <span class="mbm-cell-k">${esc(MOVE_BUNDLES_DATA[k].shortTab)}</span>
                        <strong class="mbm-cell-v">${esc(val)}</strong>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `
            ).join('')}
          </div>

          <div class="mbm-footnotes">
            ^Fare difference applies · *Excl. China departure &amp; KT flights. Underwritten by Tune Protect.
          </div>
        </div>
      `
      : '';

    openDetail(
      `
        <div class="aa-tiers-page move-bundle-page">
          <!-- 1. Selected Flight Context Card (Matches Rewards Tier Progress Header Card) -->
          <div class="detail-surface aa-level-progress-card move-bundle-flight-card">
            <div class="aa-lp-head">
              <div>
                <div class="aa-lp-kicker">Upgrade your departing flight</div>
                <div class="aa-lp-current">
                  <span class="fl-aa-roundel" style="width:20px;height:20px;font-size:8.5px;">AK</span>
                  <strong>${esc(fl.fn)} · ${esc(origin.code)}${originTerm ? ' ' + esc(originTerm) : ''} → ${esc(dest.code)}</strong>
                </div>
              </div>
              <span class="rev-row-pill plus" style="font-weight:800;">Save up to 30%</span>
            </div>
            <div class="aa-lp-foot" style="margin-top:6px;">
              ${esc(fl.dep)}–${esc(fl.arr)} (${esc(fl.durStr)} Direct) · ${esc(formatOffsetWithWeekday(state.moveDateOffset))} · <strong>${esc(formatMoveGuestsSummary('flights'))}</strong><br/>
              <span style="color:#8C929E;">Bundles are cheaper than buying add-ons individually</span>
            </div>
          </div>

          <!-- 2. Rewards-Style 5-Tab Segmented Bundle Switcher (Basic · Lite · Value · Flex · Flatbed) -->
          <div class="aa-tier-tabs move-bundle-tabs" role="tablist" aria-label="Compare flight bundles">
            ${MOVE_BUNDLES_ORDER.map((k) => {
              const item = MOVE_BUNDLES_DATA[k];
              const isActive = k === activeKey;
              const delta = Math.round(item.addOnBaseMyr * bScale) * legMult;
              const subText =
                delta === 0
                  ? formatMovePrice(basicPerGuest, showPts)
                  : showPts
                  ? `+${fmt(delta * 100)}`
                  : `+RM ${fmt(delta)}`;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${isActive ? 'true' : 'false'}"
                  class="aa-tier-nav-btn ${isActive ? 'active' : ''}"
                  style="${isActive ? `--tier-accent:${item.color};` : ''}"
                  data-move-bundle-tab="${k}"
                >
                  ${item.recommended ? '<span class="move-bundle-rec-dot" title="Recommended">★</span>' : ''}
                  <span class="aa-tier-nav-top">
                    <span class="aa-tab-dot" style="background:${item.color};"></span>
                    <span class="aa-tier-nav-name">${esc(item.shortTab)}</span>
                  </span>
                  <span class="aa-tier-nav-sub">${esc(subText)}</span>
                </button>
              `;
            }).join('')}
          </div>

          <!-- 3. Single-Bundle Perks & Protection Card (Rewards Tier Card Pattern) -->
          <div class="aa-tier-card move-bundle-detail-card" style="background:${bundleObj.tintBg};">
            <div class="aa-tier-card-top move-bundle-card-top">
              <div>
                <div class="aa-tier-title-row" style="justify-content:flex-start;flex-wrap:wrap;">
                  <span class="aa-tier-badge" style="background:${bundleObj.color};">${esc(bundleObj.name)}</span>
                  ${bundleObj.recommended ? '<span class="move-rec-badge">Recommended</span>' : ''}
                  <span class="rev-row-pill ${esc(bundleObj.savingsPillCls)}">${esc(bundleObj.savingsTag)}</span>
                </div>
                <div class="aa-tier-tagline">
                  ${
                    activeDeltaPerGuest === 0
                      ? 'Base fare + 7kg cabin bag included'
                      : `+${formatMovePrice(activeDeltaPerGuest, showPts)} per guest over Basic`
                  }
                </div>
              </div>

              <div class="move-bundle-price-hero">
                <strong>${esc(formatMovePrice(activePerGuestMyr, showPts))}</strong>
                <span>/1 guest</span>
              </div>
            </div>

            <div class="rev-list aa-tier-perk-list">
              ${bundleObj.perks
                .map(
                  (p) => `
                  <div class="rev-row ${p.cls === 'muted' ? 'is-excluded-perk' : ''}" style="cursor:default;">
                    <span class="rev-row-icon">${bundleIconSvg(p.icon)}</span>
                    <span class="rev-row-body">
                      <span class="rev-row-title">${esc(p.title)}</span>
                      <span class="rev-row-sub">${esc(p.sub)}</span>
                    </span>
                    <span class="rev-row-right">
                      <span class="rev-row-pill ${esc(p.cls)}">${esc(p.pill)}</span>
                    </span>
                  </div>
                `
                )
                .join('')}
            </div>

            ${
              bundleObj.extraProtections && bundleObj.extraProtections.length > 0
                ? `
              <div class="aa-upgrade-ways">
                <span class="aa-howto-label">Included protection &amp; priority cover</span>
                <div class="aa-ways-list">
                  ${bundleObj.extraProtections
                    .map(
                      (ep) => `
                      <div class="aa-way-item">
                        <span class="aa-way-icon" style="color:${bundleObj.color};">${bundleIconSvg('shield')}</span>
                        <span class="aa-way-body">
                          <strong class="aa-way-title">${esc(ep.title)}</strong>
                          <span class="aa-way-sub">${esc(ep.sub)}</span>
                        </span>
                        <span class="aa-way-badge" style="color:#0D9488;">Included</span>
                      </div>
                    `
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }
          </div>

          <!-- 4. Clean Light Disclosure for Full 9-Benefit Comparison (Matches Rewards Tiers Disclosure) -->
          <button
            type="button"
            class="rev-see-all-btn"
            style="margin-top:10px;background:#FFFFFF;border:1px solid #E8EAEE;"
            data-toggle-bundle-compare="1"
          >
            ${state.moveBundleCompareOpen ? 'Hide full benefit comparison' : 'Compare all benefits across bundles'}
          </button>

          ${compareMatrixHtml}
        </div>
      `,
      `
        <button
          type="button"
          class="rev-cta-pill move-bundle-confirm-cta"
          data-confirm-move-bundle="${esc(activeKey)}"
          data-move-total-base="${totalAllGuestsBase}"
          data-move-total-taxes="${totalAllGuestsTaxes}"
        >
          <span>Select ${esc(bundleObj.name)} · ${esc(formatMovePrice(totalAllGuestsMyr, showPts))}${paxCount > 1 ? ` (${paxCount} guests)` : ''} →</span>
        </button>
      `
    );
  }

  /* ==========================================================================
     STANDARDIZED REVOLUT DATES SHEET (MOVE Home · SNAP · Hotels · Rewards Flows)
     - Overlaid Current Day ("Today") concentric ring even when selected
     - Collapsing editorial "Dates" header on scroll
     - Stadium-capsule range pill with 5px halo around circular caps
     - Standardized across Flights, Flight+Hotel, Hotels, Companion, Fixed & Final Call
     ========================================================================== */
  function formatRevolutDatesSubtitle(startOff, endOff, isOneWay, isStayLike) {
    const today = getTodayMidnight();
    const d1 = new Date(today.getFullYear(), today.getMonth(), today.getDate() + startOff);
    const m1 = d1.toLocaleDateString('en-GB', { month: 'short' });
    const y1 = d1.getFullYear();

    if (isOneWay) {
      const wd = d1.toLocaleDateString('en-GB', { weekday: 'short' });
      return `${wd}, ${d1.getDate()} ${m1} ${y1}`;
    }

    if (endOff === null) {
      return `${d1.getDate()} ${m1} ${y1} – Select ${isStayLike ? 'check-out' : 'return'}`;
    }

    const d2 = new Date(today.getFullYear(), today.getMonth(), today.getDate() + endOff);
    const m2 = d2.toLocaleDateString('en-GB', { month: 'short' });
    const y2 = d2.getFullYear();

    if (d1.getTime() === d2.getTime()) {
      return `${d1.getDate()} ${m1} ${y1} · Same-day return`;
    }
    if (m1 === m2 && y1 === y2) {
      return `${d1.getDate()}–${d2.getDate()} ${m1} ${y1}`;
    }
    if (y1 === y2) {
      return `${d1.getDate()} ${m1} – ${d2.getDate()} ${m2} ${y2}`;
    }
    return `${d1.getDate()} ${m1} ${y1} – ${d2.getDate()} ${m2} ${y2}`;
  }

  function isMoveCalValueDay(mode, dayOffset) {
    const d = getTodayMidnight();
    d.setDate(d.getDate() + dayOffset);
    const dow = d.getDay();
    if (mode === 'fixed') {
      return !isFixedDateSoldOut(state.fixedDest || 'Bali', dayOffset) && (dow === 2 || dow === 3);
    }
    if (mode === 'fc') {
      return dayOffset <= 5;
    }
    return dow === 2 || dow === 3; // Tue & Wed low-fare / off-peak indicator dots
  }

  function syncMoveCalScrollState() {
    const sheetEl = els.moveCalendarOverlay && els.moveCalendarOverlay.querySelector('.move-cal-sheet');
    if (!sheetEl || !els.moveCalendarMonthsMount) return;
    sheetEl.classList.toggle('is-scrolled', els.moveCalendarMonthsMount.scrollTop > 32);
  }

  function openMoveCalendar(triggerKey) {
    if (!els.moveCalendarOverlay) return;
    let mode = 'flights';
    let theme = 'move'; // 'move' | 'rewards'
    let tripType = state.moveTripType || 'oneway';
    let canToggleTrip = true;
    let startOff = state.moveDateOffset;
    let endOff = state.moveReturnOffset;
    let activeSlot = 'start';
    let minOff = 0;
    let maxOff = 120;
    let monthsCount = 4;

    if (triggerKey && triggerKey.startsWith('hotels')) {
      mode = 'hotels';
      theme = 'move';
      tripType = 'range';
      canToggleTrip = false;
      startOff = state.moveHotelStartOffset;
      endOff = Math.max(startOff + 1, state.moveHotelEndOffset);
      activeSlot = triggerKey === 'hotels-end' ? 'end' : 'start';
    } else if (triggerKey && triggerKey.startsWith('snap')) {
      mode = 'snap';
      theme = 'move';
      tripType = 'range';
      canToggleTrip = false;
      startOff = state.moveSnapStartOffset;
      endOff = Math.max(startOff + 1, state.moveSnapEndOffset);
      activeSlot = triggerKey === 'snap-end' ? 'end' : 'start';
    } else if (triggerKey && triggerKey.startsWith('cp')) {
      mode = 'cp';
      theme = 'rewards';
      minOff = 8;
      maxOff = 60;
      monthsCount = 3;
      canToggleTrip = true;
      if (triggerKey === 'cp-add-return') {
        tripType = 'return';
        startOff = Math.max(8, Math.min(60, state.cpDepartOffset));
        endOff = null;
        activeSlot = 'end';
      } else if (triggerKey === 'cp-end') {
        tripType = 'return';
        startOff = Math.max(8, Math.min(60, state.cpDepartOffset));
        endOff = Math.max(Math.min(60, startOff + 1), Math.min(60, state.cpReturnOffset));
        activeSlot = 'end';
      } else {
        tripType = state.companionTripType || 'oneway';
        startOff = Math.max(8, Math.min(60, state.cpDepartOffset));
        endOff =
          tripType === 'return'
            ? Math.max(Math.min(60, startOff + 1), Math.min(60, state.cpReturnOffset))
            : null;
        activeSlot = 'start';
      }
    } else if (triggerKey && triggerKey.startsWith('fixed')) {
      mode = 'fixed';
      theme = 'rewards';
      minOff = 60;
      maxOff = 180;
      monthsCount = 6;
      tripType = 'oneway';
      canToggleTrip = false;
      startOff = Math.max(60, Math.min(180, state.fixedDepartOffset));
      endOff = null;
    } else if (triggerKey && triggerKey.startsWith('fc')) {
      mode = 'fc';
      theme = 'rewards';
      minOff = 1;
      maxOff = 15;
      monthsCount = 2;
      tripType = 'oneway';
      canToggleTrip = false;
      startOff = Math.max(1, Math.min(15, state.fcDepartOffset));
      endOff = null;
    } else {
      mode = 'flights';
      theme = 'move';
      canToggleTrip = true;
      if (triggerKey === 'flights-add-return') {
        tripType = 'return';
        startOff = state.moveDateOffset;
        endOff = null;
        activeSlot = 'end';
      } else if (triggerKey === 'flights-end') {
        tripType = 'return';
        startOff = state.moveDateOffset;
        endOff = Math.max(startOff, state.moveReturnOffset);
        activeSlot = 'end';
      } else {
        tripType = state.moveTripType || 'oneway';
        startOff = state.moveDateOffset;
        endOff = tripType === 'return' ? Math.max(startOff, state.moveReturnOffset) : null;
        activeSlot = 'start';
      }
    }

    state.calDraft = {
      mode,
      theme,
      tripType,
      canToggleTrip,
      startOff,
      endOff,
      activeSlot,
      minOff,
      maxOff,
      monthsCount,
    };

    els.moveCalendarOverlay.classList.toggle('is-rewards-theme', theme === 'rewards');
    els.moveCalendarOverlay.hidden = false;
    renderMoveCalendar(true);
  }

  function closeMoveCalendar() {
    state.calDraft = null;
    if (els.moveCalendarOverlay) {
      els.moveCalendarOverlay.hidden = true;
      const sheetEl = els.moveCalendarOverlay.querySelector('.move-cal-sheet');
      if (sheetEl) sheetEl.classList.remove('is-scrolled');
    }
  }

  function handleMoveCalDayTap(dayOffset) {
    const d = state.calDraft;
    if (!d || dayOffset < d.minOff || dayOffset > d.maxOff) return;
    if (d.mode === 'fixed' && isFixedDateSoldOut(state.fixedDest || 'Bali', dayOffset)) return;

    const isOneWay = d.tripType === 'oneway';
    if (isOneWay) {
      d.startOff = dayOffset;
      d.endOff = null;
      renderMoveCalendar(false);
      return;
    }

    const requiresAtLeastOneNight = d.mode === 'hotels' || d.mode === 'snap' || d.mode === 'cp';

    if (d.activeSlot === 'start') {
      d.startOff = dayOffset;
      d.endOff = null;
      d.activeSlot = 'end';
      renderMoveCalendar(false);
      return;
    }

    if (dayOffset < d.startOff) {
      d.startOff = dayOffset;
      d.endOff = null;
      d.activeSlot = 'end';
    } else if (requiresAtLeastOneNight && dayOffset === d.startOff) {
      const bumped = Math.min(d.maxOff, dayOffset + 1);
      if (bumped > dayOffset) {
        d.endOff = bumped;
        d.activeSlot = 'start';
      }
    } else {
      d.endOff = dayOffset;
      d.activeSlot = 'start';
    }
    renderMoveCalendar(false);
  }

  function confirmMoveCalendar() {
    const d = state.calDraft;
    if (!d) return;

    if (d.mode === 'hotels') {
      state.moveHotelStartOffset = d.startOff;
      state.moveHotelEndOffset = d.endOff !== null ? Math.max(d.startOff + 1, d.endOff) : d.startOff + 2;
    } else if (d.mode === 'snap') {
      state.moveSnapStartOffset = d.startOff;
      state.moveSnapEndOffset = d.endOff !== null ? Math.max(d.startOff + 1, d.endOff) : d.startOff + 3;
    } else if (d.mode === 'cp') {
      state.companionTripType = d.tripType === 'return' ? 'return' : 'oneway';
      state.cpDepartOffset = Math.max(8, Math.min(60, d.startOff));
      if (state.companionTripType === 'return') {
        const minRet = Math.min(60, state.cpDepartOffset + 1);
        state.cpReturnOffset =
          d.endOff !== null
            ? Math.max(minRet, Math.min(60, d.endOff))
            : Math.min(60, state.cpDepartOffset + 4);
      } else {
        state.cpLegStep = 'outbound';
        state.cpOutboundSelection = null;
      }
    } else if (d.mode === 'fixed') {
      state.fixedDepartOffset = Math.max(60, Math.min(180, d.startOff));
    } else if (d.mode === 'fc') {
      state.fcDepartOffset = Math.max(1, Math.min(15, d.startOff));
    } else {
      state.moveTripType = d.tripType === 'return' ? 'return' : 'oneway';
      state.moveDateOffset = d.startOff;
      if (state.moveTripType === 'return') {
        state.moveReturnOffset = d.endOff !== null ? Math.max(d.startOff, d.endOff) : d.startOff + 4;
      }
    }

    const finishedMode = d.mode;
    closeMoveCalendar();
    renderMoveSearchCard();

    if (!els.detailOverlay.hidden) {
      if (state.currentDetailView === 'move-flight-results') openMoveFlightResults();
      else if (state.currentDetailView === 'move-hotel-results') openMoveHotelResults();
      else if (state.currentDetailView === 'move-hotel-map') refreshHotelMapMarkersAndUi(false);
      else if (state.currentDetailView === 'move-hotel-detail') openMoveHotelDetail(state.hotelActiveId, true);
      else if (state.currentDetailView === 'companion' && finishedMode === 'cp') openCompanionPassDetail();
      else if (state.currentDetailView === 'cp-results' && finishedMode === 'cp') openCompanionSearchResults();
      else if (state.currentDetailView === 'fixed' && finishedMode === 'fixed') openFixedMapDetail();
      else if (state.currentDetailView === 'fixed-results' && finishedMode === 'fixed') openFixedSearchResults();
      else if (state.currentDetailView === 'finalcall' && finishedMode === 'fc') openFinalCallDetail();
      else if (state.currentDetailView === 'fc-results' && finishedMode === 'fc') openFinalCallSearchResults();
    }
  }

  function renderMoveCalendar(isInitialOpen) {
    const d = state.calDraft;
    if (!d || !els.moveCalendarHeaderMount || !els.moveCalendarMonthsMount || !els.moveCalendarFooterMount) return;

    const prevScroll = !isInitialOpen ? els.moveCalendarMonthsMount.scrollTop : 0;
    const isOneWay = d.tripType === 'oneway';
    const isStayLike = d.mode === 'hotels' || d.mode === 'snap';
    const dateSubText = formatRevolutDatesSubtitle(d.startOff, d.endOff, isOneWay, isStayLike);

    let topRightControlHtml = '';
    if (d.canToggleTrip) {
      topRightControlHtml = `
        <div class="mcal-top-seg" role="tablist" aria-label="Trip type">
          <button type="button" class="mcal-top-seg-btn ${isOneWay ? 'active' : ''}" data-mcal-trip="oneway">One-way</button>
          <button type="button" class="mcal-top-seg-btn ${!isOneWay ? 'active' : ''}" data-mcal-trip="return">Round trip</button>
        </div>
      `;
    } else if (isStayLike && d.endOff !== null) {
      const nights = Math.max(1, d.endOff - d.startOff);
      topRightControlHtml = `<span class="mcal-window-pill">${nights} ${nights === 1 ? 'night' : 'nights'}</span>`;
    } else if (d.mode === 'fixed') {
      topRightControlHtml = '<span class="mcal-window-pill">60+d ahead</span>';
    } else if (d.mode === 'fc') {
      topRightControlHtml = '<span class="mcal-window-pill">1–15d window</span>';
    } else {
      topRightControlHtml = '<span class="mcal-window-pill">Select dates</span>';
    }

    els.moveCalendarHeaderMount.innerHTML = `
      <div class="mcal-rev-header">
        <div class="mcal-nav-row">
          <button type="button" class="mcal-close-btn" data-mcal-close="1" aria-label="Close calendar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>

          <div class="mcal-collapsed-center" aria-hidden="true">
            <strong class="mcal-col-title">Dates</strong>
            <span class="mcal-col-sub">${esc(dateSubText)}</span>
          </div>

          <div class="mcal-nav-right">${topRightControlHtml}</div>
        </div>

        <div class="mcal-hero-head">
          <h2 class="mcal-big-title">Dates</h2>
          <div class="mcal-big-sub-row">
            <span class="mcal-big-sub">${esc(dateSubText)}</span>
            ${
              d.canToggleTrip && isOneWay
                ? `<button type="button" class="mcal-inline-add-ret" data-mcal-trip="return">+ Add return</button>`
                : ''
            }
          </div>
        </div>

        <div class="mcal-weekdays-bar" aria-hidden="true">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
      </div>
    `;

    // Build Multi-Month Vertical Grid
    const today = getTodayMidnight();
    const baseYear = today.getFullYear();
    const baseMonth = today.getMonth();
    const startTargetDate = new Date(baseYear, baseMonth, today.getDate() + d.startOff);
    const targetMonthKey = `${startTargetDate.getFullYear()}-${startTargetDate.getMonth()}`;
    const monthsHtml = [];

    for (let mShift = 0; mShift < d.monthsCount; mShift++) {
      const firstDate = new Date(baseYear, baseMonth + mShift, 1);
      const y = firstDate.getFullYear();
      const m = firstDate.getMonth();
      const monthKey = `${y}-${m}`;
      const monthLabel = firstDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const leadingBlanks = (firstDate.getDay() + 6) % 7; // Monday = 0 .. Sunday = 6

      const cells = [];
      for (let b = 0; b < leadingBlanks; b++) {
        cells.push('<div class="mcal-cell-wrap is-empty"></div>');
      }

      for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
        const cellDate = new Date(y, m, dayNum);
        const offset = Math.round((cellDate.getTime() - today.getTime()) / 86400000);
        const col = (leadingBlanks + dayNum - 1) % 7;
        const isToday = offset === 0;
        const outOfWindow = offset < d.minOff || offset > d.maxOff;
        const fixedSoldOut =
          !outOfWindow && d.mode === 'fixed' && isFixedDateSoldOut(state.fixedDest || 'Bali', offset);

        if (outOfWindow || fixedSoldOut) {
          cells.push(`
            <div class="mcal-cell-wrap is-disabled ${fixedSoldOut ? 'is-soldout-cell' : ''}">
              <button
                type="button"
                class="mcal-day-btn ${isToday ? 'is-today-anchor' : ''}"
                disabled
                ${isToday ? 'title="Today"' : ''}
              >
                <span class="mcal-d-num">${dayNum}</span>
              </button>
            </div>
          `);
          continue;
        }

        const hasFullRange = !isOneWay && d.endOff !== null && d.endOff >= d.startOff;
        const isStart = offset === d.startOff;
        const isEnd = !isOneWay && d.endOff !== null && offset === d.endOff;
        const isSameDay = hasFullRange && d.startOff === d.endOff && isStart;
        const isInRange = hasFullRange && offset > d.startOff && offset < d.endOff;
        const showDot = !isStart && !isEnd && isMoveCalValueDay(d.mode, offset);

        const wrapCls = [
          'mcal-cell-wrap',
          col === 0 ? 'is-col-mon' : '',
          col === 6 ? 'is-col-sun' : '',
          isInRange ? 'in-range' : '',
          isStart && hasFullRange && !isSameDay ? 'is-start has-range' : '',
          isEnd && hasFullRange && !isSameDay ? 'is-end has-range' : '',
          isStart && (!hasFullRange || isOneWay) ? 'is-single' : '',
          isSameDay ? 'is-same-day' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const btnCls = [
          'mcal-day-btn',
          isToday ? 'is-today' : '',
          isStart || isEnd ? 'is-selected-cap' : '',
        ]
          .filter(Boolean)
          .join(' ');

        cells.push(`
          <div class="${wrapCls}">
            <span class="mcal-range-bg" aria-hidden="true"></span>
            <button
              type="button"
              class="${btnCls}"
              data-mcal-day="${offset}"
              ${isToday ? 'aria-current="date" title="Today"' : ''}
            >
              <span class="mcal-d-num">${dayNum}</span>
              ${showDot ? '<i class="mcal-avail-dot" aria-hidden="true"></i>' : ''}
            </button>
          </div>
        `);
      }

      monthsHtml.push(`
        <div class="mcal-month-block" data-mcal-month="${esc(monthKey)}">
          <div class="mcal-month-title">${esc(monthLabel)}</div>
          <div class="mcal-grid">${cells.join('')}</div>
        </div>
      `);
    }

    els.moveCalendarMonthsMount.innerHTML = monthsHtml.join('');

    if (isInitialOpen) {
      if (d.startOff >= 28) {
        requestAnimationFrame(() => {
          const targetEl = els.moveCalendarMonthsMount.querySelector(`[data-mcal-month="${targetMonthKey}"]`);
          if (targetEl) {
            els.moveCalendarMonthsMount.scrollTop = Math.max(0, targetEl.offsetTop - 12);
          }
          syncMoveCalScrollState();
        });
      } else {
        els.moveCalendarMonthsMount.scrollTop = 0;
        syncMoveCalScrollState();
      }
    } else {
      els.moveCalendarMonthsMount.scrollTop = prevScroll;
      syncMoveCalScrollState();
    }

    const waitingForEnd = !isOneWay && d.endOff === null;
    els.moveCalendarFooterMount.innerHTML = `
      <button type="button" class="mcal-full-confirm-btn" data-mcal-confirm="1" ${waitingForEnd ? 'disabled' : ''}>
        ${waitingForEnd ? `Select ${isStayLike ? 'check-out' : 'return'} date` : 'Confirm'}
      </button>
    `;
  }

  /* ==========================================================================
     MOVE HOTEL SEARCH RESULTS, CURRENCY SWITCHER & REORGANIZED FILTERS
     ========================================================================== */
  const MOVE_HOTEL_CURRENCIES = [
    { code: 'MYR', name: 'Malaysia Ringgit', rate: 1, popular: true },
    { code: 'THB', name: 'Thai Baht', rate: 7.75, popular: true },
    { code: 'SGD', name: 'Singapore Dollar', rate: 0.30, popular: true },
    { code: 'IDR', name: 'Indonesia Rupiah', rate: 3580, popular: true },
    { code: 'USD', name: 'US Dollar', rate: 0.225, popular: true },
    { code: 'AUD', name: 'Australian Dollar', rate: 0.35, popular: false },
    { code: 'BDT', name: 'Bangladesh Taka', rate: 26.8, popular: false },
    { code: 'GBP', name: 'British Pound', rate: 0.178, popular: false },
    { code: 'BND', name: 'Brunei Dollar', rate: 0.30, popular: false },
    { code: 'CNY', name: 'Chinese Renminbi Yuan', rate: 1.63, popular: false },
    { code: 'EUR', name: 'Euro', rate: 0.21, popular: false },
    { code: 'HKD', name: 'Hong Kong Dollar', rate: 1.75, popular: false },
    { code: 'INR', name: 'Indian Rupee', rate: 19.1, popular: false },
    { code: 'JPY', name: 'Japanese Yen', rate: 34.5, popular: false },
    { code: 'KZT', name: 'Kazakhstani Tenge', rate: 112, popular: false },
    { code: 'KES', name: 'Kenyan Shillings', rate: 29.1, popular: false },
    { code: 'MOP', name: 'Macau Pataca', rate: 1.80, popular: false },
  ];

  const MOVE_HOTEL_AREA_META = {
    'Kuala Lumpur': {
      totalMapStays: 1420,
      neighbourhoods: [
        { name: 'Bukit Bintang', count: 1420 },
        { name: 'KLCC', count: 980 },
        { name: 'Chow Kit', count: 430 },
        { name: 'KL Sentral', count: 610 },
        { name: 'KLIA / Sepang', count: 310 },
        { name: 'Bangsar South', count: 275 },
      ],
      landmarks: [
        { name: 'Pavilion Kuala Lumpur', count: 890 },
        { name: 'Petronas Twin Towers', count: 940 },
        { name: 'Merdeka 118', count: 520 },
        { name: 'KLIA Terminal 2', count: 290 },
        { name: 'Jalan Alor Food Street', count: 760 },
      ],
    },
    'Phuket': {
      totalMapStays: 2508,
      neighbourhoods: [
        { name: 'Patong', count: 1627 },
        { name: 'Phuket Airport', count: 2508 },
        { name: 'Thalang', count: 1853 },
        { name: 'Rawai', count: 1263 },
        { name: 'Racha Island', count: 1000 },
        { name: 'Phuket Old Town', count: 845 },
      ],
      landmarks: [
        { name: 'Patong Beach', count: 1580 },
        { name: 'Elephant Jungle Sanctuary Phuket', count: 7423 },
        { name: 'Kathu Waterfall', count: 7422 },
        { name: 'Loch Palm Golf Club', count: 7396 },
        { name: 'Kathu Mining Museum', count: 7424 },
        { name: 'Phuket Mining Museum', count: 7410 },
      ],
    },
    'Bali': {
      totalMapStays: 1940,
      neighbourhoods: [
        { name: 'Seminyak', count: 1120 },
        { name: 'Canggu', count: 980 },
        { name: 'Ubud', count: 890 },
        { name: 'Nusa Dua', count: 540 },
        { name: 'Uluwatu', count: 470 },
      ],
      landmarks: [
        { name: 'Seminyak Beach', count: 960 },
        { name: 'Potato Head Beach Club', count: 780 },
        { name: 'Ubud Monkey Forest', count: 640 },
        { name: 'Ngurah Rai Airport', count: 510 },
      ],
    },
    'Penang': {
      totalMapStays: 860,
      neighbourhoods: [
        { name: 'George Town', count: 640 },
        { name: 'Batu Ferringhi', count: 310 },
        { name: 'Gurney Drive', count: 280 },
        { name: 'Bayan Lepas', count: 190 },
      ],
      landmarks: [
        { name: 'Armenian Street Heritage', count: 590 },
        { name: 'Gurney Plaza', count: 270 },
        { name: 'Batu Ferringhi Beach', count: 300 },
        { name: 'Penang Hill', count: 210 },
      ],
    },
    'Ho Chi Minh City': {
      totalMapStays: 1580,
      neighbourhoods: [
        { name: 'District 1 (Saigon Centre)', count: 890 },
        { name: 'District 3', count: 340 },
        { name: 'Thao Dien (District 2)', count: 220 },
        { name: 'Tan Binh (Airport)', count: 180 },
      ],
      landmarks: [
        { name: 'Ben Thanh Market', count: 820 },
        { name: 'Nguyen Hue Walking Street', count: 790 },
        { name: 'Saigon Opera House', count: 760 },
        { name: 'Tan Son Nhat Airport', count: 210 },
      ],
    },
    'Bangkok': {
      totalMapStays: 2890,
      neighbourhoods: [
        { name: 'Sukhumvit', count: 1240 },
        { name: 'Siam & Pratunam', count: 960 },
        { name: 'Silom & Sathorn', count: 680 },
        { name: 'Riverside', count: 410 },
      ],
      landmarks: [
        { name: 'Siam Paragon', count: 910 },
        { name: 'ICONSIAM', count: 520 },
        { name: 'Don Mueang Airport (DMK)', count: 340 },
        { name: 'Suvarnabhumi Airport (BKK)', count: 390 },
      ],
    },
    'Jakarta': {
      totalMapStays: 1740,
      neighbourhoods: [
        { name: 'SCBD & Senayan', count: 540 },
        { name: 'Menteng & Thamrin', count: 620 },
        { name: 'Kemang', count: 290 },
        { name: 'PIK (Pantai Indah Kapuk)', count: 240 },
      ],
      landmarks: [
        { name: 'Grand Indonesia', count: 610 },
        { name: 'National Monument (Monas)', count: 480 },
        { name: 'Soekarno-Hatta Airport (CGK)', count: 310 },
      ],
    },
    'Singapore': {
      totalMapStays: 920,
      neighbourhoods: [
        { name: 'Marina Bay', count: 240 },
        { name: 'Orchard Road', count: 310 },
        { name: 'Sentosa Island', count: 140 },
        { name: 'Bugis & Kampong Glam', count: 230 },
      ],
      landmarks: [
        { name: 'Gardens by the Bay', count: 260 },
        { name: 'Jewel Changi Airport', count: 180 },
        { name: 'ION Orchard', count: 290 },
      ],
    },
    'Da Nang': {
      totalMapStays: 1320,
      neighbourhoods: [
        { name: 'My Khe Beach', count: 640 },
        { name: 'Hoi An Ancient Town', count: 490 },
        { name: 'Son Tra Peninsula', count: 190 },
      ],
      landmarks: [
        { name: 'Dragon Bridge', count: 580 },
        { name: 'Hoi An Japanese Bridge', count: 460 },
        { name: 'Ba Na Hills Golden Bridge', count: 310 },
      ],
    },
    'Manila': {
      totalMapStays: 1290,
      neighbourhoods: [
        { name: 'Bonifacio Global City (BGC)', count: 410 },
        { name: 'Makati Central', count: 520 },
        { name: 'Pasay & Manila Bay', count: 360 },
      ],
      landmarks: [
        { name: 'BGC High Street', count: 390 },
        { name: 'Greenbelt Makati', count: 490 },
        { name: 'Ninoy Aquino Airport (NAIA)', count: 340 },
      ],
    },
  };

  /* 10 SEA Cities Autocomplete Index with Real-World Aliases, Historical Names, Dual Airports & Diacritics */
  const SEA_AUTOCOMPLETE_CITIES = [
    {
      city: 'Ho Chi Minh City',
      country: 'Vietnam',
      code: 'SGN',
      staysCount: 1580,
      sub: 'Vietnam · District 1, Thao Dien & Ben Thanh',
      aliases: [
        { term: 'Saigon', badge: 'Also known as Saigon · SGN' },
        { term: 'Sài Gòn', badge: 'Also known as Sài Gòn · SGN' },
        { term: 'HCMC', badge: 'Acronym: HCMC · SGN' },
        { term: 'HCM', badge: 'Acronym: HCM · SGN' },
        { term: 'Tan Son Nhat', badge: 'Airport: Tan Son Nhat (SGN)' },
        { term: 'SGN', badge: 'Airport code: SGN' },
      ],
      areas: ['District 1 (Saigon Centre)', 'Thao Dien (District 2)', 'Ben Thanh'],
    },
    {
      city: 'Bangkok',
      country: 'Thailand',
      code: 'DMK',
      altCodes: ['BKK'],
      staysCount: 2890,
      sub: 'Thailand · Sukhumvit, Siam & Riverside',
      aliases: [
        { term: 'Krung Thep', badge: 'Thai name: Krung Thep' },
        { term: 'Don Mueang', badge: 'Airport: Don Mueang (DMK)' },
        { term: 'Suvarnabhumi', badge: 'Airport: Suvarnabhumi (BKK)' },
        { term: 'BKK', badge: 'Bangkok Metro · BKK / DMK' },
        { term: 'DMK', badge: 'Don Mueang Airport · DMK' },
      ],
      areas: ['Sukhumvit', 'Siam & Pratunam', 'Silom & Sathorn'],
    },
    {
      city: 'Bali',
      country: 'Indonesia',
      code: 'DPS',
      staysCount: 1940,
      sub: 'Indonesia · Seminyak, Canggu & Ubud',
      aliases: [
        { term: 'Denpasar', badge: 'Official airport city: Denpasar (DPS)' },
        { term: 'Ngurah Rai', badge: 'Airport: I Gusti Ngurah Rai (DPS)' },
        { term: 'DPS', badge: 'Airport code: DPS (Denpasar)' },
        { term: 'Pulau Dewata', badge: 'Local nickname: Pulau Dewata' },
      ],
      areas: ['Seminyak', 'Canggu', 'Ubud', 'Nusa Dua'],
    },
    {
      city: 'Kuala Lumpur',
      country: 'Malaysia',
      code: 'KUL',
      altCodes: ['SZB'],
      staysCount: 1420,
      sub: 'Malaysia · Bukit Bintang, KLCC & Sentral',
      aliases: [
        { term: 'KL', badge: 'Common shorthand: KL · KUL' },
        { term: 'KLIA', badge: 'Airport: KLIA / KLIA2 (KUL)' },
        { term: 'KLIA2', badge: 'Terminal 2: KLIA2 (KUL)' },
        { term: 'Sepang', badge: 'Airport district: Sepang (KUL)' },
        { term: 'Subang', badge: 'City airport: Subang (SZB)' },
        { term: 'SZB', badge: 'Subang Skypark · SZB' },
      ],
      areas: ['Bukit Bintang', 'KLCC', 'KL Sentral', 'Chow Kit'],
    },
    {
      city: 'Penang',
      country: 'Malaysia',
      code: 'PEN',
      staysCount: 860,
      sub: 'Malaysia · George Town & Batu Ferringhi',
      aliases: [
        { term: 'George Town', badge: 'Capital: George Town · PEN' },
        { term: 'Georgetown', badge: 'Capital: George Town · PEN' },
        { term: 'Pulau Pinang', badge: 'Malay name: Pulau Pinang' },
        { term: 'Bayan Lepas', badge: 'Airport: Bayan Lepas (PEN)' },
        { term: 'PEN', badge: 'Airport code: PEN' },
      ],
      areas: ['George Town', 'Batu Ferringhi', 'Gurney Drive'],
    },
    {
      city: 'Phuket',
      country: 'Thailand',
      code: 'HKT',
      staysCount: 2508,
      sub: 'Thailand · Patong, Thalang & Old Town',
      aliases: [
        { term: 'HKT', badge: 'Airport code: HKT' },
        { term: 'PHU', badge: 'Did you mean Phuket (HKT)?' },
        { term: 'Nai Yang', badge: 'Phuket Airport Beach · HKT' },
        { term: 'Bang Tao', badge: 'Laguna / Bang Tao · Thalang' },
      ],
      areas: ['Thalang', 'Patong', 'Phuket Old Town', 'Rawai'],
    },
    {
      city: 'Jakarta',
      country: 'Indonesia',
      code: 'CGK',
      altCodes: ['JKT', 'HLP'],
      staysCount: 1740,
      sub: 'Indonesia · SCBD, Menteng & Kemang',
      aliases: [
        { term: 'JKT', badge: 'Metro code: JKT (CGK / HLP)' },
        { term: 'CGK', badge: 'Soekarno-Hatta Intl · CGK' },
        { term: 'Soekarno-Hatta', badge: 'Airport: Soekarno-Hatta (CGK)' },
        { term: 'Cengkareng', badge: 'Airport district: Cengkareng (CGK)' },
        { term: 'Halim', badge: 'Secondary airport: Halim (HLP)' },
        { term: 'HLP', badge: 'Halim Perdanakusuma · HLP' },
        { term: 'Batavia', badge: 'Historical name: Old Batavia' },
      ],
      areas: ['SCBD & Senayan', 'Menteng & Thamrin', 'Kemang'],
    },
    {
      city: 'Singapore',
      country: 'Singapore',
      code: 'SIN',
      staysCount: 920,
      sub: 'Singapore · Marina Bay, Orchard & Sentosa',
      aliases: [
        { term: 'SG', badge: 'Shorthand: SG · SIN' },
        { term: 'Singapura', badge: 'Malay name: Singapura' },
        { term: 'Changi', badge: 'Airport: Changi (SIN)' },
        { term: 'SIN', badge: 'Airport code: SIN' },
      ],
      areas: ['Marina Bay', 'Orchard Road', 'Sentosa Island'],
    },
    {
      city: 'Da Nang',
      country: 'Vietnam',
      code: 'DAD',
      staysCount: 1320,
      sub: 'Vietnam · My Khe Beach & Hoi An Ancient Town',
      aliases: [
        { term: 'Danang', badge: 'Matched: Da Nang (DAD)' },
        { term: 'Đà Nẵng', badge: 'Vietnamese: Đà Nẵng (DAD)' },
        { term: 'Hoi An', badge: 'Nearest hub for Hoi An (35m drive)' },
        { term: 'Hội An', badge: 'Nearest hub for Hội An (35m drive)' },
        { term: 'DAD', badge: 'Airport code: DAD' },
      ],
      areas: ['My Khe Beach', 'Hoi An Ancient Town', 'Son Tra Peninsula'],
    },
    {
      city: 'Manila',
      country: 'Philippines',
      code: 'MNL',
      altCodes: ['CRK'],
      staysCount: 1290,
      sub: 'Philippines · BGC, Makati & Manila Bay',
      aliases: [
        { term: 'Metro Manila', badge: 'National Capital Region · MNL' },
        { term: 'NAIA', badge: 'Ninoy Aquino Intl (MNL)' },
        { term: 'Ninoy Aquino', badge: 'Airport: Ninoy Aquino (MNL)' },
        { term: 'BGC', badge: 'Bonifacio Global City · Manila' },
        { term: 'Bonifacio Global City', badge: 'BGC · Metro Manila' },
        { term: 'Clark', badge: 'Greater Manila North · CRK' },
        { term: 'MNL', badge: 'Airport code: MNL' },
      ],
      areas: ['Bonifacio Global City (BGC)', 'Makati Central', 'Pasay & Manila Bay'],
    },
  ];

  const MOVE_HOTEL_AMENITIES = [
    { key: 'wifi', label: 'Free Wifi', primary: true },
    { key: 'pool', label: 'Pool', primary: true },
    { key: 'gym', label: 'Gym', primary: true },
    { key: 'spa', label: 'Spa', primary: true },
    { key: 'beach', label: 'Private beach', primary: true },
    { key: 'shuttle', label: 'Airport shuttle', primary: false },
    { key: 'parking', label: 'Free parking', primary: false },
    { key: 'restaurant', label: 'Restaurant', primary: false },
    { key: 'family', label: 'Family rooms', primary: false },
  ];

  const MOVE_HOTEL_CATALOGUE =
    Array.isArray(window.AIRASIA_HOTELS_REPO) && window.AIRASIA_HOTELS_REPO.length > 0
      ? window.AIRASIA_HOTELS_REPO
      : [];

  const MOVE_HOTEL_CITY_GUIDES = window.AIRASIA_HOTEL_CITY_GUIDES || {};

  function getHotelCurrencyObj() {
    return (
      MOVE_HOTEL_CURRENCIES.find((c) => c.code === state.hotelCurrency) ||
      MOVE_HOTEL_CURRENCIES[0]
    );
  }

  function formatHotelAmount(myrVal, forceCash) {
    if (!forceCash && state.hotelPriceUnit === 'pts') {
      return `${fmt(Math.round(myrVal * 100))} pts`;
    }
    const cur = getHotelCurrencyObj();
    const converted = Math.round(myrVal * cur.rate);
    return `${cur.code} ${fmt(converted)}`;
  }

  function formatHotelExactAmount(myrVal) {
    const cur = getHotelCurrencyObj();
    const converted = +(myrVal * cur.rate).toFixed(2);
    const [intPart, decPart] = converted.toFixed(2).split('.');
    return `${cur.code} ${fmt(Number(intPart))}.${decPart}`;
  }

  function formatHotelPinPrice(myrVal) {
    if (state.hotelPriceUnit === 'pts') {
      const pts = Math.round(myrVal * 100);
      const k = +(pts / 1000).toFixed(pts >= 100000 ? 0 : 1);
      return `${String(k).replace(/\.0$/, '')}k`;
    }
    const cur = getHotelCurrencyObj();
    const val = Math.round(myrVal * cur.rate);
    if (cur.code === 'MYR') return `RM ${fmt(val)}`;
    if (cur.code === 'SGD') return `S$${fmt(val)}`;
    if (cur.code === 'USD') return `$${fmt(val)}`;
    if (cur.code === 'EUR') return `€${fmt(val)}`;
    if (cur.code === 'GBP') return `£${fmt(val)}`;
    if (cur.code === 'THB') return `฿${fmt(val)}`;
    if (cur.code === 'IDR') return `Rp ${Math.round(val / 1000)}k`;
    if (cur.code === 'VND') return `₫${(val / 1000000).toFixed(1)}M`;
    if (cur.code === 'PHP') return `₱${(val / 1000).toFixed(1)}k`;
    return `${cur.code} ${fmt(val)}`;
  }

  function formatBudgetBracketLabel(bKey) {
    const cur = getHotelCurrencyObj();
    const conv = (n) => fmt(Math.round(n * cur.rate));
    if (bKey === 'b1') return `${cur.code} 0 – ${conv(150)}`;
    if (bKey === 'b2') return `${cur.code} ${conv(151)} – ${conv(300)}`;
    if (bKey === 'b3') return `${cur.code} ${conv(301)} – ${conv(450)}`;
    if (bKey === 'b4') return `${cur.code} ${conv(451)} – ${conv(600)}`;
    return `${cur.code} ${conv(601)}+`;
  }

  function matchesBudgetBracket(priceMyr, budgets) {
    if (!budgets || budgets.length === 0) return true;
    return budgets.some((b) => {
      if (b === 'b1') return priceMyr <= 150;
      if (b === 'b2') return priceMyr >= 151 && priceMyr <= 300;
      if (b === 'b3') return priceMyr >= 301 && priceMyr <= 450;
      if (b === 'b4') return priceMyr >= 451 && priceMyr <= 600;
      if (b === 'b5') return priceMyr >= 601;
      return true;
    });
  }

  function countActiveHotelFilters(fObj, queryStr) {
    const f = fObj || state.hotelFilters;
    let c = 0;
    if ((queryStr !== undefined ? queryStr : state.hotelSearchQuery).trim()) c += 1;
    if (f.budgets.length > 0) c += f.budgets.length;
    if (f.stars.length > 0) c += 1;
    if (f.minRating > 0) c += 1;
    if (f.freeBreakfast) c += 1;
    if (f.freeCancel) c += 1;
    if (f.payAtHotel) c += 1;
    if (f.payNow) c += 1;
    if (f.promosOnly) c += 1;
    if (f.earnsPointsOnly) c += 1;
    if (f.maxPriceMyr > 0) c += 1;
    if (f.propTypes.length > 0) c += f.propTypes.length;
    if (f.amenities.length > 0) c += f.amenities.length;
    if (f.neighbourhood) c += 1;
    if (f.landmark) c += 1;
    return c;
  }

  function resetHotelFiltersObj() {
    return {
      budgets: [],
      stars: [],
      minRating: 0,
      freeBreakfast: false,
      freeCancel: false,
      payAtHotel: false,
      payNow: false,
      promosOnly: false,
      earnsPointsOnly: false,
      maxPriceMyr: 0,
      propTypes: [],
      amenities: [],
      areaTab: 'neighbourhood',
      neighbourhood: '',
      landmark: '',
      showMoreAmenities: false,
      showMoreAreas: false,
    };
  }

  function normSeaStr(s) {
    return String(s || '')
      .replace(/[đĐ]/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function collapseSeaStr(s) {
    return normSeaStr(s).replace(/[\s\-.,'()/]+/g, '');
  }

  function matchSeaCityAutocomplete(cityObj, rawQuery) {
    const q = normSeaStr(rawQuery);
    const qc = collapseSeaStr(rawQuery);
    if (!q) return { matched: true, score: 50, badge: '' };

    const cNorm = normSeaStr(cityObj.city);
    const cCol = collapseSeaStr(cityObj.city);
    const countryNorm = normSeaStr(cityObj.country);

    if (cNorm === q || cCol === qc) return { matched: true, score: 100, badge: '' };
    if (cNorm.startsWith(q) || (qc.length >= 2 && cCol.startsWith(qc))) {
      return { matched: true, score: 92, badge: cCol.startsWith(qc) && !cNorm.startsWith(q) ? `Matched: ${cityObj.city}` : '' };
    }

    // Check aliases (Saigon, Sài Gòn, Denpasar, Hoi An, Pulau Pinang, JKT, BGC, Krung Thep, etc.)
    for (const al of cityObj.aliases || []) {
      const aNorm = normSeaStr(al.term);
      const aCol = collapseSeaStr(al.term);
      if (aNorm === q || aCol === qc) {
        return { matched: true, score: 98, badge: al.badge };
      }
      if (aNorm.startsWith(q) || (qc.length >= 2 && aCol.startsWith(qc))) {
        return { matched: true, score: 88, badge: al.badge };
      }
      if (q.length >= 3 && (aNorm.includes(q) || aCol.includes(qc))) {
        return { matched: true, score: 74, badge: al.badge };
      }
    }

    // Check neighbourhoods / areas
    for (const ar of cityObj.areas || []) {
      const arNorm = normSeaStr(ar);
      const arCol = collapseSeaStr(ar);
      if (arNorm.startsWith(q) || (qc.length >= 2 && arCol.startsWith(qc)) || (q.length >= 3 && arNorm.includes(q))) {
        return { matched: true, score: 80, badge: `Includes ${ar}` };
      }
    }

    if (cNorm.includes(q) || cCol.includes(qc)) return { matched: true, score: 70, badge: '' };
    if (countryNorm.startsWith(q)) return { matched: true, score: 62, badge: cityObj.country };

    return { matched: false, score: 0, badge: '' };
  }

  function highlightSeaMatchHtml(text, rawQuery) {
    const str = String(text || '');
    const q = normSeaStr(rawQuery);
    if (!q) return esc(str);
    // Find substring match on normalized characters (preserving original casing/accents)
    const chars = [...str];
    const normChars = chars.map((ch) => normSeaStr(ch));
    const joinedNorm = normChars.join('');
    const idx = joinedNorm.indexOf(q);
    if (idx < 0) return esc(str);
    // Map normalized index back to char index
    let normPos = 0;
    let startChar = -1;
    let endChar = chars.length;
    for (let i = 0; i < chars.length; i += 1) {
      if (startChar === -1 && normPos >= idx) startChar = i;
      normPos += normChars[i].length;
      if (startChar !== -1 && normPos >= idx + q.length) {
        endChar = i + 1;
        break;
      }
    }
    if (startChar < 0) return esc(str);
    return (
      esc(chars.slice(0, startChar).join('')) +
      `<mark class="ac-hl">${esc(chars.slice(startChar, endChar).join(''))}</mark>` +
      esc(chars.slice(endChar).join(''))
    );
  }

  function filterAndSortMoveHotels(customFilters, customQuery, opts) {
    const f = customFilters || state.hotelFilters;
    const options = opts || {};
    const rawQ = (customQuery !== undefined ? customQuery : state.hotelSearchQuery || '').trim();
    const q = normSeaStr(rawQ);
    const qc = collapseSeaStr(rawQ);
    const city = state.hotelCityKey || 'Kuala Lumpur';
    const includeAllCities = Boolean(options.allCities);
    const bounds = options.bounds || null;

    // Resolve alias cities if user types "saigon", "denpasar", "hoi an", "pulau pinang", "bgc", etc.
    const aliasMatchedCities = q
      ? SEA_AUTOCOMPLETE_CITIES.filter((c) => matchSeaCityAutocomplete(c, rawQ).matched).map((c) => c.city)
      : [];

    const matchesItem = (h, enforceCity) => {
      if (state.hotelAvailableOnly && h.soldOut) return false;
      if (enforceCity && !includeAllCities && h.city !== city) return false;
      if (bounds && typeof h.lat === 'number' && typeof h.lng === 'number') {
        if (
          h.lat < bounds.south ||
          h.lat > bounds.north ||
          h.lng < bounds.west ||
          h.lng > bounds.east
        ) {
          return false;
        }
      }
      if (q) {
        const hayNorm = normSeaStr(`${h.name} ${h.city} ${h.neighbourhood} ${h.landmark}`);
        const hayCol = collapseSeaStr(`${h.name} ${h.city} ${h.neighbourhood} ${h.landmark}`);
        const viaAlias = aliasMatchedCities.includes(h.city);
        if (!hayNorm.includes(q) && !hayCol.includes(qc) && !viaAlias) {
          return false;
        }
      }
      if (f.maxPriceMyr > 0 && h.priceMyr > f.maxPriceMyr) return false;
      if (!matchesBudgetBracket(h.priceMyr, f.budgets)) return false;
      if (f.stars.length > 0 && !f.stars.includes(h.stars)) return false;
      if (f.minRating > 0 && h.rating < f.minRating) return false;
      if (f.freeBreakfast && !h.freeBreakfast) return false;
      if (f.freeCancel && !h.freeCancel) return false;
      if (f.payAtHotel && !h.payAtHotel) return false;
      if (f.payNow && !h.payNow) return false;
      if (f.promosOnly && !h.hasPromo) return false;
      if (f.earnsPointsOnly && h.earnsPoints === false) return false;
      if (f.propTypes.length > 0 && !f.propTypes.includes(h.propType)) return false;
      if (f.amenities.length > 0 && !f.amenities.every((a) => h.amenities.includes(a))) return false;
      if (enforceCity && !includeAllCities && f.neighbourhood && h.neighbourhood !== f.neighbourhood) return false;
      if (enforceCity && !includeAllCities && f.landmark && h.landmark !== f.landmark) return false;
      return true;
    };

    let list = MOVE_HOTEL_CATALOGUE.filter((h) => matchesItem(h, true));
    // Cross-city fallback when user types a hotel name or city from another destination
    if (list.length === 0 && q && !bounds) {
      list = MOVE_HOTEL_CATALOGUE.filter((h) => matchesItem(h, false));
    }

    return list.sort((a, b) => {
      if (a.soldOut !== b.soldOut) return a.soldOut ? 1 : -1;
      if (state.hotelSortMode === 'price_asc') return a.priceMyr - b.priceMyr;
      if (state.hotelSortMode === 'rating_desc') return b.rating - a.rating;
      if (state.hotelSortMode === 'stars_desc') return b.stars - a.stars || b.rating - a.rating;
      return (b.hasPromo ? 1 : 0) - (a.hasPromo ? 1 : 0) || b.rating - a.rating;
    });
  }

  const SECONDARY_HOTEL_PHOTOS = [
    'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=420&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=420&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=420&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=420&q=80',
  ];

  function getHotelSecondaryPhoto(h, idx = 0) {
    if (h.photo2) return h.photo2;
    const hash = h.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return SECONDARY_HOTEL_PHOTOS[(hash + idx) % SECONDARY_HOTEL_PHOTOS.length];
  }

  function calcHotelTotalWithTaxesMyr(h, nights) {
    const rate = h.taxRate || 1.18;
    return Math.round(h.priceMyr * nights * rate);
  }

  function renderStarIconsHtml(stars) {
    let out = '';
    for (let i = 1; i <= 5; i += 1) {
      out += `<span class="mhr-star-ic ${i <= stars ? 'on' : 'off'}">★</span>`;
    }
    return out;
  }

  function getHotelPointsProfile(h) {
    if (!h) {
      return { earnsPoints: true, earnMult: 1, canFullPoints: true, maxCoverPct: 100 };
    }
    const idStr = String(h.id || h.hotelId || '');
    let hash = 0;
    for (let i = 0; i < idStr.length; i += 1) {
      hash = (hash * 31 + idStr.charCodeAt(i)) % 997;
    }

    const earnsPoints = h.earnsPoints !== false;
    let earnMult = 0;
    if (earnsPoints) {
      if (idStr === 'h-kl-w' || (h.stars === 5 && h.hasPromo && hash % 5 === 0)) {
        earnMult = 3;
      } else if (
        idStr === 'h-kl-parkroyal' ||
        idStr === 'h-kl-ascott' ||
        idStr === 'h-hkt-thanyapura' ||
        (h.hasPromo && h.stars >= 4 && hash % 3 !== 0)
      ) {
        earnMult = 2;
      } else {
        earnMult = 1;
      }
    }

    // Property-specific points redemption ceiling:
    // ~55% of stays allow 100% Full Points; ~45% cap points at 50% or 60% (cash base required)
    let maxCoverPct = 100;
    if (idStr === 'h-kl-chowkit' || idStr === 'h-kl-w') {
      maxCoverPct = 50;
    } else if (idStr === 'h-kl-ascott') {
      maxCoverPct = 60;
    } else if (
      idStr === 'h-kl-parkroyal' ||
      idStr === 'h-kl-tune' ||
      idStr === 'h-kl-aloft' ||
      idStr === 'h-hkt-thanyapura'
    ) {
      maxCoverPct = 100;
    } else if (!earnsPoints) {
      maxCoverPct = hash % 2 === 0 ? 50 : 100;
    } else if (hash % 10 < 4) {
      maxCoverPct = hash % 2 === 0 ? 60 : 50;
    }

    return {
      earnsPoints,
      earnMult,
      canFullPoints: maxCoverPct >= 100,
      maxCoverPct,
    };
  }

  function renderMoveHotelSplitCardHtml(h, hNights, isPinnedSpotlight) {
    const totalInclTaxMyr = calcHotelTotalWithTaxesMyr(h, hNights);
    const secondPhoto = getHotelSecondaryPhoto(h, 0);
    const roomCount = getMoveGuestCounts().rooms;
    const ptsProfile = getHotelPointsProfile(h);
    const featAmenity =
      h.highlightAmenity ||
      (h.amenities.includes('spa')
        ? 'Spa & wellness'
        : h.amenities.includes('pool')
        ? 'Outdoor pool'
        : 'High-speed WiFi');

    const inlineChips = [];
    if (h.freeBreakfast) {
      inlineChips.push({ label: '✓ Breakfast', green: true });
    } else if (h.freeCancel) {
      inlineChips.push({ label: '✓ Free cancel', green: true });
    } else if (h.payAtHotel) {
      inlineChips.push({ label: 'Pay at hotel', green: false });
    }
    if (h.freeBreakfast && h.freeCancel) {
      inlineChips.push({ label: 'Free cancel', green: true });
    } else {
      inlineChips.push({ label: featAmenity, green: false });
    }

    const reviewsCompact =
      h.reviews >= 1000 ? `${(h.reviews / 1000).toFixed(1)}k` : fmt(h.reviews);

    return `
      <article
        class="mhr-split-card ${isPinnedSpotlight ? 'is-pinned' : ''} ${h.soldOut ? 'is-soldout' : ''}"
        data-open-mhr-detail="${esc(h.id)}"
        role="button"
        tabindex="0"
      >
        <div class="mhr-sc-photos">
          <div class="mhr-sc-ph-top">
            <img src="${esc(h.photo)}" alt="${esc(h.name)}" loading="lazy" />
            ${
              h.soldOut
                ? '<span class="mhr-sc-tag is-sold">Sold out</span>'
                : h.hasPromo && h.promoLabel
                ? `<span class="mhr-sc-tag">${esc(h.promoLabel)}</span>`
                : ''
            }
          </div>
          <div class="mhr-sc-ph-bot">
            <img src="${esc(secondPhoto)}" alt="" loading="lazy" />
          </div>
        </div>

        <div class="mhr-sc-body">
          <div class="mhr-sc-head">
            <h3 class="mhr-sc-title">${esc(h.name)}</h3>
            <div class="mhr-sc-rating-badge" aria-label="Rated ${h.rating.toFixed(1)} out of 5 from ${fmt(h.reviews)} reviews">
              <span class="mhr-score-pill">${h.rating.toFixed(1)}</span>
              <span class="mhr-reviews-mini">${esc(reviewsCompact)}</span>
            </div>
          </div>

          <div class="mhr-sc-meta">
            <span class="mhr-sc-stars" aria-label="${h.stars} stars">${renderStarIconsHtml(h.stars)}</span>
            <span class="mhr-sc-sep" aria-hidden="true">·</span>
            <span class="mhr-sc-loc">${esc(h.distLabel)}</span>
          </div>

          <div class="mhr-sc-perks-inline">
            ${inlineChips
              .slice(0, 2)
              .map(
                (c) =>
                  `<span class="mhr-sc-chip ${c.green ? 'is-green' : ''}">${esc(c.label)}</span>`
              )
              .join('')}
          </div>

          <div class="mhr-sc-footer">
            <div class="mhr-sc-foot-left">
              ${
                !ptsProfile.earnsPoints
                  ? `<span class="mhr-pts-badge is-muted">Partner · No pts</span>`
                  : ptsProfile.earnMult > 1
                  ? `<span class="mhr-pts-badge is-boost">${hexTinySvg()}<span>${ptsProfile.earnMult}× Points</span></span>`
                  : `<span class="mhr-pts-badge">${hexTinySvg()}<span>Earns Points</span></span>`
              }
              <span class="mhr-sc-tax">${roomCount > 1 ? `${roomCount} rooms · ` : ''}${hNights} ${hNights === 1 ? 'night' : 'nights'} incl. tax</span>
            </div>

            <div class="mhr-sc-price-block">
              ${
                h.soldOut
                  ? '<span class="mhr-sold-lbl">Sold out</span>'
                  : `
                <div class="mhr-sc-nightly-row">
                  <strong class="mhr-sc-nightly">${esc(formatHotelAmount(h.priceMyr, false))}</strong>
                  <span class="mhr-sc-per">/night</span>
                </div>
                <span class="mhr-sc-total">Total <strong>${esc(formatHotelAmount(totalInclTaxMyr, false))}</strong></span>
              `
              }
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function openMoveHotelResults() {
    state.currentDetailView = 'move-hotel-results';
    state.hotelCameFromMap = false;
    const city = state.hotelCityKey || 'Kuala Lumpur';
    const hStart = state.moveHotelStartOffset;
    const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
    const hNights = hEnd - hStart;
    const gCounts = getMoveGuestCounts();
    const paxCount = gCounts.seated;
    const roomCount = gCounts.rooms;
    const f = state.hotelFilters;
    const activeCount = countActiveHotelFilters();
    const allResults = filterAndSortMoveHotels();
    const areaMeta = MOVE_HOTEL_AREA_META[city] || MOVE_HOTEL_AREA_META['Kuala Lumpur'];
    const showPts = state.hotelPriceUnit === 'pts';
    const cur = getHotelCurrencyObj();

    const pinnedHotel = state.hotelPinnedPropertyId
      ? MOVE_HOTEL_CATALOGUE.find((x) => x.id === state.hotelPinnedPropertyId)
      : null;

    if (pinnedHotel) {
      recordMoveHotelHistory({
        kind: 'hotel',
        label: pinnedHotel.name,
        city: pinnedHotel.city,
        area: pinnedHotel.neighbourhood,
        hotelId: pinnedHotel.id,
      });
    } else {
      recordMoveHotelHistory({
        kind: 'city',
        label: f.neighbourhood || city,
        city,
        area: f.neighbourhood || '',
        hotelId: '',
      });
    }
    if (state.moveVertical === 'hotels') renderMoveSearchCard();

    const regularResults = pinnedHotel
      ? allResults.filter((h) => h.id !== pinnedHotel.id)
      : allResults;
    const samplePins = (pinnedHotel ? [pinnedHotel, ...regularResults] : regularResults)
      .filter((h) => !h.soldOut)
      .slice(0, 3);
    const headerTitle = f.neighbourhood || city;
    const is45Stars = f.stars.length === 2 && f.stars.includes(4) && f.stars.includes(5);
    const sortLabelMap = {
      recommended: 'Recommended',
      price_asc: 'Lowest price',
      rating_desc: 'Top rated',
      stars_desc: '5★ first',
    };
    const activeSortShort = sortLabelMap[state.hotelSortMode] || 'Recommended';

    openDetail(
      `
        <div class="fl-page-wrap move-hotels-page">
          <!-- 1. Clean Stay Context Card (Destination/Hotel Search on Edit · Dates · Guests · Currency) -->
          <div class="fl-res-header-card move-hotel-head-card">
            <div class="mhr-head-top-row">
              <button type="button" class="mhr-dest-title-btn" data-open-hotel-dest-sheet="1" title="Search hotel name or city">
                <span>${esc(headerTitle)}</span>
                ${f.neighbourhood ? `<em class="fl-leg-step-pill">${esc(city)}</em>` : ''}
              </button>

              <div class="mhr-top-actions">
                <button type="button" class="mhr-currency-pill" data-open-hotel-currency="1" title="Switch currency">
                  <span>${esc(cur.code)}</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <button type="button" class="mhr-edit-stay-btn" data-open-hotel-dest-sheet="1" title="Search hotel name, city or edit stay">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                  <span>Edit</span>
                </button>
              </div>
            </div>

            <div class="mhr-stay-pills-row">
              <button type="button" class="move-res-date-link" data-open-move-cal="hotels-start">
                ${esc(formatOffsetShort(hStart))}–${esc(formatOffsetShort(hEnd))} (${hNights}N)
              </button>
              <button type="button" class="move-res-date-link" data-open-guests-sheet="hotels">
                ${roomCount} ${roomCount === 1 ? 'Room' : 'Rooms'} · ${paxCount} ${paxCount === 1 ? 'Guest' : 'Guests'}
              </button>
            </div>
          </div>

          <!-- 2. Crystal-Clear Action Bar (Filters · Sort · Cash/Pts) + Quick Filter Chips -->
          <div class="mhr-topnav-stack">
            <div class="mhr-primary-controls" role="toolbar" aria-label="Filter, sort and price display">
              <button type="button" class="mhr-action-pill ${activeCount > 0 ? 'has-active' : ''}" data-open-hotel-filters="1">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
                <span>Filters</span>
                ${activeCount > 0 ? `<b class="mhr-action-badge">${activeCount}</b>` : ''}
              </button>

              <button type="button" class="mhr-action-pill is-sort ${state.hotelSortMode !== 'recommended' ? 'has-active' : ''}" data-open-hotel-sort="1">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 16 4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16"/></svg>
                <span class="mhr-sort-lbl">Sort: <strong>${esc(activeSortShort)}</strong></span>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m6 9 6 6 6-6"/></svg>
              </button>

              <div class="mhr-mini-unit-seg" role="tablist" aria-label="Price display">
                <button type="button" class="mhr-unit-btn ${!showPts ? 'active' : ''}" data-mhr-unit="cash">${esc(cur.code)}</button>
                <button type="button" class="mhr-unit-btn ${showPts ? 'active' : ''}" data-mhr-unit="pts">Pts</button>
              </div>
            </div>

            <div class="mhr-quick-bar" role="toolbar" aria-label="Quick hotel filters">
              <button type="button" class="mhr-qchip ${f.earnsPointsOnly ? 'active' : ''}" data-mhr-quick="earnsPoints">${hexTinySvg()} Earns Points</button>
              <button type="button" class="mhr-qchip ${f.freeBreakfast ? 'active' : ''}" data-mhr-quick="freeBreakfast">Free breakfast</button>
              <button type="button" class="mhr-qchip ${f.freeCancel ? 'active' : ''}" data-mhr-quick="freeCancel">Free cancellation</button>
              <button type="button" class="mhr-qchip ${is45Stars ? 'active' : ''}" data-mhr-quick="stars45">4★ &amp; 5★</button>
              <button type="button" class="mhr-qchip ${f.payAtHotel ? 'active' : ''}" data-mhr-quick="payAtHotel">Pay at hotel</button>
              ${
                activeCount > 0
                  ? '<button type="button" class="mhr-qchip is-reset" data-mhr-reset-all="1">Reset ×</button>'
                  : ''
              }
            </div>
          </div>

          <!-- 3. Flyer Discount + "Show available hotels" Card (Adapted from Screenshot 1) -->
          <div class="mhr-flyer-card">
            <div class="mhr-flyer-top">
              <span class="mhr-flyer-badge">Flyer Discount</span>
              <span class="mhr-flyer-copy">Exclusive deals up to 55% for your flights booking</span>
              <span class="mhr-flyer-jet" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>
              </span>
            </div>
            <button
              type="button"
              class="mhr-avail-toggle-row ${state.hotelAvailableOnly ? 'is-on' : ''}"
              data-toggle-avail-hotels="1"
              role="switch"
              aria-checked="${state.hotelAvailableOnly ? 'true' : 'false'}"
            >
              <span>Show available hotels only</span>
              <span class="hf-switch-pill" aria-hidden="true"><i></i></span>
            </button>
          </div>

          <!-- 4. Clear Map Search Banner Card -->
          <button type="button" class="mhr-map-banner" data-open-hotel-map-preview="1">
            <div class="mhr-map-art" aria-hidden="true">
              <svg viewBox="0 0 180 68" fill="none" preserveAspectRatio="xMidYMid slice">
                <rect width="180" height="68" fill="#E6F2EC"/>
                <path d="M-10 52 C 40 38, 95 62, 190 28 L 190 74 L -10 74 Z" fill="#CFE8EE"/>
                <path d="M12 -6 L 48 72 M 94 -6 L 76 72 M 146 -6 L 164 72 M -8 24 L 188 16 M -8 44 L 188 38" stroke="#FFFFFF" stroke-width="3.2"/>
              </svg>
              <div class="mhr-map-pins">
                ${samplePins
                  .map(
                    (p, i) => `
                  <span class="mhr-mini-pin p-${i}">${esc(formatHotelAmount(p.priceMyr, false))}</span>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div class="mhr-map-copy">
              <div class="mhr-map-title-row">
                <span class="mhr-map-kicker">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>Map search</span>
                </span>
                <span class="mhr-map-cta-pill">View map ›</span>
              </div>
              <span class="mhr-map-sub">Compare ${fmt(areaMeta.totalMapStays)} stays &amp; area pins across ${esc(city)}</span>
            </div>
          </button>

          <!-- 5. Pinned "You searched for this hotel" Spotlight (Screenshot 1) -->
          ${
            pinnedHotel
              ? `
            <div class="mhr-searched-wrap">
              <div class="mhr-searched-head">
                <span class="mhr-searched-lbl">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                  <span>You searched for this hotel</span>
                </span>
                <button type="button" class="mhr-unpin-btn" data-mhr-clear-pin="1">Clear ×</button>
              </div>
              ${renderMoveHotelSplitCardHtml(pinnedHotel, hNights, true)}
            </div>
          `
              : ''
          }

          <!-- 6. Remaining Stays List -->
          <div class="fl-sort-bar" style="margin-top:4px;">
            <span class="fl-count-text">${
              pinnedHotel
                ? `More stays in ${esc(headerTitle)} (${regularResults.length})`
                : `${regularResults.length} ${regularResults.length === 1 ? 'property' : 'properties'} shown · ${hNights} ${hNights === 1 ? 'night' : 'nights'}`
            }</span>
            ${
              f.neighbourhood || f.landmark
                ? `<button type="button" class="mhr-active-area-pill" data-mhr-clear-area="1">${esc(f.neighbourhood || f.landmark)} ×</button>`
                : `<span style="font-size:11px;font-weight:700;color:#063F33;">+Bonus pts eligible</span>`
            }
          </div>

          ${
            regularResults.length === 0 && !pinnedHotel
              ? `
            <div class="fl-soldout-empty">
              <span class="fl-soldout-icon" style="background:#EAF6F0;color:#063F33;">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
              </span>
              <div class="fl-soldout-title">No stays match all filters</div>
              <p class="fl-soldout-desc">Try clearing a filter or searching another city or hotel name.</p>
              <button type="button" class="rev-cta-pill" style="max-width:200px;margin-top:6px;" data-mhr-reset-all="1">Reset all filters</button>
            </div>
          `
              : `
            <div class="mhr-cards-list">
              ${regularResults.map((h) => renderMoveHotelSplitCardHtml(h, hNights, false)).join('')}
            </div>
          `
          }
        </div>
      `,
      `
        <div class="mhr-floating-map-wrap">
          <button type="button" class="mhr-floating-map-pill" data-open-hotel-map-preview="1">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
            <span>Map</span>
          </button>
        </div>
      `
    );
  }

  /* ==========================================================================
     HOTEL PROPERTY DETAIL & ROOM SELECTION PAGE (Adapted from Screenshots 2–6)
     ========================================================================== */
  function getHotelDetailMeta(h) {
    const isThanyapura = h.id === 'h-hkt-thanyapura';
    const photos = [
      h.photo,
      getHotelSecondaryPhoto(h, 0),
      getHotelSecondaryPhoto(h, 2),
    ];

    const addressMap = {
      Phuket: isThanyapura
        ? '120, 120/1 Moo 7 Thepkasattri Road, Thep Krasattri, Thailand, 83110'
        : `${h.neighbourhood} Beach Road, Thalang District, Phuket 83110, Thailand`,
      'Kuala Lumpur': `198 Jalan Sultan Ismail, ${h.neighbourhood}, 50250 Kuala Lumpur, Malaysia`,
      Bali: `Jalan Petitenget, ${h.neighbourhood}, Badung, Bali 80361, Indonesia`,
      Penang: `166 Jalan Argyll, ${h.neighbourhood}, 10050 Penang, Malaysia`,
      'Ho Chi Minh City': `2 Lam Son Square, ${h.neighbourhood}, Ho Chi Minh City (Saigon), Vietnam`,
      Bangkok: `78 Soi Ton Son, Lumphini, Pathum Wan, Bangkok 10330, Thailand`,
      Jakarta: `District 8 SCBD Lot 28, Kebayoran Baru, South Jakarta 12190, Indonesia`,
      Singapore: `10 Cross Street, ${h.neighbourhood}, Singapore 048417`,
      'Da Nang': `Vo Nguyen Giap Street, ${h.neighbourhood}, Da Nang / Quang Nam, Vietnam`,
      Manila: `30th Street corner 5th Avenue, ${h.neighbourhood}, Metro Manila, Philippines`,
    };

    const poiMap = {
      Phuket: [
        { name: 'Ton Sai Waterfall', dist: '5.8 km' },
        { name: 'Mission Hills Golf Course', dist: '7.4 km' },
        { name: 'Sirinat National Park', dist: '8.9 km' },
        { name: 'Laguna Phuket Golf Club', dist: '9.2 km' },
      ],
      'Kuala Lumpur': [
        { name: 'Pavilion Kuala Lumpur', dist: '0.4 km' },
        { name: 'Petronas Twin Towers (KLCC)', dist: '1.3 km' },
        { name: 'TRX Exchange Mall', dist: '1.5 km' },
        { name: 'Jalan Alor Night Market', dist: '0.6 km' },
      ],
      Bali: [
        { name: 'Seminyak Beachfront', dist: '0.3 km' },
        { name: 'Potato Head Beach Club', dist: '0.8 km' },
        { name: 'Canggu Echo Beach', dist: '4.6 km' },
        { name: 'Ngurah Rai International Airport', dist: '11.4 km' },
      ],
      Penang: [
        { name: 'Armenian Street Heritage Zone', dist: '0.9 km' },
        { name: 'Gurney Drive Promenade', dist: '2.8 km' },
        { name: 'Chew Jetty Clan Waterfront', dist: '1.4 km' },
        { name: 'Penang International Airport', dist: '15.2 km' },
      ],
      'Ho Chi Minh City': [
        { name: 'Saigon Opera House', dist: '0.2 km' },
        { name: 'Nguyen Hue Walking Street', dist: '0.3 km' },
        { name: 'Ben Thanh Market', dist: '0.9 km' },
        { name: 'Tan Son Nhat Intl Airport (SGN)', dist: '7.1 km' },
      ],
      Bangkok: [
        { name: 'Lumphini Park', dist: '0.5 km' },
        { name: 'Siam Paragon & CentralWorld', dist: '1.2 km' },
        { name: 'ICONSIAM Riverside', dist: '4.2 km' },
        { name: 'Don Mueang Intl Airport (DMK)', dist: '22.5 km' },
      ],
      Jakarta: [
        { name: 'Pacific Place SCBD', dist: '0.4 km' },
        { name: 'Gelora Bung Karno (Senayan)', dist: '1.3 km' },
        { name: 'Grand Indonesia Mall', dist: '3.8 km' },
        { name: 'Soekarno-Hatta Airport (CGK)', dist: '25.4 km' },
      ],
      Singapore: [
        { name: 'Marina Bay Waterfront', dist: '0.7 km' },
        { name: 'Lau Pa Sat Hawker Market', dist: '0.3 km' },
        { name: 'Gardens by the Bay', dist: '1.6 km' },
        { name: 'Jewel Changi Airport (SIN)', dist: '18.2 km' },
      ],
      'Da Nang': [
        { name: 'My Khe Beachfront', dist: '0.2 km' },
        { name: 'Dragon Bridge', dist: '4.1 km' },
        { name: 'Hoi An Ancient Town', dist: '21.5 km' },
        { name: 'Da Nang Intl Airport (DAD)', dist: '6.8 km' },
      ],
      Manila: [
        { name: 'Bonifacio High Street', dist: '0.2 km' },
        { name: 'Greenbelt Makati', dist: '3.4 km' },
        { name: 'Intramuros Heritage District', dist: '10.8 km' },
        { name: 'Ninoy Aquino Airport (NAIA)', dist: '7.6 km' },
      ],
    };

    const allAmenities = [
      { label: 'Spa & wellness', icon: 'spa' },
      { label: 'Dry cleaning / laundry', icon: 'laundry' },
      { label: 'Free WiFi', icon: 'wifi' },
      { label: 'Garden & sun terrace', icon: 'garden' },
      { label: 'Fitness centre / Gym', icon: 'gym' },
      { label: 'Outdoor swimming pool', icon: 'pool' },
      { label: '24-hour front desk', icon: 'desk' },
      { label: 'Airport shuttle (surcharge)', icon: 'shuttle' },
      { label: 'Free guest parking', icon: 'parking' },
      { label: 'On-site restaurant & bar', icon: 'dining' },
    ];

    const base = h.priceMyr;
    const rooms = [
      {
        id: 'std-king',
        name: 'Standard, King',
        photo: getHotelSecondaryPhoto(h, 0),
        photoCount: 3,
        specs: ['Garden view', 'Sleeps 2', '30 m² / 323 ft²', 'King bed', 'Private bathroom', 'Air Conditioning', 'Non-smoking', 'Soundproofed'],
        rates: [
          {
            rateId: 'room-only',
            title: 'Room only',
            payPolicy: 'pay_now',
            payLabel: 'Pay now',
            refundable: false,
            breakfast: false,
            perks: ['Non-refundable', 'Free WiFi', 'Parking'],
            nightlyMyr: base,
          },
          {
            rateId: 'bb-flex',
            title: 'Bed & Breakfast · Flexible',
            payPolicy: 'pay_hotel',
            payLabel: 'Pay at hotel or online',
            refundable: true,
            breakfast: true,
            perks: ['Free cancellation', 'Daily breakfast for 2', 'Free WiFi'],
            nightlyMyr: Math.round(base * 1.14),
          },
        ],
      },
      {
        id: 'dlx-pool',
        name: 'Deluxe Pool Access, Twin',
        photo: h.photo,
        photoCount: 5,
        specs: ['Poolside terrace', 'Sleeps 2', '38 m² / 409 ft²', '2 Twin beds', 'Rainfall shower', 'Air Conditioning', 'Non-smoking', 'Espresso maker'],
        rates: [
          {
            rateId: 'dlx-ro',
            title: 'Room only · Member Saver',
            payPolicy: 'pay_now',
            payLabel: 'Pay now',
            refundable: true,
            breakfast: false,
            perks: ['Free cancellation', 'Free WiFi', 'Pool access'],
            nightlyMyr: Math.round(base * 1.22),
          },
          {
            rateId: 'dlx-bb',
            title: 'Breakfast Included + Late Check-out',
            payPolicy: 'pay_hotel',
            payLabel: 'Pay at hotel or online',
            refundable: true,
            breakfast: true,
            perks: ['Free cancellation', 'Daily breakfast for 2', '2:00 PM late check-out'],
            nightlyMyr: Math.round(base * 1.35),
          },
        ],
      },
    ];

    const subScores = [
      { label: 'Cleanliness', val: Math.min(5, +(h.rating + 0.1).toFixed(1)) },
      { label: 'Service', val: +h.rating.toFixed(1) },
      { label: 'Comfort', val: +h.rating.toFixed(1) },
      { label: 'Conditions', val: Math.max(3.8, +(h.rating - 0.1).toFixed(1)) },
      { label: 'Amenities', val: +h.rating.toFixed(1) },
      { label: 'Neighbourhood', val: isThanyapura ? 3.8 : Math.max(4.0, +(h.rating - 0.2).toFixed(1)) },
    ];

    const guestReviews = isThanyapura
      ? [
          {
            score: '4.8',
            verdict: 'Excellent sports & wellness retreat',
            source: 'MOVE Verified',
            body: 'Olympic pools, great gym facilities, and peaceful mountain surroundings in Thalang.',
            author: 'Oscar · 15 Jan 2026',
          },
          {
            score: '3.8',
            verdict: 'Quiet & restful stay',
            source: 'Expedia',
            body: 'Booked last minute near Phuket Airport — spotless rooms and very helpful wellness staff.',
            author: 'Claire · 23 May 2026',
          },
        ]
      : [
          {
            score: '4.9',
            verdict: 'Outstanding location & service',
            source: 'MOVE Verified',
            body: `Steps from ${h.landmark} with spotless rooms, smooth check-in, and great breakfast spread.`,
            author: 'Daniel · 18 Oct 2026',
          },
          {
            score: '4.5',
            verdict: 'Great value for couples',
            source: 'Expedia',
            body: 'Spacious king room, fast WiFi, and easy airport ride connection through MOVE.',
            author: 'Aisha · 02 Nov 2026',
          },
        ];

    const description = isThanyapura
      ? 'Located in Thep Krasattri (Thalang), Thanyapura Sports & Health Resort sits beside a lush national park, within a 15-minute drive of Phuket International Airport and Ton Sai Waterfall — featuring Olympic-standard aquatics, spa recovery, and organic dining.'
      : `Ideally situated in ${h.neighbourhood}, ${h.name} blends contemporary comfort with effortless access to ${h.landmark}. Guests enjoy curated wellness facilities, high-speed connectivity, and member rates.`;

    return {
      photos,
      totalPhotosCount: isThanyapura ? 126 : 64,
      address: addressMap[h.city] || addressMap['Kuala Lumpur'],
      pois: poiMap[h.city] || poiMap['Kuala Lumpur'],
      allAmenities,
      rooms,
      subScores,
      guestReviews,
      description,
      checkIn: '2:00 PM',
      checkOut: '12:00 PM',
      minAge: '18',
      importantNote: isThanyapura
        ? 'Optional buffet breakfast available on-site (approx. THB 500 for adults, THB 250 for children). Airport shuttle available upon request.'
        : 'Government tourism tax and local heritage fees (where applicable) may be collected at check-in. Photo ID required upon arrival.',
    };
  }

  function openMoveHotelDetail(hotelId, preserveScroll) {
    const prevScroll = preserveScroll && els.detailScroll ? els.detailScroll.scrollTop : 0;
    state.currentDetailView = 'move-hotel-detail';
    if (hotelId && hotelId !== state.hotelActiveId) {
      state.hotelActiveId = hotelId;
      state.hotelPhotoIdx = 0;
      state.hotelShowAllAmenities = false;
      state.hotelRoomFilter = 'all';
      state.hotelShowAllRoomSpecs = false;
      state.hotelExpandedInfo = '';
    }
    const h =
      MOVE_HOTEL_CATALOGUE.find((item) => item.id === state.hotelActiveId) ||
      MOVE_HOTEL_CATALOGUE[0];
    const meta = getHotelDetailMeta(h);
    const hStart = state.moveHotelStartOffset;
    const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
    const hNights = hEnd - hStart;
    const gCounts = getMoveGuestCounts();
    const paxCount = gCounts.seated;
    const roomCount = gCounts.rooms;
    const cur = getHotelCurrencyObj();
    const pIdx = ((state.hotelPhotoIdx || 0) % meta.photos.length + meta.photos.length) % meta.photos.length;
    const visibleAmenities = state.hotelShowAllAmenities
      ? meta.allAmenities
      : meta.allAmenities.slice(0, 6);
    const filteredRooms = meta.rooms;

    const lowestTotalMyr = calcHotelTotalWithTaxesMyr(h, hNights);
    const verdictWord = h.rating >= 4.5 ? 'Excellent!' : h.rating >= 4.0 ? 'Very Good' : 'Good';

    openDetail(
      `
        <div class="fl-page-wrap mhd-page">
          <!-- 1. Compact Stay Context Header + Edit & Currency -->
          <div class="fl-res-header-card mhd-top-bar">
            <div class="mhr-head-top-row">
              <div class="mhd-bar-title" title="${esc(h.name)}">${esc(h.name)}</div>
              <div class="mhr-top-actions">
                <button type="button" class="mhr-currency-pill" data-open-hotel-currency="1">
                  <span>${esc(cur.code)}</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <button type="button" class="mhr-edit-stay-btn" data-open-hotel-dest-sheet="1" title="Search hotel name, city or edit stay">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                  <span>Edit</span>
                </button>
              </div>
            </div>

            <div class="mhr-stay-pills-row">
              <button type="button" class="move-res-date-link" data-open-move-cal="hotels-start">
                ${esc(formatOffsetShort(hStart))}–${esc(formatOffsetShort(hEnd))} (${hNights}N)
              </button>
              <button type="button" class="move-res-date-link" data-open-guests-sheet="hotels">
                ${roomCount} ${roomCount === 1 ? 'Room' : 'Rooms'} · ${paxCount} ${paxCount === 1 ? 'Guest' : 'Guests'}
              </button>
            </div>
          </div>

          <!-- 2. Interactive Photo Gallery Hero + Photo Counter Pill -->
          <div class="mhd-gallery">
            <img src="${esc(meta.photos[pIdx])}" alt="${esc(h.name)}" />
            <button type="button" class="mhd-gal-arrow is-prev" data-mhd-photo-step="-1" aria-label="Previous photo">‹</button>
            <button type="button" class="mhd-gal-arrow is-next" data-mhd-photo-step="1" aria-label="Next photo">›</button>
            <div class="mhd-gal-dots">
              ${meta.photos
                .map(
                  (_, i) => `<span class="mhd-dot ${i === pIdx ? 'active' : ''}"></span>`
                )
                .join('')}
            </div>
            <span class="mhd-photo-count">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
              <span>${meta.totalPhotosCount}</span>
            </span>
          </div>

          <!-- 3. Property Headline, Score & Check-in / Check-out Pill -->
          <section class="hf-card mhd-summary-card">
            <h1 class="mhd-title">${esc(h.name)}</h1>
            <div class="mhd-score-line">
              <span class="mhr-score-pill">${h.rating.toFixed(1)}/5</span>
              <span class="mhr-reviews-cnt">${fmt(h.reviews)} reviews</span>
              <span class="mhr-sc-stars">${renderStarIconsHtml(h.stars)}</span>
            </div>

            <div class="mhd-checkin-bar">
              <div class="mhd-ci-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                <span>Check-in <strong>${esc(meta.checkIn)}</strong></span>
              </div>
              <span class="mhd-ci-sep"></span>
              <div class="mhd-ci-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span>Check-out <strong>${esc(meta.checkOut)}</strong></span>
              </div>
            </div>
          </section>

          <!-- 4. Top Amenities (2-Column Grid + Expandable) -->
          <section class="hf-card">
            <div class="hf-card-head">
              <span class="hf-card-title">Top amenities</span>
            </div>
            <div class="mhd-amenities-grid">
              ${visibleAmenities
                .map(
                  (am) => `
                <div class="mhd-am-item">
                  <span class="mhd-am-dot">✓</span>
                  <span>${esc(am.label)}</span>
                </div>
              `
                )
                .join('')}
            </div>
            <button type="button" class="hf-more-link" data-mhd-toggle-amenities="1">
              ${state.hotelShowAllAmenities ? 'Show fewer amenities' : 'See all amenities'}
            </button>
          </section>

          <!-- 5. Explore the Area (Mini Map Card + Address + Nearby Landmarks) -->
          <section class="hf-card">
            <div class="hf-card-head">
              <span class="hf-card-title">Explore the area</span>
              <span class="hf-card-meta">${esc(h.neighbourhood)}</span>
            </div>

            <button type="button" class="mhd-mini-map-card" data-open-hotel-map-preview="1">
              <div class="mhd-mini-map-art">
                <svg viewBox="0 0 320 84" fill="none" preserveAspectRatio="xMidYMid slice">
                  <rect width="320" height="84" fill="#EAF2EE"/>
                  <path d="M0 64 C 85 40, 190 76, 320 34 L 320 84 L 0 84 Z" fill="#CFE7EE"/>
                  <path d="M36 0 L 82 84 M 176 0 L 148 84 M 262 0 L 288 84 M 0 28 L 320 18 M 0 54 L 320 46" stroke="#FFFFFF" stroke-width="4"/>
                </svg>
                <span class="mhd-map-center-pin">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"/></svg>
                </span>
              </div>
              <span class="mhd-view-map-cta">View hotel on the map</span>
            </button>

            <p class="mhd-address">${esc(meta.address)}</p>

            <div class="mhd-poi-list">
              ${meta.pois
                .map(
                  (poi) => `
                <div class="mhd-poi-row">
                  <span class="mhd-poi-name">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    <span>${esc(poi.name)}</span>
                  </span>
                  <span class="mhd-poi-dist">${esc(poi.dist)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </section>

          <!-- 6. Select Room Section (Direct Room & Rate Plan Cards) -->
          <section class="mhd-rooms-section" id="mhdRoomsSection">
            <div class="mhd-sec-heading">Select room</div>

            <div class="mhd-rooms-stack">
              ${filteredRooms
                .map((rm) => {
                  const specsShown = state.hotelShowAllRoomSpecs ? rm.specs : rm.specs.slice(0, 6);
                  return `
                    <div class="hf-card mhd-room-card">
                      <div class="mhd-room-photo">
                        <img src="${esc(rm.photo)}" alt="${esc(rm.name)}" loading="lazy" />
                        <span class="mhd-photo-count is-sm">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
                          <span>${rm.photoCount}</span>
                        </span>
                      </div>

                      <h3 class="mhd-room-title">${esc(rm.name)}</h3>
                      <div class="mhd-room-specs">
                        ${specsShown
                          .map((sp) => `<span class="mhd-spec-item"><i>✓</i> ${esc(sp)}</span>`)
                          .join('')}
                      </div>
                      ${
                        rm.specs.length > 6
                          ? `<button type="button" class="hf-more-link" style="margin-top:6px;" data-mhd-toggle-specs="1">${
                              state.hotelShowAllRoomSpecs ? 'Show less' : '+ Show all room details'
                            }</button>`
                          : ''
                      }

                      <div class="mhd-rates-list">
                        ${rm.rates
                          .map((rt) => {
                            const exactTotalTaxMyr = +(
                              rt.nightlyMyr * roomCount * hNights * (h.taxRate || 1.18)
                            ).toFixed(2);
                            const rateTotalTaxMyr = Math.round(exactTotalTaxMyr);
                            const ptsProf = getHotelPointsProfile(h);
                            const earnsPtsFlag = ptsProf.earnsPoints;
                            const tierMult = getPointsbackInternalMult();
                            const earnPts = earnsPtsFlag
                              ? Math.max(1, Math.round(exactTotalTaxMyr * 0.5 * ptsProf.earnMult * tierMult))
                              : 0;
                            return `
                              <div class="mhd-rate-box">
                                <div class="mhd-rate-top">
                                  <div>
                                    <strong class="mhd-rate-title">${esc(rt.title)}</strong>
                                    <div class="mhd-rate-pay">${esc(rt.payLabel)}</div>
                                  </div>
                                  <div class="mhd-rate-price-col">
                                    <strong class="mhd-rate-nightly">${esc(formatHotelAmount(rt.nightlyMyr, false))}</strong>
                                    <span class="mhd-rate-unit">/ night</span>
                                  </div>
                                </div>

                                <div class="mhd-rate-perks">
                                  ${rt.perks.map((pk) => `<span>✓ ${esc(pk)}</span>`).join('')}
                                </div>

                                <div class="mhd-rate-total-line">
                                  Total price: <strong>${esc(
                                    state.hotelPriceUnit === 'pts'
                                      ? formatHotelAmount(rateTotalTaxMyr, false)
                                      : formatHotelExactAmount(exactTotalTaxMyr)
                                  )}</strong>
                                  <span>${roomCount} ${roomCount === 1 ? 'room' : 'rooms'} × ${hNights} ${hNights === 1 ? 'night' : 'nights'} incl. taxes &amp; fees</span>
                                </div>

                                <button
                                  type="button"
                                  class="mhd-select-room-btn"
                                  data-book-mhd-rate="${esc(h.id)}|${esc(rm.id)}|${esc(rt.rateId)}"
                                >Select room</button>

                                <div class="mhd-earn-pts-foot ${earnsPtsFlag ? '' : 'is-no-earn'}">
                                  ${
                                    earnsPtsFlag
                                      ? `${hexTinySvg()}<span>Earn +${fmt(earnPts)} AirAsia Points${
                                          ptsProf.earnMult > 1 ? ` · ${ptsProf.earnMult}× Hotel` : ''
                                        }</span>`
                                      : `<span class="mhd-no-earn-badge">ⓘ</span><span>Partner rate · Does not earn AirAsia Points</span>`
                                  }
                                </div>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </section>

          <!-- 7. Guest Reviews Section (Screenshot 5 — Category Bars + Verified Review Cards) -->
          <section class="hf-card">
            <div class="hf-card-head">
              <span class="hf-card-title">Reviews</span>
              <span class="hf-card-meta">${fmt(h.reviews)} verified</span>
            </div>

            <div class="mhd-rev-summary">
              <span class="mhr-score-pill is-lg">${h.rating.toFixed(1)}/5</span>
              <div>
                <strong style="display:block;font-size:14px;font-weight:800;color:var(--text-primary);">${verdictWord}</strong>
                <span style="font-size:11.5px;color:var(--text-secondary);">${fmt(h.reviews)} guest reviews</span>
              </div>
            </div>

            <div class="mhd-subscores-grid">
              ${meta.subScores
                .map(
                  (sc) => `
                <div class="mhd-subscore-item">
                  <div class="mhd-ss-top">
                    <span>${esc(sc.label)}</span>
                    <strong>${sc.val.toFixed(1)}</strong>
                  </div>
                  <div class="mhd-ss-track"><i style="width:${Math.round((sc.val / 5) * 100)}%;"></i></div>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="mhd-reviews-scroll">
              ${meta.guestReviews
                .map(
                  (rv) => `
                <div class="mhd-review-card">
                  <div class="mhd-rv-top">
                    <div style="display:flex;align-items:center;gap:6px;">
                      <span class="mhr-score-pill">${esc(rv.score)}</span>
                      <strong class="mhd-rv-verdict">${esc(rv.verdict)}</strong>
                    </div>
                    <span class="mhd-rv-src">${esc(rv.source)}</span>
                  </div>
                  <p class="mhd-rv-body">${esc(rv.body)}</p>
                  <span class="mhd-rv-author">${esc(rv.author)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </section>

          <!-- 8. Clean Expandable Info Cards (Screenshot 6 — Description, Policies & Important Info) -->
          <section class="hf-card mhd-info-accordion">
            ${[
              {
                key: 'desc',
                title: 'Description',
                preview: meta.description.slice(0, 96) + '...',
                full: meta.description,
              },
              {
                key: 'policies',
                title: 'Policies & Children / Extra Beds',
                preview: `Check-in ${meta.checkIn} · Check-out ${meta.checkOut} · Minimum check-in age: ${meta.minAge}`,
                full: `Check-in from ${meta.checkIn}, Check-out before ${meta.checkOut}. Minimum check-in age: ${meta.minAge}. Extra beds & infant cots are subject to room type availability upon request.`,
              },
              {
                key: 'important',
                title: 'Important information',
                preview: meta.importantNote.slice(0, 88) + '...',
                full: meta.importantNote,
              },
            ]
              .map((sec) => {
                const isExp = state.hotelExpandedInfo === sec.key;
                return `
                  <button type="button" class="mhd-acc-row ${isExp ? 'is-open' : ''}" data-mhd-toggle-info="${esc(sec.key)}">
                    <div class="mhd-acc-head">
                      <strong>${esc(sec.title)}</strong>
                      <span>${isExp ? 'Show less −' : 'Read more +'}</span>
                    </div>
                    <p class="mhd-acc-body">${esc(isExp ? sec.full : sec.preview)}</p>
                  </button>
                `;
              })
              .join('')}
          </section>
        </div>
      `,
      `
        <div class="mhd-sticky-bar">
          <div class="mhd-sb-left">
            <div>
              <strong class="mhd-sb-price">${esc(formatHotelAmount(h.priceMyr, false))}</strong>
              <span class="mhd-sb-unit">/ night</span>
            </div>
            <span class="mhd-sb-total">Total ${esc(formatHotelAmount(lowestTotalMyr, false))} incl. taxes</span>
          </div>
          <button type="button" class="mhd-sb-cta" data-mhd-jump-rooms="1">Select room</button>
        </div>
      `
    );

    if (preserveScroll && els.detailScroll) {
      els.detailScroll.scrollTop = prevScroll;
    }
  }

  // =========================================================================
  // DEDICATED HOTEL BOOKING FLOW: TRIP DETAILS -> CHECKOUT -> VOUCHERS & POINTS
  // =========================================================================
  const HOTEL_VOUCHERS_LIST = [
    {
      code: 'HOTEL10',
      kind: 'pct',
      pct: 0.1,
      maxOffMyr: 180,
      minStayMyr: 0,
      validUntil: '8 Dec 2026',
      terms: '10% off eligible stays · Max discount MYR 180',
    },
    {
      code: 'HOTEL15',
      kind: 'flat',
      flatMyr: 100,
      minStayMyr: 600,
      validUntil: '8 Dec 2026',
      terms: 'MYR 100 off stays from MYR 600',
    },
    {
      code: 'ALLSTARS10',
      kind: 'pct',
      pct: 0.1,
      maxOffMyr: 250,
      minStayMyr: 0,
      validUntil: '31 Dec 2026',
      terms: '10% off any room · Valid through 31 Dec 2026',
    },
    {
      code: 'HOTELS5',
      kind: 'flat',
      flatMyr: 20,
      minStayMyr: 0,
      validUntil: '31 Dec 2026',
      terms: 'Instant stay discount · No minimum spend',
    },
    {
      code: 'ALLSTARS',
      kind: 'flat',
      flatMyr: 100,
      minStayMyr: 500,
      validUntil: '31 Dec 2026',
      terms: 'MYR 100 off stays from MYR 500',
    },
  ];

  const HOTEL_NATIONALITIES_LIST = [
    'Australia',
    'Austria',
    'Azerbaijan',
    'Bahamas',
    'Bahrain',
    'Bangladesh',
    'Barbados',
    'Belarus',
    'Belgium',
    'Belize',
    'Benin',
    'Bermuda',
    'Bhutan',
    'Bolivia',
    'Bosnia And Herzegovina',
    'Brazil',
    'Brunei',
    'Cambodia',
    'Canada',
    'China',
    'Denmark',
    'Egypt',
    'Finland',
    'France',
    'Germany',
    'Hong Kong',
    'India',
    'Indonesia',
    'Ireland',
    'Italy',
    'Japan',
    'Laos',
    'Macau',
    'Malaysia',
    'Maldives',
    'Myanmar',
    'Netherlands',
    'New Zealand',
    'Norway',
    'Philippines',
    'Poland',
    'Portugal',
    'Qatar',
    'Saudi Arabia',
    'Singapore',
    'South Korea',
    'Spain',
    'Sri Lanka',
    'Sweden',
    'Switzerland',
    'Taiwan',
    'Thailand',
    'Turkey',
    'United Arab Emirates',
    'United Kingdom',
    'United States',
    'Vietnam',
  ];

  const HOTEL_SPECIAL_REQUEST_CHIPS = [
    'High floor',
    'Quiet room',
    'Non-smoking room',
    'Early check-in',
    'Late check-out',
    'Twin / King preference',
  ];

  let _hotelGuaranteeTimerId = null;
  let _hotelGuaranteeSecsLeft = 14 * 60 + 53;

  function ensureHotelGuaranteeTimer() {
    if (_hotelGuaranteeTimerId) return;
    _hotelGuaranteeTimerId = setInterval(() => {
      if (state.currentDetailView !== 'move-hotel-checkout' || els.detailOverlay.hidden) {
        clearInterval(_hotelGuaranteeTimerId);
        _hotelGuaranteeTimerId = null;
        return;
      }
      if (_hotelGuaranteeSecsLeft > 0) _hotelGuaranteeSecsLeft -= 1;
      const badge = document.getElementById('hckGuaranteeTimer');
      if (badge) {
        const mins = String(Math.floor(_hotelGuaranteeSecsLeft / 60)).padStart(2, '0');
        const secs = String(_hotelGuaranteeSecsLeft % 60).padStart(2, '0');
        badge.textContent = `00:${mins}:${secs}`;
      }
    }, 1000);
  }

  function formatHotelTimerLabel() {
    const mins = String(Math.floor(_hotelGuaranteeSecsLeft / 60)).padStart(2, '0');
    const secs = String(_hotelGuaranteeSecsLeft % 60).padStart(2, '0');
    return `00:${mins}:${secs}`;
  }

  function resolveHotelVoucher(codeRaw, grossMyr) {
    const code = String(codeRaw || '').trim().toUpperCase();
    if (!code) return null;

    // Hidden Easter Egg: 99% off stay price (never listed in HOTEL_VOUCHERS_LIST)
    if (code === 'FUCKMINGWAI') {
      const secretOff = +(grossMyr * 0.99).toFixed(2);
      return {
        code: 'FUCKMINGWAI',
        isSecret: true,
        eligible: true,
        discountMyr: secretOff,
        validUntil: 'Unlimited VIP',
        terms: '99% OFF · Executive Easter Egg Override',
      };
    }

    const found = HOTEL_VOUCHERS_LIST.find((v) => v.code === code);
    if (!found) return null;

    const eligible = grossMyr >= (found.minStayMyr || 0);
    let rawOff = 0;
    if (found.kind === 'pct') {
      rawOff = +(grossMyr * found.pct).toFixed(2);
      if (found.maxOffMyr) rawOff = Math.min(found.maxOffMyr, rawOff);
    } else {
      rawOff = +(found.flatMyr || 0).toFixed(2);
    }
    rawOff = Math.min(rawOff, +(grossMyr * 0.95).toFixed(2));

    return {
      code: found.code,
      isSecret: false,
      eligible,
      minStayMyr: found.minStayMyr || 0,
      discountMyr: eligible ? rawOff : rawOff,
      potentialMyr: rawOff,
      validUntil: found.validUntil,
      terms: found.terms,
    };
  }

  function getActiveHotelGuest() {
    const list = state.hotelSavedGuests || [];
    return list.find((g) => g.id === state.hotelActiveGuestId) || list[0] || {
      id: 'g-oli',
      name: 'Olivier Mermet',
      dob: '4 Jun 1986',
      gender: 'Male',
      nationality: 'France',
    };
  }

  function computeHotelBookingPricing() {
    const draft = state.hotelBookingDraft;
    if (!draft) return null;

    const hotelObj = MOVE_HOTEL_CATALOGUE.find((x) => x.id === draft.hotelId) || draft;
    const profile = getHotelPointsProfile(hotelObj);

    const grossMyr = +(draft.grossMyr || 968.74).toFixed(2);
    const activeVoucher = resolveHotelVoucher(state.hotelAppliedVoucherCode, grossMyr);
    const voucherDiscountMyr =
      activeVoucher && activeVoucher.eligible ? +activeVoucher.discountMyr.toFixed(2) : 0;
    const afterVoucherMyr = Math.max(0.5, +(grossMyr - voucherDiscountMyr).toFixed(2));

    // Hotel-specific Points Curve (never exposed as a per-point rate):
    // - Eligible MOVE stays allow up to 100% Full Points when wallet covers fullStayPtsEquivalent.
    // - Points-capped properties cap points coverage at 50% or 60%, retaining a mandatory cash base.
    const HOTEL_INTERNAL_PTS_FACTOR = 115;
    const fullStayPtsEquivalent = Math.max(1, Math.ceil(afterVoucherMyr * HOTEL_INTERNAL_PTS_FACTOR));
    const maxCoverPct = profile.maxCoverPct;
    const hotelAllowsFullPts = profile.canFullPoints;
    const stayPointsCap = hotelAllowsFullPts
      ? fullStayPtsEquivalent
      : Math.max(1, Math.floor((fullStayPtsEquivalent * maxCoverPct) / 100));

    const walletPts = Math.max(0, Math.floor(state.points || 0));
    const maxUsablePts = Math.min(walletPts, stayPointsCap);
    const canCoverFullPts =
      hotelAllowsFullPts && walletPts >= fullStayPtsEquivalent && fullStayPtsEquivalent > 0;

    let mode = String(state.hotelPtsAllocMode || '0');
    if (maxUsablePts <= 0) {
      mode = '0';
    }

    let customPct = Math.max(0, Math.min(100, Number(state.hotelCustomPct) || 50));

    let ptsUsed = 0;
    if (maxUsablePts > 0 && mode !== '0') {
      if (mode === '100') {
        ptsUsed = canCoverFullPts ? fullStayPtsEquivalent : maxUsablePts;
        customPct = 100;
      } else if (mode === '25') {
        ptsUsed = Math.max(1, Math.round(maxUsablePts * 0.25));
      } else if (mode === '50') {
        ptsUsed = Math.max(1, Math.round(maxUsablePts * 0.5));
      } else if (mode === '75') {
        ptsUsed = Math.max(1, Math.round(maxUsablePts * 0.75));
      } else if (mode === 'custom') {
        if (typeof state.hotelCustomPts === 'number' && !Number.isNaN(state.hotelCustomPts)) {
          ptsUsed = Math.max(0, Math.min(maxUsablePts, Math.round(state.hotelCustomPts)));
          customPct = maxUsablePts > 0 ? Math.round((ptsUsed / maxUsablePts) * 100) : 0;
          state.hotelCustomPct = customPct;
        } else {
          ptsUsed = Math.round((maxUsablePts * customPct) / 100);
        }
      }
    }

    const isFullPtsActive = canCoverFullPts && mode === '100';
    const isHybridActive = mode !== '0' && !isFullPtsActive && maxUsablePts > 0;

    let ptsDiscountMyr = 0;
    let finalCashMyr = afterVoucherMyr;
    if (hotelAllowsFullPts && ptsUsed >= fullStayPtsEquivalent) {
      ptsDiscountMyr = afterVoucherMyr;
      finalCashMyr = 0;
    } else if (ptsUsed > 0) {
      const coveredFrac = Math.min(maxCoverPct / 100, ptsUsed / fullStayPtsEquivalent);
      ptsDiscountMyr = Math.min(
        Math.max(0, +(afterVoucherMyr - 0.5).toFixed(2)),
        +(afterVoucherMyr * coveredFrac).toFixed(2)
      );
      finalCashMyr = Math.max(0.5, +(afterVoucherMyr - ptsDiscountMyr).toFixed(2));
    }

    const tierMult = getPointsbackInternalMult();
    const earnsPoints = profile.earnsPoints;
    const hotelEarnMult = profile.earnMult;
    const fullCashEarnedPts = earnsPoints
      ? Math.max(1, Math.round(afterVoucherMyr * 0.5 * hotelEarnMult * tierMult))
      : 0;
    const earnedPts =
      earnsPoints && finalCashMyr > 0
        ? Math.max(1, Math.round(finalCashMyr * 0.5 * hotelEarnMult * tierMult))
        : 0;

    const rawPtsPct = afterVoucherMyr > 0 ? Math.round((ptsDiscountMyr / afterVoucherMyr) * 100) : 0;
    const ptsVisualShare =
      ptsUsed === 0
        ? 0
        : finalCashMyr === 0
        ? 100
        : Math.max(14, Math.min(86, rawPtsPct));
    const cashVisualShare = 100 - ptsVisualShare;

    const p25 = maxUsablePts > 0 ? Math.max(1, Math.round(maxUsablePts * 0.25)) : 0;
    const p50 = maxUsablePts > 0 ? Math.max(1, Math.round(maxUsablePts * 0.5)) : 0;
    const p75 = maxUsablePts > 0 ? Math.max(1, Math.round(maxUsablePts * 0.75)) : 0;
    const pMax = maxUsablePts;

    return {
      grossMyr,
      activeVoucher: activeVoucher && activeVoucher.eligible ? activeVoucher : null,
      voucherDiscountMyr,
      afterVoucherMyr,
      fullStayPtsEquivalent,
      stayPointsCap,
      maxCoverPct,
      hotelAllowsFullPts,
      canCoverFullPts,
      walletPts,
      maxUsablePts,
      mode,
      customPct,
      isFullPtsActive,
      isHybridActive,
      p25,
      p50,
      p75,
      pMax,
      ptsUsed,
      ptsDiscountMyr,
      finalCashMyr,
      earnsPoints,
      hotelEarnMult,
      tierMult,
      fullCashEarnedPts,
      earnedPts,
      ptsVisualShare,
      cashVisualShare,
    };
  }

  function renderVoucherTicketIconSvg(isSecret) {
    if (isSecret) {
      return `
        <div class="hvch-ticket-emblem is-secret" aria-hidden="true">
          <span class="hvch-secret-spark">99%</span>
        </div>
      `;
    }
    return `
      <div class="hvch-ticket-emblem" aria-hidden="true">
        <span class="hvch-stub"></span>
        <span class="hvch-pct-badge">%</span>
      </div>
    `;
  }

  function startHotelBookingFromRate(hotelId, roomId, rateId) {
    const h = MOVE_HOTEL_CATALOGUE.find((item) => item.id === hotelId) || MOVE_HOTEL_CATALOGUE[0];
    const meta = getHotelDetailMeta(h);
    const rm = meta.rooms.find((r) => r.id === roomId) || meta.rooms[0];
    const rt = rm.rates.find((x) => x.rateId === rateId) || rm.rates[0];
    const hStart = state.moveHotelStartOffset;
    const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
    const hNights = hEnd - hStart;
    const gCounts = getMoveGuestCounts();
    const paxCount = gCounts.seated;
    const roomCount = gCounts.rooms;

    const exactGrossMyr = +(rt.nightlyMyr * roomCount * hNights * (h.taxRate || 1.18)).toFixed(2);
    const baseRoomMyr = +(rt.nightlyMyr * roomCount * hNights).toFixed(2);
    const taxesFeesMyr = Math.max(0, +(exactGrossMyr - baseRoomMyr).toFixed(2));

    state.hotelActiveId = h.id;
    state.hotelBookingDraft = {
      hotelId: h.id,
      hotelName: h.name,
      city: h.city,
      earnsPoints: h.earnsPoints !== false,
      roomId: rm.id,
      roomName: rm.name.replace(/\s+Room$/i, ', King').includes('Standard')
        ? rm.id.endsWith('std')
          ? 'Standard, King'
          : rm.name
        : rm.name,
      roomDisplayTitle: rm.id.endsWith('std') ? 'Standard, King' : rm.name,
      rateId: rt.rateId,
      rateTitle: rt.title,
      payLabel: rt.payLabel,
      freeCancel: Boolean(rt.freeCancel),
      breakfast: Boolean(rt.breakfast),
      photo: rm.photo || h.photo,
      checkInTime: meta.checkIn || '2:00 PM',
      checkOutTime: meta.checkOut || '12:00 PM',
      startOffset: hStart,
      endOffset: hEnd,
      nights: hNights,
      rooms: roomCount,
      guests: paxCount,
      hasParking: h.amenities.includes('parking'),
      hasWifi: h.amenities.includes('wifi'),
      nightlyMyr: rt.nightlyMyr,
      baseRoomMyr,
      taxesFeesMyr,
      grossMyr: exactGrossMyr,
    };

    // Pre-select Full Points / Max Hybrid if member browsed in Points mode, else Full Cash
    state.hotelCustomPts = null;
    state.hotelPtsInputRaw = null;
    if (state.hotelPriceUnit === 'pts' && state.points > 0) {
      state.hotelPtsAllocMode = '100';
      state.hotelUsePoints = true;
    } else {
      state.hotelPtsAllocMode = '0';
      state.hotelUsePoints = false;
    }
    _hotelGuaranteeSecsLeft = 14 * 60 + 53;
    openMoveHotelTripDetails(false);
  }

  function openMoveHotelTripDetails(preserveScroll) {
    const draft = state.hotelBookingDraft;
    if (!draft) return;
    state.currentDetailView = 'move-hotel-trip';
    const prevScroll = preserveScroll && els.detailScroll ? els.detailScroll.scrollTop : 0;
    const guest = getActiveHotelGuest();
    const pricing = computeHotelBookingPricing();

    const dateSpanLabel = `${formatOffsetWithWeekday(draft.startOffset)} – ${formatOffsetWithWeekday(
      draft.endOffset
    )} · ${draft.nights} ${draft.nights === 1 ? 'night' : 'nights'}`;
    const selectedReqs = state.hotelSpecialRequests || [];

    openDetail(
      `
        <div class="fl-page-wrap htd-wrap">
          <div class="htd-top-head">
            <h2 class="detail-headline" style="margin:0;">Trip details</h2>
            <div class="htd-step-bar">
              <span class="htd-step-pill is-active">1. Trip details</span>
              <span class="htd-step-arrow">→</span>
              <span class="htd-step-pill">2. Checkout</span>
            </div>
          </div>

          <!-- 1. Hotel & Room Summary Card -->
          <section class="hf-card htd-hotel-card">
            <div class="htd-card-head-row">
              <h3 class="htd-sec-title">Hotel</h3>
              ${
                pricing.earnsPoints
                  ? `<span class="htd-earn-pill is-yes">${hexTinySvg()} <span>Earns up to +${fmt(
                      pricing.fullCashEarnedPts
                    )} pts${pricing.hotelEarnMult > 1 ? ` (${pricing.hotelEarnMult}×)` : ''}</span></span>`
                  : `<span class="htd-earn-pill is-no">Partner rate · No points earned</span>`
              }
            </div>

            <div class="htd-prop-name">${esc(draft.hotelName)}</div>

            <div class="htd-stay-media-row">
              <div class="htd-room-thumb">
                <img src="${esc(draft.photo)}" alt="${esc(draft.roomDisplayTitle)}" />
              </div>
              <div class="htd-stay-dates">
                <strong>${esc(dateSpanLabel)}</strong>
                <span>Check in ${esc(draft.checkInTime)} · Check out ${esc(draft.checkOutTime)}</span>
              </div>
            </div>

            <div class="htd-room-box">
              <div class="htd-room-box-top">
                <strong>${esc(draft.roomDisplayTitle)}</strong>
                <span class="htd-rate-tag">${esc(draft.rateTitle)}</span>
              </div>
              <div class="htd-room-sub">${draft.rooms || 1} ${(draft.rooms || 1) === 1 ? 'room' : 'rooms'} · ${draft.guests} ${draft.guests === 1 ? 'guest' : 'guests'}</div>
              <div class="htd-room-perks">
                <span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>
                  Free WiFi
                </span>
                ${
                  draft.breakfast
                    ? `<span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>
                        Breakfast included
                      </span>`
                    : draft.hasParking
                    ? `<span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="8" rx="2"/><path d="M5 11 7 6h10l2 5"/><circle cx="7.5" cy="15.5" r="1"/><circle cx="16.5" cy="15.5" r="1"/></svg>
                        Parking
                      </span>`
                    : `<span>✓ Instant confirmation</span>`
                }
              </div>
            </div>
          </section>

          <!-- 2. ID Verification Notice -->
          <div class="htd-id-notice" role="note">
            <span class="htd-id-icon" aria-hidden="true">i</span>
            <p>Please enter the details of the guest who will be checking in. All information must match the identification document presented at check-in.</p>
          </div>

          <!-- 3. Who's Checking In + Contact Details Card -->
          <section class="hf-card htd-guest-card">
            <div class="htd-card-head-row">
              <h3 class="htd-sec-title">Who’s checking in?</h3>
              <span class="htd-added-pill">1/1 added</span>
            </div>

            <div class="htd-guest-row">
              <span class="htd-check-box" aria-hidden="true">✓</span>
              <div class="htd-guest-meta">
                <strong>${esc(guest.name)}</strong>
                <span>${esc(guest.dob)} · ${esc(guest.gender)} · ${esc(guest.nationality)}</span>
              </div>
              <button type="button" class="htd-icon-edit-btn" data-htd-edit-guest="${esc(guest.id)}" aria-label="Edit guest details">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              </button>
            </div>

            <div class="htd-saved-btn-wrap">
              <button type="button" class="htd-saved-guests-btn" data-htd-saved-guests="1">
                <span class="htd-plus-dot">+</span>
                <span>View saved guests</span>
              </button>
            </div>

            <div class="htd-divider"></div>

            <div class="htd-contact-block">
              <div class="htd-contact-title">Contact details</div>
              <p class="htd-contact-sub">We’ll send your booking confirmation and any updates to below email and mobile number</p>

              <button type="button" class="htd-contact-row" data-htd-edit-contact="1">
                <span class="htd-mail-ico" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                </span>
                <span class="htd-contact-vals">
                  <strong>${esc(state.hotelContactEmail)}</strong>
                  <span>${esc(state.hotelContactPhone)}</span>
                </span>
                <span class="htd-chevron" aria-hidden="true">›</span>
              </button>
            </div>
          </section>

          <!-- 4. Special Requests (Optional) -->
          <section class="hf-card htd-req-card">
            <div class="htd-req-head">
              <h3 class="htd-sec-title">Special requests <span class="htd-opt-lbl">(Optional)</span></h3>
            </div>
            <p class="htd-req-desc">As much as we’d like to make your stay a pleasant one, we can’t guarantee that your requests are met.</p>

            ${
              state.hotelSpecialRequestsOpen || selectedReqs.length > 0 || state.hotelSpecialNote
                ? `
                  <div class="htd-req-chips">
                    ${HOTEL_SPECIAL_REQUEST_CHIPS.map((req) => {
                      const active = selectedReqs.includes(req);
                      return `<button type="button" class="htd-req-chip ${active ? 'active' : ''}" data-htd-req-chip="${esc(req)}">${
                        active ? '✓ ' : '+ '
                      }${esc(req)}</button>`;
                    }).join('')}
                  </div>
                  <input
                    type="text"
                    id="htdSpecialNoteInput"
                    class="htd-req-note-input"
                    placeholder="Additional note for front desk (e.g. arriving at 10 PM)..."
                    value="${esc(state.hotelSpecialNote || '')}"
                  />
                `
                : `<button type="button" class="htd-add-req-link" data-htd-open-reqs="1">Add special request</button>`
            }
          </section>

          <!-- 5. Cancellation Policy -->
          <section class="hf-card htd-cancel-card">
            <h3 class="htd-sec-title">Cancellation policy</h3>
            <p class="htd-cancel-copy ${draft.freeCancel ? 'is-free' : ''}">
              ${
                draft.freeCancel
                  ? `Free cancellation up to 24 hours before ${esc(formatOffsetShort(draft.startOffset))}`
                  : 'No refunds will be given upon cancellation'
              }
            </p>
          </section>
        </div>
      `,
      `
        <div class="htd-sticky-footer">
          <div class="htd-sf-left">
            <div class="htd-sf-amt-row">
              <strong>${esc(formatHotelExactAmount(pricing.grossMyr))}</strong>
              <span class="htd-sf-caret">⌃</span>
            </div>
            <span class="htd-sf-sub">Total Amount · incl. taxes</span>
          </div>
          <button type="button" class="htd-continue-btn" data-htd-continue="1">Continue</button>
        </div>
      `
    );

    if (preserveScroll && els.detailScroll) {
      els.detailScroll.scrollTop = prevScroll;
    }
  }

  function openMoveHotelCheckout(preserveScroll) {
    const draft = state.hotelBookingDraft;
    if (!draft) return;
    state.currentDetailView = 'move-hotel-checkout';
    const prevScroll = preserveScroll && els.detailScroll ? els.detailScroll.scrollTop : 0;
    const pricing = computeHotelBookingPricing();
    const guest = getActiveHotelGuest();

    ensureHotelGuaranteeTimer();

    const stayDatesLine = `${formatOffsetWithWeekday(draft.startOffset)} 2026 – ${formatOffsetWithWeekday(
      draft.endOffset
    )} 2026 · ${draft.roomDisplayTitle} · ${draft.nights} ${draft.nights === 1 ? 'night' : 'nights'}`;

    const bestPreviewVoucher = HOTEL_VOUCHERS_LIST.map((v) => resolveHotelVoucher(v.code, pricing.grossMyr))
      .filter((x) => x && x.eligible)
      .sort((a, b) => b.discountMyr - a.discountMyr)[0];

    let ctaLabel = '';
    if (pricing.ptsUsed > 0 && pricing.finalCashMyr > 0) {
      ctaLabel = `Pay ${fmt(pricing.ptsUsed)} pts + ${formatHotelExactAmount(pricing.finalCashMyr)}`;
    } else if (pricing.finalCashMyr > 0) {
      ctaLabel = `Pay ${formatHotelExactAmount(pricing.finalCashMyr)}`;
    } else {
      ctaLabel = `Pay ${fmt(pricing.ptsUsed)} pts`;
    }

    openDetail(
      `
        <div class="fl-page-wrap hck-wrap">
          <div class="htd-top-head">
            <h2 class="detail-headline" style="margin:0;">Checkout</h2>
            <span class="htd-step-pill is-active">Step 2 of 2</span>
          </div>

          <!-- 1. Price Guarantee Countdown Bar -->
          <div class="hck-guarantee-bar">
            <span class="hck-g-left">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg>
              <span>The price is guaranteed for</span>
            </span>
            <span class="hck-g-timer" id="hckGuaranteeTimer">${esc(formatHotelTimerLabel())}</span>
          </div>

          <!-- 2. Stay Summary Card -->
          <section class="hf-card hck-stay-card">
            <div class="hck-stay-top">
              <div class="hck-stay-info">
                <strong class="hck-prop-title">${esc(draft.hotelName)}</strong>
                <span class="hck-prop-sub">${esc(stayDatesLine)}</span>
              </div>
              <button type="button" class="hck-details-link" data-hck-toggle-stay="1">
                ${state.hotelStaySummaryOpen ? 'Hide' : 'Details'}
              </button>
            </div>

            ${
              state.hotelStaySummaryOpen
                ? `
                  <div class="hck-stay-drawer">
                    <div class="hck-sd-row"><span>Guest checking in</span><strong>${esc(guest.name)} (${esc(
                    guest.nationality
                  )})</strong></div>
                    <div class="hck-sd-row"><span>Room &amp; board</span><strong>${draft.rooms || 1}× ${esc(
                      draft.roomDisplayTitle
                    )} · ${esc(draft.rateTitle)}</strong></div>
                    <div class="hck-sd-row"><span>Confirmation sent to</span><strong>${esc(
                      state.hotelContactEmail
                    )}</strong></div>
                    <div class="hck-sd-row"><span>Cancellation</span><strong>${
                      draft.freeCancel ? 'Free cancellation before check-in' : 'Non-refundable rate'
                    }</strong></div>
                  </div>
                `
                : ''
            }
          </section>

          <!-- 3. Crisp Perforated Hotel Vouchers Card -->
          <section class="hf-card hck-offers-card">
            <div class="hck-card-head" style="margin-bottom:8px;">
              <h3 class="hck-sec-title">Vouchers &amp; promo codes</h3>
              ${
                pricing.activeVoucher
                  ? `<span class="hck-vch-saved-tag">Saved ${esc(formatHotelExactAmount(pricing.voucherDiscountMyr))}</span>`
                  : ''
              }
            </div>

            ${
              pricing.activeVoucher
                ? `
                  <div class="hck-applied-voucher ${pricing.activeVoucher.isSecret ? 'is-secret-vip' : ''}">
                    ${renderVoucherTicketIconSvg(pricing.activeVoucher.isSecret)}
                    <div class="hck-av-copy">
                      <div class="hck-av-title-row">
                        <strong>${esc(pricing.activeVoucher.code)}</strong>
                        <span class="hck-av-save">−${esc(
                          formatHotelExactAmount(pricing.voucherDiscountMyr)
                        )}</span>
                      </div>
                      <span class="hck-av-sub">${
                        pricing.activeVoucher.isSecret
                          ? 'Easter Egg Unlocked · 99% OFF stay price applied!'
                          : esc(pricing.activeVoucher.terms)
                      }</span>
                    </div>
                    <div class="hck-av-actions">
                      <button type="button" class="hck-av-change" data-hck-open-vouchers="1">Switch</button>
                      <button type="button" class="hck-av-remove" data-hck-clear-voucher="1" aria-label="Remove voucher">×</button>
                    </div>
                  </div>
                `
                : `
                  <button type="button" class="hck-voucher-cta" data-hck-open-vouchers="1">
                    <span class="hck-vcta-left">
                      <span class="hck-vcta-ico">%</span>
                      <span class="hck-vcta-txt">
                        <strong>Apply voucher or promo code</strong>
                        <span>${HOTEL_VOUCHERS_LIST.length} hotel vouchers ready${
                          bestPreviewVoucher
                            ? ` · Save up to ${esc(formatHotelExactAmount(bestPreviewVoucher.discountMyr))}`
                            : ''
                        }</span>
                      </span>
                    </span>
                    <span class="hck-vcta-chev">Select ›</span>
                  </button>
                `
            }
          </section>

          <!-- 4. MOVE-Branded Unified Payment Setup (Full Cash · Hybrid · Full Points) -->
          <section class="hf-card hck-setup-card">
            <div class="hck-card-head" style="margin-bottom:10px;">
              <h3 class="hck-sec-title">Payment setup</h3>
              <span class="hck-wallet-pill">${hexTinySvg()} ${fmt(pricing.walletPts)} pts</span>
            </div>

            <div class="hck-mode-tabs" role="tablist" aria-label="Hotel payment split">
              <button
                type="button"
                class="hck-mode-tab ${pricing.mode === '0' ? 'active' : ''}"
                data-hck-alloc="0"
              >Full Cash</button>
              <button
                type="button"
                class="hck-mode-tab ${pricing.isHybridActive ? 'active' : ''}"
                data-hck-alloc="${pricing.canCoverFullPts ? '50' : '100'}"
                ${pricing.maxUsablePts <= 0 ? 'disabled' : ''}
              >Hybrid</button>
              <button
                type="button"
                class="hck-mode-tab ${pricing.isFullPtsActive ? 'active' : ''}"
                data-hck-alloc="100"
                ${!pricing.canCoverFullPts ? 'disabled' : ''}
              >Full Points</button>
            </div>

            ${
              pricing.maxUsablePts > 0
                ? pricing.ptsUsed >= pricing.maxUsablePts
                  ? `
                    <div class="ps-use-all-bar is-move is-active">
                      <span class="ps-ua-left">
                        <i class="ps-ua-chk">✓</i>
                        <span><strong>Using ${
                          pricing.walletPts <= pricing.stayPointsCap ? 'all your points' : 'max eligible points'
                        }</strong> (${fmt(pricing.ptsUsed)} pts${
                          pricing.finalCashMyr === 0
                            ? ' · Covers bill'
                            : !pricing.hotelAllowsFullPts
                            ? ` · ${pricing.maxCoverPct}% stay cap`
                            : ''
                        })</span>
                      </span>
                      <button type="button" class="ps-ua-reset" data-hck-alloc="0">Reset</button>
                    </div>
                  `
                  : `
                    <button type="button" class="ps-use-all-bar is-move" data-hck-alloc="100">
                      <span class="ps-ua-left">
                        ${hexTinySvg()}
                        <span><strong>Use all my points</strong> · ${
                          pricing.canCoverFullPts
                            ? `Covers full bill (${fmt(pricing.fullStayPtsEquivalent)} pts)`
                            : pricing.walletPts <= pricing.stayPointsCap
                            ? `Apply all ${fmt(pricing.walletPts)} pts available`
                            : `Up to ${fmt(pricing.maxUsablePts)} pts (${pricing.maxCoverPct}% stay cap)`
                        }</span>
                      </span>
                      <span class="ps-ua-action">Use all</span>
                    </button>
                  `
                : !pricing.hotelAllowsFullPts
                ? `
                  <div class="hck-cap-note">
                    <span>Points cover up to <strong>${pricing.maxCoverPct}%</strong> on this stay — remaining balance is paid in cash.</span>
                  </div>
                `
                : ''
            }

            ${
              pricing.isHybridActive && pricing.maxUsablePts > 0
                ? pricing.canCoverFullPts
                  ? `
                    <div class="hck-alloc-grid">
                      <button type="button" class="hck-split-btn ${pricing.mode === '25' ? 'active' : ''}" data-hck-alloc="25">
                        <strong>25%</strong>
                        <span>${fmt(pricing.p25)} pts</span>
                      </button>
                      <button type="button" class="hck-split-btn ${pricing.mode === '50' ? 'active' : ''}" data-hck-alloc="50">
                        <strong>50%</strong>
                        <span>${fmt(pricing.p50)} pts</span>
                      </button>
                      <button type="button" class="hck-split-btn ${pricing.mode === '75' ? 'active' : ''}" data-hck-alloc="75">
                        <strong>75%</strong>
                        <span>${fmt(pricing.p75)} pts</span>
                      </button>
                      <button type="button" class="hck-split-btn ${pricing.mode === 'custom' ? 'active' : ''}" data-hck-alloc="custom">
                        <strong>Choose</strong>
                        <span>${pricing.mode === 'custom' ? `${fmt(pricing.ptsUsed)} pts` : 'Enter / slide'}</span>
                      </button>
                    </div>
                  `
                  : `
                    <div class="hck-alloc-grid">
                      <button type="button" class="hck-split-btn ${pricing.mode === '25' ? 'active' : ''}" data-hck-alloc="25">
                        <strong>25%</strong>
                        <span>${fmt(pricing.p25)} pts</span>
                      </button>
                      <button type="button" class="hck-split-btn ${pricing.mode === '50' ? 'active' : ''}" data-hck-alloc="50">
                        <strong>50%</strong>
                        <span>${fmt(pricing.p50)} pts</span>
                      </button>
                      <button type="button" class="hck-split-btn ${pricing.mode === '100' ? 'active' : ''}" data-hck-alloc="100">
                        <strong>All pts</strong>
                        <span>${fmt(pricing.pMax)} pts</span>
                      </button>
                      <button type="button" class="hck-split-btn ${pricing.mode === 'custom' ? 'active' : ''}" data-hck-alloc="custom">
                        <strong>Choose</strong>
                        <span>${pricing.mode === 'custom' ? `${fmt(pricing.ptsUsed)} pts` : 'Enter / slide'}</span>
                      </button>
                    </div>
                  `
                : ''
            }

            ${
              pricing.isHybridActive && pricing.maxUsablePts > 0 && pricing.mode === 'custom'
                ? `
                  <div class="ps-choose-box is-move">
                    <div class="ps-choose-input-row">
                      <label class="ps-choose-lbl" for="hotelCheckoutCustomPtsInput">
                        <strong>Points to use</strong>
                        <span>Up to ${fmt(pricing.maxUsablePts)} pts</span>
                      </label>
                      <div class="ps-pts-field">
                        <input
                          type="text"
                          inputmode="numeric"
                          id="hotelCheckoutCustomPtsInput"
                          class="ps-pts-input"
                          value="${esc(
                            state.hotelPtsInputRaw !== null ? state.hotelPtsInputRaw : String(pricing.ptsUsed)
                          )}"
                          aria-label="Enter exact points to use"
                        />
                        <span class="ps-pts-unit">pts</span>
                      </div>
                    </div>
                    <div class="ps-slide-block">
                      <div class="ps-slide-head">
                        <span>Slide to choose</span>
                        <strong>${pricing.customPct}%</strong>
                      </div>
                      <input
                        type="range"
                        id="hotelCheckoutCustomSlider"
                        class="hck-range-slider"
                        min="0"
                        max="100"
                        step="1"
                        value="${pricing.customPct}"
                      />
                    </div>
                  </div>
                `
                : ''
            }

            <div class="hck-visual-bar" aria-hidden="true">
              <div class="hck-vb-pts" style="width:${pricing.ptsVisualShare}%"></div>
              <div class="hck-vb-cash" style="width:${pricing.cashVisualShare}%"></div>
            </div>

            <div class="hck-visual-legend">
              <span class="hck-vl-item"><i class="is-pts"></i>Points: <strong>${fmt(pricing.ptsUsed)} pts</strong></span>
              <span class="hck-vl-item"><i class="is-cash"></i>Cash: <strong>${esc(formatHotelExactAmount(pricing.finalCashMyr))}</strong></span>
            </div>
          </section>

          <!-- 5. Itemized Stay Breakdown + Flush Points Earned Back Footer -->
          <section class="hf-card hck-summary-card">
            <div class="hck-rcp-row">
              <span>${draft.rooms || 1} ${(draft.rooms || 1) === 1 ? 'room' : 'rooms'} × ${draft.nights} ${draft.nights === 1 ? 'night' : 'nights'} (incl. taxes &amp; fees)</span>
              <strong>${esc(formatHotelExactAmount(pricing.grossMyr))}</strong>
            </div>
            ${
              pricing.voucherDiscountMyr > 0 && pricing.activeVoucher
                ? `
                  <div class="hck-rcp-row is-discount">
                    <span>Voucher (${esc(pricing.activeVoucher.code)}${
                    pricing.activeVoucher.isSecret ? ' · 99% OFF' : ''
                  })</span>
                    <strong>−${esc(formatHotelExactAmount(pricing.voucherDiscountMyr))}</strong>
                  </div>
                `
                : ''
            }
            <div class="hck-rcp-row">
              <span>Points used</span>
              <strong>${pricing.ptsUsed > 0 ? `−${fmt(pricing.ptsUsed)} pts` : '0 pts'}</strong>
            </div>

            <div class="hck-rcp-total">
              <span>Cash to pay</span>
              <strong>${esc(formatHotelExactAmount(pricing.finalCashMyr))}</strong>
            </div>

            <div class="hck-earn-footer ${!pricing.earnsPoints || pricing.earnedPts === 0 ? 'is-zero' : ''}">
              <span class="hck-ef-left">
                ${hexTinySvg()}
                <span>Points earned back</span>
                ${
                  pricing.earnsPoints && pricing.hotelEarnMult > 1
                    ? `<em class="hck-mult-pill is-hotel">${pricing.hotelEarnMult}× Hotel</em>`
                    : ''
                }
                ${
                  pricing.earnsPoints && pricing.tierMult > 1 && pricing.earnedPts > 0
                    ? `<em class="hck-mult-pill">${pricing.tierMult}× ${esc(state.tier)}</em>`
                    : ''
                }
              </span>
              <strong class="hck-ef-val">
                ${
                  !pricing.earnsPoints
                    ? '0 pts · Partner rate'
                    : pricing.earnedPts > 0
                    ? `+${fmt(pricing.earnedPts)} pts`
                    : '0 pts'
                }
              </strong>
            </div>
          </section>

          ${
            pricing.finalCashMyr > 0
              ? `
                <!-- 6. One-Tap Payment Method (Card •• 4821 & FPX Only) -->
                <div class="hck-pm-pills" role="radiogroup" aria-label="Payment method">
                  <button
                    type="button"
                    class="hck-pm-pill ${state.hotelPayMethod !== 'fpx' ? 'active' : ''}"
                    data-hck-pay-method="card"
                  >Card •• 4821</button>
                  <button
                    type="button"
                    class="hck-pm-pill ${state.hotelPayMethod === 'fpx' ? 'active' : ''}"
                    data-hck-pay-method="fpx"
                  >FPX</button>
                </div>
              `
              : ''
          }
        </div>
      `,
      `
        <div class="htd-sticky-footer hck-sticky-footer">
          <button type="button" class="htd-continue-btn hck-confirm-btn" style="width:100%;" data-hck-confirm-pay="1">
            ${esc(ctaLabel)}
          </button>
        </div>
      `
    );

    if (preserveScroll && els.detailScroll) {
      els.detailScroll.scrollTop = prevScroll;
    }
  }

  function openHotelVoucherSheet() {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'hotel-vouchers';
    state.hotelVoucherDraftCode = state.hotelAppliedVoucherCode || '';
    state.hotelVoucherCodeInput = '';
    state.hotelVoucherError = '';
    els.moveSubSheetOverlay.hidden = false;
    renderHotelVoucherSheet();
  }

  function renderHotelVoucherSheet() {
    if (
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount ||
      !state.hotelBookingDraft
    ) {
      return;
    }
    const grossMyr = state.hotelBookingDraft.grossMyr;
    const draftCode = state.hotelVoucherDraftCode || '';
    const draftResolved = resolveHotelVoucher(draftCode, grossMyr);
    const activeDiscount = draftResolved && draftResolved.eligible ? draftResolved.discountMyr : 0;
    const postVoucherMyr = Math.max(0.5, +(grossMyr - activeDiscount).toFixed(2));
    const typedVal = state.hotelVoucherCodeInput || '';

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close vouchers">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Vouchers</strong>
        <span style="width:34px;"></span>
      </div>
      <div class="hvch-code-bar">
        <div class="hvch-input-shell">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            type="text"
            id="hvchCodeInput"
            placeholder="Enter Voucher Code"
            value="${esc(typedVal)}"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
          />
          <button
            type="button"
            class="hvch-inline-apply ${typedVal.trim() ? 'is-ready' : ''}"
            data-hvch-apply-code="1"
          >Apply</button>
        </div>
        ${
          state.hotelVoucherError
            ? `<div class="hvch-error-msg" role="alert">${esc(state.hotelVoucherError)}</div>`
            : ''
        }
      </div>
    `;

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="hvch-list-body">
        ${
          draftCode === 'FUCKMINGWAI' && draftResolved
            ? `
              <button
                type="button"
                class="hvch-ticket-card is-selected is-secret-card"
                data-hvch-toggle-code="FUCKMINGWAI"
              >
                ${renderVoucherTicketIconSvg(true)}
                <div class="hvch-ticket-mid">
                  <strong class="hvch-ticket-title">FUCKMINGWAI – ${esc(
                    formatHotelExactAmount(draftResolved.discountMyr)
                  )} off</strong>
                  <span class="hvch-ticket-sub">99% OFF · Secret Executive Voucher Unlocked ›</span>
                </div>
                <span class="hvch-checkbox is-checked" aria-hidden="true">✓</span>
              </button>
            `
            : ''
        }

        ${HOTEL_VOUCHERS_LIST.map((v) => {
          const res = resolveHotelVoucher(v.code, grossMyr);
          const isChecked = draftCode === v.code && res.eligible;
          const disabledCls = !res.eligible ? 'is-disabled' : '';
          return `
            <button
              type="button"
              class="hvch-ticket-card ${isChecked ? 'is-selected' : ''} ${disabledCls}"
              data-hvch-toggle-code="${esc(v.code)}"
              ${!res.eligible ? 'disabled' : ''}
            >
              ${renderVoucherTicketIconSvg(false)}
              <div class="hvch-ticket-mid">
                <strong class="hvch-ticket-title">${esc(v.code)} – ${esc(
            formatHotelExactAmount(res.potentialMyr)
          )} off</strong>
                <span class="hvch-ticket-sub">
                  ${
                    res.eligible
                      ? `Valid until ${esc(v.validUntil)} ›`
                      : `Min. stay ${esc(formatHotelExactAmount(v.minStayMyr))} required`
                  }
                </span>
              </div>
              <span class="hvch-checkbox ${isChecked ? 'is-checked' : ''}" aria-hidden="true">${
            isChecked ? '✓' : ''
          }</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = `
      <div class="hvch-sheet-footer">
        <div class="hvch-foot-price-row">
          <strong>${esc(formatHotelExactAmount(postVoucherMyr))}</strong>
          ${
            activeDiscount > 0
              ? `<span class="hvch-foot-save"><s>${esc(
                  formatHotelExactAmount(grossMyr)
                )}</s> · Save ${esc(formatHotelExactAmount(activeDiscount))}</span>`
              : ''
          }
        </div>
        ${
          activeDiscount > 0
            ? `<button type="button" class="hvch-confirm-btn is-apply" data-hvch-confirm="1">Apply ${esc(
                draftCode
              )} (−${esc(formatHotelExactAmount(activeDiscount))})</button>`
            : `<button type="button" class="hvch-confirm-btn is-outline" data-hvch-confirm="1">Continue without voucher</button>`
        }
      </div>
    `;
  }

  function applyTypedHotelVoucherCode() {
    if (!state.hotelBookingDraft) return;
    const raw = (state.hotelVoucherCodeInput || '').trim().toUpperCase();
    if (!raw) {
      state.hotelVoucherError = 'Please enter a voucher code first.';
      renderHotelVoucherSheet();
      return;
    }
    const resolved = resolveHotelVoucher(raw, state.hotelBookingDraft.grossMyr);
    if (!resolved) {
      state.hotelVoucherError = `Code "${raw}" is not valid or has expired.`;
      renderHotelVoucherSheet();
      return;
    }
    if (!resolved.eligible) {
      state.hotelVoucherError = `${resolved.code} requires a minimum stay of ${formatHotelExactAmount(
        resolved.minStayMyr
      )}.`;
      renderHotelVoucherSheet();
      return;
    }

    // Valid code (including secret FUCKMINGWAI 99% off!) -> apply immediately & return to Checkout!
    state.hotelAppliedVoucherCode = resolved.code;
    state.hotelVoucherDraftCode = resolved.code;
    state.hotelVoucherCodeInput = '';
    state.hotelVoucherError = '';
    closeMoveSubSheet();
    openMoveHotelCheckout(true);
  }

  function openHotelSavedGuestsSheet() {
    if (
      !els.moveSubSheetOverlay ||
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount
    ) {
      return;
    }
    state.subSheetKind = 'hotel-saved-guests';
    els.moveSubSheetOverlay.hidden = false;
    const guests = state.hotelSavedGuests || [];

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Saved guests</strong>
        <span style="width:34px;"></span>
      </div>
    `;

    els.moveSubSheetBodyMount.innerHTML = `
      <div style="padding:12px 16px 20px;">
        <div class="hgs-list">
          ${guests
            .map((g) => {
              const active = g.id === state.hotelActiveGuestId;
              return `
                <div class="hgs-row ${active ? 'is-active' : ''}">
                  <button type="button" class="hgs-pick-btn" data-hgs-pick="${esc(g.id)}">
                    <span class="htd-check-box ${active ? '' : 'is-off'}">${active ? '✓' : ''}</span>
                    <span class="hgs-meta">
                      <strong>${esc(g.name)}</strong>
                      <span>${esc(g.dob)} · ${esc(g.gender)} · ${esc(g.nationality)}</span>
                    </span>
                  </button>
                  <button type="button" class="htd-icon-edit-btn" data-htd-edit-guest="${esc(
                    g.id
                  )}" aria-label="Edit ${esc(g.name)}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
        <button type="button" class="htd-saved-guests-btn" style="width:100%;justify-content:center;margin-top:12px;" data-hgs-add-new="1">
          <span class="htd-plus-dot">+</span>
          <span>Add new guest</span>
        </button>
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = '';
  }

  function openHotelGuestEditSheet(guestId) {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'hotel-guest-edit';
    const existing = (state.hotelSavedGuests || []).find((g) => g.id === guestId);
    state.hotelGuestEditDraft = existing
      ? { ...existing, isNew: false }
      : {
          id: 'g-' + Date.now(),
          name: '',
          dob: '15 Aug 1992',
          gender: 'Male',
          nationality: 'Malaysia',
          isNew: true,
        };
    els.moveSubSheetOverlay.hidden = false;
    renderHotelGuestEditSheet();
  }

  function renderHotelGuestEditSheet() {
    const d = state.hotelGuestEditDraft;
    if (
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount ||
      !d
    ) {
      return;
    }
    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">${d.isNew ? 'Add guest' : 'Edit Details'}</strong>
        <span style="width:34px;"></span>
      </div>
    `;
    els.moveSubSheetBodyMount.innerHTML = `
      <div style="padding:14px 16px 12px;">
        <div class="hge-field">
          <label for="hgeNameInput">Full name (as on passport / ID)</label>
          <input type="text" id="hgeNameInput" value="${esc(d.name)}" placeholder="e.g. Olivier Mermet" />
        </div>
        <div class="hge-grid-2">
          <div class="hge-field">
            <label for="hgeDobInput">Date of birth</label>
            <input type="text" id="hgeDobInput" value="${esc(d.dob)}" placeholder="4 Jun 1986" />
          </div>
          <div class="hge-field">
            <label>Gender</label>
            <div class="hge-seg">
              <button type="button" class="${d.gender === 'Male' ? 'active' : ''}" data-hge-gender="Male">Male</button>
              <button type="button" class="${d.gender === 'Female' ? 'active' : ''}" data-hge-gender="Female">Female</button>
            </div>
          </div>
        </div>
        <div class="hge-field">
          <label>Nationality</label>
          <button type="button" class="hge-nat-trigger" data-hge-open-nat="1">
            <span>${esc(d.nationality || 'Select nationality')}</span>
            <span>›</span>
          </button>
        </div>
      </div>
    `;
    els.moveSubSheetFooterMount.innerHTML = `
      <div style="padding:10px 16px 16px;">
        <button type="button" class="htd-continue-btn" style="width:100%;" data-hge-save="1">Save guest details</button>
      </div>
    `;
  }

  function openHotelNationalitySheet() {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'hotel-nationality';
    state.hotelNationalityQuery = '';
    els.moveSubSheetOverlay.hidden = false;
    renderHotelNationalitySheet();
  }

  function renderHotelNationalitySheet() {
    if (
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount
    ) {
      return;
    }
    const q = (state.hotelNationalityQuery || '').trim().toLowerCase();
    const currentNat = state.hotelGuestEditDraft ? state.hotelGuestEditDraft.nationality : 'France';
    const filtered = HOTEL_NATIONALITIES_LIST.filter((c) => !q || c.toLowerCase().includes(q));

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-hnat-back="1" aria-label="Back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Country / Nationality</strong>
        <span style="width:34px;"></span>
      </div>
      <div style="padding:10px 16px 8px;">
        <div class="hvch-input-shell">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            type="text"
            id="hnatSearchInput"
            placeholder="Nationality"
            value="${esc(state.hotelNationalityQuery || '')}"
            autocomplete="off"
          />
        </div>
      </div>
      <div class="hnat-sec-bar">All</div>
    `;

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="hnat-list">
        ${
          filtered.length > 0
            ? filtered
                .map(
                  (country) => `
                <button type="button" class="hnat-row ${country === currentNat ? 'is-active' : ''}" data-hnat-pick="${esc(
                    country
                  )}">
                  <span>${esc(country)}</span>
                  ${country === currentNat ? '<strong>✓</strong>' : ''}
                </button>
              `
                )
                .join('')
            : `<div style="padding:20px 16px;font-size:13px;color:var(--text-secondary);">No matching country found.</div>`
        }
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = '';
  }

  function openHotelContactSheet() {
    if (
      !els.moveSubSheetOverlay ||
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount
    ) {
      return;
    }
    state.subSheetKind = 'hotel-contact';
    els.moveSubSheetOverlay.hidden = false;
    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Contact details</strong>
        <span style="width:34px;"></span>
      </div>
    `;
    els.moveSubSheetBodyMount.innerHTML = `
      <div style="padding:14px 16px 12px;">
        <div class="hge-field">
          <label for="hctEmailInput">Confirmation email</label>
          <input type="email" id="hctEmailInput" value="${esc(state.hotelContactEmail)}" />
        </div>
        <div class="hge-field">
          <label for="hctPhoneInput">Mobile number</label>
          <input type="tel" id="hctPhoneInput" value="${esc(state.hotelContactPhone)}" />
        </div>
      </div>
    `;
    els.moveSubSheetFooterMount.innerHTML = `
      <div style="padding:10px 16px 16px;">
        <button type="button" class="htd-continue-btn" style="width:100%;" data-hct-save="1">Save contact details</button>
      </div>
    `;
  }

  function openMoveGuestsSheet(mode) {
    if (!els.moveSubSheetOverlay) return;
    const cleanMode = mode || 'flights';
    state.subSheetKind = 'guests-picker';
    const g = getMoveGuestCounts();
    state.guestsDraft = {
      mode: cleanMode,
      adults:
        cleanMode === 'fixed'
          ? Math.max(1, Math.min(9, Number(state.fixedPax || 1)))
          : cleanMode === 'finalcall'
          ? Math.max(1, Math.min(4, Number(state.fcPax || 1)))
          : cleanMode === 'snap'
          ? Math.max(2, g.adults)
          : g.adults,
      children: cleanMode === 'fixed' || cleanMode === 'finalcall' ? 0 : g.children,
      infants: cleanMode === 'flights' || cleanMode === 'snap' ? g.infants : 0,
      rooms: cleanMode === 'hotels' || cleanMode === 'snap' ? g.rooms : 1,
    };
    els.moveSubSheetOverlay.hidden = false;
    renderMoveGuestsSheet();
  }

  function renderMoveGuestsSheet() {
    const d = state.guestsDraft;
    if (
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount ||
      !d
    ) {
      return;
    }
    const isHotelOrSnap = d.mode === 'hotels' || d.mode === 'snap';
    const isRewardsSingle = d.mode === 'fixed' || d.mode === 'finalcall';
    const showInfants = d.mode === 'flights' || d.mode === 'snap';
    const maxAdults = d.mode === 'finalcall' ? 4 : 9;
    const minAdults = d.mode === 'snap' ? 2 : 1;
    const seatedCount = d.adults + d.children;
    const sheetTitle = isHotelOrSnap ? 'Rooms & guests' : 'Select guests';

    const quickPresets = isHotelOrSnap
      ? [
          { key: '1-0-1', label: '1 Guest · 1 Room', active: d.adults === 1 && d.children === 0 && d.rooms === 1 },
          { key: '2-0-1', label: '2 Guests · 1 Room', active: d.adults === 2 && d.children === 0 && d.rooms === 1 },
          { key: '2-2-1', label: 'Family (2A + 2C)', active: d.adults === 2 && d.children === 2 && d.rooms === 1 },
          { key: '4-0-2', label: '4 Guests · 2 Rooms', active: d.adults === 4 && d.children === 0 && d.rooms === 2 },
        ]
      : [
          { key: '1-0-1', label: '1 Guest', active: d.adults === 1 && d.children === 0 && d.infants === 0 },
          { key: '2-0-1', label: '2 Guests', active: d.adults === 2 && d.children === 0 && d.infants === 0 },
          { key: '3-0-1', label: '3 Guests', active: d.adults === 3 && d.children === 0 && d.infants === 0 },
          { key: '4-0-1', label: '4 Guests', active: d.adults === 4 && d.children === 0 && d.infants === 0 },
        ];

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close guests selector">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">${esc(sheetTitle)}</strong>
        <span style="width:34px;"></span>
      </div>
    `;

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="mgst-sheet-body">
        <div class="mgst-presets" role="group" aria-label="Quick guest presets">
          ${quickPresets
            .filter((p) => !(d.mode === 'snap' && p.key.startsWith('1-')))
            .map(
              (p) => `
              <button type="button" class="mgst-preset-pill ${p.active ? 'active' : ''}" data-guests-preset="${esc(
                p.key
              )}">${esc(p.label)}</button>
            `
            )
            .join('')}
        </div>

        <div class="mgst-rows-card">
          ${
            isHotelOrSnap
              ? `
                <div class="mgst-row">
                  <div class="mgst-row-copy">
                    <strong>Rooms</strong>
                    <span>Up to 5 rooms per booking</span>
                  </div>
                  <div class="mgst-stepper">
                    <button type="button" class="mgst-step-btn" data-guests-step="rooms:-1" ${
                      d.rooms <= 1 ? 'disabled' : ''
                    } aria-label="Fewer rooms">−</button>
                    <span class="mgst-step-val">${d.rooms}</span>
                    <button type="button" class="mgst-step-btn" data-guests-step="rooms:1" ${
                      d.rooms >= 5 ? 'disabled' : ''
                    } aria-label="More rooms">+</button>
                  </div>
                </div>
              `
              : ''
          }

          <div class="mgst-row">
            <div class="mgst-row-copy">
              <strong>${isRewardsSingle ? 'Guests' : 'Adults'}</strong>
              <span>${isRewardsSingle ? 'Age 2+ · Seated passengers' : 'Age 12+ on date of travel'}</span>
            </div>
            <div class="mgst-stepper">
              <button type="button" class="mgst-step-btn" data-guests-step="adults:-1" ${
                d.adults <= minAdults ? 'disabled' : ''
              } aria-label="Fewer guests">−</button>
              <span class="mgst-step-val">${d.adults}</span>
              <button type="button" class="mgst-step-btn" data-guests-step="adults:1" ${
                d.adults >= maxAdults ? 'disabled' : ''
              } aria-label="More guests">+</button>
            </div>
          </div>

          ${
            !isRewardsSingle
              ? `
                <div class="mgst-row">
                  <div class="mgst-row-copy">
                    <strong>Children</strong>
                    <span>Age 2–11</span>
                  </div>
                  <div class="mgst-stepper">
                    <button type="button" class="mgst-step-btn" data-guests-step="children:-1" ${
                      d.children <= 0 ? 'disabled' : ''
                    } aria-label="Fewer children">−</button>
                    <span class="mgst-step-val">${d.children}</span>
                    <button type="button" class="mgst-step-btn" data-guests-step="children:1" ${
                      d.children >= 6 ? 'disabled' : ''
                    } aria-label="More children">+</button>
                  </div>
                </div>
              `
              : ''
          }

          ${
            showInfants
              ? `
                <div class="mgst-row">
                  <div class="mgst-row-copy">
                    <strong>Infants</strong>
                    <span>Under 2 · Travelling on an adult's lap</span>
                  </div>
                  <div class="mgst-stepper">
                    <button type="button" class="mgst-step-btn" data-guests-step="infants:-1" ${
                      d.infants <= 0 ? 'disabled' : ''
                    } aria-label="Fewer infants">−</button>
                    <span class="mgst-step-val">${d.infants}</span>
                    <button type="button" class="mgst-step-btn" data-guests-step="infants:1" ${
                      d.infants >= d.adults ? 'disabled' : ''
                    } aria-label="More infants">+</button>
                  </div>
                </div>
              `
              : ''
          }
        </div>

        <p class="mgst-foot-note">
          ${
            isHotelOrSnap
              ? 'Room occupancy and extra bed options are confirmed on the room selection step.'
              : 'All AirAsia flights operate single-cabin — seat & baggage bundles can be added after flight selection.'
          }
        </p>
      </div>
    `;

    const summaryText = isHotelOrSnap
      ? `${seatedCount} ${seatedCount === 1 ? 'Guest' : 'Guests'} · ${d.rooms} ${d.rooms === 1 ? 'Room' : 'Rooms'}`
      : `${seatedCount} ${seatedCount === 1 ? 'Guest' : 'Guests'}${
          d.infants > 0 ? ` + ${d.infants} ${d.infants === 1 ? 'Infant' : 'Infants'}` : ''
        }`;

    els.moveSubSheetFooterMount.innerHTML = `
      <div style="padding:10px 16px 16px;">
        <button type="button" class="htd-continue-btn" style="width:100%;" data-guests-confirm="1">
          Confirm · ${esc(summaryText)}
        </button>
      </div>
    `;
  }

  function confirmMoveHotelBooking() {
    const draft = state.hotelBookingDraft;
    const pricing = computeHotelBookingPricing();
    if (!draft || !pricing) return;
    const guest = getActiveHotelGuest();

    if (_hotelGuaranteeTimerId) {
      clearInterval(_hotelGuaranteeTimerId);
      _hotelGuaranteeTimerId = null;
    }

    if (pricing.ptsUsed > 0) {
      state.points = Math.max(0, state.points - pricing.ptsUsed);
      ACTIVITY_DATA.recent.unshift({
        title: `MOVE Stays · ${draft.hotelName}`,
        sub: `Redeemed on ${draft.nights}N stay (${draft.roomDisplayTitle})`,
        val: `−${fmt(pricing.ptsUsed)} pts`,
        cls: 'minus',
      });
    }

    if (pricing.earnsPoints && pricing.earnedPts > 0) {
      state.points += pricing.earnedPts;
      ACTIVITY_DATA.recent.unshift({
        title: `Hotel Stay Points · ${draft.hotelName}`,
        sub: `${state.tier} member stay reward`,
        val: `+${fmt(pricing.earnedPts)} pts`,
        cls: 'plus',
      });
    }

    renderHero();
    renderDealsRedeemSection();
    renderActivitySection();
    closeMoveSubSheet();

    const bookingRef = `MVH-${Math.floor(100000 + Math.random() * 900000)}`;
    state.currentDetailView = 'move-hotel-confirmed';

    openDetail(
      `
        <div class="fl-page-wrap hck-wrap">
          <section class="hf-card hck-confirmed-hero">
            <div class="hck-conf-check">✓</div>
            <div class="hck-conf-ref">BOOKING REF · ${esc(bookingRef)}</div>
            <h3 class="hck-conf-title">${esc(draft.hotelName)}</h3>
            <p class="hck-conf-sub">${esc(formatOffsetWithWeekday(draft.startOffset))} – ${esc(
        formatOffsetWithWeekday(draft.endOffset)
      )} · ${draft.nights} ${draft.nights === 1 ? 'night' : 'nights'}</p>

            <div class="hck-conf-grid">
              <div><span>Guest</span><strong>${esc(guest.name)}</strong></div>
              <div><span>Room</span><strong>${esc(draft.roomDisplayTitle)}</strong></div>
              <div><span>${
                pricing.finalCashMyr > 0
                  ? `Paid via ${state.hotelPayMethod === 'fpx' ? 'FPX' : 'Card •• 4821'}`
                  : 'Cash paid'
              }</span><strong>${esc(formatHotelExactAmount(pricing.finalCashMyr))}</strong></div>
              <div><span>Points redeemed</span><strong>${
                pricing.ptsUsed > 0 ? `${fmt(pricing.ptsUsed)} pts` : '0 pts'
              }</strong></div>
            </div>

            ${
              pricing.activeVoucher
                ? `<div class="hck-conf-pill is-vch">Voucher <strong>${esc(
                    pricing.activeVoucher.code
                  )}</strong> saved ${esc(formatHotelExactAmount(pricing.voucherDiscountMyr))}</div>`
                : ''
            }
            ${
              !pricing.earnsPoints
                ? `<div class="hck-conf-pill is-muted">Partner rate · 0 AirAsia Points earned on this property</div>`
                : pricing.earnedPts > 0
                ? `<div class="hck-conf-pill is-pts">${hexTinySvg()} <strong>+${fmt(
                    pricing.earnedPts
                  )} AirAsia Points</strong> added to your wallet</div>`
                : `<div class="hck-conf-pill is-muted">Paid in Full Points · 0 cash pointsback</div>`
            }
          </section>
        </div>
      `,
      `
        <div class="htd-sticky-footer">
          <button type="button" class="htd-continue-btn" style="width:100%;" data-hck-done-stays="1">Back to MOVE Stays</button>
        </div>
      `
    );
  }

  function closeMoveSubSheet() {
    state.subSheetKind = null;
    state.hotelFilterDraft = null;
    if (els.moveSubSheetOverlay) {
      els.moveSubSheetOverlay.hidden = true;
    }
  }

  function openMoveHotelFilterSheet() {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'hotel-filters';
    state.hotelFilterDraft = {
      budgets: [...state.hotelFilters.budgets],
      stars: [...state.hotelFilters.stars],
      minRating: state.hotelFilters.minRating,
      freeBreakfast: state.hotelFilters.freeBreakfast,
      freeCancel: state.hotelFilters.freeCancel,
      payAtHotel: state.hotelFilters.payAtHotel,
      payNow: state.hotelFilters.payNow,
      promosOnly: state.hotelFilters.promosOnly,
      earnsPointsOnly: Boolean(state.hotelFilters.earnsPointsOnly),
      maxPriceMyr: Number(state.hotelFilters.maxPriceMyr || 0),
      propTypes: [...state.hotelFilters.propTypes],
      amenities: [...state.hotelFilters.amenities],
      areaTab: state.hotelFilters.areaTab || 'neighbourhood',
      neighbourhood: state.hotelFilters.neighbourhood,
      landmark: state.hotelFilters.landmark,
      showMoreAmenities: state.hotelFilters.showMoreAmenities,
      showMoreAreas: state.hotelFilters.showMoreAreas,
      query: state.hotelSearchQuery || '',
    };
    els.moveSubSheetOverlay.hidden = false;
    renderMoveHotelFilterSheet(true);
  }

  function renderMoveHotelFilterSheet(resetScroll) {
    const d = state.hotelFilterDraft;
    if (!d || !els.moveSubSheetHeaderMount || !els.moveSubSheetBodyMount || !els.moveSubSheetFooterMount) return;
    const prevScroll = !resetScroll ? els.moveSubSheetBodyMount.scrollTop : 0;
    const city = state.hotelCityKey || 'Kuala Lumpur';
    const areaMeta = MOVE_HOTEL_AREA_META[city] || MOVE_HOTEL_AREA_META['Kuala Lumpur'];
    const matching = filterAndSortMoveHotels(d, d.query);
    const activeCount = countActiveHotelFilters(d, d.query);

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close filters">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Filters ${activeCount > 0 ? `(${activeCount})` : ''}</strong>
        <button type="button" class="msheet-reset-link" data-hf-reset="1" ${activeCount === 0 ? 'disabled' : ''}>Reset</button>
      </div>
    `;

    const visibleAmenities = d.showMoreAmenities
      ? MOVE_HOTEL_AMENITIES
      : MOVE_HOTEL_AMENITIES.filter((a) => a.primary);

    const rawAreas = d.areaTab === 'landmark' ? areaMeta.landmarks : areaMeta.neighbourhoods;
    const visibleAreas = d.showMoreAreas ? rawAreas : rawAreas.slice(0, 4);

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="hf-groups">
        <!-- Group 1: Budget per Night -->
        <section class="hf-card">
          <div class="hf-card-head">
            <span class="hf-card-title">Budget per night</span>
            <span class="hf-card-meta">Per room / night</span>
          </div>
          <div class="hf-chip-wrap">
            ${['b1', 'b2', 'b3', 'b4', 'b5']
              .map(
                (bKey) => `
              <button
                type="button"
                class="hf-pill ${d.budgets.includes(bKey) ? 'active' : ''}"
                data-hf-budget="${bKey}"
              >${esc(formatBudgetBracketLabel(bKey))}</button>
            `
              )
              .join('')}
          </div>
        </section>

        <!-- Group 2: Star Class & Guest Rating (Paired Cleanly in One Card) -->
        <section class="hf-card">
          <div class="hf-card-head">
            <span class="hf-card-title">Hotel class &amp; guest rating</span>
          </div>

          <div class="hf-sub-label">Star class</div>
          <div class="hf-star-grid">
            ${[5, 4, 3, 2, 1]
              .map(
                (st) => `
              <button
                type="button"
                class="hf-star-btn ${d.stars.includes(st) ? 'active' : ''}"
                data-hf-star="${st}"
              >
                <span>${st}</span>
                <em class="hf-gold-star">★</em>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="hf-sub-label" style="margin-top:10px;">Minimum guest review score</div>
          <div class="hf-rating-seg">
            ${[
              { val: 0, label: 'Any' },
              { val: 3, label: '3.0+' },
              { val: 3.5, label: '3.5+' },
              { val: 4, label: '4.0+' },
              { val: 4.5, label: '4.5+' },
            ]
              .map(
                (r) => `
              <button
                type="button"
                class="hf-rating-btn ${d.minRating === r.val ? 'active' : ''}"
                data-hf-rating="${r.val}"
              >${esc(r.label)}</button>
            `
              )
              .join('')}
          </div>
        </section>

        <!-- Group 3: Booking Perks, Meals & Payment Policy (Unified, Zero Duplication) -->
        <section class="hf-card">
          <div class="hf-card-head">
            <span class="hf-card-title">Booking perks, meals &amp; payment</span>
          </div>
          <div class="hf-toggle-list">
            ${[
              { key: 'earnsPointsOnly', title: 'Earns AirAsia Points', sub: 'Exclude non-earning partner rates' },
              { key: 'freeBreakfast', title: 'Free breakfast', sub: 'Meals plan · Daily breakfast included' },
              { key: 'freeCancel', title: 'Free cancellation', sub: 'Flexible cancellation before check-in' },
              { key: 'payAtHotel', title: 'Pay at hotel', sub: 'No upfront payment required today' },
              { key: 'payNow', title: 'Pay now (Cash or Points)', sub: 'Use AirAsia points or card online' },
              { key: 'promosOnly', title: 'Promotions & offers', sub: 'Special member discounts & deals' },
            ]
              .map(
                (item) => `
              <button
                type="button"
                class="hf-toggle-row ${d[item.key] ? 'is-on' : ''}"
                data-hf-bool="${item.key}"
                role="switch"
                aria-checked="${d[item.key] ? 'true' : 'false'}"
              >
                <div class="hf-tr-copy">
                  <span class="hf-tr-title">${esc(item.title)}</span>
                  <span class="hf-tr-sub">${esc(item.sub)}</span>
                </div>
                <span class="hf-switch-pill" aria-hidden="true"><i></i></span>
              </button>
            `
              )
              .join('')}
          </div>
        </section>

        <!-- Group 4: Property Type & Amenities -->
        <section class="hf-card">
          <div class="hf-card-head">
            <span class="hf-card-title">Property type &amp; amenities</span>
          </div>

          <div class="hf-sub-label">Property type</div>
          <div class="hf-chip-wrap" style="margin-bottom:10px;">
            ${['Hotel', 'Resort', 'Apartment', 'Villa']
              .map(
                (pt) => `
              <button
                type="button"
                class="hf-pill ${d.propTypes.includes(pt) ? 'active' : ''}"
                data-hf-proptype="${esc(pt)}"
              >${esc(pt)}</button>
            `
              )
              .join('')}
          </div>

          <div class="hf-sub-label">Amenities</div>
          <div class="hf-chip-wrap">
            ${visibleAmenities
              .map(
                (am) => `
              <button
                type="button"
                class="hf-pill ${d.amenities.includes(am.key) ? 'active' : ''}"
                data-hf-amenity="${esc(am.key)}"
              >${esc(am.label)}</button>
            `
              )
              .join('')}
          </div>
          <button type="button" class="hf-more-link" data-hf-more-amenities="1">
            ${d.showMoreAmenities ? 'Show fewer amenities' : '+ Show more amenities'}
          </button>
        </section>

        <!-- Group 5: Area — Neighbourhoods vs Landmarks (Merged into One Tabbed Card) -->
        <section class="hf-card">
          <div class="hf-card-head">
            <span class="hf-card-title">Location in ${esc(city)}</span>
            <div class="mcal-top-seg">
              <button type="button" class="mcal-top-seg-btn ${d.areaTab !== 'landmark' ? 'active' : ''}" data-hf-area-tab="neighbourhood">Neighbourhood</button>
              <button type="button" class="mcal-top-seg-btn ${d.areaTab === 'landmark' ? 'active' : ''}" data-hf-area-tab="landmark">Landmarks</button>
            </div>
          </div>

          <div class="hf-area-list">
            ${visibleAreas
              .map((ar) => {
                const isSelected =
                  d.areaTab === 'landmark'
                    ? d.landmark === ar.name
                    : d.neighbourhood === ar.name;
                return `
                  <button
                    type="button"
                    class="hf-area-row ${isSelected ? 'active' : ''}"
                    data-hf-pick-area="${esc(ar.name)}"
                  >
                    <span class="hf-area-name">${esc(ar.name)} <em>(${fmt(ar.count)})</em></span>
                    <span class="hf-radio-dot" aria-hidden="true"></span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            rawAreas.length > 4
              ? `
            <button type="button" class="hf-more-link" data-hf-more-areas="1">
              ${d.showMoreAreas ? 'Show less' : `Show all ${d.areaTab === 'landmark' ? 'landmarks' : 'neighbourhoods'}`}
            </button>
          `
              : ''
          }
        </section>
      </div>
    `;

    if (!resetScroll) {
      els.moveSubSheetBodyMount.scrollTop = prevScroll;
    } else {
      els.moveSubSheetBodyMount.scrollTop = 0;
    }

    els.moveSubSheetFooterMount.innerHTML = `
      <div class="hf-footer-bar">
        <button type="button" class="hf-reset-btn" data-hf-reset="1">Reset</button>
        <button type="button" class="hf-confirm-btn" data-hf-apply="1">
          Show ${matching.length} ${matching.length === 1 ? 'stay' : 'stays'}
        </button>
      </div>
    `;
  }

  function openMoveCurrencySheet() {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'currency';
    state.currencySearchQuery = '';
    els.moveSubSheetOverlay.hidden = false;
    renderMoveCurrencySheet();
  }

  function renderMoveCurrencySheet() {
    if (!els.moveSubSheetHeaderMount || !els.moveSubSheetBodyMount || !els.moveSubSheetFooterMount) return;
    const q = (state.currencySearchQuery || '').trim().toLowerCase();
    const filtered = MOVE_HOTEL_CURRENCIES.filter(
      (c) => !q || c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
    );
    const popular = filtered.filter((c) => c.popular);
    const others = filtered.filter((c) => !c.popular);

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close currency picker">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Currency</strong>
        <span style="width:34px;"></span>
      </div>
    `;

    const renderCurRow = (c) => {
      const isSel = c.code === state.hotelCurrency;
      return `
        <button type="button" class="mcur-row ${isSel ? 'active' : ''}" data-pick-hotel-currency="${esc(c.code)}">
          <div class="mcur-left">
            <strong class="mcur-code">${esc(c.code)}</strong>
            <span class="mcur-name">${esc(c.name)}</span>
          </div>
          ${isSel ? '<span class="mcur-check">✓</span>' : ''}
        </button>
      `;
    };

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="hf-groups">
        <div class="hf-search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            type="text"
            id="mcurSearchInput"
            value="${esc(state.currencySearchQuery)}"
            placeholder="Search currency or code (e.g. MYR, THB)"
            aria-label="Search currency"
          />
        </div>

        ${
          popular.length > 0
            ? `
          <section class="hf-card" style="padding:12px 14px;">
            <div class="hf-sub-label" style="margin-bottom:4px;">Popular travel currencies</div>
            <div class="mcur-list">${popular.map(renderCurRow).join('')}</div>
          </section>
        `
            : ''
        }

        ${
          others.length > 0
            ? `
          <section class="hf-card" style="padding:12px 14px;">
            <div class="hf-sub-label" style="margin-bottom:4px;">All currencies</div>
            <div class="mcur-list">${others.map(renderCurRow).join('')}</div>
          </section>
        `
            : ''
        }
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = '';
  }

  /* ==========================================================================
     BEST-IN-CLASS INTERACTIVE HOTEL MAP SEARCH (200 SEA Hotels · Esri Light Gray)
     - Uses exact same Esri World Light Gray Base + Reference Leaflet tiles as Flight Map
     - Zero-clunk floating filter & neighbourhood overlay (updates pins in-place!)
     - Street-level price pill markers + landmark/airport orientation pins
     - "All SEA (200)" macro cluster view <-> 10-city street-level zoom
     - "Search this area" viewport bounds filter + bottom peek card + web split view
     ========================================================================== */
  const HOTEL_MAP_CITIES_ORDER = [
    'Kuala Lumpur',
    'Bangkok',
    'Ho Chi Minh City',
    'Bali',
    'Jakarta',
    'Phuket',
    'Singapore',
    'Penang',
    'Da Nang',
    'Manila',
  ];

  let _suppressHotelMapMoveFlag = false;

  function getHotelMapFilteredList() {
    const isSea = state.hotelMapScope === 'sea';
    return filterAndSortMoveHotels(state.hotelFilters, state.hotelSearchQuery, {
      allCities: isSea,
      bounds: !isSea ? state.hotelMapBounds : null,
    });
  }

  function renderHotelMapTopOverlayHtml(results) {
    const city = state.hotelCityKey || 'Kuala Lumpur';
    const isSea = state.hotelMapScope === 'sea';
    const hStart = state.moveHotelStartOffset;
    const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
    const hNights = hEnd - hStart;
    const gCounts = getMoveGuestCounts();
    const cur = getHotelCurrencyObj();
    const showPts = state.hotelPriceUnit === 'pts';
    const f = state.hotelFilters;
    const activeFilterCount = countActiveHotelFilters() + (state.hotelMapBounds ? 1 : 0);
    const is45Stars = f.stars.length === 2 && f.stars.includes(4) && f.stars.includes(5);
    const areaMeta = MOVE_HOTEL_AREA_META[city] || MOVE_HOTEL_AREA_META['Kuala Lumpur'];

    const capLabel = (myrCap) => {
      if (showPts) return `≤ ${Math.round((myrCap * 100) / 1000)}k pts`;
      const v = Math.round(myrCap * cur.rate);
      return `≤ ${cur.code === 'MYR' ? 'RM ' : cur.code + ' '}${fmt(v)}`;
    };

    return `
      <div class="hmap-top-bar">
        <button type="button" class="hmap-search-pill" data-open-hotel-dest-sheet="1" title="Search city, area or hotel name">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <span class="hmap-sp-main">
            <strong>${esc(isSea ? 'Southeast Asia' : f.neighbourhood || city)}</strong>
            <span>${esc(formatOffsetShort(hStart))}–${esc(formatOffsetShort(hEnd))} (${hNights}N) · ${gCounts.seated}G · ${results.length} ${results.length === 1 ? 'stay' : 'stays'}</span>
          </span>
        </button>

        <div class="hmap-top-right">
          <div class="hmap-unit-seg" role="group" aria-label="Price display unit">
            <button type="button" class="hmap-unit-btn ${!showPts ? 'active' : ''}" data-hmap-unit="cash">${esc(cur.code)}</button>
            <button type="button" class="hmap-unit-btn ${showPts ? 'active' : ''}" data-hmap-unit="pts">Pts</button>
          </div>
          <button type="button" class="hmap-list-toggle-btn" data-hmap-to-list="1" title="Switch to list view">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
            <span>List</span>
          </button>
        </div>
      </div>

      <!-- Instant Map Filter & Neighbourhood Overlay Ribbon -->
      <div class="hmap-filter-strip" role="toolbar" aria-label="Instant map filters">
        <button type="button" class="hmap-fchip is-filter-btn ${activeFilterCount > 0 ? 'has-active' : ''}" data-open-hotel-filters="1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
          <span>Filters</span>
          ${activeFilterCount > 0 ? `<b>${activeFilterCount}</b>` : ''}
        </button>

        ${areaMeta.neighbourhoods
          .slice(0, 4)
          .map(
            (nb) => `
              <button type="button" class="hmap-fchip is-area ${f.neighbourhood === nb.name ? 'active' : ''}" data-hmap-area="${esc(
              nb.name
            )}">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.3"/></svg>
                <span>${esc(nb.name)}</span>
              </button>
            `
          )
          .join('')}

        <button type="button" class="hmap-fchip ${f.maxPriceMyr === 250 ? 'active' : ''}" data-hmap-maxprice="250">${esc(
      capLabel(250)
    )}</button>
        <button type="button" class="hmap-fchip ${f.maxPriceMyr === 450 ? 'active' : ''}" data-hmap-maxprice="450">${esc(
      capLabel(450)
    )}</button>
        <button type="button" class="hmap-fchip ${is45Stars ? 'active' : ''}" data-hmap-quick="stars45">4★ &amp; 5★</button>
        <button type="button" class="hmap-fchip ${f.minRating >= 4.7 ? 'active' : ''}" data-hmap-quick="rating47">4.7+ ★</button>
        <button type="button" class="hmap-fchip ${f.earnsPointsOnly ? 'active' : ''}" data-hmap-quick="earnsPoints">${hexTinySvg()} Earns Points</button>
        <button type="button" class="hmap-fchip ${f.freeBreakfast ? 'active' : ''}" data-hmap-quick="freeBreakfast">Free breakfast</button>
        <button type="button" class="hmap-fchip ${f.freeCancel ? 'active' : ''}" data-hmap-quick="freeCancel">Free cancel</button>
        <button type="button" class="hmap-fchip" data-open-hotel-currency="1">${esc(cur.code)} ▾</button>
        ${
          activeFilterCount > 0
            ? `<button type="button" class="hmap-fchip is-reset" data-hmap-reset="1">Reset ×</button>`
            : ''
        }
      </div>
    `;
  }

  function renderHotelMapPeekCardHtml(results) {
    const hStart = state.moveHotelStartOffset;
    const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
    const hNights = hEnd - hStart;
    const gCounts = getMoveGuestCounts();
    const roomCount = gCounts.rooms;

    if (state.hotelMapScope === 'sea') {
      return `
        <div class="hmap-sea-summary-card">
          <div class="hmap-sea-copy">
            <strong>200 curated stays across 10 SEA cities</strong>
            <span>Tap any city cluster on the map to zoom into street-level hotel prices &amp; landmarks.</span>
          </div>
          <button type="button" class="hmap-sea-cta" data-hmap-city="${esc(state.hotelCityKey || 'Kuala Lumpur')}">
            Zoom to ${esc(state.hotelCityKey || 'Kuala Lumpur')} ›
          </button>
        </div>
      `;
    }

    if (!results.length) {
      return `
        <div class="hmap-empty-card">
          <div>
            <strong>No stays match these map filters</strong>
            <span>Try clearing the map area boundary or relaxing a price/rating filter.</span>
          </div>
          <button type="button" class="hmap-sea-cta" data-hmap-reset="1">Reset filters</button>
        </div>
      `;
    }

    let selIdx = results.findIndex((x) => x.id === state.hotelMapSelectedId);
    if (selIdx < 0) {
      selIdx = 0;
      state.hotelMapSelectedId = results[0].id;
    }
    const h = results[selIdx];
    const totalInclTax = Math.round(h.priceMyr * roomCount * hNights * (h.taxRate || 1.18));
    const earnsPts = h.earnsPoints !== false;

    return `
      <div class="hmap-peek-card">
        <div class="hmap-peek-photo" data-open-mhr-detail="${esc(h.id)}" role="button" tabindex="0">
          <img src="${esc(h.photo)}" alt="${esc(h.name)}" loading="lazy" />
          ${
            h.soldOut
              ? '<span class="hmap-peek-badge is-sold">Sold out</span>'
              : h.hasPromo && h.promoLabel
              ? `<span class="hmap-peek-badge">${esc(h.promoLabel)}</span>`
              : ''
          }
          <span class="hmap-peek-counter">${selIdx + 1}/${results.length}</span>
        </div>

        <div class="hmap-peek-body">
          <div class="hmap-peek-top">
            <div class="hmap-peek-title-wrap" data-open-mhr-detail="${esc(h.id)}" role="button" tabindex="0">
              <strong class="hmap-peek-title">${esc(h.name)}</strong>
              <div class="hmap-peek-meta">
                <span class="hmap-peek-score">${h.rating.toFixed(1)}/5</span>
                <span class="hmap-peek-stars">${'★'.repeat(h.stars)}</span>
                <span class="hmap-peek-area">· ${esc(h.neighbourhood)}</span>
              </div>
            </div>

            <div class="hmap-step-nav">
              <button type="button" class="hmap-step-btn" data-hmap-step="-1" aria-label="Previous stay on map">‹</button>
              <button type="button" class="hmap-step-btn" data-hmap-step="1" aria-label="Next stay on map">›</button>
            </div>
          </div>

          <div class="hmap-peek-loc">${esc(h.distLabel)}</div>

          <div class="hmap-peek-perks">
            ${
              (() => {
                const hp = getHotelPointsProfile(h);
                if (!hp.earnsPoints) {
                  return `<span class="hmap-perk-tag is-muted">Partner rate · No points</span>`;
                }
                return hp.earnMult > 1
                  ? `<span class="hmap-perk-tag is-pts">${hexTinySvg()} ${hp.earnMult}× AirAsia Points</span>`
                  : `<span class="hmap-perk-tag is-pts">${hexTinySvg()} Earns AirAsia Points</span>`;
              })()
            }
            ${h.freeBreakfast ? `<span class="hmap-perk-tag is-green">✓ Breakfast</span>` : ''}
            ${h.freeCancel ? `<span class="hmap-perk-tag is-green">✓ Free cancel</span>` : ''}
          </div>

          <div class="hmap-peek-foot">
            <div class="hmap-peek-price">
              <strong>${esc(formatHotelAmount(h.priceMyr, false))}<span>/night</span></strong>
              <em>Total ${esc(formatHotelAmount(totalInclTax, false))} (${hNights}N incl. tax)</em>
            </div>
            ${
              h.soldOut
                ? `<span class="hmap-peek-cta is-disabled">Unavailable</span>`
                : `<button type="button" class="hmap-peek-cta" data-open-mhr-detail="${esc(h.id)}">Select room ›</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderHotelMapWebSidebarHtml(results) {
    const city = state.hotelCityKey || 'Kuala Lumpur';
    const isSea = state.hotelMapScope === 'sea';
    const hStart = state.moveHotelStartOffset;
    const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
    const hNights = hEnd - hStart;
    const gCounts = getMoveGuestCounts();

    return `
      <div class="hmap-web-head">
        <strong>${isSea ? `${results.length} stays across 10 SEA cities` : `${results.length} stays in ${esc(city)}`}</strong>
        <span>${hNights} ${hNights === 1 ? 'night' : 'nights'} · ${gCounts.seated} ${gCounts.seated === 1 ? 'guest' : 'guests'} · Click any stay to locate on map</span>
      </div>
      <div class="hmap-web-cards">
        ${results
          .slice(0, 60)
          .map((h) => {
            const isSel = h.id === state.hotelMapSelectedId;
            const totalMyr = Math.round(h.priceMyr * gCounts.rooms * hNights * (h.taxRate || 1.18));
            return `
              <article class="hmap-web-item ${isSel ? 'is-selected' : ''}" data-hmap-focus-id="${esc(h.id)}">
                <div class="hmap-wi-photo">
                  <img src="${esc(h.photo)}" alt="${esc(h.name)}" loading="lazy" />
                </div>
                <div class="hmap-wi-body">
                  <div class="hmap-wi-top">
                    <strong>${esc(h.name)}</strong>
                    <span class="hmap-peek-score">${h.rating.toFixed(1)}</span>
                  </div>
                  <span class="hmap-wi-sub">${esc(h.city)} · ${esc(h.neighbourhood)} · ${'★'.repeat(h.stars)}</span>
                  <div class="hmap-wi-bottom">
                    <span class="hmap-wi-price">
                      <strong>${esc(formatHotelAmount(h.priceMyr, false))}</strong>/night · Total ${esc(
              formatHotelAmount(totalMyr, false)
            )}
                    </span>
                    ${
                      h.soldOut
                        ? `<span style="font-size:11px;color:#94A3B8;font-weight:700;">Sold out</span>`
                        : `<button type="button" class="hmap-wi-btn" data-open-mhr-detail="${esc(h.id)}">Rooms ›</button>`
                    }
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function refreshHotelMapMarkersAndUi(fitMode) {
    if (state.currentDetailView !== 'move-hotel-map') return;
    const results = getHotelMapFilteredList();

    if (results.length > 0 && !results.some((x) => x.id === state.hotelMapSelectedId)) {
      const pinned = state.hotelPinnedPropertyId
        ? results.find((x) => x.id === state.hotelPinnedPropertyId)
        : null;
      state.hotelMapSelectedId = pinned ? pinned.id : results[0].id;
    }

    const topEl = document.getElementById('hmapOverlayTop');
    if (topEl) topEl.innerHTML = renderHotelMapTopOverlayHtml(results);

    const dockEl = document.getElementById('hmapBottomDock');
    if (dockEl) dockEl.innerHTML = renderHotelMapPeekCardHtml(results);

    const webSideEl = document.getElementById('hmapWebSidebar');
    if (webSideEl) webSideEl.innerHTML = renderHotelMapWebSidebarHtml(results);

    const areaBtnWrap = document.getElementById('hmapAreaBtnWrap');
    if (areaBtnWrap) {
      if (state.hotelMapScope === 'sea') {
        areaBtnWrap.innerHTML = '';
      } else if (state.hotelMapBounds) {
        areaBtnWrap.innerHTML = `<button type="button" class="hmap-area-pill is-active" data-hmap-clear-bounds="1">✕ Clear map area filter (${results.length})</button>`;
      } else if (state.hotelMapMovedPending) {
        areaBtnWrap.innerHTML = `<button type="button" class="hmap-area-pill" data-hmap-apply-bounds="1">↻ Search this map area</button>`;
      } else {
        areaBtnWrap.innerHTML = '';
      }
    }

    if (!mobileLeafletMap || typeof window.L === 'undefined') return;
    if (mobileMapLayerGroup) mobileMapLayerGroup.clearLayers();
    if (hotelLandmarkLayerGroup) hotelLandmarkLayerGroup.clearLayers();

    // 1. Macro SEA 10-City Cluster View (200 Hotels Overview)
    if (state.hotelMapScope === 'sea') {
      const seaPts = [];
      HOTEL_MAP_CITIES_ORDER.forEach((cName) => {
        const guide = MOVE_HOTEL_CITY_GUIDES[cName];
        if (!guide || !guide.center) return;
        const cityHotels = results.filter((x) => x.city === cName && !x.soldOut);
        const allCityCnt = results.filter((x) => x.city === cName).length;
        if (allCityCnt === 0) return;
        const minPrice = cityHotels.length
          ? Math.min(...cityHotels.map((x) => x.priceMyr))
          : 150;
        seaPts.push(guide.center);

        const icon = window.L.divIcon({
          className: 'hmap-div-icon',
          html: `
            <div class="hmap-cluster-pin">
              <div class="hmap-cp-top">
                <span class="hmap-cp-cnt">${allCityCnt}</span>
                <strong>${esc(cName === 'Ho Chi Minh City' ? 'Ho Chi Minh' : cName)}</strong>
              </div>
              <span class="hmap-cp-from">from ${esc(formatHotelPinPrice(minPrice))}</span>
            </div>
          `,
          iconSize: [128, 44],
          iconAnchor: [64, 22],
        });

        const mk = window.L.marker(guide.center, { icon, zIndexOffset: 500 }).addTo(mobileMapLayerGroup);
        mk.on('click', () => {
          state.hotelMapScope = 'city';
          state.hotelCityKey = cName;
          state.hotelFilters.neighbourhood = '';
          state.hotelFilters.landmark = '';
          state.hotelMapBounds = null;
          state.hotelMapMovedPending = false;
          renderMoveSearchCard();
          refreshHotelMapMarkersAndUi('city');
        });
      });

      if (fitMode && seaPts.length > 1) {
        _suppressHotelMapMoveFlag = true;
        mobileLeafletMap.fitBounds(seaPts, { padding: [46, 46], maxZoom: 6 });
        setTimeout(() => {
          _suppressHotelMapMoveFlag = false;
        }, 250);
      }
      return;
    }

    // 2. City Landmarks & Airport Reference Pins
    const city = state.hotelCityKey || 'Kuala Lumpur';
    const guide = MOVE_HOTEL_CITY_GUIDES[city];
    if (state.hotelMapShowPois && guide && Array.isArray(guide.landmarks) && hotelLandmarkLayerGroup) {
      guide.landmarks.forEach((lm) => {
        const lmIcon = window.L.divIcon({
          className: 'hmap-div-icon',
          html: `
            <div class="hmap-poi-pin ${lm.kind === 'airport' ? 'is-airport' : ''}">
              <span>${lm.kind === 'airport' ? '✈' : '✦'}</span>
              <em>${esc(lm.label)}</em>
            </div>
          `,
          iconSize: [120, 22],
          iconAnchor: [14, 11],
        });
        window.L.marker([lm.lat, lm.lng], { icon: lmIcon, interactive: false, zIndexOffset: 50 }).addTo(
          hotelLandmarkLayerGroup
        );
      });
    }

    // 3. Individual Street-Level Hotel Price Pill Markers
    const boundsCoords = [];
    results.forEach((h) => {
      if (typeof h.lat !== 'number' || typeof h.lng !== 'number') return;
      boundsCoords.push([h.lat, h.lng]);
      const isSelected = h.id === state.hotelMapSelectedId;
      const isPinnedSearch = h.id === state.hotelPinnedPropertyId;
      const earnsPts = h.earnsPoints !== false;
      const pinLabel = h.soldOut ? 'Sold out' : formatHotelPinPrice(h.priceMyr);

      const icon = window.L.divIcon({
        className: 'hmap-div-icon',
        html: `
          <div class="hmap-price-pill ${isSelected ? 'is-selected' : ''} ${h.soldOut ? 'is-soldout' : ''} ${
          isPinnedSearch ? 'is-spotlight' : ''
        }">
            ${earnsPts && !h.soldOut ? '<i class="hmap-pts-dot" title="Earns AirAsia Points"></i>' : ''}
            <span>${esc(pinLabel)}</span>
          </div>
        `,
        iconSize: [78, 30],
        iconAnchor: [39, 30],
      });

      const marker = window.L.marker([h.lat, h.lng], {
        icon,
        zIndexOffset: isSelected ? 1200 : h.hasPromo ? 400 : 200,
      }).addTo(mobileMapLayerGroup);

      marker.on('click', () => {
        selectHotelOnMap(h.id, true);
      });
    });

    if (fitMode === 'selected') {
      const selH = results.find((x) => x.id === state.hotelMapSelectedId);
      if (selH && typeof selH.lat === 'number') {
        _suppressHotelMapMoveFlag = true;
        mobileLeafletMap.setView([selH.lat, selH.lng], Math.max(mobileLeafletMap.getZoom(), 14), { animate: true });
        setTimeout(() => {
          _suppressHotelMapMoveFlag = false;
        }, 250);
      }
    } else if (fitMode === 'city' || fitMode === 'bounds') {
      _suppressHotelMapMoveFlag = true;
      if (boundsCoords.length > 1) {
        mobileLeafletMap.fitBounds(boundsCoords, {
          paddingTopLeft: [26, 92],
          paddingBottomRight: [26, 152],
          maxZoom: 15,
        });
      } else if (boundsCoords.length === 1) {
        mobileLeafletMap.setView(boundsCoords[0], 14);
      } else if (guide && guide.center) {
        mobileLeafletMap.setView(guide.center, guide.zoom || 13);
      }
      setTimeout(() => {
        _suppressHotelMapMoveFlag = false;
      }, 250);
    }
  }

  function selectHotelOnMap(hotelId, shouldPan) {
    state.hotelMapSelectedId = hotelId;
    const h = MOVE_HOTEL_CATALOGUE.find((x) => x.id === hotelId);
    if (shouldPan && h && mobileLeafletMap && typeof h.lat === 'number') {
      _suppressHotelMapMoveFlag = true;
      mobileLeafletMap.panTo([h.lat, h.lng], { animate: true });
      setTimeout(() => {
        _suppressHotelMapMoveFlag = false;
      }, 250);
    }
    refreshHotelMapMarkersAndUi(false);
  }

  function openMoveHotelMapSearch(focusHotelId) {
    state.currentDetailView = 'move-hotel-map';
    state.hotelCameFromMap = true;
    state.hotelMapScope = 'city';
    state.hotelMapMovedPending = false;

    if (focusHotelId && typeof focusHotelId === 'string') {
      const targetH = MOVE_HOTEL_CATALOGUE.find((x) => x.id === focusHotelId);
      if (targetH) {
        state.hotelCityKey = targetH.city;
        state.hotelMapScope = 'city';
        state.hotelMapSelectedId = targetH.id;
        state.hotelMapBounds = null;
      }
    } else if (state.hotelPinnedPropertyId) {
      state.hotelMapSelectedId = state.hotelPinnedPropertyId;
      state.hotelMapScope = 'city';
    }

    const results = getHotelMapFilteredList();
    if (results.length > 0 && !results.some((x) => x.id === state.hotelMapSelectedId)) {
      state.hotelMapSelectedId = results[0].id;
    }

    openDetail(
      `
        <div class="hmap-page-shell">
          <!-- Web Split-View Left List (Hidden on Mobile, Active in Desktop Web Mode) -->
          <aside class="hmap-web-sidebar" id="hmapWebSidebar">
            ${renderHotelMapWebSidebarHtml(results)}
          </aside>

          <!-- Full-Bleed Interactive Leaflet Map Stage -->
          <div class="hmap-stage">
            <div class="hmap-overlay-top" id="hmapOverlayTop">
              ${renderHotelMapTopOverlayHtml(results)}
            </div>

            <div class="hmap-area-btn-wrap" id="hmapAreaBtnWrap"></div>

            <div class="hmap-leaflet-canvas" id="hotelLeafletCanvas" aria-label="Interactive hotel price map"></div>

            <!-- Floating Right Map Controls (+ / - / Recenter / Landmarks) -->
            <div class="hmap-side-controls">
              <button type="button" class="hmap-ctrl-btn" data-hmap-zoom="1" title="Zoom in" aria-label="Zoom in">+</button>
              <button type="button" class="hmap-ctrl-btn" data-hmap-zoom="-1" title="Zoom out" aria-label="Zoom out">−</button>
              <button type="button" class="hmap-ctrl-btn" data-hmap-recenter="1" title="Fit all stays" aria-label="Fit all stays">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>
              </button>
              <button type="button" class="hmap-ctrl-btn ${state.hotelMapShowPois ? 'is-on' : ''}" data-hmap-toggle-pois="1" title="Toggle landmarks & airports" aria-label="Toggle landmarks">✦</button>
            </div>

            <!-- Floating Bottom Property Peek Card -->
            <div class="hmap-bottom-dock" id="hmapBottomDock">
              ${renderHotelMapPeekCardHtml(results)}
            </div>
          </div>
        </div>
      `,
      ''
    );

    // Mount Esri Light Gray Leaflet Map (Same Base + Reference Tiles as Flight Map Search)
    setTimeout(() => {
      const container = document.getElementById('hotelLeafletCanvas');
      if (!container || typeof window.L === 'undefined') return;
      destroyMobileMap();

      const city = state.hotelCityKey || 'Kuala Lumpur';
      const guide = MOVE_HOTEL_CITY_GUIDES[city] || { center: [3.1495, 101.7085], zoom: 13 };

      mobileLeafletMap = window.L.map(container, {
        center: guide.center,
        zoom: guide.zoom || 13,
        minZoom: 3,
        maxZoom: 17,
        zoomControl: false,
        attributionControl: false,
      });

      window.L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 17 }
      ).addTo(mobileLeafletMap);

      window.L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 17, opacity: 0.78 }
      ).addTo(mobileLeafletMap);

      hotelLandmarkLayerGroup = window.L.layerGroup().addTo(mobileLeafletMap);
      mobileMapLayerGroup = window.L.layerGroup().addTo(mobileLeafletMap);

      mobileLeafletMap.on('moveend', () => {
        if (_suppressHotelMapMoveFlag || state.hotelMapScope === 'sea') return;
        state.hotelMapMovedPending = true;
        const areaBtnWrap = document.getElementById('hmapAreaBtnWrap');
        if (areaBtnWrap && !state.hotelMapBounds) {
          areaBtnWrap.innerHTML = `<button type="button" class="hmap-area-pill" data-hmap-apply-bounds="1">↻ Search this map area</button>`;
        }
      });

      refreshHotelMapMarkersAndUi(focusHotelId ? 'selected' : 'city');
    }, 20);
  }

  function openMoveMapPreviewSheet() {
    openMoveHotelMapSearch();
  }

  function openMoveHotelSortSheet() {
    if (
      !els.moveSubSheetOverlay ||
      !els.moveSubSheetHeaderMount ||
      !els.moveSubSheetBodyMount ||
      !els.moveSubSheetFooterMount
    ) {
      return;
    }
    state.subSheetKind = 'hotel-sort';
    els.moveSubSheetOverlay.hidden = false;

    const options = [
      {
        key: 'recommended',
        title: 'Recommended',
        sub: 'Best balance of member value, location & popularity',
      },
      {
        key: 'price_asc',
        title: 'Lowest price',
        sub: 'Nightly stay price from lowest to highest',
      },
      {
        key: 'rating_desc',
        title: 'Highest guest rating',
        sub: 'Top verified guest review scores first',
      },
      {
        key: 'stars_desc',
        title: 'Star class (5★ to 1★)',
        sub: '5-star luxury hotels & resorts first',
      },
    ];

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close sort menu">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">Sort stays by</strong>
        <span style="width:34px;"></span>
      </div>
    `;

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="msort-list">
        ${options
          .map((opt) => {
            const active = state.hotelSortMode === opt.key;
            return `
              <button type="button" class="msort-row ${active ? 'active' : ''}" data-pick-hotel-sort="${esc(opt.key)}">
                <div class="msort-copy">
                  <strong>${esc(opt.title)}</strong>
                  <span>${esc(opt.sub)}</span>
                </div>
                <span class="hck-radio ${active ? 'is-on' : ''}" aria-hidden="true"></span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = '';
  }

  function openMoveDestPickerSheet(mode) {
    if (!els.moveSubSheetOverlay) return;
    state.subSheetKind = 'dest-picker';
    state.destPickerMode = mode || 'dest';
    state.destSearchQuery = '';
    els.moveSubSheetOverlay.hidden = false;
    renderMoveDestPickerSheet();
    setTimeout(() => {
      const inp = document.getElementById('mdestSearchInput');
      if (inp) inp.focus();
    }, 30);
  }

  function renderMoveDestPickerSheet() {
    if (!els.moveSubSheetHeaderMount || !els.moveSubSheetBodyMount || !els.moveSubSheetFooterMount) return;
    const mode = state.destPickerMode || 'dest';
    const rawQ = state.destSearchQuery || '';
    const q = normSeaStr(rawQ);
    const qc = collapseSeaStr(rawQ);
    const origin = getMoveOriginObj();
    const isFromResultsOrMap =
      mode === 'hotel-city' &&
      !els.detailOverlay.hidden &&
      (state.currentDetailView === 'move-hotel-results' ||
        state.currentDetailView === 'move-hotel-map' ||
        state.currentDetailView === 'move-hotel-detail');

    const titleMap = {
      origin: 'Flying from',
      dest: 'Flying to',
      'hotel-city': isFromResultsOrMap ? 'Edit stay & search' : 'Where are you staying?',
    };

    els.moveSubSheetHeaderMount.innerHTML = `
      <div class="msheet-head">
        <button type="button" class="mcal-close-btn" data-msheet-close="1" aria-label="Close destination picker">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <strong class="msheet-title">${esc(titleMap[mode] || 'Select destination')}</strong>
        <span style="width:34px;"></span>
      </div>
    `;

    const sampleEdgeChipsHtml = `
      <div class="ac-try-strip" aria-label="Sample SEA autocomplete queries">
        <span class="ac-try-lbl">Try:</span>
        ${['Saigon', 'Denpasar', 'Hoi An', 'Pulau Pinang', 'Krung Thep', 'JKT', 'BGC']
          .map(
            (term) => `
          <button type="button" class="ac-try-chip ${normSeaStr(term) === q ? 'active' : ''}" data-ac-try="${esc(term)}">${esc(term)}</button>
        `
          )
          .join('')}
      </div>
    `;

    const searchBoxHtml = (placeholder, includeSamples) => `
      <div class="hf-search-box ac-search-box">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input
          type="text"
          id="mdestSearchInput"
          value="${esc(rawQ)}"
          placeholder="${esc(placeholder)}"
          aria-label="${esc(placeholder)}"
          autocomplete="off"
        />
        ${
          rawQ
            ? '<button type="button" class="mhr-clear-q" data-ac-clear="1" aria-label="Clear search">×</button>'
            : ''
        }
      </div>
      ${includeSamples ? sampleEdgeChipsHtml : ''}
    `;

    if (mode === 'hotel-city') {
      const scoredCities = SEA_AUTOCOMPLETE_CITIES.map((c) => {
        const res = matchSeaCityAutocomplete(c, rawQ);
        return { ...c, _score: res.score, _badge: res.badge, _matched: res.matched };
      })
        .filter((c) => c._matched)
        .sort((a, b) => b._score - a._score);

      // Matching neighbourhoods across all 10 SEA cities when typing
      const matchingAreas = [];
      if (q.length >= 2) {
        SEA_AUTOCOMPLETE_CITIES.forEach((c) => {
          (MOVE_HOTEL_AREA_META[c.city]?.neighbourhoods || []).forEach((nb) => {
            const nbNorm = normSeaStr(nb.name);
            const nbCol = collapseSeaStr(nb.name);
            if (nbNorm.includes(q) || nbCol.includes(qc)) {
              matchingAreas.push({
                city: c.city,
                country: c.country,
                area: nb.name,
                count: nb.count,
              });
            }
          });
        });
      }

      const matchedCityNames = scoredCities.map((c) => c.city);
      const matchingHotels = MOVE_HOTEL_CATALOGUE.filter((h) => {
        if (h.soldOut) return false;
        if (!q) return true;
        const hayNorm = normSeaStr(`${h.name} ${h.city} ${h.neighbourhood} ${h.landmark}`);
        const hayCol = collapseSeaStr(`${h.name} ${h.city} ${h.neighbourhood} ${h.landmark}`);
        return hayNorm.includes(q) || hayCol.includes(qc) || matchedCityNames.includes(h.city);
      }).slice(0, q ? 8 : 5);

      const citiesHtml = scoredCities
        .map((c) => {
          const isSel =
            !state.hotelPinnedPropertyId &&
            state.hotelCityKey === c.city &&
            !(state.hotelFilters.neighbourhood || '');
          const codesStr = [c.code, ...(c.altCodes || [])].join(' / ');
          return `
            <button type="button" class="mcur-row ac-row ${isSel ? 'active' : ''}" data-pick-sheet-hotel-place="${esc(c.city)}||${esc(c.city)}">
              <div class="ac-row-main">
                <span class="mdest-row-badge is-city">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div class="ac-row-copy">
                  <div class="ac-title-line">
                    <strong class="mcur-code" style="font-size:13.5px;">${highlightSeaMatchHtml(c.city, rawQ)}</strong>
                    <span class="ac-iata-tag">${esc(codesStr)}</span>
                  </div>
                  <span class="mcur-name" style="font-size:11px;">${esc(c.sub)}</span>
                  ${c._badge ? `<span class="ac-alias-pill">${esc(c._badge)}</span>` : ''}
                </div>
              </div>
              ${
                isSel
                  ? '<span class="mcur-check">✓</span>'
                  : `<span class="ac-stays-cnt">${fmt(c.staysCount)} stays</span>`
              }
            </button>
          `;
        })
        .join('');

      const areasHtml = matchingAreas
        .slice(0, 4)
        .map((ar) => {
          const isSel =
            !state.hotelPinnedPropertyId &&
            state.hotelCityKey === ar.city &&
            state.hotelFilters.neighbourhood === ar.area;
          return `
            <button type="button" class="mcur-row ac-row is-sub ${isSel ? 'active' : ''}" data-pick-sheet-hotel-place="${esc(ar.city)}|${esc(ar.area)}|${esc(ar.area)}">
              <div class="ac-row-main">
                <span class="mdest-row-badge is-area">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/></svg>
                </span>
                <div class="ac-row-copy">
                  <strong class="mcur-code" style="font-size:13px;">${highlightSeaMatchHtml(ar.area, rawQ)}</strong>
                  <span class="mcur-name" style="font-size:11px;">Neighbourhood · ${esc(ar.city)}, ${esc(ar.country)}</span>
                </div>
              </div>
              <span class="ac-stays-cnt">${fmt(ar.count)} stays</span>
            </button>
          `;
        })
        .join('');

      const hotelsHtml = matchingHotels
        .map((h) => {
          const isSel = state.hotelPinnedPropertyId === h.id;
          return `
            <button type="button" class="mcur-row ac-row ${isSel ? 'active' : ''}" data-pick-sheet-hotel-prop="${esc(h.id)}">
              <div class="ac-row-main">
                <span class="mdest-row-badge is-hotel">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M2.5 5.5v13.5M2.5 15h19M21.5 19v-5.8A2.7 2.7 0 0 0 18.8 10.5H11V15"/><circle cx="6.8" cy="10.8" r="1.8" fill="currentColor" stroke="none"/></svg>
                </span>
                <div class="ac-row-copy">
                  <strong class="mcur-code" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${highlightSeaMatchHtml(h.name, rawQ)}</strong>
                  <span class="mcur-name" style="font-size:11px;">${esc(h.propType)} · ${highlightSeaMatchHtml(h.neighbourhood, rawQ)}, ${esc(h.city)}</span>
                </div>
              </div>
              <span class="rev-row-pill" style="flex-shrink:0;">${esc(formatHotelAmount(h.priceMyr, false))}</span>
            </button>
          `;
        })
        .join('');

      const hStart = state.moveHotelStartOffset;
      const hEnd = Math.max(hStart + 1, state.moveHotelEndOffset);
      const hNights = hEnd - hStart;
      const gCounts = getMoveGuestCounts();
      const quickStayBarHtml = isFromResultsOrMap
        ? `
          <div class="medit-stay-bar">
            <button type="button" class="medit-stay-pill" data-edit-sheet-dates="1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="4" width="18" height="17" rx="2.2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              <span>${esc(formatOffsetShort(hStart))}–${esc(formatOffsetShort(hEnd))} (${hNights}N)</span>
            </button>
            <button type="button" class="medit-stay-pill" data-edit-sheet-guests="1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span>${gCounts.rooms} ${gCounts.rooms === 1 ? 'Room' : 'Rooms'} · ${gCounts.seated} ${gCounts.seated === 1 ? 'Guest' : 'Guests'}</span>
            </button>
          </div>
        `
        : '';

      const destSectionHtml =
        scoredCities.length > 0 || matchingAreas.length > 0
          ? `
            <section class="hf-card" style="padding:10px 12px;">
              <div class="hf-sub-label" style="margin-bottom:4px;">${
                q ? 'Matching cities & areas' : 'Destinations'
              }</div>
              <div class="mcur-list">
                ${citiesHtml}
                ${areasHtml}
              </div>
            </section>
          `
          : '';

      const hotelsSectionHtml =
        matchingHotels.length > 0
          ? `
            <section class="hf-card" style="padding:10px 12px;">
              <div class="hf-sub-label" style="margin-bottom:4px;">${
                q ? `Matching hotels (${matchingHotels.length})` : 'Featured hotels & resorts'
              }</div>
              <div class="mcur-list">${hotelsHtml}</div>
            </section>
          `
          : '';

      els.moveSubSheetBodyMount.innerHTML = `
        <div class="hf-groups">
          ${quickStayBarHtml}
          ${searchBoxHtml('Search hotel name, city or area...', false)}
          ${q ? hotelsSectionHtml + destSectionHtml : destSectionHtml + hotelsSectionHtml}

          ${
            scoredCities.length === 0 && matchingAreas.length === 0 && matchingHotels.length === 0
              ? '<div class="hf-card" style="padding:18px;font-size:12.5px;color:var(--text-muted);text-align:center;">No cities, areas or hotels match your search.</div>'
              : ''
          }
        </div>
      `;
      els.moveSubSheetFooterMount.innerHTML = '';
      return;
    }

    // Flights Origin & Destination Autocomplete (Also Powered by 10 SEA Cities Alias Index)
    let rowsHtml = '';
    if (mode === 'origin') {
      const scoredHubs = MOVE_HUBS.map((h) => {
        const seaMeta = SEA_AUTOCOMPLETE_CITIES.find((c) => c.city === h.city);
        const res = seaMeta
          ? matchSeaCityAutocomplete(seaMeta, rawQ)
          : {
              matched: !q || normSeaStr(h.city).includes(q) || normSeaStr(h.code).includes(q),
              score: 60,
              badge: '',
            };
        return { ...h, _matched: res.matched, _score: res.score, _badge: res.badge };
      })
        .filter((h) => h._matched)
        .sort((a, b) => b._score - a._score);

      rowsHtml = scoredHubs
        .map((h) => {
          const idx = MOVE_HUBS.findIndex((x) => x.code === h.code);
          const isSel = origin.code === h.code;
          return `
            <button type="button" class="mcur-row ac-row ${isSel ? 'active' : ''}" data-pick-sheet-origin="${idx}">
              <div class="ac-row-main">
                <span class="mdest-row-badge is-city"><strong style="font-size:10.5px;">${esc(h.code)}</strong></span>
                <div class="ac-row-copy">
                  <strong class="mcur-code" style="font-size:13.5px;">${highlightSeaMatchHtml(h.city, rawQ)}</strong>
                  <span class="mcur-name" style="font-size:11px;">${esc(h.country)}</span>
                  ${h._badge ? `<span class="ac-alias-pill">${esc(h._badge)}</span>` : ''}
                </div>
              </div>
              ${isSel ? '<span class="mcur-check">✓</span>' : ''}
            </button>
          `;
        })
        .join('');
    } else {
      const scoredDests = MOVE_DESTS.filter((d) => d.code !== origin.code)
        .map((d) => {
          const seaMeta = SEA_AUTOCOMPLETE_CITIES.find((c) => c.city === d.city);
          let res;
          if (seaMeta) {
            res = matchSeaCityAutocomplete(seaMeta, rawQ);
          } else {
            const extraJB =
              d.code === 'JHB' && (q === 'jb' || q.startsWith('senai'))
                ? { matched: true, score: 94, badge: q === 'jb' ? 'Shorthand: JB · JHB' : 'Airport: Senai (JHB)' }
                : null;
            res = extraJB || {
              matched: !q || normSeaStr(d.city).includes(q) || normSeaStr(d.code).includes(q) || normSeaStr(d.country).includes(q),
              score: normSeaStr(d.city).startsWith(q) ? 85 : 55,
              badge: '',
            };
          }
          return { ...d, _matched: res.matched, _score: res.score, _badge: res.badge };
        })
        .filter((d) => d._matched)
        .sort((a, b) => b._score - a._score);

      rowsHtml = scoredDests
        .map((d) => {
          const isSel = state.moveDestCode === d.code;
          return `
            <button type="button" class="mcur-row ac-row ${isSel ? 'active' : ''}" data-pick-sheet-dest="${esc(d.code)}">
              <div class="ac-row-main">
                <span class="mdest-row-badge is-city"><strong style="font-size:10.5px;">${esc(d.code)}</strong></span>
                <div class="ac-row-copy">
                  <strong class="mcur-code" style="font-size:13.5px;">${highlightSeaMatchHtml(d.city, rawQ)}</strong>
                  <span class="mcur-name" style="font-size:11px;">${esc(d.country)} · ${esc(d.dur)} direct</span>
                  ${d._badge ? `<span class="ac-alias-pill">${esc(d._badge)}</span>` : ''}
                </div>
              </div>
              <span class="rev-row-pill" style="flex-shrink:0;">From RM ${fmt(d.baseFareMyr)}</span>
            </button>
          `;
        })
        .join('');
    }

    els.moveSubSheetBodyMount.innerHTML = `
      <div class="hf-groups">
        ${searchBoxHtml('Search city, alias (Saigon, Denpasar) or code...')}

        <section class="hf-card" style="padding:10px 12px;">
          <div class="mcur-list">
            ${rowsHtml || '<div style="padding:14px 6px;font-size:12.5px;color:var(--text-muted);">No matching cities or airport codes found.</div>'}
          </div>
        </section>
      </div>
    `;

    els.moveSubSheetFooterMount.innerHTML = '';
  }

  const MOVE_ATTRACTIONS_CATALOGUE = [
    {
      id: 'attr-genting',
      title: 'Genting SkyWorlds Theme Park',
      city: 'Genting Highlands',
      country: 'Malaysia',
      sub: '1-Day Unlimited Ride Pass · Instant QR gate entry',
      tag: 'Top Seller',
      priceMyr: 158,
      pts: 15800,
      photo: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=480&q=80',
    },
    {
      id: 'attr-aquaria',
      title: 'Aquaria KLCC Fast-Track Ticket',
      city: 'Kuala Lumpur',
      country: 'Malaysia',
      sub: 'Skip-the-line oceanarium pass · Open dated',
      tag: 'Family Pick',
      priceMyr: 52,
      pts: 5200,
      photo: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=480&q=80',
    },
    {
      id: 'attr-phiphi',
      title: 'Phi Phi & Maya Bay Speedboat Tour',
      city: 'Phuket',
      country: 'Thailand',
      sub: 'Full-day island hopping, hotel pickup & lunch',
      tag: 'Free Cancel',
      priceMyr: 215,
      pts: 21500,
      photo: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=480&q=80',
    },
    {
      id: 'attr-gardens',
      title: 'Gardens by the Bay · Cloud Forest & Dome',
      city: 'Singapore',
      country: 'Singapore',
      sub: 'Double conservatory e-ticket · Instant entry',
      tag: '+Bonus pts',
      priceMyr: 138,
      pts: 13800,
      photo: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=480&q=80',
    },
  ];

  const MOVE_ADDONS_CATALOGUE = {
    dutyfree: [
      { id: 'df-dior', title: 'Sauvage Travel Duo 100ml', sub: 'Tax-free pre-book · Deliver to flight seat', tag: '-25% vs retail', priceMyr: 418, pts: 41800 },
      { id: 'df-sulwhasoo', title: 'Sulwhasoo First Care Travel Set', sub: 'Inflight exclusive · KLIA T2 or seat delivery', tag: 'Best Seller', priceMyr: 289, pts: 28900 },
      { id: 'df-godiva', title: 'Godiva Gold Assortment Trio', sub: 'Duty-free gifting pack · Pre-order up to 24h', tag: 'Bundle Save', priceMyr: 145, pts: 14500 },
      { id: 'df-model', title: 'AirAsia A321neo Diecast 1:200', sub: 'Official collector livery · Cabin crew handover', tag: 'Member Exclusive', priceMyr: 98, pts: 9800 },
    ],
    insurance: [
      { id: 'ins-comp', title: 'Tune Protect Comprehensive Return', sub: 'Medical up to RM 250k, baggage & trip cancellation', tag: 'Most Popular', priceMyr: 46, pts: 4600 },
      { id: 'ins-delay', title: 'On-Time Shield + Airport Lounge', sub: 'Instant lounge access if flight delayed 2h+', tag: 'Smart Add-on', priceMyr: 24, pts: 2400 },
      { id: 'ins-gadget', title: 'Baggage & Gadget Plus Cover', sub: 'Laptop, camera & checked luggage protection', tag: 'Full Trip', priceMyr: 32, pts: 3200 },
    ],
    esim: [
      { id: 'esim-asean5', title: 'ASEAN 10-Country 5GB 5G Pack', sub: '15 days · MY, TH, ID, SG, VN, PH & more · Instant QR', tag: 'Best Value', priceMyr: 28, pts: 2800 },
      { id: 'esim-th-unl', title: 'Thailand Unlimited 5G Data (7 Days)', sub: 'AIS / TrueMove 5G · Hotspot enabled · Instant QR', tag: 'Unlimited', priceMyr: 34, pts: 3400 },
      { id: 'esim-id-8', title: 'Indonesia & Bali 8GB 5G eSIM', sub: '15 days · Telkomsel network · Zero roaming fees', tag: 'Popular', priceMyr: 30, pts: 3000 },
      { id: 'esim-starter', title: '1GB Weekend Regional Starter', sub: '7 days · 10 Asian countries · Instant activation', tag: 'From RM 18', priceMyr: 18, pts: 1800 },
    ],
  };

  const MOVE_PASSES_CATALOGUE = {
    asean: [
      {
        id: 'pass-asean-1y',
        title: 'ASEAN Explorer Pass · 12 Months',
        sub: 'Unlimited RM 0 base-fare flights across 10 ASEAN nations + hotel discounts',
        tag: 'Best Value',
        priceMyr: 1188,
        pts: 118800,
      },
      {
        id: 'pass-asean-6m',
        title: 'ASEAN Lite Pass · 6 Months',
        sub: 'Up to 10 international & domestic ASEAN sectors · Pay taxes & add-ons only',
        tag: '6-Month Pass',
        priceMyr: 688,
        pts: 68800,
      },
    ],
    ikhlas: [
      {
        id: 'ikh-umrah',
        title: 'Umrah Klasik Makkah & Madinah (12D10N)',
        sub: 'Return AirAsia X flights, 4★ Haramain hotels, visa & mutawwif guide',
        tag: 'All-in Package',
        priceMyr: 6890,
        pts: 689000,
      },
      {
        id: 'ikh-seoul',
        title: 'Muslim-Friendly Seoul & Nami (6D5N)',
        sub: 'Certified halal dining, prayer-friendly itinerary & return flights',
        tag: 'Halal Tour',
        priceMyr: 2980,
        pts: 298000,
      },
      {
        id: 'ikh-sadaqah',
        title: 'Ikhlas Digital Sadaqah & Community Pack',
        sub: 'Verified food bank & community aid contribution across ASEAN',
        tag: 'Instant Receipt',
        priceMyr: 50,
        pts: 5000,
      },
    ],
  };

  const MOVE_GIFT_THEMES = [
    { key: 'voyage', label: 'Bon Voyage', kicker: 'MOVE TRAVEL GIFT', headline: 'Pack your bags', grad: 'linear-gradient(135deg, #063F33 0%, #0D7A5F 100%)' },
    { key: 'birthday', label: 'Birthday', kicker: 'HAPPY BIRTHDAY', headline: 'Your next trip is on me', grad: 'linear-gradient(135deg, #7E22CE 0%, #EC4899 100%)' },
    { key: 'thanks', label: 'Thank You', kicker: 'WITH GRATITUDE', headline: 'Take off somewhere nice', grad: 'linear-gradient(135deg, #1E3A8A 0%, #0284C7 100%)' },
    { key: 'festive', label: 'Festive 12.12', kicker: 'SEASON OF TRAVEL', headline: 'Flights, stays & live events', grad: 'linear-gradient(135deg, #B91C1C 0%, #F59E0B 100%)' },
  ];

  function moveIntermediarySwitcherHtml(familyLabel, tabs, activeKey, dataAttr) {
    return `
      <div class="move-inter-top-bar">
        <button type="button" class="move-back-more-pill" data-open-move-all-more="1">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
          <span>All MOVE services</span>
        </button>
        <span class="move-inter-family-lbl">${esc(familyLabel)}</span>
      </div>
      <div class="inter-product-switch move-inter-switch" role="tablist" style="grid-template-columns: repeat(${tabs.length}, 1fr);">
        ${tabs
          .map(
            (t) => `
          <button type="button" class="inter-prod-btn ${activeKey === t.key ? 'active' : ''}" ${dataAttr}="${esc(t.key)}">
            ${esc(t.title)}<br><span style="font-weight:500;font-size:10px;opacity:0.8;">${esc(t.sub)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  function routeToMoveService(key) {
    if (key === 'movetix') return openMoveExperiencesHub('movetix');
    if (key === 'attraction') return openMoveExperiencesHub('attraction');
    if (key === 'dutyfree') return openMoveTripAddonsHub('dutyfree');
    if (key === 'insurance') return openMoveTripAddonsHub('insurance');
    if (key === 'esim') return openMoveTripAddonsHub('esim');
    if (key === 'aseanpass') return openMovePassesLifestyleHub('asean');
    if (key === 'ikhlas') return openMovePassesLifestyleHub('ikhlas');
    if (key === 'gifts') return openMovePassesLifestyleHub('gifts');
    if (key === 'exchange') return openExchangeDetail();
    if (key === 'deals') return openAllDealsDirectory();
    return openMoveMoreSheet();
  }

  function openMoveExperiencesHub(requestedTab) {
    state.currentDetailView = 'move-exp-hub';
    if (requestedTab === 'movetix' || requestedTab === 'attraction') {
      state.moveExpHubTab = requestedTab;
    }
    const tab = state.moveExpHubTab || 'movetix';
    const switcher = moveIntermediarySwitcherHtml(
      'Events & Experiences',
      [
        { key: 'movetix', title: 'MOVETIX Events', sub: 'Concerts & Bundles' },
        { key: 'attraction', title: 'Attractions', sub: 'Parks & Tours' },
      ],
      tab,
      'data-move-exp-tab'
    );

    if (tab === 'attraction') {
      openDetail(
        `
          <div class="fl-page-wrap">
            ${switcher}
            <div class="mhub-hero-card tone-orange">
              <div class="mhub-hero-top">
                <span class="mhub-badge">ATTRACTIONS &amp; TOURS</span>
                <span class="mhub-pill">Instant QR Entry</span>
              </div>
              <h2 class="mhub-hero-title">Skip the ticket queue across ASEAN</h2>
              <p class="mhub-hero-sub">Book theme parks, observation decks &amp; island tours with cash, hybrid, or AirAsia points.</p>
            </div>

            <div class="mhub-cards-stack">
              ${MOVE_ATTRACTIONS_CATALOGUE.map(
                (a) => `
                <div class="mhub-media-row-card">
                  <img class="mhub-mrc-img" src="${esc(a.photo)}" alt="${esc(a.title)}" loading="lazy" />
                  <div class="mhub-mrc-body">
                    <div class="mhub-mrc-top">
                      <span class="mhub-mrc-loc">${esc(a.city)} · ${esc(a.country)}</span>
                      <span class="mhub-mrc-tag">${esc(a.tag)}</span>
                    </div>
                    <strong class="mhub-mrc-title">${esc(a.title)}</strong>
                    <span class="mhub-mrc-sub">${esc(a.sub)}</span>
                    <div class="mhub-mrc-foot">
                      <span class="mhub-mrc-price">RM ${fmt(a.priceMyr)}</span>
                      <button type="button" class="fl-select-btn move-green-select" data-book-move-attraction="${esc(a.id)}">Select</button>
                    </div>
                  </div>
                </div>
              `
              ).join('')}
            </div>
          </div>
        `,
        ''
      );
      return;
    }

    // MOVETIX Full Intermediary Experience
    const countries = ['All Countries', 'Malaysia', 'Indonesia', 'Thailand', 'Vietnam'];
    const cats = [
      { key: 'all', label: 'Hot Right Now' },
      { key: 'bundles', label: 'Event + Flight' },
      { key: 'music', label: 'Music' },
      { key: 'lifestyle', label: 'Lifestyle' },
      { key: 'sports', label: 'Sports & Fitness' },
    ];
    const q = (state.movetixSearchQuery || '').trim().toLowerCase();
    const showPts = state.movetixUnit === 'pts';

    const filtered = MOVE_TIX_EVENTS.filter((ev) => {
      if (state.movetixCountry !== 'All Countries' && ev.country !== state.movetixCountry) return false;
      if (state.movetixCat === 'bundles' && !ev.hasBundle) return false;
      if (state.movetixCat !== 'all' && state.movetixCat !== 'bundles' && ev.cat !== state.movetixCat) return false;
      if (
        q &&
        !ev.title.toLowerCase().includes(q) &&
        !ev.city.toLowerCase().includes(q) &&
        !ev.organizer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const fmtTixPrice = (myr) => (showPts ? `${fmt(myr * 100)} pts` : `RM ${fmt(myr)}`);

    openDetail(
      `
        <div class="fl-page-wrap">
          ${switcher}

          <!-- Featured Event + Flight Bundle Hero (From Screenshot 2 DWP 2026) -->
          <button type="button" class="mtix-featured-banner" data-open-movetix-event="tix-dwp">
            <img src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80" alt="DWP 2026 Jakarta" />
            <div class="mtix-fb-scrim">
              <div class="mtix-fb-top">
                <span class="mtix-fb-bundle-pill">MOVETIX EVENT + FLIGHT BUNDLE · SAVE UP TO 20%</span>
              </div>
              <div class="mtix-fb-bottom">
                <div>
                  <div class="mtix-fb-title">DWP 2026 Jakarta</div>
                  <div class="mtix-fb-sub">11–13 Dec · Afrojack, Alok, Axwell &amp; more</div>
                </div>
                <div class="mtix-fb-price-box">
                  <span>From</span>
                  <strong>${esc(fmtTixPrice(1350))}</strong>
                </div>
              </div>
            </div>
          </button>

          <!-- Country Strip + Search + Cash/Pts Toggle -->
          <div class="mhr-topnav-stack" style="margin-top:10px;">
            <div class="mhr-city-pills" style="margin-top:0;">
              ${countries
                .map(
                  (cty) => `
                <button type="button" class="mhr-city-pill ${state.movetixCountry === cty ? 'active' : ''}" data-mtix-country="${esc(cty)}">
                  ${esc(cty)}
                </button>
              `
                )
                .join('')}
            </div>

            <div class="mhr-search-unit-row">
              <div class="mhr-inline-search">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                <input
                  type="text"
                  id="mtixSearchInput"
                  value="${esc(state.movetixSearchQuery)}"
                  placeholder="Search artist, event or city..."
                  aria-label="Search MOVETIX events"
                />
              </div>
              <div class="mhr-mini-unit-seg">
                <button type="button" class="mhr-unit-btn ${!showPts ? 'active' : ''}" data-mtix-unit="cash">Cash</button>
                <button type="button" class="mhr-unit-btn ${showPts ? 'active' : ''}" data-mtix-unit="pts">Pts</button>
              </div>
            </div>

            <div class="mhr-quick-bar">
              ${cats
                .map(
                  (c) => `
                <button type="button" class="mhr-qchip ${state.movetixCat === c.key ? 'active' : ''}" data-mtix-cat="${esc(c.key)}">
                  ${esc(c.label)}
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="mtix-grid-two">
            ${
              filtered.length === 0
                ? `<div class="fl-soldout-empty" style="grid-column:1/-1;"><div class="fl-soldout-title">No matching events</div><p class="fl-soldout-desc">Try switching to All Countries or clearing your search.</p></div>`
                : filtered
                    .map(
                      (ev) => `
                  <button type="button" class="mtix-grid-card" data-open-movetix-event="${esc(ev.id)}">
                    <div class="mtix-poster-media is-grid">
                      <img src="${esc(ev.photo)}" alt="${esc(ev.shortTitle)}" loading="lazy" />
                      <span class="mtix-poster-ribbon tone-${esc(ev.ribbonTone)}">${esc(ev.ribbon)}</span>
                      <span class="mtix-poster-date">${esc(ev.dates)} · ${esc(ev.city)}</span>
                    </div>
                    <div class="mtix-poster-body">
                      <span class="mtix-org-chip">${esc(ev.organizer)}</span>
                      <div class="mtix-poster-title">${esc(ev.title)}</div>
                      <div class="mtix-poster-price-row">
                        <span class="mtix-from-lbl">From</span>
                        <strong class="mtix-from-val">${esc(fmtTixPrice(ev.fromMyr))}</strong>
                      </div>
                    </div>
                  </button>
                `
                    )
                    .join('')
            }
          </div>
        </div>
      `,
      ''
    );
  }

  function openMoveTixEventDetail(eventId) {
    state.currentDetailView = 'move-tix-detail';
    if (eventId) {
      state.movetixSelectedId = eventId;
      const found = MOVE_TIX_EVENTS.find((x) => x.id === eventId);
      if (found) {
        state.movetixPkgMode = found.hasBundle ? 'bundle' : 'ticket';
      }
    }
    const ev = MOVE_TIX_EVENTS.find((x) => x.id === state.movetixSelectedId) || MOVE_TIX_EVENTS[0];
    const isBundle = ev.hasBundle && state.movetixPkgMode === 'bundle';
    const activeMyr = isBundle ? ev.bundleMyr : ev.ticketMyr;

    openDetail(
      `
        <div class="fl-page-wrap">
          <div class="move-inter-top-bar">
            <button type="button" class="move-back-more-pill" data-move-exp-tab="movetix">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
              <span>MOVETIX Events</span>
            </button>
            <span class="move-inter-family-lbl">${esc(ev.city)}, ${esc(ev.country)}</span>
          </div>

          <div class="mtix-detail-hero">
            <img src="${esc(ev.photo)}" alt="${esc(ev.title)}" />
            <div class="mtix-dh-overlay">
              <span class="mtix-poster-ribbon tone-${esc(ev.ribbonTone)}" style="position:static;align-self:flex-start;">${esc(ev.ribbon)}</span>
              <h2 class="mtix-dh-title">${esc(ev.title)}</h2>
              <div class="mtix-dh-meta">${esc(ev.dates)} · ${esc(ev.city)} · By ${esc(ev.organizer)}</div>
            </div>
          </div>

          <div class="detail-surface" style="margin-top:12px;">
            <p style="margin:0;font-size:13px;line-height:1.45;color:var(--text-secondary);font-weight:500;">${esc(ev.desc)}</p>
          </div>

          ${
            ev.hasBundle
              ? `
            <div class="detail-section-label">Choose package</div>
            <div class="mtix-pkg-options">
              <button type="button" class="mtix-pkg-card ${isBundle ? 'active' : ''}" data-mtix-pkg="bundle">
                <div class="mtix-pkg-top">
                  <div>
                    <span class="mtix-pkg-badge">Save up to 20%</span>
                    <strong class="mtix-pkg-name">Event + Return Flight Bundle</strong>
                  </div>
                  <strong class="mtix-pkg-price">RM ${fmt(ev.bundleMyr)}</strong>
                </div>
                <span class="mtix-pkg-sub">Official event pass + return AirAsia flights from Kuala Lumpur + 7kg carry-on</span>
              </button>

              <button type="button" class="mtix-pkg-card ${!isBundle ? 'active' : ''}" data-mtix-pkg="ticket">
                <div class="mtix-pkg-top">
                  <div>
                    <strong class="mtix-pkg-name">Event Ticket Only</strong>
                  </div>
                  <strong class="mtix-pkg-price">RM ${fmt(ev.ticketMyr)}</strong>
                </div>
                <span class="mtix-pkg-sub">Instant mobile QR entry pass · Earn AirAsia points at checkout</span>
              </button>
            </div>
          `
              : `
            <div class="detail-section-label">Ticket summary</div>
            <div class="detail-surface">
              <div class="detail-kv-row"><span class="detail-kv-label">Pass type</span><span class="detail-kv-val">General Admission · Instant QR</span></div>
              <div class="detail-kv-row"><span class="detail-kv-label">Price per guest</span><span class="detail-kv-val">RM ${fmt(ev.ticketMyr)}</span></div>
            </div>
          `
          }
        </div>
      `,
      `<button type="button" class="rev-cta-pill" style="background:#00CE55;color:#042B22;font-weight:800;" data-book-movetix-now="1">Continue · RM ${fmt(activeMyr)} →</button>`
    );
  }

  function openMoveTripAddonsHub(requestedTab) {
    state.currentDetailView = 'move-addons-hub';
    if (requestedTab && MOVE_ADDONS_CATALOGUE[requestedTab]) {
      state.moveAddonsHubTab = requestedTab;
    }
    const tab = state.moveAddonsHubTab || 'dutyfree';
    const switcher = moveIntermediarySwitcherHtml(
      'Enhance Your Trip',
      [
        { key: 'dutyfree', title: 'Duty-free', sub: 'Tax-free shop' },
        { key: 'insurance', title: 'Insurance', sub: 'Tune Protect' },
        { key: 'esim', title: 'Travel eSIM', sub: '5G Roaming' },
      ],
      tab,
      'data-move-addon-tab'
    );

    const heroCfg = {
      dutyfree: {
        badge: 'TRAVEL DUTY-FREE',
        pill: 'Up to 25% off',
        title: 'Pre-book tax-free before takeoff',
        sub: 'Shop authentic fragrances, skincare & exclusives — delivered right to your aircraft seat or KLIA pickup.',
        steps: ['Pick items', 'Link flight', 'Seat delivery'],
      },
      insurance: {
        badge: 'TUNE PROTECT',
        pill: 'Instant cover',
        title: 'Fly worry-free from RM 24',
        sub: 'Automatic flight-delay lounge access, overseas medical protection & baggage shield linked to your PNR.',
        steps: ['Select plan', 'Linked to PNR', '1-tap claim'],
      },
      esim: {
        badge: 'GLOBAL 5G eSIM',
        pill: 'Instant QR',
        title: 'Land connected in 10+ countries',
        sub: 'Install your eSIM in 60 seconds before departure — zero physical SIM swap and zero roaming bill shock.',
        steps: ['Choose GB pack', 'Install via QR', 'Auto-connect'],
      },
    }[tab];

    const list = MOVE_ADDONS_CATALOGUE[tab] || MOVE_ADDONS_CATALOGUE.dutyfree;

    openDetail(
      `
        <div class="fl-page-wrap">
          ${switcher}

          <div class="mhub-hero-card tone-forest">
            <div class="mhub-hero-top">
              <span class="mhub-badge">${heroCfg.badge}</span>
              <span class="mhub-pill">${esc(heroCfg.pill)}</span>
            </div>
            <h2 class="mhub-hero-title">${esc(heroCfg.title)}</h2>
            <p class="mhub-hero-sub">${esc(heroCfg.sub)}</p>
          </div>

          <div class="cp-journey-visual-bar" style="margin:10px 0 12px;">
            <div class="cp-j-step s1"><span class="cp-j-icon">1</span><span class="cp-j-title">${esc(heroCfg.steps[0])}</span></div>
            <span class="cp-j-arrow">→</span>
            <div class="cp-j-step s2"><span class="cp-j-icon">2</span><span class="cp-j-title">${esc(heroCfg.steps[1])}</span></div>
            <span class="cp-j-arrow">→</span>
            <div class="cp-j-step s3"><span class="cp-j-icon">✓</span><span class="cp-j-title">${esc(heroCfg.steps[2])}</span></div>
          </div>

          <div class="detail-surface" style="padding:6px 14px;">
            <div class="rev-list">
              ${list
                .map(
                  (item) => `
                <button type="button" class="rev-row" data-book-move-addon="${esc(tab)}:${esc(item.id)}">
                  <span class="move-svc-circle is-sm" style="${moveSvcStyleByKey(tab)}">${moveServiceSvg(tab, 19)}</span>
                  <span class="rev-row-body">
                    <span class="rev-row-title">${esc(item.title)}</span>
                    <span class="rev-row-sub">${esc(item.sub)}</span>
                  </span>
                  <span class="rev-row-pill">RM ${fmt(item.priceMyr)} ›</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      `,
      ''
    );
  }

  function openMovePassesLifestyleHub(requestedTab) {
    state.currentDetailView = 'move-passes-hub';
    if (requestedTab === 'asean' || requestedTab === 'ikhlas' || requestedTab === 'gifts') {
      state.movePassesHubTab = requestedTab;
    }
    const tab = state.movePassesHubTab || 'asean';
    const switcher = moveIntermediarySwitcherHtml(
      'Passes, Faith & Gifting',
      [
        { key: 'asean', title: 'ASEAN Pass', sub: 'RM 0 base fare' },
        { key: 'ikhlas', title: 'Ikhlas', sub: 'Umrah & Halal' },
        { key: 'gifts', title: 'MOVE Gifts', sub: 'e-Gift Cards' },
      ],
      tab,
      'data-move-pass-tab'
    );

    if (tab === 'gifts') {
      const themeObj = MOVE_GIFT_THEMES.find((t) => t.key === state.moveGiftTheme) || MOVE_GIFT_THEMES[0];
      const amounts = [50, 100, 250, 500];
      openDetail(
        `
          <div class="fl-page-wrap">
            ${switcher}

            <div class="mgift-preview-card" style="background:${themeObj.grad};">
              <div class="mgift-card-top">
                <span class="mgift-kicker">${esc(themeObj.kicker)}</span>
                <span class="mgift-brand">airasia MOVE</span>
              </div>
              <div class="mgift-headline">${esc(themeObj.headline)}</div>
              <div class="mgift-card-bottom">
                <span>Redeemable on Flights, Hotels &amp; MOVETIX</span>
                <strong>RM ${fmt(state.moveGiftAmountMyr)}</strong>
              </div>
            </div>

            <div class="detail-section-label" style="margin-top:14px;">1. Pick card design</div>
            <div class="hf-chip-wrap">
              ${MOVE_GIFT_THEMES.map(
                (t) => `
                <button type="button" class="hf-pill ${t.key === themeObj.key ? 'active' : ''}" data-move-gift-theme="${esc(t.key)}">
                  ${esc(t.label)}
                </button>
              `
              ).join('')}
            </div>

            <div class="detail-section-label" style="margin-top:14px;">2. Select gift value</div>
            <div class="hf-star-grid" style="grid-template-columns:repeat(4,1fr);">
              ${amounts
                .map(
                  (amt) => `
                <button type="button" class="hf-star-btn ${state.moveGiftAmountMyr === amt ? 'active' : ''}" data-move-gift-amt="${amt}">
                  RM ${amt}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `,
        `<button type="button" class="rev-cta-pill" style="background:#00CE55;color:#042B22;font-weight:800;" data-book-move-gift="1">Send RM ${fmt(state.moveGiftAmountMyr)} MOVE e-Gift Card →</button>`
      );
      return;
    }

    const isAsean = tab === 'asean';
    const items = isAsean ? MOVE_PASSES_CATALOGUE.asean : MOVE_PASSES_CATALOGUE.ikhlas;

    openDetail(
      `
        <div class="fl-page-wrap">
          ${switcher}

          <div class="mhub-hero-card ${isAsean ? 'tone-gold' : 'tone-emerald'}">
            <div class="mhub-hero-top">
              <span class="mhub-badge">${isAsean ? 'UNLIMITED ASEAN PASS' : 'IKHLAS MUSLIM LIFESTYLE'}</span>
              <span class="mhub-pill">${isAsean ? '10 ASEAN Nations' : 'Shariah-Compliant'}</span>
            </div>
            <h2 class="mhub-hero-title">${
              isAsean
                ? 'Unlock ASEAN with RM 0 base fares'
                : 'Trusted Umrah & Muslim-friendly travel'
            }</h2>
            <p class="mhub-hero-sub">${
              isAsean
                ? 'Pay once and fly across Malaysia, Thailand, Indonesia, Vietnam, Singapore & more — just cover airport taxes.'
                : 'Curated Haramain Umrah packages, certified halal international tours & seamless digital sadaqah.'
            }</p>
          </div>

          <div class="mhub-cards-stack" style="margin-top:12px;">
            ${items
              .map(
                (p) => `
              <div class="hf-card" style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <span class="mhr-pchip is-green">${esc(p.tag)}</span>
                  <strong style="font-size:16px;font-weight:800;color:var(--text-primary);">RM ${fmt(p.priceMyr)}</strong>
                </div>
                <strong style="font-size:14.5px;font-weight:800;color:var(--text-primary);">${esc(p.title)}</strong>
                <span style="font-size:12px;color:var(--text-secondary);line-height:1.4;">${esc(p.sub)}</span>
                <button type="button" class="fl-select-btn move-green-select" style="align-self:flex-end;margin-top:2px;" data-book-move-pass="${esc(tab)}:${esc(p.id)}">
                  Select package
                </button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `,
      ''
    );
  }

  function openMoveMoreSheet() {
    state.currentDetailView = 'move-more';
    const tripList = MOVE_ECOSYSTEM_SERVICES.filter((s) => s.group === 'trip');
    const expList = MOVE_ECOSYSTEM_SERVICES.filter((s) => s.group === 'experiences');
    const rewList = MOVE_ECOSYSTEM_SERVICES.filter((s) => s.group === 'rewards');

    const renderGroupRows = (arr) =>
      arr
        .map(
          (svc) => `
        <button type="button" class="rev-row" data-open-move-service="${esc(svc.key)}">
          <span class="move-svc-circle is-sm" style="${moveSvcStyleAttr(svc)}">
            ${moveServiceSvg(svc.key, 19)}
          </span>
          <span class="rev-row-body">
            <span class="rev-row-title">${esc(svc.title)}</span>
            <span class="rev-row-sub">${esc(svc.sub)}</span>
          </span>
          <span class="rev-row-pill">${esc(svc.pill)}</span>
        </button>
      `
        )
        .join('');

    openDetail(
      `
        <div class="fl-page-wrap">
          <div class="detail-hero-box" style="padding-bottom:10px;">
            <div class="detail-emblem teal">MOVE</div>
            <h2 class="detail-headline">Trip Add-ons &amp; Partner Offers</h2>
            <p class="detail-subline">Enhance your flight, explore live events &amp; unlock partner offers.</p>
          </div>

          <!-- Spotlight Bento Duo (MOVETIX Bundles + ASEAN Pass) -->
          <div class="mmore-spotlight-duo">
            <button type="button" class="mmore-spot-card is-tix" data-open-move-service="movetix">
              <span class="mmore-spot-tag">Bundle -20%</span>
              <span class="mmore-spot-icon">${moveServiceSvg('movetix', 20)}</span>
              <strong class="mmore-spot-title">MOVETIX Events</strong>
              <span class="mmore-spot-sub">Concerts &amp; Flight Bundles</span>
            </button>

            <button type="button" class="mmore-spot-card is-pass" data-open-move-service="aseanpass">
              <span class="mmore-spot-tag">10 Nations</span>
              <span class="mmore-spot-icon">${moveServiceSvg('aseanpass', 20)}</span>
              <strong class="mmore-spot-title">ASEAN Pass</strong>
              <span class="mmore-spot-sub">RM 0 base-fare flights</span>
            </button>
          </div>

          <!-- Group 1: Trip Essentials & Connectivity -->
          <div class="detail-section-label" style="margin-top:14px;">1 · Enhance your trip</div>
          <div class="detail-surface" style="padding:4px 14px;">
            <div class="rev-list">${renderGroupRows(tripList)}</div>
          </div>

          <!-- Group 2: Live Events, Attractions & Specialty Passes -->
          <div class="detail-section-label" style="margin-top:14px;">2 · Events, attractions &amp; passes</div>
          <div class="detail-surface" style="padding:4px 14px;">
            <div class="rev-list">${renderGroupRows(expList)}</div>
          </div>

          <!-- Group 3: Partner Offers, Points & Gifting -->
          <div class="detail-section-label" style="margin-top:14px;">3 · Partner offers &amp; gifting</div>
          <div class="detail-surface" style="padding:4px 14px;">
            <div class="rev-list">
              ${renderGroupRows(rewList)}
              <button type="button" class="rev-row" data-move-sheet-go="rewards">
                <span class="rev-row-icon" style="background:#FFF1F3;color:#E81932;border-radius:13px;">${iconSvg('points')}</span>
                <span class="rev-row-body">
                  <span class="rev-row-title">AirAsia Rewards Hub</span>
                  <span class="rev-row-sub">${esc(state.tier)} · ${fmt(state.points)} pts &amp; Companion Pass</span>
                </span>
                <span class="rev-row-pill">Open ›</span>
              </button>
            </div>
          </div>
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-move-sheet-go="rewards">Open AirAsia Rewards Hub →</button>`
    );
  }

  function openMovePaySheet() {
    openDetail(
      `
        <div class="detail-hero-box">
          <div class="detail-emblem teal">Pay</div>
          <h2 class="detail-headline">MOVEPay &amp; Saved Cards</h2>
          <p class="detail-subline">Seamless 1-tap travel checkout linked with your AirAsia Rewards account.</p>
        </div>
        <div class="detail-surface">
          <div class="detail-kv-row"><span class="detail-kv-label">Primary card</span><span class="detail-kv-val">Visa •• 4821</span></div>
          <div class="detail-kv-row"><span class="detail-kv-label">Online banking</span><span class="detail-kv-val">FPX Instant Transfer</span></div>
          <div class="detail-kv-row"><span class="detail-kv-label">Linked Rewards</span><span class="rev-row-pill plus">${esc(state.tier)} · ${fmt(state.points)} pts</span></div>
        </div>
      `,
      `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`
    );
  }

  function openMoveBottomTabSheet(tab) {
    if (tab === 'checkin') {
      openDetail(
        `
          <div class="detail-hero-box">
            <div class="detail-emblem teal">PNR</div>
            <h2 class="detail-headline">Flight Check-in</h2>
            <p class="detail-subline">Check in from 14 days up to 1 hour before departure.</p>
          </div>
          <div class="detail-surface" style="display:flex;flex-direction:column;gap:10px;">
            <div class="detail-kv-row"><span class="detail-kv-label">Upcoming trip</span><span class="rev-row-pill plus">Check-in open</span></div>
            <div style="font-size:14px;font-weight:800;color:#111317;">AK 376 · Kuala Lumpur (KUL) → Bali (DPS)</div>
            <div style="font-size:12px;color:#5E6470;">18 Dec · Booking ref: AA8K2P</div>
          </div>
        `,
        `<button type="button" class="rev-cta-pill" data-close-detail="1">Check in now</button>`
      );
    } else if (tab === 'messages') {
      openDetail(
        `
          <div class="detail-hero-box">
            <div class="detail-emblem">5</div>
            <h2 class="detail-headline">Messages &amp; Alerts</h2>
            <p class="detail-subline">Flight updates, voucher drops, and Rewards notifications.</p>
          </div>
          <div class="detail-surface" style="padding:6px 16px;">
            <div class="rev-list">
              <button type="button" class="rev-row" data-move-sheet-go="rewards">
                <span class="rev-row-icon" style="background:#FFF1F3;color:#E81932;">${iconSvg('points')}</span>
                <span class="rev-row-body">
                  <span class="rev-row-title">Your Rewards balance: ${fmt(state.points)} pts</span>
                  <span class="rev-row-sub">Tap to view flight redemptions &amp; active vouchers</span>
                </span>
                <span class="rev-row-pill">View ›</span>
              </button>
              <button type="button" class="rev-row" data-move-sheet-go="vouchers">
                <span class="rev-row-icon">${iconSvg('meal')}</span>
                <span class="rev-row-body">
                  <span class="rev-row-title">ZUS Coffee RM 10 Voucher active</span>
                  <span class="rev-row-sub">Ready for in-store QR scan</span>
                </span>
                <span class="rev-row-pill plus">QR ›</span>
              </button>
              <div class="rev-row" style="cursor:default;">
                <span class="rev-row-icon">${iconSvg('plane')}</span>
                <span class="rev-row-body">
                  <span class="rev-row-title">Check-in open for AK 376 (KUL → DPS)</span>
                  <span class="rev-row-sub">Terminal 2 · Boarding pass available digitally</span>
                </span>
              </div>
            </div>
          </div>
        `,
        `<button type="button" class="rev-cta-pill" data-close-detail="1">Close</button>`
      );
    } else if (tab === 'purchases') {
      const recentRecs = state.rewardsEntitlementDb || [];
      openDetail(
        `
          <div class="detail-hero-box">
            <div class="detail-emblem teal">Trips</div>
            <h2 class="detail-headline">Purchases &amp; Bookings</h2>
            <p class="detail-subline">Your active flights, stays, and digital vouchers.</p>
          </div>
          <div class="detail-surface" style="padding:6px 16px;">
            <div class="rev-list">
              ${recentRecs
                .map(
                  (r) => `
                <div class="rev-row" style="cursor:default;">
                  <span class="rev-row-icon">${iconSvg('plane')}</span>
                  <span class="rev-row-body">
                    <span class="rev-row-title">${esc(r.route)} (${esc(r.pnr)})</span>
                    <span class="rev-row-sub">${esc(r.departDate)} · ${r.passengers} Pax</span>
                  </span>
                  <span class="rev-row-pill plus">Confirmed</span>
                </div>
              `
                )
                .join('')}
              <div class="rev-row" style="cursor:default;">
                <span class="rev-row-icon">${iconSvg('plane')}</span>
                <span class="rev-row-body">
                  <span class="rev-row-title">Kuala Lumpur → Bali (AA8K2P)</span>
                  <span class="rev-row-sub">18 Dec · AK 376 · Direct</span>
                </span>
                <span class="rev-row-pill plus">Upcoming</span>
              </div>
              <button type="button" class="rev-row" data-move-sheet-go="vouchers">
                <span class="rev-row-icon">${iconSvg('ticket')}</span>
                <span class="rev-row-body">
                  <span class="rev-row-title">${(state.ownedVouchers || []).length} Active Rewards Vouchers</span>
                  <span class="rev-row-sub">Open QR codes in your Rewards wallet</span>
                </span>
                <span class="rev-row-pill">Open ›</span>
              </button>
            </div>
          </div>
        `,
        `<button type="button" class="rev-cta-pill" data-close-detail="1">Done</button>`
      );
    }
  }

  function applyDeviceMode(mode) {
    closeMoveCalendar();
    closeMoveSubSheet();
    const normalized = mode === 'web' ? 'web' : mode === 'move-home' ? 'move-home' : 'mobile';
    state.deviceMode = normalized;
    document.body.classList.toggle('web-mode', normalized === 'web');
    document.body.classList.toggle('move-home-mode', normalized === 'move-home');
    if (els.moveHomeScreen) {
      els.moveHomeScreen.hidden = normalized !== 'move-home';
    }

    document.querySelectorAll('[data-device-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.deviceMode === normalized);
    });

    document.querySelectorAll('.move-nav-item[data-move-tab]').forEach((btn) => {
      const tab = btn.dataset.moveTab;
      const isActive =
        (normalized === 'move-home' && tab === 'home') ||
        (normalized === 'mobile' && tab === 'rewards');
      btn.classList.toggle('active', isActive);
    });

    try {
      sessionStorage.setItem('aa_proto_view', normalized);
    } catch (_) {}

    if (normalized === 'move-home') {
      renderMoveHome();
    } else {
      requestAnimationFrame(syncScrolledBalanceState);
    }

    if (mobileLeafletMap) {
      setTimeout(() => {
        try {
          mobileLeafletMap.invalidateSize();
        } catch (_) {}
      }, 150);
    }
  }

  function applyReleasePhase(phase) {
    state.releasePhase = phase === 'v2' ? 'v2' : phase === 'final' ? 'final' : 'mvp';
    document.body.classList.toggle('phase-mvp', state.releasePhase === 'mvp');
    document.body.classList.toggle('phase-v2', state.releasePhase === 'v2');
    document.body.classList.toggle('phase-final', state.releasePhase === 'final');

    document.querySelectorAll('[data-release-phase]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.releasePhase === state.releasePhase);
    });

    if (state.releasePhase !== 'final' && state.activityMode === 'upcoming') {
      state.activityMode = 'recent';
      renderActivitySection();
    }
    renderVouchersSection();

    // If an intermediary view is currently open, refresh it for the selected phase
    if (!els.detailOverlay.hidden) {
      if (state.currentDetailView === 'companion') {
        openCompanionPassDetail();
      } else if (state.currentDetailView === 'cp-results') {
        openCompanionSearchResults();
      } else if (state.currentDetailView === 'fixed') {
        openFixedMapDetail();
      } else if (state.currentDetailView === 'fixed-results') {
        openFixedSearchResults();
      } else if (state.currentDetailView === 'voucher-qr') {
        openVoucherQrDetail();
      } else if (state.currentDetailView === 'kidsclub') {
        if (state.releasePhase === 'mvp') {
          openCompanionPassDetail();
        } else {
          openKidsClubDetail();
        }
      } else if (state.currentDetailView === 'finalcall' || state.currentDetailView === 'fc-results') {
        if (state.releasePhase === 'final') {
          if (state.currentDetailView === 'fc-results') openFinalCallSearchResults();
          else openFinalCallDetail();
        } else {
          openCompanionPassDetail();
        }
      } else if (state.currentDetailView === 'checkout' && state._lastCheckoutOpts) {
        openFlightCheckoutSheet(state._lastCheckoutOpts);
      }
    }
  }

  function initListeners() {
    document.querySelectorAll('[data-release-phase]').forEach((btn) => {
      btn.addEventListener('click', () => applyReleasePhase(btn.dataset.releasePhase));
    });

    document.querySelectorAll('[data-device-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.deviceMode;
        if (!els.detailOverlay.hidden && (nextMode === 'move-home' || state.deviceMode === 'move-home')) {
          closeDetail();
        }
        applyDeviceMode(nextMode);
      });
    });

    // 12:12 Compact Promo Banner & Dots
    const promoBannerEl = document.getElementById('openPromo1212Btn');
    const dismissPromoEl = document.getElementById('dismissPromoBtn');
    const promoSectionEl = document.getElementById('promoBannerSection');
    if (dismissPromoEl && promoSectionEl) {
      dismissPromoEl.addEventListener('click', (e) => {
        e.stopPropagation();
        promoSectionEl.hidden = true;
      });
    }
    if (promoBannerEl) {
      promoBannerEl.addEventListener('click', (e) => {
        if (e.target.closest('#dismissPromoBtn')) return;
        openPromo1212Detail();
      });
    }
    document.querySelectorAll('[data-promo-slide]').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.promoSlide || 0);
        const s = PROMO_1212_SLIDES[idx] || PROMO_1212_SLIDES[0];
        document.querySelectorAll('[data-promo-slide]').forEach((d, i) => d.classList.toggle('active', i === idx));
        const tEl = document.getElementById('promoBannerTitle');
        const sEl = document.getElementById('promoBannerSub');
        const backEl = document.querySelector('.promo-iso-card.c-back span');
        const kickEl = document.querySelector('.promo-iso-kicker');
        if (tEl) tEl.textContent = s.title;
        if (sEl) sEl.textContent = s.sub;
        if (backEl) backEl.textContent = s.backTag;
        if (kickEl) kickEl.textContent = s.kicker;
      });
    });

    document.querySelectorAll('.persona-btn[data-persona]').forEach((btn) => {
      btn.addEventListener('click', () => applyPersona(btn.dataset.persona));
    });

    // Sticky Scroll Listener: Merge Tier + Points on Top Right past Hero Balance
    if (els.scrollRoot) {
      els.scrollRoot.addEventListener('scroll', syncScrolledBalanceState, { passive: true });
    }

    if (els.mobileBackToMoveBtn) {
      els.mobileBackToMoveBtn.addEventListener('click', () => {
        if (!els.detailOverlay.hidden) closeDetail();
        applyDeviceMode('move-home');
      });
    }

    // Bottom Navigation Bar (Home · Check-in · Messages · Purchases · Rewards)
    document.querySelectorAll('.move-nav-item[data-move-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.moveTab;
        if (tab === 'home') {
          if (!els.detailOverlay.hidden) closeDetail();
          applyDeviceMode('move-home');
          const mhScroll = document.getElementById('moveHomeScroll');
          if (mhScroll) mhScroll.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (tab === 'rewards') {
          if (!els.detailOverlay.hidden) closeDetail();
          applyDeviceMode('mobile');
          if (els.scrollRoot) els.scrollRoot.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          openMoveBottomTabSheet(tab);
        }
      });
    });

    // MOVE Homepage Mockup Listeners
    if (els.moveBrandLogoBtn) {
      els.moveBrandLogoBtn.addEventListener('click', () => {
        if (!els.detailOverlay.hidden) closeDetail();
        const mhScroll = document.getElementById('moveHomeScroll');
        if (mhScroll) mhScroll.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (els.moveHomeRewardsPill) {
      els.moveHomeRewardsPill.addEventListener('click', () => {
        if (!els.detailOverlay.hidden) closeDetail();
        applyDeviceMode('mobile');
        if (els.scrollRoot) els.scrollRoot.scrollTop = 0;
      });
    }

    if (els.moveHomePayBtn) {
      els.moveHomePayBtn.addEventListener('click', openMovePaySheet);
    }

    if (els.moveHomePromoBtn) {
      els.moveHomePromoBtn.addEventListener('click', openPromo1212Detail);
    }

    if (els.moveSeeAllHotelsBtn) {
      els.moveSeeAllHotelsBtn.addEventListener('click', () => {
        state.moveVertical = 'hotels';
        renderMoveSearchCard();
        openMoveHotelResults();
      });
    }

    if (els.moveSeeAllMovetixBtn) {
      els.moveSeeAllMovetixBtn.addEventListener('click', () => {
        openMoveExperiencesHub('movetix');
      });
    }

    if (els.moveOpenAllMoreBtn) {
      els.moveOpenAllMoreBtn.addEventListener('click', () => {
        openMoveMoreSheet();
      });
    }

    if (els.moveHomeScreen) {
      els.moveHomeScreen.addEventListener('input', (e) => {
        if (e.target.id === 'movePromoCodeInput') {
          state.movePromoCode = e.target.value.toUpperCase();
        }
      });

      els.moveHomeScreen.addEventListener('click', (e) => {
        const vertBtn = e.target.closest('[data-move-vertical]');
        if (vertBtn) {
          const v = vertBtn.dataset.moveVertical;
          if (v === 'more') {
            openMoveMoreSheet();
          } else {
            state.moveVertical = v;
            renderMoveSearchCard();
          }
          return;
        }

        const switchVert = e.target.closest('[data-move-switch-vert]');
        if (switchVert) {
          state.moveVertical = switchVert.dataset.moveSwitchVert;
          renderMoveSearchCard();
          return;
        }

        const tripBtn = e.target.closest('[data-move-trip]');
        if (tripBtn) {
          state.moveTripType = tripBtn.dataset.moveTrip;
          renderMoveSearchCard();
          return;
        }

        if (e.target.closest('[data-move-toggle-promo]')) {
          state.movePromoOpen = !state.movePromoOpen;
          renderMoveSearchCard();
          return;
        }

        if (e.target.closest('[data-move-cycle-origin]')) {
          openMoveDestPickerSheet('origin');
          return;
        }

        if (e.target.closest('[data-move-swap-route]')) {
          const origin = getMoveOriginObj();
          const currentDest = getMoveDestObj() || MOVE_DESTS[1];
          const matchHubIdx = MOVE_HUBS.findIndex((h) => h.code === currentDest.code);
          const prevOriginAsDest = MOVE_DESTS.find((d) => d.code === origin.code);
          if (matchHubIdx >= 0 && prevOriginAsDest) {
            state.moveOriginIdx = matchHubIdx;
            state.moveDestCode = prevOriginAsDest.code;
          } else {
            state.moveDestCode = currentDest.code;
          }
          renderMoveSearchCard();
          return;
        }

        if (e.target.closest('[data-move-toggle-dest]')) {
          openMoveDestPickerSheet('dest');
          return;
        }

        if (e.target.closest('[data-clear-hotel-history]')) {
          state.moveRecentHotelSearches = [];
          state.moveRecentHotelCities = [];
          renderMoveSearchCard();
          return;
        }

        if (e.target.closest('[data-clear-dest-history]')) {
          state.moveRecentDestCodes = [];
          renderMoveSearchCard();
          return;
        }

        const pickHotelHist = e.target.closest('[data-move-hotel-hist-idx]');
        if (pickHotelHist) {
          const item = (state.moveRecentHotelSearches || [])[Number(pickHotelHist.dataset.moveHotelHistIdx)];
          if (item) {
            state.hotelCityKey = item.city || 'Kuala Lumpur';
            state.hotelFilters.neighbourhood = item.area || '';
            state.hotelFilters.landmark = '';
            state.hotelPinnedPropertyId = item.kind === 'hotel' ? item.hotelId : '';
            renderMoveSearchCard();
          }
          return;
        }

        if (e.target.closest('[data-move-cycle-hotel-city]')) {
          openMoveDestPickerSheet('hotel-city');
          return;
        }

        const pickDest = e.target.closest('[data-move-pick-dest]');
        if (pickDest) {
          state.moveDestCode = pickDest.dataset.movePickDest;
          state.moveDestOpen = false;
          renderMoveSearchCard();
          return;
        }

        const openCalBtn = e.target.closest('[data-open-move-cal]');
        if (openCalBtn) {
          openMoveCalendar(openCalBtn.dataset.openMoveCal);
          return;
        }

        if (e.target.closest('[data-move-clear-return]')) {
          e.stopPropagation();
          state.moveTripType = 'oneway';
          renderMoveSearchCard();
          return;
        }

        const openGuestsBtn = e.target.closest('[data-open-guests-sheet]');
        if (openGuestsBtn) {
          openMoveGuestsSheet(openGuestsBtn.dataset.openGuestsSheet || 'flights');
          return;
        }

        if (e.target.closest('[data-move-run-search]')) {
          if (state.moveVertical === 'snap') {
            const snapDest = getMoveDestObj() || MOVE_DESTS[5];
            recordMoveDestHistory(snapDest.code);
            renderMoveSearchCard();
            const sStart = state.moveSnapStartOffset;
            const sEnd = Math.max(sStart + 1, state.moveSnapEndOffset);
            const sNights = sEnd - sStart;
            const gSnap = getMoveGuestCounts();
            const snapPax = Math.max(2, gSnap.seated);
            const snapPrice = Math.round((snapDest.baseFareMyr * snapPax + sNights * gSnap.rooms * 240) * 0.8);
            state.checkoutPtsMode = '0';
            openFlightCheckoutSheet({
              kind: 'shopping',
              paymentPolicy: 'any',
              productLabel: 'SNAP Flight + Hotel',
              title: `${snapDest.city} ${sNights + 1}D${sNights}N Escape Package`,
              sub: `${formatOffsetShort(sStart)} – ${formatOffsetShort(sEnd)} · Return flights from ${getMoveOriginObj().code} + 4-star hotel`,
              paxLabel: formatMoveGuestsSummary('snap'),
              cashPriceMyr: snapPrice,
              taxesMyr: 0,
              welcomeBonusPts: 1000,
              backAction: 'close',
              usesCompanionPass: false,
            });
          } else {
            openMoveFlightResults();
          }
          return;
        }

        if (e.target.closest('[data-move-run-hotels]')) {
          openMoveHotelResults();
          return;
        }

        if (e.target.closest('[data-move-run-hotel-map]')) {
          state.hotelMapOpenedFrom = 'home';
          state.hotelMapScope = 'city';
          state.hotelMapBounds = null;
          openMoveHotelMapSearch();
          return;
        }

        if (e.target.closest('[data-move-run-ride]')) {
          const gRide = getMoveGuestCounts();
          const fare = gRide.seated > 3 ? 95 : 65;
          state.checkoutPtsMode = '0';
          openFlightCheckoutSheet({
            kind: 'shopping',
            paymentPolicy: 'any',
            productLabel: 'airasia ride · Airport',
            title: 'Bukit Bintang → KLIA Terminal 2',
            sub: `${gRide.seated > 3 ? '6-Seater MPV' : '4-Seater JustRide'} · Includes highway tolls`,
            paxLabel: `${gRide.seated} ${gRide.seated === 1 ? 'Guest' : 'Guests'}`,
            cashPriceMyr: fare,
            taxesMyr: 0,
            backAction: 'close',
            usesCompanionPass: false,
          });
          return;
        }

        const rwTarget = e.target.closest('[data-move-open-rewards]');
        if (rwTarget) {
          const kind = rwTarget.dataset.moveOpenRewards;
          if (kind === 'hub') {
            applyDeviceMode('mobile');
            if (els.scrollRoot) els.scrollRoot.scrollTop = 0;
            return;
          }
          if (kind === 'companion') openCompanionPassDetail();
          else if (kind === 'fixed') openFixedMapDetail();
          else if (kind === 'vouchers') openVoucherQrDetail();
          else if (kind === 'tiers') openTiersUpgradePage();
          else if (kind === 'xchange') openExchangeDetail();
          return;
        }

        const hotelBtn = e.target.closest('[data-move-book-hotel]');
        if (hotelBtn) {
          const rawId = hotelBtn.dataset.moveBookHotel || '';
          const idMap = {
            'mh-parkroyal': 'h-kl-parkroyal',
            'mh-chowkit': 'h-kl-chowkit',
            'mh-tune': 'h-kl-tune',
            'mh-amari': 'h-hkt-amari',
          };
          const mappedId = idMap[rawId] || rawId;
          const catMatch = MOVE_HOTEL_CATALOGUE.find((x) => x.id === mappedId) || MOVE_HOTEL_CATALOGUE[0];
          state.hotelCityKey = catMatch.city;
          openMoveHotelDetail(catMatch.id);
          return;
        }

        const openPwBtn = e.target.closest('[data-open-price-watch]');
        if (openPwBtn) {
          openMovePriceWatchSheet();
          return;
        }

        const dropBtn = e.target.closest('[data-move-drop-dest]');
        if (dropBtn) {
          state.moveVertical = 'flights';
          state.moveDestCode = dropBtn.dataset.moveDropDest;
          openMoveFlightResults();
          return;
        }

        const homeTixCat = e.target.closest('[data-home-tix-cat]');
        if (homeTixCat) {
          state.moveHomeTixCat = homeTixCat.dataset.homeTixCat;
          renderMoveHomeMovetix();
          return;
        }

        const homeTixEv = e.target.closest('[data-open-movetix-event]');
        if (homeTixEv) {
          openMoveTixEventDetail(homeTixEv.dataset.openMovetixEvent);
          return;
        }

        const homeMoreFilter = e.target.closest('[data-home-more-filter]');
        if (homeMoreFilter) {
          state.moveMoreDockFilter = homeMoreFilter.dataset.homeMoreFilter;
          renderMoveHomeMoreDock();
          return;
        }

        const homeMoveSvc = e.target.closest('[data-open-move-service]');
        if (homeMoveSvc) {
          routeToMoveService(homeMoveSvc.dataset.openMoveService);
          return;
        }
      });
    }

    // Hero, Detail & Web Nav Tier Entry Points
    els.openCompanionBtn.addEventListener('click', openCompanionPassDetail);
    if (els.zeroOpenCompanionBtn) {
      els.zeroOpenCompanionBtn.addEventListener('click', openCompanionPassDetail);
    }
    if (els.zeroHeroUpgradeBtn) {
      els.zeroHeroUpgradeBtn.addEventListener('click', () => {
        openTiersUpgradePage(state.redPlusCount > 0 ? 'gold' : 'redplus');
      });
    }
    els.openUpgradeHeroBtn.addEventListener('click', openPaidMembershipDetail);
    if (els.webUpgradeHeroBtn) {
      els.webUpgradeHeroBtn.addEventListener('click', openPaidMembershipDetail);
    }
    if (els.detailTierPtsBtn) {
      els.detailTierPtsBtn.addEventListener('click', () => {
        if (state.currentDetailView !== 'tiers') {
          openPaidMembershipDetail();
        }
      });
    }
    if (els.webNavTiersBtn) {
      els.webNavTiersBtn.addEventListener('click', () => {
        openPaidMembershipDetail();
      });
    }
    if (els.openActivityTopBtn) {
      els.openActivityTopBtn.addEventListener('click', () => {
        document.getElementById('sec-activity').scrollIntoView({ behavior: 'smooth' });
      });
    }
    if (els.webActivityTopBtn) {
      els.webActivityTopBtn.addEventListener('click', () => {
        if (!els.detailOverlay.hidden) closeDetail();
        document.getElementById('sec-activity').scrollIntoView({ behavior: 'smooth' });
      });
    }
    if (els.openCardSignupGuideBtn) {
      els.openCardSignupGuideBtn.addEventListener('click', () => openCreditCardPartnerDetail('hlb'));
    }
    if (els.studioOpenXchangeBtn) {
      els.studioOpenXchangeBtn.addEventListener('click', openExchangeDetail);
    }
    if (els.openXchangeBannerBtn) {
      els.openXchangeBannerBtn.addEventListener('click', openExchangeDetail);
    }
    if (els.openXchangeMainBtn) {
      els.openXchangeMainBtn.addEventListener('click', openExchangeDetail);
    }

    // AirAsia Cards Visual Section on Home (#sec-cards)
    if (els.cardsVisualSectionContainer) {
      els.cardsVisualSectionContainer.addEventListener('click', (e) => {
        const countryBtn = e.target.closest('[data-home-card-country]');
        if (countryBtn) {
          state.cardPartnerKey = countryBtn.dataset.homeCardCountry;
          renderCardsSection();
          return;
        }
        const destCard = e.target.closest('[data-aac-dest-redeem]');
        if (destCard) {
          openCreditCardPartnerDetail(destCard.dataset.aacCard || state.cardPartnerKey);
          return;
        }
        const detailTrigger = e.target.closest('[data-open-card-detail]');
        if (detailTrigger) {
          openCreditCardPartnerDetail(detailTrigger.dataset.openCardDetail || state.cardPartnerKey);
        }
      });

      els.cardsVisualSectionContainer.addEventListener('input', (e) => {
        if (e.target.id === 'homeCardSpendSlider') {
          state.cardHomeSpendStep = Number(e.target.value);
          renderCardsSection();
        }
      });
    }

    // 5 Top Circular Shortcut Buttons: Earn · Flights · Vouchers · Perks · More
    document.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.action;
        if (act === 'earn') {
          const targetId = state.releasePhase === 'mvp' ? 'sec-cards' : 'sec-earn-affiliates';
          document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
        } else if (act === 'flights') {
          document.getElementById('sec-redeem').scrollIntoView({ behavior: 'smooth' });
        } else if (act === 'vouchers') {
          document.getElementById('sec-vouchers').scrollIntoView({ behavior: 'smooth' });
        } else if (act === 'perks') {
          openPaidMembershipDetail();
        } else if (act === 'shop') {
          document.getElementById('sec-deals-redeem').scrollIntoView({ behavior: 'smooth' });
        } else if (act === 'more') {
          document.getElementById('sec-more').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Featured Rewards Section
    if (els.openAllDealsBtn) {
      els.openAllDealsBtn.addEventListener('click', openAllDealsDirectory);
    }

    if (els.dealsRedeemContainer) {
      els.dealsRedeemContainer.addEventListener('click', (e) => {
        const row = e.target.closest('[data-redeem-deal]');
        if (!row) return;
        const d = CURRENT_DEALS_CATALOGUE.find((item) => item.id === row.dataset.redeemDeal);
        if (!d) return;
        openFlightCheckoutSheet({
          kind: 'shopping',
          productLabel: 'Featured Reward',
          title: d.title,
          sub: d.sub,
          paxLabel: 'Instant digital voucher',
          requiredPts: d.pts,
          cashPriceMyr: d.rrpMyr,
          taxesMyr: 0,
          backAction: 'close',
          usesCompanionPass: false,
        });
      });
    }

    // Home Shop Elementary Category Filter
    if (els.homeShopCatStrip) {
      els.homeShopCatStrip.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-home-shop-cat]');
        if (!btn) return;
        state.homeShopCat = btn.dataset.homeShopCat;
        els.homeShopCatStrip.querySelectorAll('[data-home-shop-cat]').forEach((b) => {
          b.classList.toggle('active', b.dataset.homeShopCat === state.homeShopCat);
        });
        renderAffiliatePartnersSection();
      });
    }

    // Earn Affiliate Partners Section
    if (els.openAllAffiliatesBtn) {
      els.openAllAffiliatesBtn.addEventListener('click', openAllAffiliatesDirectory);
    }
    if (els.affiliatePartnersList) {
      els.affiliatePartnersList.addEventListener('click', (e) => {
        const row = e.target.closest('[data-affiliate-partner]');
        if (!row) return;
        openAffiliatePartnerDetail(row.dataset.affiliatePartner);
      });
    }

    // Inspiring Editorial Cards on Home (#sec-redeem)
    els.cardFinalCall.addEventListener('click', openFinalCallDetail);
    els.cardCompanion.addEventListener('click', openCompanionPassDetail);
    els.cardFixedMap.addEventListener('click', openFixedMapDetail);
    if (els.cardKidsClub) {
      els.cardKidsClub.addEventListener('click', openKidsClubDetail);
    }
    els.cardGoldPlus.addEventListener('click', () => {
      openTiersUpgradePage(state.redPlusCount > 0 ? 'gold' : 'redplus');
    });

    // Vouchers Wallet Click -> Open QR Page
    els.voucherListContainer.addEventListener('click', (e) => {
      const owned = e.target.closest('[data-owned-voucher]');
      if (owned) {
        openVoucherQrDetail(owned.dataset.ownedVoucher);
      }
    });

    // Activity Tabs
    document.querySelectorAll('[data-amode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activityMode = btn.dataset.amode;
        renderActivitySection();
      });
    });

    // More Products & Services Grid
    document.querySelectorAll('[data-detail]').forEach((row) => {
      row.addEventListener('click', () => {
        const key = row.dataset.detail;
        if (key === 'exchange') {
          openExchangeDetail();
        } else if (key === 'airasia-earn' || key === 'card-booster') {
          openAirAsiaBoosterDetail(key);
        } else if (key === 'hotels') {
          openMoveHotelResults();
        } else if (key === 'esim') {
          openMoveTripAddonsHub('esim');
        } else if (key === 'vacations') {
          openDetail(
            `
              <div class="detail-hero-box">
                <div class="detail-emblem gold">SNAP</div>
                <h2 class="detail-headline">Vacations (Flight + Hotel)</h2>
                <p class="detail-subline">Bundle flights + stays with points + cash and earn pointsback.</p>
              </div>
              <div class="detail-surface">
                <div class="detail-kv-row"><span class="detail-kv-label">Bundle savings</span><span class="rev-row-pill">Up to 30% off</span></div>
                <div class="detail-kv-row"><span class="detail-kv-label">Bonus points</span><span class="rev-row-pill plus">+1,000 bonus pts</span></div>
              </div>
            `,
            `<button type="button" class="rev-cta-pill red" data-buy-more-sample="snap">Book sample SNAP · Bali 3D2N (RM 890)</button>`
          );
        } else if (key === 'esim') {
          openDetail(
            `
              <div class="detail-hero-box">
                <div class="detail-emblem">eSIM</div>
                <h2 class="detail-headline">Global Travel eSIM</h2>
                <p class="detail-subline">Instant 5G data plans — pay with points + cash.</p>
              </div>
              <div class="detail-surface" style="padding:8px 16px;">
                <div class="rev-list">
                  <button type="button" class="rev-row" data-buy-more-sample="esim1">
                    <span class="rev-row-icon">${iconSvg('ticket')}</span>
                    <span class="rev-row-body">
                      <span class="rev-row-title">1GB ASEAN Starter eSIM</span>
                      <span class="rev-row-sub">7 days · Instant QR activation</span>
                    </span>
                    <span class="rev-row-pill">RM 6.40 ›</span>
                  </button>
                  <button type="button" class="rev-row" data-buy-more-sample="esim5">
                    <span class="rev-row-icon">${iconSvg('ticket')}</span>
                    <span class="rev-row-body">
                      <span class="rev-row-title">5GB Regional Pack eSIM</span>
                      <span class="rev-row-sub">15 days · 10 Asian countries</span>
                    </span>
                    <span class="rev-row-pill">RM 28.00 ›</span>
                  </button>
                </div>
              </div>
            `,
            `<button type="button" class="rev-cta-pill red" data-buy-more-sample="esim5">Buy 5GB Regional eSIM →</button>`
          );
        } else if (key === 'activity-sheet') {
          document.getElementById('sec-activity').scrollIntoView({ behavior: 'smooth' });
        } else if (key === 'claims') {
          openDetail(
            `
              <div class="detail-hero-box">
                <div class="detail-emblem">PNR</div>
                <h2 class="detail-headline">Claim Missing Points</h2>
                <p class="detail-subline">Retro-claim past AirAsia flights or scan partner merchant receipts.</p>
              </div>
              <div class="detail-surface">
                <input type="text" placeholder="Enter 6-digit booking reference (PNR)" style="width:100%;padding:12px 14px;border:1px solid #E8EAEE;border-radius:12px;font-size:14px;" />
              </div>
            `,
            `<button type="button" class="rev-cta-pill" data-close-detail="1">Submit claim</button>`
          );
        } else if (key === 'transfer') {
          openDetail(
            `
              <div class="detail-hero-box">
                <div class="detail-emblem">Gift</div>
                <h2 class="detail-headline">Gift or Transfer</h2>
                <p class="detail-subline">Send AirAsia points to family and friends by Member ID or email.</p>
              </div>
              <div class="detail-surface">
                <input type="email" placeholder="Recipient email or Member ID" style="width:100%;padding:12px 14px;border:1px solid #E8EAEE;border-radius:12px;font-size:14px;" />
              </div>
            `,
            `<button type="button" class="rev-cta-pill" data-close-detail="1">Continue</button>`
          );
        }
      });
    });

    if (els.moveCalendarBackdrop) {
      els.moveCalendarBackdrop.addEventListener('click', closeMoveCalendar);
    }

    if (els.moveCalendarMonthsMount) {
      els.moveCalendarMonthsMount.addEventListener('scroll', syncMoveCalScrollState, { passive: true });
    }

    if (els.moveCalendarOverlay) {
      els.moveCalendarOverlay.addEventListener('click', (e) => {
        if (e.target.closest('[data-mcal-close]')) {
          closeMoveCalendar();
          return;
        }
        const tripToggle = e.target.closest('[data-mcal-trip]');
        if (tripToggle && state.calDraft) {
          const nextTrip = tripToggle.dataset.mcalTrip === 'return' ? 'return' : 'oneway';
          state.calDraft.tripType = nextTrip;
          if (nextTrip === 'return') {
            if (state.calDraft.endOff === null || state.calDraft.endOff <= state.calDraft.startOff) {
              const bump = state.calDraft.mode === 'cp' ? 4 : 4;
              state.calDraft.endOff = Math.min(state.calDraft.maxOff, state.calDraft.startOff + bump);
            }
            state.calDraft.activeSlot = 'end';
          } else {
            state.calDraft.endOff = null;
            state.calDraft.activeSlot = 'start';
          }
          renderMoveCalendar(false);
          return;
        }
        const dayBtn = e.target.closest('[data-mcal-day]');
        if (dayBtn) {
          handleMoveCalDayTap(Number(dayBtn.dataset.mcalDay));
          return;
        }
        if (e.target.closest('[data-mcal-confirm]')) {
          confirmMoveCalendar();
        }
      });
    }

    if (els.moveSubSheetBackdrop) {
      els.moveSubSheetBackdrop.addEventListener('click', closeMoveSubSheet);
    }

    if (els.moveSubSheetOverlay) {
      els.moveSubSheetOverlay.addEventListener('input', (e) => {
        if (e.target.id === 'hfPropertyQueryInput' && state.hotelFilterDraft) {
          state.hotelFilterDraft.query = e.target.value;
          const matching = filterAndSortMoveHotels(state.hotelFilterDraft, state.hotelFilterDraft.query);
          const applyBtn = els.moveSubSheetOverlay.querySelector('[data-hf-apply]');
          if (applyBtn) {
            applyBtn.textContent = `Show ${matching.length} ${matching.length === 1 ? 'stay' : 'stays'}`;
          }
        } else if (e.target.id === 'mcurSearchInput') {
          state.currencySearchQuery = e.target.value;
          const pos = e.target.selectionStart;
          renderMoveCurrencySheet();
          const nextEl = document.getElementById('mcurSearchInput');
          if (nextEl) {
            nextEl.focus();
            try {
              nextEl.setSelectionRange(pos, pos);
            } catch (_) {}
          }
        } else if (e.target.id === 'mpwSearchInput') {
          state.moveWatchSearchQuery = e.target.value;
          const pos = e.target.selectionStart;
          renderMovePriceWatchSheet();
          const nextEl = document.getElementById('mpwSearchInput');
          if (nextEl) {
            nextEl.focus();
            try {
              nextEl.setSelectionRange(pos, pos);
            } catch (_) {}
          }
        } else if (e.target.id === 'mdestSearchInput') {
          state.destSearchQuery = e.target.value;
          const pos = e.target.selectionStart;
          renderMoveDestPickerSheet();
          const nextEl = document.getElementById('mdestSearchInput');
          if (nextEl) {
            nextEl.focus();
            try {
              nextEl.setSelectionRange(pos, pos);
            } catch (_) {}
          }
        } else if (e.target.id === 'hvchCodeInput') {
          state.hotelVoucherCodeInput = e.target.value;
          state.hotelVoucherError = '';
          const applyBtn = els.moveSubSheetOverlay.querySelector('[data-hvch-apply-code]');
          if (applyBtn) {
            applyBtn.classList.toggle('is-ready', Boolean(e.target.value.trim()));
          }
        } else if (e.target.id === 'hnatSearchInput') {
          state.hotelNationalityQuery = e.target.value;
          const pos = e.target.selectionStart;
          renderHotelNationalitySheet();
          const nextEl = document.getElementById('hnatSearchInput');
          if (nextEl) {
            nextEl.focus();
            try {
              nextEl.setSelectionRange(pos, pos);
            } catch (_) {}
          }
        } else if (e.target.id === 'hgeNameInput' && state.hotelGuestEditDraft) {
          state.hotelGuestEditDraft.name = e.target.value;
        } else if (e.target.id === 'hgeDobInput' && state.hotelGuestEditDraft) {
          state.hotelGuestEditDraft.dob = e.target.value;
        }
      });

      els.moveSubSheetOverlay.addEventListener('keydown', (e) => {
        if (e.target.id === 'hvchCodeInput' && e.key === 'Enter') {
          e.preventDefault();
          applyTypedHotelVoucherCode();
        }
      });

      els.moveSubSheetOverlay.addEventListener('click', (e) => {
        if (e.target.closest('[data-msheet-close]')) {
          closeMoveSubSheet();
          return;
        }

        const guestsPresetBtn = e.target.closest('[data-guests-preset]');
        if (guestsPresetBtn && state.guestsDraft) {
          const [a, c, r] = (guestsPresetBtn.dataset.guestsPreset || '1-0-1').split('-').map(Number);
          const maxA = state.guestsDraft.mode === 'finalcall' ? 4 : 9;
          state.guestsDraft.adults = Math.max(1, Math.min(maxA, a || 1));
          state.guestsDraft.children = state.guestsDraft.mode === 'fixed' || state.guestsDraft.mode === 'finalcall' ? 0 : Math.max(0, c || 0);
          state.guestsDraft.infants = 0;
          state.guestsDraft.rooms = Math.max(1, r || 1);
          renderMoveGuestsSheet();
          return;
        }

        const guestsStepBtn = e.target.closest('[data-guests-step]');
        if (guestsStepBtn && state.guestsDraft) {
          const [field, rawDelta] = (guestsStepBtn.dataset.guestsStep || '').split(':');
          const delta = Number(rawDelta || 0);
          const d = state.guestsDraft;
          const minAdults = d.mode === 'snap' ? 2 : 1;
          const maxAdults = d.mode === 'finalcall' ? 4 : 9;
          if (field === 'adults') {
            d.adults = Math.max(minAdults, Math.min(maxAdults, d.adults + delta));
            if (d.infants > d.adults) d.infants = d.adults;
          } else if (field === 'children') {
            d.children = Math.max(0, Math.min(6, d.children + delta));
          } else if (field === 'infants') {
            d.infants = Math.max(0, Math.min(d.adults, d.infants + delta));
          } else if (field === 'rooms') {
            d.rooms = Math.max(1, Math.min(5, d.rooms + delta));
          }
          renderMoveGuestsSheet();
          return;
        }

        if (e.target.closest('[data-guests-confirm]') && state.guestsDraft) {
          const d = state.guestsDraft;
          if (d.mode === 'fixed') {
            state.fixedPax = d.adults;
          } else if (d.mode === 'finalcall') {
            state.fcPax = d.adults;
          } else {
            state.moveAdults = d.adults;
            state.moveChildren = d.children;
            state.moveInfants = d.infants;
            if (d.mode === 'hotels' || d.mode === 'snap') {
              state.moveRooms = d.rooms;
            }
          }
          closeMoveSubSheet();
          renderMoveSearchCard();
          if (!els.detailOverlay.hidden) {
            if (state.currentDetailView === 'move-flight-results') openMoveFlightResults();
            else if (state.currentDetailView === 'move-bundle') openMoveBundleSheet(state.moveActiveBundleKey);
            else if (state.currentDetailView === 'move-hotel-results') openMoveHotelResults();
            else if (state.currentDetailView === 'move-hotel-map') refreshHotelMapMarkersAndUi(false);
            else if (state.currentDetailView === 'move-hotel-detail') openMoveHotelDetail(state.hotelActiveId, true);
            else if (state.currentDetailView === 'fixed') openFixedMapDetail();
            else if (state.currentDetailView === 'fixed-results') openFixedSearchResults();
            else if (state.currentDetailView === 'finalcall') openFinalCallDetail();
            else if (state.currentDetailView === 'fc-results') openFinalCallSearchResults();
          }
          return;
        }

        if (e.target.closest('[data-hvch-apply-code]')) {
          applyTypedHotelVoucherCode();
          return;
        }

        const hvchToggle = e.target.closest('[data-hvch-toggle-code]');
        if (hvchToggle) {
          const code = hvchToggle.dataset.hvchToggleCode || '';
          state.hotelVoucherDraftCode = state.hotelVoucherDraftCode === code ? '' : code;
          state.hotelVoucherError = '';
          renderHotelVoucherSheet();
          return;
        }

        if (e.target.closest('[data-hvch-confirm]')) {
          state.hotelAppliedVoucherCode = state.hotelVoucherDraftCode || '';
          state.hotelVoucherError = '';
          closeMoveSubSheet();
          openMoveHotelCheckout(true);
          return;
        }

        const hgsPick = e.target.closest('[data-hgs-pick]');
        if (hgsPick) {
          state.hotelActiveGuestId = hgsPick.dataset.hgsPick;
          closeMoveSubSheet();
          openMoveHotelTripDetails(true);
          return;
        }

        if (e.target.closest('[data-hgs-add-new]')) {
          openHotelGuestEditSheet('');
          return;
        }

        const sheetEditGuest = e.target.closest('[data-htd-edit-guest]');
        if (sheetEditGuest) {
          openHotelGuestEditSheet(sheetEditGuest.dataset.htdEditGuest);
          return;
        }

        const hgeGender = e.target.closest('[data-hge-gender]');
        if (hgeGender && state.hotelGuestEditDraft) {
          state.hotelGuestEditDraft.gender = hgeGender.dataset.hgeGender;
          renderHotelGuestEditSheet();
          return;
        }

        if (e.target.closest('[data-hge-open-nat]')) {
          openHotelNationalitySheet();
          return;
        }

        if (e.target.closest('[data-hnat-back]')) {
          state.subSheetKind = 'hotel-guest-edit';
          renderHotelGuestEditSheet();
          return;
        }

        const hnatPick = e.target.closest('[data-hnat-pick]');
        if (hnatPick && state.hotelGuestEditDraft) {
          state.hotelGuestEditDraft.nationality = hnatPick.dataset.hnatPick;
          state.subSheetKind = 'hotel-guest-edit';
          renderHotelGuestEditSheet();
          return;
        }

        if (e.target.closest('[data-hge-save]') && state.hotelGuestEditDraft) {
          const d = state.hotelGuestEditDraft;
          const cleanName = (d.name || '').trim() || 'Guest Traveller';
          const cleanDob = (d.dob || '').trim() || '4 Jun 1986';
          const updated = {
            id: d.id,
            name: cleanName,
            dob: cleanDob,
            gender: d.gender || 'Male',
            nationality: d.nationality || 'Malaysia',
          };
          const idx = state.hotelSavedGuests.findIndex((g) => g.id === d.id);
          if (idx >= 0) state.hotelSavedGuests[idx] = updated;
          else state.hotelSavedGuests.push(updated);
          state.hotelActiveGuestId = updated.id;
          closeMoveSubSheet();
          openMoveHotelTripDetails(true);
          return;
        }

        if (e.target.closest('[data-hct-save]')) {
          const emailEl = document.getElementById('hctEmailInput');
          const phoneEl = document.getElementById('hctPhoneInput');
          if (emailEl && emailEl.value.trim()) state.hotelContactEmail = emailEl.value.trim();
          if (phoneEl && phoneEl.value.trim()) state.hotelContactPhone = phoneEl.value.trim();
          closeMoveSubSheet();
          openMoveHotelTripDetails(true);
          return;
        }

        const acTryBtn = e.target.closest('[data-ac-try]');
        if (acTryBtn) {
          state.destSearchQuery = acTryBtn.dataset.acTry || '';
          renderMoveDestPickerSheet();
          const nextEl = document.getElementById('mdestSearchInput');
          if (nextEl) nextEl.focus();
          return;
        }

        if (e.target.closest('[data-ac-clear]')) {
          state.destSearchQuery = '';
          renderMoveDestPickerSheet();
          const nextEl = document.getElementById('mdestSearchInput');
          if (nextEl) nextEl.focus();
          return;
        }

        const pickOriginBtn = e.target.closest('[data-pick-sheet-origin]');
        if (pickOriginBtn) {
          state.moveOriginIdx = Math.max(0, Number(pickOriginBtn.dataset.pickSheetOrigin || 0));
          closeMoveSubSheet();
          renderMoveSearchCard();
          renderMoveDrops();
          return;
        }

        const mpwAddBtn = e.target.closest('[data-mpw-add]');
        if (mpwAddBtn) {
          const code = mpwAddBtn.dataset.mpwAdd;
          const d = MOVE_DESTS.find((x) => x.code === code);
          if (d) {
            const origin = getMoveOriginObj();
            const curList = (state.moveWatchedRoutes || []).filter(
              (w) => w && w.code !== origin.code && w.code !== code
            );
            const nextList = curList.length >= 3 ? curList.slice(0, 2) : curList;
            nextList.push({
              code: d.code,
              targetMyr: Math.max(49, d.baseFareMyr - 15),
              prevMyr: Math.round(d.baseFareMyr * 1.22),
            });
            state.moveWatchedRoutes = nextList;
            renderMoveDrops();
            renderMovePriceWatchSheet();
          }
          return;
        }

        const mpwRemBtn = e.target.closest('[data-mpw-remove]');
        if (mpwRemBtn) {
          const code = mpwRemBtn.dataset.mpwRemove;
          state.moveWatchedRoutes = (state.moveWatchedRoutes || []).filter((w) => w.code !== code);
          renderMoveDrops();
          renderMovePriceWatchSheet();
          return;
        }

        const mpwStepBtn = e.target.closest('[data-mpw-step]');
        if (mpwStepBtn) {
          const [code, deltaRaw] = (mpwStepBtn.dataset.mpwStep || '').split('|');
          const delta = Number(deltaRaw || 0);
          state.moveWatchedRoutes = (state.moveWatchedRoutes || []).map((w) => {
            if (w.code !== code) return w;
            const d = MOVE_DESTS.find((x) => x.code === code);
            const base = d ? d.baseFareMyr : 150;
            const curTarget = w.targetMyr || Math.round(base * 0.95);
            return {
              ...w,
              targetMyr: Math.max(39, Math.min(999, curTarget + delta)),
            };
          });
          renderMoveDrops();
          renderMovePriceWatchSheet();
          return;
        }

        const pickDestBtn = e.target.closest('[data-pick-sheet-dest]');
        if (pickDestBtn) {
          const code = pickDestBtn.dataset.pickSheetDest;
          state.moveDestCode = code;
          recordMoveDestHistory(code);
          closeMoveSubSheet();
          renderMoveSearchCard();
          return;
        }

        const pickHotelSortBtn = e.target.closest('[data-pick-hotel-sort]');
        if (pickHotelSortBtn) {
          state.hotelSortMode = pickHotelSortBtn.dataset.pickHotelSort || 'recommended';
          closeMoveSubSheet();
          if (state.currentDetailView === 'move-hotel-map') {
            refreshHotelMapMarkersAndUi(false);
          } else {
            const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
            openMoveHotelResults();
            if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
          }
          return;
        }

        if (e.target.closest('[data-edit-sheet-dates]')) {
          closeMoveSubSheet();
          openMoveCalendar('hotels-start');
          return;
        }

        if (e.target.closest('[data-edit-sheet-guests]')) {
          openMoveGuestsSheet('hotels');
          return;
        }

        const pickPlaceBtn = e.target.closest('[data-pick-sheet-hotel-place]');
        if (pickPlaceBtn) {
          const [pCity, pArea, pLabel] = (pickPlaceBtn.dataset.pickSheetHotelPlace || '').split('|');
          state.hotelCityKey = pCity || 'Kuala Lumpur';
          state.hotelFilters.neighbourhood = pArea || '';
          state.hotelFilters.landmark = '';
          state.hotelPinnedPropertyId = '';
          state.hotelSearchQuery = '';
          recordMoveHotelHistory({
            kind: 'city',
            label: pLabel || pCity,
            city: state.hotelCityKey,
            area: pArea || '',
            hotelId: '',
          });
          closeMoveSubSheet();
          renderMoveSearchCard();
          if (!els.detailOverlay.hidden) {
            if (state.currentDetailView === 'move-hotel-map') {
              state.hotelMapScope = 'city';
              state.hotelMapBounds = null;
              state.hotelMapMovedPending = false;
              refreshHotelMapMarkersAndUi('city');
            } else if (
              state.currentDetailView === 'move-hotel-results' ||
              state.currentDetailView === 'move-hotel-detail'
            ) {
              openMoveHotelResults();
            }
          }
          return;
        }

        const pickPropBtn = e.target.closest('[data-pick-sheet-hotel-prop]');
        if (pickPropBtn) {
          const prop = MOVE_HOTEL_CATALOGUE.find((x) => x.id === pickPropBtn.dataset.pickSheetHotelProp);
          if (prop) {
            state.hotelCityKey = prop.city;
            state.hotelFilters.neighbourhood = prop.neighbourhood;
            state.hotelFilters.landmark = '';
            state.hotelPinnedPropertyId = prop.id;
            state.hotelSearchQuery = '';
            recordMoveHotelHistory({
              kind: 'hotel',
              label: prop.name,
              city: prop.city,
              area: prop.neighbourhood,
              hotelId: prop.id,
            });
            closeMoveSubSheet();
            renderMoveSearchCard();
            if (!els.detailOverlay.hidden) {
              if (state.currentDetailView === 'move-hotel-map') {
                state.hotelMapScope = 'city';
                state.hotelMapBounds = null;
                state.hotelMapMovedPending = false;
                state.hotelMapSelectedId = prop.id;
                refreshHotelMapMarkersAndUi('selected');
              } else if (
                state.currentDetailView === 'move-hotel-results' ||
                state.currentDetailView === 'move-hotel-detail'
              ) {
                openMoveHotelResults();
              }
            }
          }
          return;
        }

        const pickCur = e.target.closest('[data-pick-hotel-currency]');
        if (pickCur) {
          state.hotelCurrency = pickCur.dataset.pickHotelCurrency;
          closeMoveSubSheet();
          if (state.currentDetailView === 'move-hotel-results') openMoveHotelResults();
          else if (state.currentDetailView === 'move-hotel-map') refreshHotelMapMarkersAndUi(false);
          else if (state.currentDetailView === 'move-hotel-detail') openMoveHotelDetail(state.hotelActiveId, true);
          return;
        }

        const mapArea = e.target.closest('[data-map-quick-area]');
        if (mapArea) {
          const chosen = mapArea.dataset.mapQuickArea;
          state.hotelFilters.neighbourhood = state.hotelFilters.neighbourhood === chosen ? '' : chosen;
          state.hotelFilters.landmark = '';
          closeMoveSubSheet();
          if (state.currentDetailView === 'move-hotel-results') openMoveHotelResults();
          return;
        }

        const d = state.hotelFilterDraft;
        if (!d) return;

        const toggleArr = (arr, val) => {
          const idx = arr.indexOf(val);
          if (idx >= 0) arr.splice(idx, 1);
          else arr.push(val);
        };

        const bBtn = e.target.closest('[data-hf-budget]');
        if (bBtn) {
          toggleArr(d.budgets, bBtn.dataset.hfBudget);
          renderMoveHotelFilterSheet(false);
          return;
        }

        const sBtn = e.target.closest('[data-hf-star]');
        if (sBtn) {
          toggleArr(d.stars, Number(sBtn.dataset.hfStar));
          renderMoveHotelFilterSheet(false);
          return;
        }

        const rBtn = e.target.closest('[data-hf-rating]');
        if (rBtn) {
          const nextR = Number(rBtn.dataset.hfRating);
          d.minRating = d.minRating === nextR ? 0 : nextR;
          renderMoveHotelFilterSheet(false);
          return;
        }

        const boolBtn = e.target.closest('[data-hf-bool]');
        if (boolBtn) {
          const k = boolBtn.dataset.hfBool;
          d[k] = !d[k];
          renderMoveHotelFilterSheet(false);
          return;
        }

        const ptBtn = e.target.closest('[data-hf-proptype]');
        if (ptBtn) {
          toggleArr(d.propTypes, ptBtn.dataset.hfProptype);
          renderMoveHotelFilterSheet(false);
          return;
        }

        const amBtn = e.target.closest('[data-hf-amenity]');
        if (amBtn) {
          toggleArr(d.amenities, amBtn.dataset.hfAmenity);
          renderMoveHotelFilterSheet(false);
          return;
        }

        if (e.target.closest('[data-hf-more-amenities]')) {
          d.showMoreAmenities = !d.showMoreAmenities;
          renderMoveHotelFilterSheet(false);
          return;
        }

        const areaTabBtn = e.target.closest('[data-hf-area-tab]');
        if (areaTabBtn) {
          d.areaTab = areaTabBtn.dataset.hfAreaTab;
          d.showMoreAreas = false;
          renderMoveHotelFilterSheet(false);
          return;
        }

        const pickAreaBtn = e.target.closest('[data-hf-pick-area]');
        if (pickAreaBtn) {
          const val = pickAreaBtn.dataset.hfPickArea;
          if (d.areaTab === 'landmark') {
            d.landmark = d.landmark === val ? '' : val;
            d.neighbourhood = '';
          } else {
            d.neighbourhood = d.neighbourhood === val ? '' : val;
            d.landmark = '';
          }
          renderMoveHotelFilterSheet(false);
          return;
        }

        if (e.target.closest('[data-hf-more-areas]')) {
          d.showMoreAreas = !d.showMoreAreas;
          renderMoveHotelFilterSheet(false);
          return;
        }

        if (e.target.closest('[data-hf-reset]')) {
          const fresh = resetHotelFiltersObj();
          Object.assign(d, fresh, { query: '' });
          renderMoveHotelFilterSheet(false);
          return;
        }

        if (e.target.closest('[data-hf-apply]')) {
          state.hotelSearchQuery = (d.query || '').trim();
          state.hotelFilters = {
            budgets: [...d.budgets],
            stars: [...d.stars],
            minRating: d.minRating,
            freeBreakfast: d.freeBreakfast,
            freeCancel: d.freeCancel,
            payAtHotel: d.payAtHotel,
            payNow: d.payNow,
            promosOnly: d.promosOnly,
            earnsPointsOnly: Boolean(d.earnsPointsOnly),
            maxPriceMyr: Number(d.maxPriceMyr || 0),
            propTypes: [...d.propTypes],
            amenities: [...d.amenities],
            areaTab: d.areaTab,
            neighbourhood: d.neighbourhood,
            landmark: d.landmark,
            showMoreAmenities: d.showMoreAmenities,
            showMoreAreas: d.showMoreAreas,
          };
          closeMoveSubSheet();
          if (state.currentDetailView === 'move-hotel-map') {
            refreshHotelMapMarkersAndUi('city');
          } else {
            openMoveHotelResults();
          }
        }
      });
    }

    // Detail Overlay Events (Smart Step-Back Through Search -> Results -> Payments)
    els.detailBackBtn.addEventListener('click', () => {
      if (state.currentDetailView === 'checkout' && state._lastCheckoutOpts && state._lastCheckoutOpts.backAction) {
        const ba = state._lastCheckoutOpts.backAction;
        if (ba === 'cp-results') return openCompanionSearchResults();
        if (ba === 'fixed-results') return openFixedSearchResults();
        if (ba === 'fc-results') return openFinalCallSearchResults();
        if (ba === 'move-results') return openMoveFlightResults();
        if (ba === 'move-bundle') return openMoveBundleSheet(state.moveActiveBundleKey);
        if (ba === 'move-hotels') return openMoveHotelResults();
        if (ba === 'move-hotel-detail') return openMoveHotelDetail(state.hotelActiveId);
        if (ba === 'move-exp-hub') return openMoveExperiencesHub(state.moveExpHubTab);
        if (ba === 'move-tix-detail') return openMoveTixEventDetail(state.movetixSelectedId);
        if (ba === 'move-addons-hub') return openMoveTripAddonsHub(state.moveAddonsHubTab);
        if (ba === 'move-passes-hub') return openMovePassesLifestyleHub(state.movePassesHubTab);
        if (ba === 'move-more') return openMoveMoreSheet();
        if (ba === 'companion') return openCompanionPassDetail();
        if (ba === 'fixed') return openFixedMapDetail();
        if (ba === 'finalcall') return openFinalCallDetail();
        if (ba === 'tiers') return openTiersUpgradePage(state.tierPerksTab);
        if (ba === 'kidsclub') return openKidsClubDetail();
        if (ba === 'vouchers') return openVoucherQrDetail();
        if (ba === 'deals') return openAllDealsDirectory();
        if (ba.startsWith('shop:')) return openAffiliatePartnerDetail(ba.slice(5));
      }
      if (state.currentDetailView === 'cp-results') {
        if (state.companionTripType === 'return' && state.cpLegStep === 'inbound') {
          state.cpLegStep = 'outbound';
          state.cpOutboundSelection = null;
          return openCompanionSearchResults();
        }
        return openCompanionPassDetail();
      }
      if (state.currentDetailView === 'fixed-results') return openFixedMapDetail();
      if (state.currentDetailView === 'fc-results') return openFinalCallDetail();
      if (state.currentDetailView === 'move-bundle') return openMoveFlightResults();
      if (state.currentDetailView === 'move-hotel-checkout') return openMoveHotelTripDetails(false);
      if (state.currentDetailView === 'move-hotel-trip') return openMoveHotelDetail(state.hotelActiveId);
      if (state.currentDetailView === 'move-hotel-confirmed') return openMoveHotelResults();
      if (state.currentDetailView === 'move-hotel-detail') {
        if (state.hotelCameFromMap) return openMoveHotelMapSearch(state.hotelActiveId);
        return openMoveHotelResults();
      }
      if (state.currentDetailView === 'move-hotel-map') {
        if (state.hotelMapOpenedFrom === 'home') return closeDetail();
        return openMoveHotelResults();
      }
      if (state.currentDetailView === 'move-tix-detail') return openMoveExperiencesHub('movetix');
      closeDetail();
    });

    els.detailOverlay.addEventListener('change', (e) => {
      if (e.target.id === 'cpHubSelect') {
        state.selectedHub = e.target.value;
        openCompanionPassDetail();
      } else if (e.target.id === 'cpDestSelect') {
        state.cpDest = e.target.value;
        openCompanionPassDetail();
      } else if (e.target.id === 'cpDepartDateInput') {
        const clamped = Math.max(8, Math.min(60, isoToOffset(e.target.value, 8)));
        state.cpDepartOffset = clamped;
        if (state.cpReturnOffset <= clamped) {
          state.cpReturnOffset = Math.min(60, clamped + 3);
        }
        openCompanionPassDetail();
      } else if (e.target.id === 'cpReturnDateInput') {
        const minRet = Math.min(60, state.cpDepartOffset + 1);
        state.cpReturnOffset = Math.max(minRet, Math.min(60, isoToOffset(e.target.value, minRet)));
        openCompanionPassDetail();
      } else if (e.target.id === 'fixedHubSelect') {
        state.selectedHub = e.target.value;
        state.fixedSelectedRoute = null;
        openFixedMapDetail();
      } else if (e.target.id === 'fixedDestSelect') {
        state.fixedDest = e.target.value;
        openFixedMapDetail();
      } else if (e.target.id === 'fixedDepartDateInput') {
        const clamped = Math.max(60, Math.min(270, isoToOffset(e.target.value, 60)));
        state.fixedDepartOffset = clamped;
        openFixedMapDetail();
      } else if (e.target.id === 'fcRouteSelect') {
        state.fcRouteId = e.target.value;
        openFinalCallDetail();
      } else if (e.target.id === 'fcDepartDateInput') {
        const clamped = Math.max(1, Math.min(15, isoToOffset(e.target.value, 1)));
        state.fcDepartOffset = clamped;
        openFinalCallDetail();
      } else if (e.target.id === 'modalPartnerSelect') {
        state.calcPartner = e.target.value;
        openExchangeDetail();
      } else if (e.target.id === 'xchCountrySelect') {
        state.xchCountryFilter = e.target.value;
        openExchangeDetail();
      } else if (e.target.id === 'xchBankCountrySelect') {
        state.xchBankCountry = e.target.value;
        const nextList = BANK_CODE_GUIDES.filter(
          (b) => state.xchBankCountry === 'all' || b.country === state.xchBankCountry
        );
        if (nextList.length > 0 && !nextList.some((b) => b.id === state.xchSelectedBank)) {
          state.xchSelectedBank = nextList[0].id;
        }
        openExchangeDetail();
      }
    });

    els.detailOverlay.addEventListener('input', (e) => {
      if (e.target.id === 'htdSpecialNoteInput') {
        state.hotelSpecialNote = e.target.value;
        return;
      }
      if (e.target.id === 'cpSearchInput') {
        state.companionSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        openCompanionPassDetail();
        const nextInput = document.getElementById('cpSearchInput');
        if (nextInput) {
          nextInput.focus();
          try {
            nextInput.setSelectionRange(pos, pos);
          } catch (_) {}
        }
      } else if (e.target.id === 'fixedSearchInput') {
        state.fixedSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        openFixedMapDetail();
        const nextInput = document.getElementById('fixedSearchInput');
        if (nextInput) {
          nextInput.focus();
          try {
            nextInput.setSelectionRange(pos, pos);
          } catch (_) {}
        }
      } else if (e.target.id === 'modalCalcSlider') {
        state.calcSteps = Number(e.target.value);
        openExchangeDetail();
      } else if (e.target.id === 'xchCodeField') {
        state.xchCodeInput = e.target.value;
        const ptsNow = inferCodePts(state.xchCodeInput);
        const footerBtn = els.detailFooter ? els.detailFooter.querySelector('[data-redeem-xch-code]') : null;
        if (footerBtn) footerBtn.textContent = `Apply code · +${fmt(ptsNow)} pts`;
      } else if (e.target.dataset && e.target.dataset.xchAcctPartner) {
        state.xchAccountInputs[e.target.dataset.xchAcctPartner] = e.target.value;
      } else if (e.target.id === 'checkoutCustomSlider') {
        state.checkoutPtsMode = 'custom';
        state.checkoutCustomPct = Number(e.target.value);
        state.checkoutCustomPts = null;
        state.checkoutPtsInputRaw = null;
        if (state._lastCheckoutOpts) {
          openFlightCheckoutSheet(state._lastCheckoutOpts, true);
        }
      } else if (e.target.id === 'checkoutCustomPtsInput') {
        state.checkoutPtsMode = 'custom';
        const digits = String(e.target.value || '').replace(/[^\d]/g, '');
        if (digits === '') {
          state.checkoutPtsInputRaw = '';
          state.checkoutCustomPts = 0;
        } else {
          const rawNum = Number(digits);
          state.checkoutCustomPts = rawNum;
          state.checkoutPtsInputRaw = String(rawNum);
        }
        if (state._lastCheckoutOpts) {
          openFlightCheckoutSheet(state._lastCheckoutOpts, true);
          const nextIn = document.getElementById('checkoutCustomPtsInput');
          if (nextIn) {
            nextIn.focus();
            const len = nextIn.value.length;
            try {
              nextIn.setSelectionRange(len, len);
            } catch (_) {}
          }
        }
      } else if (e.target.id === 'hotelCheckoutCustomSlider') {
        state.hotelPtsAllocMode = 'custom';
        state.hotelCustomPct = Number(e.target.value);
        state.hotelCustomPts = null;
        state.hotelPtsInputRaw = null;
        state.hotelUsePoints = true;
        openMoveHotelCheckout(true);
      } else if (e.target.id === 'hotelCheckoutCustomPtsInput') {
        state.hotelPtsAllocMode = 'custom';
        state.hotelUsePoints = true;
        const pricingNow = computeHotelBookingPricing();
        const capNow = pricingNow ? pricingNow.maxUsablePts : state.points;
        const digits = String(e.target.value || '').replace(/[^\d]/g, '');
        if (digits === '') {
          state.hotelPtsInputRaw = '';
          state.hotelCustomPts = 0;
        } else {
          const clamped = Math.min(capNow, Number(digits));
          state.hotelCustomPts = clamped;
          state.hotelPtsInputRaw = String(clamped);
        }
        openMoveHotelCheckout(true);
        const nextIn = document.getElementById('hotelCheckoutCustomPtsInput');
        if (nextIn) {
          nextIn.focus();
          const len = nextIn.value.length;
          try {
            nextIn.setSelectionRange(len, len);
          } catch (_) {}
        }
      } else if (e.target.id === 'aacSimpleSpendSlider') {
        state.cardHomeSpendStep = Number(e.target.value);
        openCreditCardPartnerDetail(state.cardPartnerKey);
      } else if (e.target.id === 'mhrPropertySearchInput') {
        state.hotelSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        const nextInput = document.getElementById('mhrPropertySearchInput');
        if (nextInput) {
          nextInput.focus();
          try {
            nextInput.setSelectionRange(pos, pos);
          } catch (_) {}
        }
      } else if (e.target.id === 'mtixSearchInput') {
        state.movetixSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveExperiencesHub('movetix');
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        const nextInput = document.getElementById('mtixSearchInput');
        if (nextInput) {
          nextInput.focus();
          try {
            nextInput.setSelectionRange(pos, pos);
          } catch (_) {}
        }
      }
    });

    els.detailOverlay.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-detail]')) {
        closeDetail();
        return;
      }

      const rpTierBtn = e.target.closest('[data-rp-tier]');
      if (rpTierBtn) {
        openTiersUpgradePage(rpTierBtn.dataset.rpTier);
        return;
      }

      const selRedPlusDur = e.target.closest('[data-select-redplus-dur]');
      if (selRedPlusDur) {
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        state.redPlusPlanDur = selRedPlusDur.dataset.selectRedplusDur === '2yr' ? '2yr' : '1yr';
        openTiersUpgradePage('redplus');
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      if (e.target.closest('[data-toggle-all-benefits]')) {
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        state.tiersShowAllRows = !state.tiersShowAllRows;
        openTiersUpgradePage(state.tierPerksTab);
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      const openCardFromTier = e.target.closest('[data-open-card-from-tier]');
      if (openCardFromTier) {
        openCreditCardPartnerDetail(openCardFromTier.dataset.openCardFromTier || 'hlb');
        return;
      }

      // Xchange Screen Interactions (Points Code & Banks · Gift Cards · API Account Linking)
      const xchMethodBtn = e.target.closest('[data-xch-method]');
      if (xchMethodBtn) {
        state.xchMethod = xchMethodBtn.dataset.xchMethod;
        if (xchMethodBtn.dataset.xchForceBank) {
          state.xchCodeSource = 'bank';
        }
        state.xchLastToast = '';
        openExchangeDetail();
        return;
      }
      const xchSourceBtn = e.target.closest('[data-xch-code-source]');
      if (xchSourceBtn) {
        state.xchCodeSource = xchSourceBtn.dataset.xchCodeSource;
        openExchangeDetail();
        return;
      }
      const xchBankCountryBtn = e.target.closest('[data-xch-bank-country]');
      if (xchBankCountryBtn) {
        state.xchBankCountry = xchBankCountryBtn.dataset.xchBankCountry;
        const nextList = BANK_CODE_GUIDES.filter(
          (b) => state.xchBankCountry === 'all' || b.country === state.xchBankCountry
        );
        if (nextList.length > 0 && !nextList.some((b) => b.id === state.xchSelectedBank)) {
          state.xchSelectedBank = nextList[0].id;
        }
        openExchangeDetail();
        return;
      }
      const xchSelectBankBtn = e.target.closest('[data-xch-select-bank]');
      if (xchSelectBankBtn) {
        state.xchSelectedBank = xchSelectBankBtn.dataset.xchSelectBank;
        openExchangeDetail();
        return;
      }
      const loadSampleBtn = e.target.closest('[data-xch-load-sample]');
      if (loadSampleBtn) {
        state.xchCodeInput = loadSampleBtn.dataset.xchLoadSample || 'MBB-AA-1000';
        state.xchCodePts = Number(loadSampleBtn.dataset.xchSamplePts || 1000);
        state.xchCodeSourceLabel = loadSampleBtn.dataset.xchSampleLabel || 'Points Code';
        state.xchLastToast = '';
        openExchangeDetail();
        const anchor = document.getElementById('xchRedeemCardAnchor');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        const inputEl = document.getElementById('xchCodeField');
        if (inputEl) inputEl.focus();
        return;
      }
      if (e.target.closest('[data-copy-member-id]')) {
        state.xchIdCopied = true;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('9999990047448637').catch(() => {});
        }
        openExchangeDetail();
        return;
      }
      const openLinkBtn = e.target.closest('[data-xch-open-link]');
      if (openLinkBtn) {
        const pid = openLinkBtn.dataset.xchOpenLink;
        state.xchLinkingPartnerId = state.xchLinkingPartnerId === pid ? null : pid;
        openExchangeDetail();
        return;
      }
      const linkBtn = e.target.closest('[data-xch-link]');
      if (linkBtn) {
        const pid = linkBtn.dataset.xchLink;
        state.linkedXchangePartners[pid] = true;
        state.xchLinkingPartnerId = null;
        state.calcPartner = pid;
        const pObj = INSTANT_XCHANGE_PARTNERS.find((item) => item.id === pid);
        state.xchLastToast = pObj
          ? `Linked ${pObj.name} (${maskPartnerAccount(state.xchAccountInputs[pid])})`
          : 'Partner account linked';
        openExchangeDetail();
        return;
      }
      const pullBtn = e.target.closest('[data-xch-pull]');
      if (pullBtn) {
        const pid = pullBtn.dataset.xchPull;
        const mult = Number(pullBtn.dataset.xchMult || 1);
        const p = INSTANT_XCHANGE_PARTNERS.find((item) => item.id === pid);
        if (p) {
          const addedPts = p.stepOut * mult;
          state.points += addedPts;
          state.linkedXchangePartners[pid] = true;
          state.xchLastToast = `Converted +${fmt(addedPts)} AA pts from ${p.name} (${maskPartnerAccount(state.xchAccountInputs[pid])})`;
          ACTIVITY_DATA.recent.unshift({
            title: `${p.name} API Conversion`,
            sub: `Just now · ${maskPartnerAccount(state.xchAccountInputs[pid])} · ${fmt(p.stepIn * mult)} ${p.inLabel}`,
            val: `+${fmt(addedPts)} pts`,
            cls: 'plus',
          });
          renderHero();
          renderDealsRedeemSection();
          renderActivitySection();
          openExchangeDetail();
        }
        return;
      }
      if (e.target.closest('[data-redeem-xch-code]')) {
        const rawCode = String(state.xchCodeInput || '').trim() || 'MBB-AA-1000';
        const creditedPts = inferCodePts(rawCode);
        state.points += creditedPts;
        state.xchLastToast = `Credited +${fmt(creditedPts)} AirAsia pts from code ${rawCode}`;
        ACTIVITY_DATA.recent.unshift({
          title: `Points Code Redeemed (${rawCode})`,
          sub: `Just now · ${state.xchCodeSourceLabel || 'Bank / Partner Points Code'}`,
          val: `+${fmt(creditedPts)} pts`,
          cls: 'plus',
        });
        renderHero();
        renderDealsRedeemSection();
        renderActivitySection();
        openExchangeDetail();
        return;
      }

      // Product Switcher Tabs inside Intermediary Pages
      const switchProd = e.target.closest('[data-switch-prod]');
      if (switchProd) {
        const prod = switchProd.dataset.switchProd;
        if (prod === 'companion') openCompanionPassDetail();
        else if (prod === 'fixed') openFixedMapDetail();
        else if (prod === 'finalcall') openFinalCallDetail();
        else if (prod === 'kidsclub') openKidsClubDetail();
        return;
      }

      // Return to Catalogue / Previous Screen from Unified Checkout
      const retCat = e.target.closest('[data-return-catalogue]');
      if (retCat) {
        const target = retCat.dataset.returnCatalogue || '';
        if (target === 'cp-results') openCompanionSearchResults();
        else if (target === 'fixed-results') openFixedSearchResults();
        else if (target === 'fc-results') openFinalCallSearchResults();
        else if (target === 'move-results') openMoveFlightResults();
        else if (target === 'move-bundle') openMoveBundleSheet(state.moveActiveBundleKey);
        else if (target === 'move-hotels') openMoveHotelResults();
        else if (target === 'move-hotel-detail') openMoveHotelDetail(state.hotelActiveId);
        else if (target === 'move-exp-hub') openMoveExperiencesHub(state.moveExpHubTab);
        else if (target === 'move-tix-detail') openMoveTixEventDetail(state.movetixSelectedId);
        else if (target === 'move-addons-hub') openMoveTripAddonsHub(state.moveAddonsHubTab);
        else if (target === 'move-passes-hub') openMovePassesLifestyleHub(state.movePassesHubTab);
        else if (target === 'move-more') openMoveMoreSheet();
        else if (target === 'companion') openCompanionPassDetail();
        else if (target === 'fixed') openFixedMapDetail();
        else if (target === 'finalcall') openFinalCallDetail();
        else if (target === 'kidsclub') openKidsClubDetail();
        else if (target === 'vouchers') openVoucherQrDetail();
        else if (target === 'tiers') openTiersUpgradePage(state.tierPerksTab);
        else if (target === 'deals') openAllDealsDirectory();
        else if (target.startsWith('shop:')) openAffiliatePartnerDetail(target.slice(5));
        else closeDetail();
        return;
      }

      // AirAsia Kids Club Actions (Pool Points · Simulate Kid Flight · Add Child · Save Promo · Shop Offer)
      if (e.target.closest('[data-kc-pool-all]')) {
        const kids = state.kidsClubMembers || [];
        const total = kids.reduce((acc, k) => acc + (k.pendingPts || 0), 0);
        if (total > 0) {
          const kidNames = kids.filter((k) => k.pendingPts > 0).map((k) => k.name).join(', ');
          kids.forEach((k) => {
            k.totalPooled = (k.totalPooled || 0) + (k.pendingPts || 0);
            k.pendingPts = 0;
          });
          state.points += total;
          ACTIVITY_DATA.recent.unshift({
            title: `Kids Club Family Pool (${kidNames})`,
            sub: 'Just now · Pooled into parent wallet',
            val: `+${fmt(total)} pts`,
            cls: 'plus',
          });
          renderHero();
          renderDealsRedeemSection();
          renderActivitySection();
          openKidsClubDetail();
        }
        return;
      }

      const simKidBtn = e.target.closest('[data-kc-sim-kid]');
      if (simKidBtn) {
        const kid = (state.kidsClubMembers || []).find((k) => k.id === simKidBtn.dataset.kcSimKid);
        if (kid) {
          kid.pendingPts = (kid.pendingPts || 0) + 150;
          renderHero();
          openKidsClubDetail();
        }
        return;
      }

      if (e.target.closest('[data-kc-toggle-add]')) {
        state.kidsAddOpen = !state.kidsAddOpen;
        openKidsClubDetail();
        return;
      }

      const pickBudBtn = e.target.closest('[data-kc-pick-bud]');
      if (pickBudBtn) {
        const nameEl = document.getElementById('kcChildNameInput');
        const ageEl = document.getElementById('kcChildAgeSelect');
        if (nameEl) state.kidsNewName = nameEl.value;
        if (ageEl) state.kidsNewAge = Number(ageEl.value || 6);
        state.kidsNewBud = pickBudBtn.dataset.kcPickBud;
        openKidsClubDetail();
        return;
      }

      if (e.target.closest('[data-kc-submit-child]')) {
        const nameEl = document.getElementById('kcChildNameInput');
        const ageEl = document.getElementById('kcChildAgeSelect');
        const rawName = (nameEl ? nameEl.value : state.kidsNewName || '').trim();
        const fallbackNames = ['Leo', 'Alya', 'Noah', 'Hana'];
        const chosenName = rawName || fallbackNames[state.kidsClubMembers.length % fallbackNames.length];
        const chosenAge = Math.max(2, Math.min(12, Number((ageEl && ageEl.value) || state.kidsNewAge || 6)));
        state.kidsClubMembers.push({
          id: 'kid-' + Date.now(),
          name: chosenName,
          age: chosenAge,
          bud: state.kidsNewBud || 'ogden',
          pendingPts: 100,
          totalPooled: 0,
        });
        state.kidsNewName = '';
        state.kidsAddOpen = false;
        state.ownedVouchers.unshift({
          id: 'kc-wel-' + Date.now(),
          title: `Kids Club Welcome (${chosenName})`,
          sub: 'RM 5 Off Santan Kids Combo · Linked child perk',
          code: 'AAKC-' + Math.random().toString(36).slice(2, 6).toUpperCase(),
          icon: 'meal',
        });
        renderHero();
        renderVouchersSection();
        openKidsClubDetail();
        return;
      }

      const kcVoucherBtn = e.target.closest('[data-kc-save-voucher]');
      if (kcVoucherBtn) {
        const vid = kcVoucherBtn.dataset.kcSaveVoucher;
        const v = KIDS_CLUB_VOUCHERS.find((item) => item.id === vid);
        if (v && !state.kidsSavedVouchers[vid]) {
          state.kidsSavedVouchers[vid] = true;
          state.ownedVouchers.unshift({
            id: 'kcv-owned-' + Date.now(),
            title: v.title,
            sub: 'Kids Club digital voucher · Ready to use',
            code: v.code,
            icon: v.icon,
          });
          state.voucherMode = 'owned';
          renderVouchersSection();
          openKidsClubDetail();
        }
        return;
      }

      const kcShopBtn = e.target.closest('[data-kc-buy-offer]');
      if (kcShopBtn) {
        const offer = KIDS_CLUB_SHOP_OFFERS.find((item) => item.id === kcShopBtn.dataset.kcBuyOffer);
        if (offer) {
          openFlightCheckoutSheet({
            kind: 'shopping',
            productLabel: 'Kids Club Offer',
            title: offer.title,
            sub: offer.sub,
            paxLabel: 'Family digital voucher',
            requiredPts: offer.pts,
            cashPriceMyr: offer.cashMyr,
            taxesMyr: 0,
            welcomeBonusPts: offer.bonusPts || 0,
            backAction: 'kidsclub',
            usesCompanionPass: false,
          });
        }
        return;
      }

      // Red+ Duration Switcher inside Checkout (1yr RM 129 vs 2yr RM 239)
      const rpDur = e.target.closest('[data-redplus-dur]');
      if (rpDur) {
        openMembershipCheckout('redplus', rpDur.dataset.redplusDur);
        return;
      }

      // Payment Method Pill inside Checkout (Apple Pay · Card · FPX/QR)
      const pmBtn = e.target.closest('[data-pay-method]');
      if (pmBtn && state._lastCheckoutOpts) {
        state.checkoutPayMethod = pmBtn.dataset.payMethod;
        openFlightCheckoutSheet(state._lastCheckoutOpts);
        return;
      }

      // Buy Brand Shop Gift Card Voucher
      const shopVoucherBtn = e.target.closest('[data-buy-shop-voucher]');
      if (shopVoucherBtn) {
        const p = AFFILIATE_PARTNERS.find((a) => a.id === shopVoucherBtn.dataset.buyShopVoucher) || AFFILIATE_PARTNERS[0];
        const amt = Number(shopVoucherBtn.dataset.voucherAmt || 50);
        openFlightCheckoutSheet({
          kind: 'shopping',
          productLabel: `${p.name} Voucher`,
          title: `RM ${amt} ${p.name} Gift Card`,
          sub: `${p.channel} · Instant digital voucher`,
          paxLabel: 'Digital gift card',
          voucherBrand: p.name,
          voucherBadge: p.badge,
          voucherBadgeBg: p.bg,
          requiredPts: amt * 100,
          cashPriceMyr: amt,
          taxesMyr: 0,
          backAction: `shop:${p.id}`,
          usesCompanionPass: false,
        });
        return;
      }

      // Buy eSIM / Hotel / SNAP from More Section
      const moreSample = e.target.closest('[data-buy-more-sample]');
      if (moreSample) {
        const sk = moreSample.dataset.buyMoreSample;
        if (sk === 'esim1') {
          openFlightCheckoutSheet({
            kind: 'shopping',
            productLabel: 'Travel eSIM',
            title: '1GB ASEAN Starter eSIM',
            sub: '7 days · Instant QR activation',
            paxLabel: '1 eSIM',
            requiredPts: 500,
            cashPriceMyr: 6.4,
            taxesMyr: 0,
            backAction: 'close',
            usesCompanionPass: false,
          });
        } else if (sk === 'esim5') {
          openFlightCheckoutSheet({
            kind: 'shopping',
            productLabel: 'Travel eSIM',
            title: '5GB Regional Pack eSIM',
            sub: '15 days · 10 Asian countries',
            paxLabel: '1 eSIM',
            requiredPts: 2800,
            cashPriceMyr: 28,
            taxesMyr: 0,
            backAction: 'close',
            usesCompanionPass: false,
          });
        } else if (sk === 'hotel') {
          startHotelBookingFromRate('h-pen-ozo', '', '');
        } else if (sk === 'snap') {
          openFlightCheckoutSheet({
            kind: 'shopping',
            productLabel: 'SNAP Flight + Hotel',
            title: 'Bali 3D2N Escape Package',
            sub: 'Return flights + 4-star Seminyak hotel',
            paxLabel: '2 Travellers',
            requiredPts: 89000,
            cashPriceMyr: 890,
            taxesMyr: 0,
            welcomeBonusPts: 1000,
            backAction: 'close',
            usesCompanionPass: false,
          });
        }
        return;
      }

      // Affiliate Directory Category Filter & Partner Click
      const affCat = e.target.closest('[data-aff-cat]');
      if (affCat) {
        state.affiliateCatFilter = affCat.dataset.affCat;
        openAllAffiliatesDirectory();
        return;
      }
      const affRow = e.target.closest('[data-affiliate-partner]');
      if (affRow) {
        openAffiliatePartnerDetail(affRow.dataset.affiliatePartner);
        return;
      }
      const dealCard = e.target.closest('[data-redeem-deal]');
      if (dealCard) {
        const d = CURRENT_DEALS_CATALOGUE.find((item) => item.id === dealCard.dataset.redeemDeal);
        if (d) {
          openFlightCheckoutSheet({
            kind: 'shopping',
            productLabel: 'Featured Reward',
            title: d.title,
            sub: d.sub,
            paxLabel: 'Instant digital voucher',
            requiredPts: d.pts,
            cashPriceMyr: d.rrpMyr,
            taxesMyr: 0,
            backAction: state.currentDetailView === 'deals-dir' ? 'deals' : 'close',
            usesCompanionPass: false,
          });
        }
        return;
      }
      const actAff = e.target.closest('[data-activate-affiliate]');
      if (actAff) {
        const p = AFFILIATE_PARTNERS.find((a) => a.id === actAff.dataset.activateAffiliate);
        if (p) {
          ACTIVITY_DATA.upcoming.unshift({
            title: `${p.name} Affiliate Booster activated`,
            sub: `Tracking active · ${p.rate}`,
            val: 'Tracking',
            cls: 'plus',
          });
          renderActivitySection();
        }
        closeDetail();
        return;
      }

      // Forced 2-Pax Lock Notice on Companion Pass Search
      if (e.target.closest('[data-try-pax]')) {
        state.cpPaxLockHint = true;
        const toast = document.getElementById('paxLockToast');
        if (toast) toast.classList.add('visible');
        return;
      }

      // Companion Pass Entitlement Toggle (Choose whether to apply pass)
      if (e.target.closest('[data-cp-toggle-pass]')) {
        state.cpUsePass = !state.cpUsePass;
        openCompanionPassDetail();
        return;
      }
      if (e.target.closest('[data-cp-toggle-pass-results]')) {
        state.cpUsePass = !state.cpUsePass;
        openCompanionSearchResults();
        return;
      }

      // Flight Sort Pills on Search Results (Lowest fare · Earliest · Evening)
      const sortBtn = e.target.closest('[data-flight-sort]');
      if (sortBtn) {
        state.flightSortMode = sortBtn.dataset.flightSort || 'cheapest';
        if (state.currentDetailView === 'cp-results') openCompanionSearchResults();
        else if (state.currentDetailView === 'fixed-results') openFixedSearchResults();
        else if (state.currentDetailView === 'fc-results') openFinalCallSearchResults();
        return;
      }

      // Reset outbound leg on Return Companion Pass Search Results
      if (e.target.closest('[data-cp-reset-outbound]')) {
        state.cpLegStep = 'outbound';
        state.cpOutboundSelection = null;
        openCompanionSearchResults();
        return;
      }

      // Companion Pass Date Offset Chips & Search Trigger
      const cpPickOff = e.target.closest('[data-cp-pick-offset]');
      if (cpPickOff) {
        state.cpDepartOffset = Math.max(8, Math.min(60, Number(cpPickOff.dataset.cpPickOffset || 8)));
        if (state.cpReturnOffset <= state.cpDepartOffset) {
          state.cpReturnOffset = Math.min(60, state.cpDepartOffset + 3);
        }
        openCompanionPassDetail();
        return;
      }
      const cpResOff = e.target.closest('[data-cp-results-offset]');
      if (cpResOff) {
        const picked = Math.max(8, Math.min(60, Number(cpResOff.dataset.cpResultsOffset || 8)));
        if (state.companionTripType === 'return' && state.cpLegStep === 'inbound') {
          state.cpReturnOffset = Math.max(Math.min(60, state.cpDepartOffset + 1), picked);
        } else {
          state.cpDepartOffset = picked;
          if (state.cpReturnOffset <= picked) {
            state.cpReturnOffset = Math.min(60, picked + 3);
          }
        }
        openCompanionSearchResults();
        return;
      }
      const cpQuickRoute = e.target.closest('[data-cp-quick-route]');
      if (cpQuickRoute) {
        state.cpDest = cpQuickRoute.dataset.cpQuickRoute;
        state.cpLegStep = 'outbound';
        state.cpOutboundSelection = null;
        openCompanionSearchResults();
        return;
      }
      if (e.target.closest('[data-run-cp-search]')) {
        state.cpLegStep = 'outbound';
        state.cpOutboundSelection = null;
        openCompanionSearchResults();
        return;
      }

      // Select Flight from Companion Pass Currency Results -> Return Leg (if Return) or Proceed to Payments
      const selCpFlight = e.target.closest('[data-select-cp-flight]');
      if (selCpFlight) {
        const allLegs = getCompanionLegsForHub(state.selectedHub);
        const leg = allLegs.find((l) => l.destination === state.cpDest) || allLegs[0];
        if (!leg) return;
        const fn = selCpFlight.dataset.cpFn || 'AK 376';
        const times = selCpFlight.dataset.cpTimes || '07:20–10:15';
        const fullBase = Number(selCpFlight.dataset.cpBaseFull || leg.full2PaxBaseMyr);
        const discBase = Number(selCpFlight.dataset.cpBaseDisc || leg.half2PaxBaseMyr);
        const taxes = Number(selCpFlight.dataset.cpTaxes || leg.taxes2PaxMyr);
        const usePassActive = state.companionPasses > 0 ? Boolean(state.cpUsePass) : true;

        if (state.companionTripType === 'return' && state.cpLegStep !== 'inbound') {
          state.cpOutboundSelection = {
            fn,
            times,
            fullBase,
            discBase,
            taxes,
            totalMyr: discBase + taxes,
            dateLabel: formatOffsetShort(state.cpDepartOffset),
          };
          state.cpLegStep = 'inbound';
          openCompanionSearchResults();
          return;
        }

        const outSel = state.companionTripType === 'return' ? state.cpOutboundSelection : null;
        const combinedFullBase = outSel ? outSel.fullBase + fullBase : fullBase;
        const combinedDiscBase = outSel ? outSel.discBase + discBase : discBase;
        const combinedTaxes = outSel ? outSel.taxes + taxes : taxes;
        const flightSub = outSel
          ? `Out: ${outSel.fn} (${outSel.dateLabel}) · Ret: ${fn} (${formatOffsetShort(state.cpReturnOffset)})`
          : `${fn} (${times}) · ${formatOffsetWithWeekday(state.cpDepartOffset)} · One-way`;

        if (state.cpDisplayCurrency === 'pts') {
          state.checkoutPtsMode = '100';
        }

        openFlightCheckoutSheet({
          kind: 'companion-flight',
          paymentPolicy: 'any',
          productLabel: usePassActive ? 'Companion Pass · 50% off base' : 'Flight Booking · 2 pax',
          title: outSel
            ? `${leg.origin} ⇄ ${leg.destination} (${leg.destCode})`
            : `${leg.origin} → ${leg.destination} (${leg.destCode})`,
          sub: flightSub,
          paxLabel: '2 Passengers',
          departDateLabel: formatOffsetShort(state.cpDepartOffset),
          cashPriceMyr: combinedDiscBase,
          full2PaxBaseMyr: combinedFullBase,
          savingsMyr: Math.max(0, combinedFullBase - combinedDiscBase),
          taxesMyr: combinedTaxes,
          photoUrl: getDestPhoto(leg.destination, leg.country),
          backAction: 'cp-results',
          usesCompanionPass: usePassActive,
        });
        return;
      }

      // Companion Pass Currency vs Points Price Unit Toggle on Search Results
      const cpPriceUnitBtn = e.target.closest('[data-cp-price-unit]');
      if (cpPriceUnitBtn) {
        state.cpDisplayCurrency = cpPriceUnitBtn.dataset.cpPriceUnit === 'pts' ? 'pts' : 'myr';
        openCompanionSearchResults();
        return;
      }

      // Companion Pass Trip Type Toggle
      const cpTrip = e.target.closest('[data-cp-trip]');
      if (cpTrip) {
        state.companionTripType = cpTrip.dataset.cpTrip;
        openCompanionPassDetail();
        return;
      }

      // Fixed Points Search Controls (60+ Days Date Chips · Pax Stepper · Search Trigger · Results)
      const fxPickOff = e.target.closest('[data-fixed-pick-offset]');
      if (fxPickOff) {
        state.fixedDepartOffset = Math.max(60, Number(fxPickOff.dataset.fixedPickOffset || 64));
        openFixedMapDetail();
        return;
      }
      const fxResOff = e.target.closest('[data-fixed-results-offset]');
      if (fxResOff) {
        state.fixedDepartOffset = Math.max(60, Number(fxResOff.dataset.fixedResultsOffset || 64));
        openFixedSearchResults();
        return;
      }
      const fxPaxBtn = e.target.closest('[data-fixed-pax]');
      if (fxPaxBtn) {
        const delta = Number(fxPaxBtn.dataset.fixedPax || 0);
        state.fixedPax = Math.max(1, Math.min(4, (state.fixedPax || 1) + delta));
        openFixedMapDetail();
        return;
      }
      if (e.target.closest('[data-run-fixed-search]')) {
        openFixedSearchResults();
        return;
      }

      // Fixed Points View Mode (Catalogue vs Map)
      const fixedMode = e.target.closest('[data-fixed-mode]');
      if (fixedMode) {
        state.fixedViewMode = fixedMode.dataset.fixedMode;
        openFixedMapDetail();
        return;
      }

      // Fixed Points Tier Filter
      const fixedTier = e.target.closest('[data-fixed-tier]');
      if (fixedTier) {
        state.fixedTierFilter = fixedTier.dataset.fixedTier;
        openFixedMapDetail();
        return;
      }

      // Tapping a Route in Fixed Points Table or Map -> Runs 60+d Search Results
      const bookFixed = e.target.closest('[data-book-fixed]');
      if (bookFixed) {
        state.fixedDest = bookFixed.dataset.bookFixed;
        openFixedSearchResults();
        return;
      }

      // Select Available Fixed Points Flight -> Proceed to Points / Top-up Payment
      const detailOpenGuestsBtn = e.target.closest('[data-open-guests-sheet]');
      if (detailOpenGuestsBtn) {
        openMoveGuestsSheet(detailOpenGuestsBtn.dataset.openGuestsSheet || 'flights');
        return;
      }

      const selFixedFlight = e.target.closest('[data-select-fixed-flight]');
      if (selFixedFlight) {
        const routes = getFixedRoutesForHub(state.selectedHub);
        const item = routes.find((r) => r.destination === state.fixedDest) || routes[0];
        if (!item) return;
        const d = window.AIRASIA_REWARDS_DATA || {};
        const originAp = (d.airports && d.airports[state.selectedHub]) || { country: 'Malaysia' };
        const taxesPerPax = item.country === originAp.country ? 45 : item.points > 5800 ? 145 : 115;
        const paxCount = Math.max(1, Math.min(9, Number(state.fixedPax || 1)));
        const fn = selFixedFlight.dataset.fixedFn || 'AK 376';
        const times = selFixedFlight.dataset.fixedTimes || '07:20–10:15';
        state.checkoutPtsMode = '100';
        openFlightCheckoutSheet({
          kind: 'fixed-flight',
          paymentPolicy: 'points_or_topup',
          productLabel: 'Fixed Points · 60+ Days Out',
          title: `${item.origin} → ${item.destination} (${item.destCode})`,
          sub: `${fn} (${times}) · ${formatOffsetWithWeekday(state.fixedDepartOffset)}`,
          paxLabel: `${paxCount} ${paxCount === 1 ? 'Guest' : 'Guests'} · One-way`,
          requiredPts: item.points * paxCount,
          taxesMyr: taxesPerPax * paxCount,
          backAction: 'fixed-results',
          usesCompanionPass: false,
        });
        return;
      }

      // Final Call Search Controls & Urgency Filter (1–15 Days)
      const fcPickOff = e.target.closest('[data-fc-pick-offset]');
      if (fcPickOff) {
        state.fcDepartOffset = Math.max(1, Math.min(15, Number(fcPickOff.dataset.fcPickOffset || 1)));
        openFinalCallDetail();
        return;
      }
      const fcResOff = e.target.closest('[data-fc-results-offset]');
      if (fcResOff) {
        state.fcDepartOffset = Math.max(1, Math.min(15, Number(fcResOff.dataset.fcResultsOffset || 1)));
        openFinalCallSearchResults();
        return;
      }
      if (e.target.closest('[data-run-fc-search]')) {
        openFinalCallSearchResults();
        return;
      }
      const fcFilter = e.target.closest('[data-fc-filter]');
      if (fcFilter) {
        state.finalCallFilter = fcFilter.dataset.fcFilter;
        openFinalCallDetail();
        return;
      }

      // Tapping a Final Call Route Card -> Opens Final Call Schedule Results
      const bookFc = e.target.closest('[data-book-finalcall]');
      if (bookFc) {
        state.fcRouteId = bookFc.dataset.bookFinalcall;
        openFinalCallSearchResults();
        return;
      }

      // Select Final Call Flight -> Proceed to Checkout
      const selFcFlight = e.target.closest('[data-select-fc-flight]');
      if (selFcFlight) {
        const item = FINAL_CALL_CATALOGUE.find((f) => f.id === state.fcRouteId) || FINAL_CALL_CATALOGUE[0];
        if (!item) return;
        const fcPax = Math.max(1, Math.min(4, Number(state.fcPax || 1)));
        const fn = selFcFlight.dataset.fcFn || 'AK 376';
        const times = selFcFlight.dataset.fcTimes || '07:20–10:15';
        state.checkoutPtsMode = '100';
        openFlightCheckoutSheet({
          kind: 'finalcall-flight',
          paymentPolicy: 'points_or_topup',
          productLabel: `Final Call · ${item.seatsLeft} seats left`,
          title: `${item.origin} → ${item.dest} (${item.code})`,
          sub: `${fn} (${times}) · ${formatOffsetWithWeekday(state.fcDepartOffset)}`,
          paxLabel: `${fcPax} ${fcPax === 1 ? 'Guest' : 'Guests'} · One-way`,
          requiredPts: item.pts * fcPax,
          taxesMyr: item.taxesMyr * fcPax,
          backAction: 'fc-results',
          usesCompanionPass: false,
        });
        return;
      }

      // Points Allocation Switch (0% · 25% · 50% · 75% · 100% · Choose) inside Flight Checkout
      const allocBtn = e.target.closest('[data-pts-alloc]');
      if (allocBtn && state._lastCheckoutOpts) {
        if (allocBtn.disabled) return;
        const nextMode = allocBtn.dataset.ptsAlloc || '0';
        state.checkoutPtsMode = nextMode;
        if (nextMode !== 'custom') {
          state.checkoutCustomPts = null;
        }
        state.checkoutPtsInputRaw = null;
        openFlightCheckoutSheet(state._lastCheckoutOpts, true);
        return;
      }

      // Switch Credit Card Partner Country inside Card Detail
      const switchCard = e.target.closest('[data-switch-card]');
      if (switchCard) {
        state.cardPartnerKey = switchCard.dataset.switchCard;
        renderCardsSection();
        openCreditCardPartnerDetail(switchCard.dataset.switchCard);
        return;
      }

      // Tap a Destination Card inside Card Detail -> Open Fixed Points 60+d Search Results
      const aacDest = e.target.closest('[data-aac-dest-redeem]');
      if (aacDest) {
        const c = CREDIT_CARD_PARTNERS[aacDest.dataset.aacCard || state.cardPartnerKey] || CREDIT_CARD_PARTNERS.bbl;
        const d = c.destValueCards.find((item) => item.city === aacDest.dataset.aacDestRedeem);
        if (d) {
          state.fixedDest = d.city;
          openFixedSearchResults();
        }
        return;
      }

      const moveSheetGo = e.target.closest('[data-move-sheet-go]');
      if (moveSheetGo) {
        const destKey = moveSheetGo.dataset.moveSheetGo;
        closeDetail();
        applyDeviceMode('mobile');
        if (els.scrollRoot) els.scrollRoot.scrollTop = 0;
        if (destKey === 'companion') openCompanionPassDetail();
        else if (destKey === 'fixed') openFixedMapDetail();
        else if (destKey === 'vouchers') openVoucherQrDetail();
        else if (destKey === 'xchange') openExchangeDetail();
        return;
      }

      // Reorganized MOVE Ecosystem Directory & Intermediary Pages Handlers
      if (e.target.closest('[data-open-move-all-more]')) {
        openMoveMoreSheet();
        return;
      }

      const moveSvcBtn = e.target.closest('[data-open-move-service]');
      if (moveSvcBtn) {
        routeToMoveService(moveSvcBtn.dataset.openMoveService);
        return;
      }

      const expTabBtn = e.target.closest('[data-move-exp-tab]');
      if (expTabBtn) {
        openMoveExperiencesHub(expTabBtn.dataset.moveExpTab);
        return;
      }

      const openTixBtn = e.target.closest('[data-open-movetix-event]');
      if (openTixBtn) {
        openMoveTixEventDetail(openTixBtn.dataset.openMovetixEvent);
        return;
      }

      const mtixCtyBtn = e.target.closest('[data-mtix-country]');
      if (mtixCtyBtn) {
        state.movetixCountry = mtixCtyBtn.dataset.mtixCountry;
        openMoveExperiencesHub('movetix');
        return;
      }

      const mtixUnitBtn = e.target.closest('[data-mtix-unit]');
      if (mtixUnitBtn) {
        state.movetixUnit = mtixUnitBtn.dataset.mtixUnit === 'pts' ? 'pts' : 'cash';
        openMoveExperiencesHub('movetix');
        return;
      }

      const mtixCatBtn = e.target.closest('[data-mtix-cat]');
      if (mtixCatBtn) {
        state.movetixCat = mtixCatBtn.dataset.mtixCat;
        openMoveExperiencesHub('movetix');
        return;
      }

      const mtixPkgBtn = e.target.closest('[data-mtix-pkg]');
      if (mtixPkgBtn) {
        state.movetixPkgMode = mtixPkgBtn.dataset.mtixPkg === 'ticket' ? 'ticket' : 'bundle';
        openMoveTixEventDetail(state.movetixSelectedId);
        return;
      }

      if (e.target.closest('[data-book-movetix-now]')) {
        const ev = MOVE_TIX_EVENTS.find((x) => x.id === state.movetixSelectedId) || MOVE_TIX_EVENTS[0];
        const isBundle = ev.hasBundle && state.movetixPkgMode === 'bundle';
        const priceMyr = isBundle ? ev.bundleMyr : ev.ticketMyr;
        state.checkoutPtsMode = '0';
        openFlightCheckoutSheet({
          kind: 'shopping',
          paymentPolicy: 'any',
          productLabel: isBundle ? 'MOVETIX · Event + Flight' : 'MOVETIX · Live Event',
          title: ev.shortTitle,
          sub: isBundle
            ? `${ev.dates} · ${ev.city} · Event Pass + Return AirAsia Flights`
            : `${ev.dates} · ${ev.city} · General Admission QR Pass`,
          paxLabel: '1 Guest · Instant QR Pass',
          cashPriceMyr: priceMyr,
          taxesMyr: 0,
          backAction: 'move-tix-detail',
          usesCompanionPass: false,
        });
        return;
      }

      const bookAttrBtn = e.target.closest('[data-book-move-attraction]');
      if (bookAttrBtn) {
        const attr = MOVE_ATTRACTIONS_CATALOGUE.find((a) => a.id === bookAttrBtn.dataset.bookMoveAttraction);
        if (attr) {
          state.checkoutPtsMode = '0';
          openFlightCheckoutSheet({
            kind: 'shopping',
            paymentPolicy: 'any',
            productLabel: 'MOVE Attractions',
            title: attr.title,
            sub: `${attr.city}, ${attr.country} · ${attr.sub}`,
            paxLabel: '1 Adult · Instant QR Entry',
            cashPriceMyr: attr.priceMyr,
            taxesMyr: 0,
            backAction: 'move-exp-hub',
            usesCompanionPass: false,
          });
        }
        return;
      }

      const addonTabBtn = e.target.closest('[data-move-addon-tab]');
      if (addonTabBtn) {
        openMoveTripAddonsHub(addonTabBtn.dataset.moveAddonTab);
        return;
      }

      const bookAddonBtn = e.target.closest('[data-book-move-addon]');
      if (bookAddonBtn) {
        const [catKey, itemId] = (bookAddonBtn.dataset.bookMoveAddon || '').split(':');
        const list = MOVE_ADDONS_CATALOGUE[catKey] || [];
        const item = list.find((x) => x.id === itemId);
        if (item) {
          state.checkoutPtsMode = '0';
          openFlightCheckoutSheet({
            kind: 'shopping',
            paymentPolicy: 'any',
            productLabel:
              catKey === 'dutyfree'
                ? 'MOVE Travel Duty-Free'
                : catKey === 'insurance'
                ? 'Tune Protect Insurance'
                : 'MOVE 5G Travel eSIM',
            title: item.title,
            sub: item.sub,
            paxLabel: 'Instant digital fulfilment',
            cashPriceMyr: item.priceMyr,
            taxesMyr: 0,
            backAction: 'move-addons-hub',
            usesCompanionPass: false,
          });
        }
        return;
      }

      const passTabBtn = e.target.closest('[data-move-pass-tab]');
      if (passTabBtn) {
        openMovePassesLifestyleHub(passTabBtn.dataset.movePassTab);
        return;
      }

      const giftThemeBtn = e.target.closest('[data-move-gift-theme]');
      if (giftThemeBtn) {
        state.moveGiftTheme = giftThemeBtn.dataset.moveGiftTheme;
        openMovePassesLifestyleHub('gifts');
        return;
      }

      const giftAmtBtn = e.target.closest('[data-move-gift-amt]');
      if (giftAmtBtn) {
        state.moveGiftAmountMyr = Number(giftAmtBtn.dataset.moveGiftAmt) || 100;
        openMovePassesLifestyleHub('gifts');
        return;
      }

      if (e.target.closest('[data-book-move-gift]')) {
        const themeObj = MOVE_GIFT_THEMES.find((t) => t.key === state.moveGiftTheme) || MOVE_GIFT_THEMES[0];
        state.checkoutPtsMode = '0';
        openFlightCheckoutSheet({
          kind: 'shopping',
          paymentPolicy: 'any',
          productLabel: 'MOVE Digital Gift Card',
          title: `RM ${fmt(state.moveGiftAmountMyr)} ${themeObj.label} e-Gift Card`,
          sub: 'Valid across Flights, Hotels, SNAP & MOVETIX · Instant email/link delivery',
          paxLabel: 'Digital gift voucher',
          cashPriceMyr: state.moveGiftAmountMyr,
          taxesMyr: 0,
          backAction: 'move-passes-hub',
          usesCompanionPass: false,
        });
        return;
      }

      const bookPassBtn = e.target.closest('[data-book-move-pass]');
      if (bookPassBtn) {
        const [pTab, pId] = (bookPassBtn.dataset.bookMovePass || '').split(':');
        const list = pTab === 'asean' ? MOVE_PASSES_CATALOGUE.asean : MOVE_PASSES_CATALOGUE.ikhlas;
        const pkg = list.find((x) => x.id === pId);
        if (pkg) {
          state.checkoutPtsMode = '0';
          openFlightCheckoutSheet({
            kind: 'shopping',
            paymentPolicy: 'any',
            productLabel: pTab === 'asean' ? 'ASEAN Explorer Pass' : 'Ikhlas Muslim Travel',
            title: pkg.title,
            sub: pkg.sub,
            paxLabel: pTab === 'asean' ? '1 Passholder' : '1 Traveller',
            cashPriceMyr: pkg.priceMyr,
            taxesMyr: 0,
            backAction: 'move-passes-hub',
            usesCompanionPass: false,
          });
        }
        return;
      }

      const moveResOff = e.target.closest('[data-move-res-offset]');
      if (moveResOff) {
        const nextOff = Math.max(1, Number(moveResOff.dataset.moveResOffset || 7));
        const prevSpan = Math.max(0, state.moveReturnOffset - state.moveDateOffset);
        state.moveDateOffset = nextOff;
        if (state.moveTripType === 'return' && state.moveReturnOffset < nextOff) {
          state.moveReturnOffset = nextOff + Math.max(2, prevSpan);
        }
        openMoveFlightResults();
        return;
      }

      const openCalFromOverlay = e.target.closest('[data-open-move-cal]');
      if (openCalFromOverlay) {
        openMoveCalendar(openCalFromOverlay.dataset.openMoveCal);
        return;
      }

      const toggleFlightWatchBtn = e.target.closest('[data-toggle-flight-watch]');
      if (toggleFlightWatchBtn) {
        const code = toggleFlightWatchBtn.dataset.toggleFlightWatch;
        const exists = (state.moveWatchedRoutes || []).some((w) => w.code === code);
        if (exists) {
          state.moveWatchedRoutes = (state.moveWatchedRoutes || []).filter((w) => w.code !== code);
        } else {
          const d = MOVE_DESTS.find((x) => x.code === code);
          if (d) {
            const origin = getMoveOriginObj();
            const curList = (state.moveWatchedRoutes || []).filter(
              (w) => w && w.code !== origin.code && w.code !== code
            );
            const nextList = curList.length >= 3 ? curList.slice(0, 2) : curList;
            nextList.unshift({
              code: d.code,
              targetMyr: Math.max(49, d.baseFareMyr - 15),
              prevMyr: Math.round(d.baseFareMyr * 1.22),
            });
            state.moveWatchedRoutes = nextList;
          }
        }
        renderMoveDrops();
        openMoveFlightResults();
        return;
      }

      if (e.target.closest('[data-move-edit-search]')) {
        closeDetail();
        return;
      }

      // Hotel Search Results & Property Detail Top Navigation & Card Interactions
      if (e.target.closest('[data-open-hotel-dest-sheet]')) {
        openMoveDestPickerSheet('hotel-city');
        return;
      }

      const mhrPresetBtn = e.target.closest('[data-mhr-preset]');
      if (mhrPresetBtn) {
        const [pCity, pArea, pPin] = (mhrPresetBtn.dataset.mhrPreset || '').split('|');
        state.hotelCityKey = pCity || 'Kuala Lumpur';
        state.hotelFilters.neighbourhood = pArea || '';
        state.hotelFilters.landmark = '';
        state.hotelPinnedPropertyId = pPin || '';
        state.hotelSearchQuery = '';
        renderMoveSearchCard();
        openMoveHotelResults();
        return;
      }

      const mhrSetSortBtn = e.target.closest('[data-mhr-set-sort]');
      if (mhrSetSortBtn) {
        state.hotelSortMode = mhrSetSortBtn.dataset.mhrSetSort || 'recommended';
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      if (e.target.closest('[data-toggle-avail-hotels]')) {
        state.hotelAvailableOnly = !state.hotelAvailableOnly;
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      if (e.target.closest('[data-mhr-clear-pin]')) {
        state.hotelPinnedPropertyId = '';
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      const mhrCityBtn = e.target.closest('[data-mhr-switch-city]');
      if (mhrCityBtn) {
        state.hotelCityKey = mhrCityBtn.dataset.mhrSwitchCity;
        state.hotelFilters.neighbourhood = '';
        state.hotelFilters.landmark = '';
        state.hotelPinnedPropertyId = '';
        renderMoveSearchCard();
        openMoveHotelResults();
        return;
      }

      if (e.target.closest('[data-open-hotel-currency]')) {
        openMoveCurrencySheet();
        return;
      }

      if (e.target.closest('[data-open-hotel-filters]')) {
        openMoveHotelFilterSheet();
        return;
      }

      if (e.target.closest('[data-open-hotel-sort]')) {
        openMoveHotelSortSheet();
        return;
      }

      if (e.target.closest('[data-open-hotel-map-preview]')) {
        if (state.currentDetailView === 'move-hotel-detail') {
          state.hotelMapOpenedFrom = 'results';
          openMoveHotelMapSearch(state.hotelActiveId);
        } else {
          state.hotelMapOpenedFrom = 'results';
          openMoveHotelMapSearch();
        }
        return;
      }

      // Interactive Hotel Map Search Controls (In-Place Zero-Clunk Updates)
      if (e.target.closest('[data-hmap-to-list]')) {
        openMoveHotelResults();
        return;
      }

      const hmapUnitBtn = e.target.closest('[data-hmap-unit]');
      if (hmapUnitBtn) {
        state.hotelPriceUnit = hmapUnitBtn.dataset.hmapUnit === 'pts' ? 'pts' : 'cash';
        refreshHotelMapMarkersAndUi(false);
        return;
      }

      const hmapScopeBtn = e.target.closest('[data-hmap-scope]');
      if (hmapScopeBtn) {
        state.hotelMapScope = 'sea';
        state.hotelMapBounds = null;
        state.hotelMapMovedPending = false;
        refreshHotelMapMarkersAndUi('sea');
        return;
      }

      const hmapCityBtn = e.target.closest('[data-hmap-city]');
      if (hmapCityBtn) {
        state.hotelCityKey = hmapCityBtn.dataset.hmapCity || 'Kuala Lumpur';
        state.hotelMapScope = 'city';
        state.hotelFilters.neighbourhood = '';
        state.hotelFilters.landmark = '';
        state.hotelPinnedPropertyId = '';
        state.hotelMapBounds = null;
        state.hotelMapMovedPending = false;
        renderMoveSearchCard();
        refreshHotelMapMarkersAndUi('city');
        return;
      }

      const hmapAreaBtn = e.target.closest('[data-hmap-area]');
      if (hmapAreaBtn) {
        const area = hmapAreaBtn.dataset.hmapArea || '';
        state.hotelFilters.neighbourhood = state.hotelFilters.neighbourhood === area ? '' : area;
        state.hotelFilters.landmark = '';
        state.hotelMapBounds = null;
        state.hotelMapMovedPending = false;
        refreshHotelMapMarkersAndUi('city');
        return;
      }

      const hmapMaxPriceBtn = e.target.closest('[data-hmap-maxprice]');
      if (hmapMaxPriceBtn) {
        const cap = Number(hmapMaxPriceBtn.dataset.hmapMaxprice || 0);
        state.hotelFilters.maxPriceMyr = state.hotelFilters.maxPriceMyr === cap ? 0 : cap;
        refreshHotelMapMarkersAndUi(false);
        return;
      }

      const hmapQuickBtn = e.target.closest('[data-hmap-quick]');
      if (hmapQuickBtn) {
        const qk = hmapQuickBtn.dataset.hmapQuick;
        const f = state.hotelFilters;
        if (qk === 'stars45') {
          const is45 = f.stars.length === 2 && f.stars.includes(4) && f.stars.includes(5);
          f.stars = is45 ? [] : [5, 4];
        } else if (qk === 'rating47') {
          f.minRating = f.minRating >= 4.7 ? 0 : 4.7;
        } else if (qk === 'earnsPoints') {
          f.earnsPointsOnly = !f.earnsPointsOnly;
        } else if (qk === 'freeBreakfast') {
          f.freeBreakfast = !f.freeBreakfast;
        } else if (qk === 'freeCancel') {
          f.freeCancel = !f.freeCancel;
        }
        refreshHotelMapMarkersAndUi(false);
        return;
      }

      if (e.target.closest('[data-hmap-reset]')) {
        state.hotelFilters = resetHotelFiltersObj();
        state.hotelSearchQuery = '';
        state.hotelPinnedPropertyId = '';
        state.hotelMapBounds = null;
        state.hotelMapMovedPending = false;
        refreshHotelMapMarkersAndUi(state.hotelMapScope === 'sea' ? 'sea' : 'city');
        return;
      }

      if (e.target.closest('[data-hmap-apply-bounds]') && mobileLeafletMap) {
        const b = mobileLeafletMap.getBounds();
        state.hotelMapBounds = {
          south: b.getSouth(),
          west: b.getWest(),
          north: b.getNorth(),
          east: b.getEast(),
        };
        state.hotelMapMovedPending = false;
        refreshHotelMapMarkersAndUi(false);
        return;
      }

      if (e.target.closest('[data-hmap-clear-bounds]')) {
        state.hotelMapBounds = null;
        state.hotelMapMovedPending = false;
        refreshHotelMapMarkersAndUi('city');
        return;
      }

      const hmapZoomBtn = e.target.closest('[data-hmap-zoom]');
      if (hmapZoomBtn && mobileLeafletMap) {
        const dir = Number(hmapZoomBtn.dataset.hmapZoom || 1);
        if (dir > 0) mobileLeafletMap.zoomIn();
        else mobileLeafletMap.zoomOut();
        return;
      }

      if (e.target.closest('[data-hmap-recenter]')) {
        state.hotelMapBounds = null;
        state.hotelMapMovedPending = false;
        refreshHotelMapMarkersAndUi(state.hotelMapScope === 'sea' ? 'sea' : 'city');
        return;
      }

      if (e.target.closest('[data-hmap-toggle-pois]')) {
        state.hotelMapShowPois = !state.hotelMapShowPois;
        const tBtn = els.detailOverlay.querySelector('[data-hmap-toggle-pois]');
        if (tBtn) tBtn.classList.toggle('is-on', state.hotelMapShowPois);
        refreshHotelMapMarkersAndUi(false);
        return;
      }

      const hmapStepBtn = e.target.closest('[data-hmap-step]');
      if (hmapStepBtn) {
        const list = getHotelMapFilteredList();
        if (list.length > 0) {
          const delta = Number(hmapStepBtn.dataset.hmapStep || 1);
          const curIdx = Math.max(0, list.findIndex((x) => x.id === state.hotelMapSelectedId));
          const nextIdx = (curIdx + delta + list.length) % list.length;
          selectHotelOnMap(list[nextIdx].id, true);
        }
        return;
      }

      const hmapFocusCard = e.target.closest('[data-hmap-focus-id]');
      if (hmapFocusCard && !e.target.closest('[data-open-mhr-detail]')) {
        selectHotelOnMap(hmapFocusCard.dataset.hmapFocusId, true);
        return;
      }

      if (e.target.closest('[data-mhr-clear-query]')) {
        state.hotelSearchQuery = '';
        openMoveHotelResults();
        return;
      }

      const mhrUnit = e.target.closest('[data-mhr-unit]');
      if (mhrUnit) {
        state.hotelPriceUnit = mhrUnit.dataset.mhrUnit === 'pts' ? 'pts' : 'cash';
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      if (e.target.closest('[data-mhr-cycle-sort]')) {
        const order = ['recommended', 'price_asc', 'rating_desc', 'stars_desc'];
        const curIdx = order.indexOf(state.hotelSortMode);
        state.hotelSortMode = order[(curIdx + 1) % order.length];
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      const mhrQuick = e.target.closest('[data-mhr-quick]');
      if (mhrQuick) {
        const qk = mhrQuick.dataset.mhrQuick;
        const f = state.hotelFilters;
        if (qk === 'freeCancel') f.freeCancel = !f.freeCancel;
        else if (qk === 'freeBreakfast') f.freeBreakfast = !f.freeBreakfast;
        else if (qk === 'earnsPoints') f.earnsPointsOnly = !f.earnsPointsOnly;
        else if (qk === 'payAtHotel') f.payAtHotel = !f.payAtHotel;
        else if (qk === 'promosOnly') f.promosOnly = !f.promosOnly;
        else if (qk === 'rating45') f.minRating = f.minRating >= 4.5 ? 0 : 4.5;
        else if (qk === 'stars45') {
          const is45 = f.stars.length === 2 && f.stars.includes(4) && f.stars.includes(5);
          f.stars = is45 ? [] : [5, 4];
        } else if (qk === 'pool') {
          const idx = f.amenities.indexOf('pool');
          if (idx >= 0) f.amenities.splice(idx, 1);
          else f.amenities.push('pool');
        }
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveHotelResults();
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      if (e.target.closest('[data-mhr-reset-all]')) {
        state.hotelFilters = resetHotelFiltersObj();
        state.hotelSearchQuery = '';
        state.hotelPinnedPropertyId = '';
        openMoveHotelResults();
        return;
      }

      if (e.target.closest('[data-mhr-clear-area]')) {
        state.hotelFilters.neighbourhood = '';
        state.hotelFilters.landmark = '';
        openMoveHotelResults();
        return;
      }

      const openMhrDetail = e.target.closest('[data-open-mhr-detail]');
      if (openMhrDetail) {
        const hid = openMhrDetail.dataset.openMhrDetail;
        const hObj = MOVE_HOTEL_CATALOGUE.find((x) => x.id === hid);
        if (hObj && !hObj.soldOut) {
          openMoveHotelDetail(hObj.id);
        }
        return;
      }

      // Hotel Property Detail & Room Selection Handlers
      const photoStepBtn = e.target.closest('[data-mhd-photo-step]');
      if (photoStepBtn) {
        state.hotelPhotoIdx = (state.hotelPhotoIdx || 0) + Number(photoStepBtn.dataset.mhdPhotoStep || 1);
        openMoveHotelDetail(state.hotelActiveId, true);
        return;
      }

      if (e.target.closest('[data-mhd-toggle-amenities]')) {
        state.hotelShowAllAmenities = !state.hotelShowAllAmenities;
        openMoveHotelDetail(state.hotelActiveId, true);
        return;
      }

      const roomFilterBtn = e.target.closest('[data-mhd-room-filter]');
      if (roomFilterBtn) {
        state.hotelRoomFilter = roomFilterBtn.dataset.mhdRoomFilter || 'all';
        openMoveHotelDetail(state.hotelActiveId, true);
        return;
      }

      if (e.target.closest('[data-mhd-toggle-specs]')) {
        state.hotelShowAllRoomSpecs = !state.hotelShowAllRoomSpecs;
        openMoveHotelDetail(state.hotelActiveId, true);
        return;
      }

      const toggleInfoBtn = e.target.closest('[data-mhd-toggle-info]');
      if (toggleInfoBtn) {
        const k = toggleInfoBtn.dataset.mhdToggleInfo;
        state.hotelExpandedInfo = state.hotelExpandedInfo === k ? '' : k;
        openMoveHotelDetail(state.hotelActiveId, true);
        return;
      }

      if (e.target.closest('[data-mhd-jump-rooms]')) {
        const roomsEl = document.getElementById('mhdRoomsSection');
        if (roomsEl && els.detailScroll) {
          els.detailScroll.scrollTo({
            top: Math.max(0, roomsEl.offsetTop - 12),
            behavior: 'smooth',
          });
        }
        return;
      }

      const bookRateBtn = e.target.closest('[data-book-mhd-rate]');
      if (bookRateBtn) {
        const [hid, roomId, rateId] = (bookRateBtn.dataset.bookMhdRate || '').split('|');
        startHotelBookingFromRate(hid, roomId, rateId);
        return;
      }

      // Dedicated Hotel Trip Details & Checkout Interactions
      const htdEditGuestBtn = e.target.closest('[data-htd-edit-guest]');
      if (htdEditGuestBtn) {
        openHotelGuestEditSheet(htdEditGuestBtn.dataset.htdEditGuest);
        return;
      }

      if (e.target.closest('[data-htd-saved-guests]')) {
        openHotelSavedGuestsSheet();
        return;
      }

      if (e.target.closest('[data-htd-edit-contact]')) {
        openHotelContactSheet();
        return;
      }

      if (e.target.closest('[data-htd-open-reqs]')) {
        state.hotelSpecialRequestsOpen = true;
        openMoveHotelTripDetails(true);
        return;
      }

      const reqChipBtn = e.target.closest('[data-htd-req-chip]');
      if (reqChipBtn) {
        const val = reqChipBtn.dataset.htdReqChip;
        const idx = state.hotelSpecialRequests.indexOf(val);
        if (idx >= 0) state.hotelSpecialRequests.splice(idx, 1);
        else state.hotelSpecialRequests.push(val);
        openMoveHotelTripDetails(true);
        return;
      }

      if (e.target.closest('[data-htd-continue]')) {
        openMoveHotelCheckout(false);
        return;
      }

      if (e.target.closest('[data-hck-toggle-stay]')) {
        state.hotelStaySummaryOpen = !state.hotelStaySummaryOpen;
        openMoveHotelCheckout(true);
        return;
      }

      if (e.target.closest('[data-hck-open-vouchers]')) {
        openHotelVoucherSheet();
        return;
      }

      if (e.target.closest('[data-hck-clear-voucher]')) {
        state.hotelAppliedVoucherCode = '';
        state.hotelVoucherDraftCode = '';
        openMoveHotelCheckout(true);
        return;
      }

      const hckAllocBtn = e.target.closest('[data-hck-alloc]');
      if (hckAllocBtn) {
        if (hckAllocBtn.disabled) return;
        const nextMode = hckAllocBtn.dataset.hckAlloc || '0';
        state.hotelPtsAllocMode = nextMode;
        if (nextMode !== 'custom') {
          state.hotelCustomPts = null;
        }
        state.hotelPtsInputRaw = null;
        state.hotelUsePoints = nextMode !== '0';
        openMoveHotelCheckout(true);
        return;
      }

      const hckPayMethodBtn = e.target.closest('[data-hck-pay-method]');
      if (hckPayMethodBtn) {
        state.hotelPayMethod = hckPayMethodBtn.dataset.hckPayMethod === 'fpx' ? 'fpx' : 'card';
        openMoveHotelCheckout(true);
        return;
      }

      if (e.target.closest('[data-hck-confirm-pay]')) {
        confirmMoveHotelBooking();
        return;
      }

      if (e.target.closest('[data-hck-done-stays]')) {
        openMoveHotelResults();
        return;
      }

      const moveUnitBtn = e.target.closest('[data-move-price-unit]');
      if (moveUnitBtn) {
        state.moveDisplayUnit = moveUnitBtn.dataset.movePriceUnit === 'pts' ? 'pts' : 'myr';
        openMoveFlightResults();
        return;
      }

      const moveSortBtn = e.target.closest('[data-move-sort]');
      if (moveSortBtn) {
        state.moveSortMode = moveSortBtn.dataset.moveSort || 'cheapest';
        openMoveFlightResults();
        return;
      }

      const openBundlesBtn = e.target.closest('[data-move-open-bundles]');
      if (openBundlesBtn) {
        if (typeof openBundlesBtn.dataset.moveFlightIdx !== 'undefined') {
          state.moveExpandedFlightIdx = Number(openBundlesBtn.dataset.moveFlightIdx);
        }
        openMoveBundleSheet(openBundlesBtn.dataset.moveOpenBundles || 'value');
        return;
      }

      const expandCardEl = e.target.closest('[data-move-expand-card]');
      if (expandCardEl && !e.target.closest('button')) {
        const pickedIdx = Number(expandCardEl.dataset.moveExpandCard || 0);
        if (state.moveExpandedFlightIdx !== pickedIdx) {
          const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
          state.moveExpandedFlightIdx = pickedIdx;
          openMoveFlightResults();
          if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        }
        return;
      }

      const moveBundleTab = e.target.closest('[data-move-bundle-tab]');
      if (moveBundleTab) {
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        openMoveBundleSheet(moveBundleTab.dataset.moveBundleTab);
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      if (e.target.closest('[data-toggle-bundle-compare]')) {
        const prevScroll = els.detailScroll ? els.detailScroll.scrollTop : 0;
        state.moveBundleCompareOpen = !state.moveBundleCompareOpen;
        openMoveBundleSheet(state.moveActiveBundleKey);
        if (els.detailScroll) els.detailScroll.scrollTop = prevScroll;
        return;
      }

      const confirmMoveBundle = e.target.closest('[data-confirm-move-bundle]');
      if (confirmMoveBundle) {
        const bKey = confirmMoveBundle.dataset.confirmMoveBundle || state.moveActiveBundleKey || 'value';
        const bundleObj = MOVE_BUNDLES_DATA[bKey] || MOVE_BUNDLES_DATA.value;
        const origin = getMoveOriginObj();
        const dest = getMoveDestObj() || MOVE_DESTS[0];
        const fl = state.moveSelectedFlight || buildMoveFlightList(origin, dest, state.moveDateOffset)[0];
        const totalBase = Number(confirmMoveBundle.dataset.moveTotalBase || dest.baseFareMyr);
        const totalTaxes = Number(confirmMoveBundle.dataset.moveTotalTaxes || dest.taxesMyr);
        const isRound = state.moveTripType === 'return';

        state.checkoutPtsMode = state.moveDisplayUnit === 'pts' ? '100' : '0';
        openFlightCheckoutSheet({
          kind: 'move-flight',
          paymentPolicy: 'any',
          productLabel: `MOVE Flight · ${bundleObj.name}`,
          title: `${origin.city} ${isRound ? '⇄' : '→'} ${dest.city} (${dest.code})`,
          sub: `${fl.fn} (${fl.dep}–${fl.arr}) · ${formatOffsetWithWeekday(state.moveDateOffset)} · ${bundleObj.name}`,
          paxLabel: `${formatMoveGuestsSummary('flights')}${isRound ? ' · Round trip' : ' · One-way'}`,
          cashPriceMyr: totalBase,
          taxesMyr: totalTaxes,
          photoUrl: getDestPhoto(dest.city, dest.country),
          backAction: 'move-bundle',
          usesCompanionPass: false,
        });
        return;
      }

      // Unified Checkout Payment Confirmation (Flights · Companion Pass · Red+ · Gold+ · Shopping · Vouchers)
      const confirmFlight = e.target.closest('[data-confirm-flight-book]');
      if (confirmFlight) {
        const opts = state._lastCheckoutOpts || {};
        const deduct = Number(confirmFlight.dataset.deductPts || 0);
        const cashPaid = Number(confirmFlight.dataset.cashPaid || 0);
        const earn = Number(confirmFlight.dataset.earnPts || 0);
        const welcomeBonus = Number(opts.welcomeBonusPts || 0);
        const title = confirmFlight.dataset.bookTitle || opts.title || 'Purchase';
        const usedPass = confirmFlight.dataset.usePass === '1';

        state.points = Math.max(0, state.points - deduct) + earn + welcomeBonus;

        const isFlightKind =
          opts.kind === 'companion-flight' ||
          opts.kind === 'fixed-flight' ||
          opts.kind === 'finalcall-flight' ||
          opts.kind === 'move-flight';
        const pnrCode = isFlightKind ? 'AA' + Math.random().toString(36).slice(2, 6).toUpperCase() : '';

        if (usedPass && state.companionPasses > 0) {
          state.companionPasses -= 1;
          const dbRecId = 'RWDB-CP-' + Math.floor(100000 + Math.random() * 900000);
          state.rewardsEntitlementDb.unshift({
            id: dbRecId,
            pnr: pnrCode,
            route: title,
            departDate: opts.departDateLabel || formatOffsetShort(state.cpDepartOffset),
            passengers: 2,
            promoCode: 'REWARDS',
            discountApplied: '50% off base fare',
            passesRemaining: state.companionPasses,
            recordedAt: 'Just now',
          });
          opts.usedCompanionEntitlement = true;
          opts.dbRecordId = dbRecId;
          ACTIVITY_DATA.recent.unshift({
            title: `Companion Pass Booking (${pnrCode})`,
            sub: `Just now · ${state.companionPasses} pass${state.companionPasses === 1 ? '' : 'es'} left`,
            val: '−1 Pass',
            cls: '',
          });
        }

        if (pnrCode) {
          opts.pnrCode = pnrCode;
        }

        // Handle Membership Upgrades (Red+ & Gold+) & E-Commerce Vouchers
        if (opts.kind === 'goldplus') {
          state.hasGoldPlus = true;
          state.tier = 'Gold+';
          state.rateLabel = '2× tier points boost';
          state.tierColor = '#D97706';
          state.nextTier = 'Platinum';
          state.flightsDone = Math.max(state.flightsDone, 14);
          state.flightsTarget = 24;
          state.spendDone = Math.max(state.spendDone, 6000);
          state.spendTarget = 12000;
          state.companionPasses += 1;
        } else if (opts.kind === 'redplus') {
          state.redPlusCount += 1;
          state.tier = `Red+${state.redPlusCount > 1 ? ' (×2)' : ''}`;
          state.rateLabel = 'Red+ perks active';
          state.tierColor = '#B91C1C';
        } else if (opts.kind === 'shopping' || opts.kind === 'voucher') {
          const newVid = 'owned-' + Date.now();
          state.ownedVouchers.unshift({
            id: newVid,
            brand: opts.voucherBrand || title.split(' ')[0],
            badge: opts.voucherBadge || title.replace(/^RM\s*\d+\s*/i, '').slice(0, 3).toUpperCase(),
            badgeBg: opts.voucherBadgeBg || '#111317',
            title,
            sub: 'In-store QR · Purchased on AA Rewards',
            code: 'AARW-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
            outlet: 'Participating partner outlets',
            expiry: '31 Dec 2027',
            icon: 'ticket',
          });
          state.activeVoucherId = newVid;
          state.voucherMode = 'owned';
        }

        if (deduct > 0) {
          ACTIVITY_DATA.recent.unshift({
            title: `${title}`,
            sub: cashPaid > 0 ? `Just now · Points + RM ${cashPaid.toFixed(2)}` : 'Just now · Paid with points',
            val: `−${fmt(deduct)} pts`,
            cls: '',
          });
        }
        if (earn > 0) {
          ACTIVITY_DATA.recent.unshift({
            title: `Pointsback on RM ${cashPaid.toFixed(2)} cash`,
            sub: `Just now · ${title}`,
            val: `+${fmt(earn)} pts`,
            cls: 'plus',
          });
        }
        if (welcomeBonus > 0) {
          ACTIVITY_DATA.recent.unshift({
            title:
              opts.kind === 'goldplus'
                ? 'Gold+ Welcome Bonus'
                : opts.kind === 'redplus'
                ? 'Red+ Welcome Bonus'
                : 'Kids Club Partner Bonus',
            sub: `Just now · ${title}`,
            val: `+${fmt(welcomeBonus)} pts`,
            cls: 'plus',
          });
        }

        renderHero();
        renderDealsRedeemSection();
        renderVouchersSection();
        renderActivitySection();

        openCheckoutSuccessSheet(opts, deduct, cashPaid, earn);
        return;
      }

      if (e.target.closest('[data-open-upgrade]')) {
        openPaidMembershipDetail();
        return;
      }

      // Voucher QR Page Interactions (Switch Voucher · Copy Code · Claim from QR Page · Open Latest QR)
      const selQr = e.target.closest('[data-select-qr-voucher]');
      if (selQr) {
        openVoucherQrDetail(selQr.dataset.selectQrVoucher);
        return;
      }

      const copyVqr = e.target.closest('[data-copy-vqr]');
      if (copyVqr) {
        try {
          if (navigator.clipboard) navigator.clipboard.writeText(copyVqr.dataset.copyVqr || '');
        } catch (_) {}
        state.copiedVoucherCode = true;
        openVoucherQrDetail();
        return;
      }

      if (e.target.closest('[data-open-latest-qr]')) {
        openVoucherQrDetail(state.activeVoucherId);
        return;
      }

      const claimFromDetail = e.target.closest('.vqr-page [data-claim-voucher]');
      if (claimFromDetail) {
        const v = state.claimVouchers.find((i) => i.id === claimFromDetail.dataset.claimVoucher);
        if (v) {
          openFlightCheckoutSheet({
            kind: 'voucher',
            productLabel: 'E-Commerce Voucher',
            title: v.title,
            sub: v.sub,
            paxLabel: 'In-store QR voucher',
            requiredPts: v.cost,
            cashPriceMyr: v.cashMyr || 10,
            taxesMyr: 0,
            voucherBrand: v.brand,
            voucherBadge: v.badge,
            voucherBadgeBg: v.badgeBg,
            backAction: 'vouchers',
            usesCompanionPass: false,
          });
        }
        return;
      }

      // Open Unified Checkout for Red+ & Gold+ Memberships
      const planBtn = e.target.closest('[data-activate-plan]');
      if (planBtn) {
        const plan = planBtn.dataset.activatePlan;
        const progNow = getLevelProgressSummary();
        const onRedNow = progNow.currentKey === 'red' || progNow.currentKey === 'redplus';
        if (plan === 'redplus' && (!onRedNow || state.hasGoldPlus || state.redPlusCount >= 2)) return;
        if (plan === 'goldplus' && (!onRedNow || state.hasGoldPlus)) return;
        openMembershipCheckout(plan);
        return;
      }

      const claimBtn = e.target.closest('[data-confirm-voucher]');
      if (claimBtn) {
        const v = state.claimVouchers.find((i) => i.id === claimBtn.dataset.confirmVoucher);
        if (v && state.points >= v.cost) {
          state.points -= v.cost;
          state.ownedVouchers.unshift({
            id: 'owned-' + Date.now(),
            title: v.title,
            sub: 'Redeemed with points · Ready to use',
            code: 'AARW-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
            icon: 'ticket',
          });
          ACTIVITY_DATA.recent.unshift({
            title: v.title,
            sub: 'Just now · Voucher redemption',
            val: `−${fmt(v.cost)} pts`,
            cls: '',
          });
          state.voucherMode = 'owned';
          renderHero();
          renderDealsRedeemSection();
          renderVouchersSection();
          renderActivitySection();
          closeDetail();
        }
      }
    });
  }

  renderHero();
  renderDealsRedeemSection();
  renderAffiliatePartnersSection();
  renderVouchersSection();
  renderCardsSection();
  renderActivitySection();
  renderMoveHome();
  initListeners();
  try {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    const savedView = sessionStorage.getItem('aa_proto_view');
    if (viewParam === 'web') {
      applyDeviceMode('web');
    } else if (viewParam === 'move' || viewParam === 'move-home' || window.location.hash === '#move-home') {
      applyDeviceMode('move-home');
    } else if (savedView === 'move-home' || savedView === 'web' || savedView === 'mobile') {
      applyDeviceMode(savedView);
    } else {
      applyDeviceMode('mobile');
    }
  } catch (_) {}
})();
