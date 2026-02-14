const STORAGE_KEY_BASE = "mental-math-cards-stats-v1";
const LEGACY_STORAGE_KEY = "mental-math-cards-stats-v1";
const GUEST_USER_ID = "guest";
const CORRECT_ANSWER_BONUS = 1;
const BASE_CORRECT_WEIGHT = 24;
const BASE_WRONG_PENALTY = 70;
const UNLOCK_POINTS_PER_LEVEL = 500;
const PROFILE_ICON_KEY_BASE = "mental-math-cards-profile-icon-v1";
const SETTINGS_STORAGE_KEY_BASE = "mental-math-cards-settings-v1";
const DAILY_SESSION_GOAL = 5;
const PROFILE_ICON_OPTIONS = ["🧠", "⭐", "🚀", "🐯", "🦉", "🎯", "🏆", "🔥"];
const INSIGHT_TABS = ["scoreboard", "trends", "progress", "misses", "history"];
const ACCOUNT_ROLES = ["student", "tutor"];
const TUTOR_CODE_LENGTH = 6;
const STREAK_SAVER_COST = 100;
const SPEECH_VOICE_PROFILES = {
  jane: {
    localeHints: ["en-us", "en"],
    preferredNameHints: ["jane", "samantha", "allison", "zira", "google us english female"],
    gender: "female",
    pitch: 1.12,
    rate: 1,
  },
  robin: {
    localeHints: ["en-gb", "en"],
    preferredNameHints: ["robin", "serena", "hazel", "fiona", "google uk english female"],
    gender: "female",
    pitch: 1.03,
    rate: 0.97,
  },
  mike: {
    localeHints: ["en-us", "en"],
    preferredNameHints: ["mike", "david", "guy", "tom", "google us english male"],
    gender: "male",
    pitch: 0.76,
    rate: 0.96,
  },
  daniel: {
    localeHints: ["en-gb", "en"],
    preferredNameHints: ["daniel", "arthur", "george", "rocko", "google uk english male"],
    gender: "male",
    pitch: 0.7,
    rate: 0.93,
  },
};

const OPERATION_LABELS = {
  add: "Addition",
  sub: "Subtraction",
  mul: "Multiplication",
  div: "Division",
  mixed: "Mixed Ops",
  fracAdd: "Fractions: Add",
  fracSub: "Fractions: Subtract",
  fracAddLike: "Fractions Add: Add Like Fractions",
  fracAddFractionsAndMixed: "Fractions Add: Add Fractions and Mixed Numbers",
  fracAddMixedNumbers: "Fractions Add: Add Mixed Numbers",
  fracAddCompleteWholeImproper: "Fractions Add: Completing Whole Numbers (Improper Fractions)",
  fracAddCompleteWholeMixed: "Fractions Add: Completing Whole Numbers (Mixed Numbers)",
  fracSubLike: "Fractions Sub: Subtract Like Fractions",
  fracSubFromWholeNumbers: "Fractions Sub: Subtract Fractions from Whole Numbers",
  fracSubFromMixedNumbers: "Fractions Sub: Subtract Fractions from Mixed Numbers",
  fracSubMixedFromWholeNumbers: "Fractions Sub: Subtract Mixed Numbers from Whole Numbers",
  fracSubMixedNumbers: "Fractions Sub: Subtract Mixed Numbers",
  fracSubMixedMissingNumber: "Fractions Sub: Subtract Mixed Numbers (Missing Number)",
  fracMul: "Fractions: Multiply",
  fracDiv: "Fractions: Divide",
  fracEq: "Fractions: Equivalent",
  fracEqTwo: "Fractions Eq: Equivalent Fractions",
  fracEqThree: "Fractions Eq: Equivalent Fractions (3 Fractions)",
  fracSimp: "Fractions: Simplify",
  fracSimpProper: "Fractions Simplify: Proper Fractions",
  fracSimpProperImproper: "Fractions Simplify: Proper and Improper Fractions",
  fracConv: "Fractions: Improper ↔ Mixed",
  fracConvMixedToFractions: "Fractions Conv: Mixed Numbers to Fractions",
  fracConvMixedToFractionsHarder: "Fractions Conv: Mixed Numbers to Fractions (Harder)",
  fracConvFractionsToMixed: "Fractions Conv: Fractions to Mixed Numbers",
  fracConvFractionsToMixedHarder: "Fractions Conv: Fractions to Mixed Numbers (Harder)",
  fracOneMinus: "Fractions: 1 Minus",
  numAdd10: "Numbers: Add Up To 10",
  numDouble: "Numbers: Double Facts",
  numDoublePlus1: "Numbers: Double Facts + 1",
  numSplit: "Numbers: Number Splits",
  numFindTens: "Numbers: Finding Tens",
  numSkip10From10: "Numbers: Skip Count by 10 (Start 1-10)",
  numSkip10From100: "Numbers: Skip Count by 10 (Start 1-100)",
  numSkip20: "Numbers: Skip Count by 20",
  numSkip25: "Numbers: Skip Count by 25 (Start Multiple of 25)",
  numSkip50: "Numbers: Skip Count by 50 (Start Multiple of 50)",
  numSkip100: "Numbers: Skip Count by 100",
  numBack2: "Numbers: Count Backwards by 2",
  numBack5: "Numbers: Count Backwards by 5",
  numBack10: "Numbers: Count Backwards by 10",
  numExpandToStandard3: "Numbers: Expansion to Standard 3 Digit",
  numExpandToStandard4: "Numbers: Expansion to Standard 4 Digit",
  numExpandToStandard5: "Numbers: Expansion to Standard 5 Digit",
  numExpandToStandard6: "Numbers: Expansion to Standard 6 Digit",
  numExpandMissingToStandard3: "Numbers: Find Missing in Expanded Form 3 Digit",
  numExpandMissingToStandard4: "Numbers: Find Missing in Expanded Form 4 Digit",
  numExpandMissingToStandard5: "Numbers: Find Missing in Expanded Form 5 Digit",
  numExpandMissingToStandard6: "Numbers: Find Missing in Expanded Form 6 Digit",
  numExpanded: "Numbers: Expanded Form",
  numExpandedNumeric: "Expanded Form: Numeric",
  numExpandedWords: "Expanded Form: Place-Value Words",
  numExpandedMultiply: "Expanded Form: Multiply Form",
  placeValueStandard: "Place Values: Standard Form",
  missingAddend: "Missing Parts: Missing Addend",
  missingMinuend: "Missing Parts: Missing Minuend",
  missingSubtrahend: "Missing Parts: Missing Subtrahend",
  timesAsMissingFactorBlank: "Times As: Missing Factor Blank",
  timesAsMissingProductWhat: "Times As: Missing Product What",
  timesAsMissingProductBlank: "Times As: Missing Product Blank",
  timesAsMissingFactorWhat: "Times As: Missing Factor What",
  timesAsSolveMissingFactorBlank: "Times As: Missing Factor Blank (Answer)",
  timesAsSolveMissingProductWhat: "Times As: Missing Product What (Answer)",
  timesAsSolveMissingProductBlank: "Times As: Missing Product Blank (Answer)",
  timesAsSolveMissingFactorWhat: "Times As: Missing Factor What (Answer)",
  areaModels: "Area Models",
  areaModelCreateRectangle: "Area Models: Create Rectangle",
  areaModelFillValues: "Area Models: Fill Missing Values",
  areaModelSectionAreas: "Area Models: Section Areas",
  areaModelTotalArea: "Area Models: Total Area",
  operations: "Operations",
  areaModelOperationsAddNoCarry: "Operations: Add 2 Digit Numbers (No Carrying)",
  areaModelOperationsAddUnder100: "Operations: Add 2 Digit Numbers (Sum Under 100)",
  areaModelOperationsAdd2Digit: "Operations: Add 2 Digit Numbers",
  areaModelOperationsAdd3AddendsMixed: "Operations: Add One 1 Digit to Two 2 Digit Numbers (3 Addends)",
  areaModelOperationsAddWholeTens: "Operations: Add Whole Tens",
  areaModelOperationsAddMultipleWholeTens: "Operations: Add Multiple Whole Tens (3 or 4 Addends)",
  areaModelOperationsAddWholeHundreds: "Operations: Add Whole Hundreds",
  areaModelOperationsAddMultipleWholeHundreds: "Operations: Add Multiple Whole Hundreds (3 or 4 Addends)",
  areaModelOperationsAddWholeNumbers3Addends: "Operations: Add Whole Numbers (3 Addends)",
  areaModelOperationsSubWithin100: "Operations Subtraction: Subtract within 0-100",
  areaModelOperationsSubFromWholeHundreds2Digit: "Operations Subtraction: Subtract a 2-digit number from whole hundreds",
  areaModelOperationsSubWholeTens: "Operations Subtraction: Subtract whole tens",
  areaModelOperationsSubWholeTensHarder: "Operations Subtraction: Subtract whole tens (harder)",
  areaModelOperationsSubWholeHundreds: "Operations Subtraction: Subtract whole hundreds",
  areaModelOperationsSubWholeHundredsHarder: "Operations Subtraction: Subtract whole hundreds (harder)",
  areaModelOperationsSubFrom1000: "Operations Subtraction: Subtract from 1,000",
  areaModelOperationsSubFromWholeThousands: "Operations Subtraction: Subtract from whole thousands",
  areaModelOperationsMissingMinuend2Digit: "Operations Subtraction: Missing minuend problems (2 digits)",
  areaModelOperationsMissingMinuendWholeTens: "Operations Subtraction: Missing minuend problems (whole tens)",
  areaModelOperationsMissingMinuendGeneral: "Operations Subtraction: Missing minuend problems",
  areaModelOperationsMultiplication: "Operations: Multiplication",
  areaModelOperationsMulTables2to10: "Operations Multiplication: Multiplication tables 2-10",
  areaModelOperationsMulTables2to12: "Operations Multiplication: Multiplication tables 2-12",
  areaModelOperationsMulTables2to10MissingFactor: "Operations Multiplication: Multiplication tables 2-10, missing factor",
  areaModelOperationsMulTables2to12MissingFactor: "Operations Multiplication: Multiplication tables 2-12, missing factor",
  areaModelOperationsMulCommutativeProperty: "Operations Multiplication: Commutative property",
  areaModelOperationsMulAssociativeProperty: "Operations Multiplication: Associative property",
  areaModelOperationsMulDistributiveProperty: "Operations Multiplication: Distributive property",
  areaModelOperationsMul1DigitByWholeTens: "Operations Multiplication: Multiply 1-digit by whole tens",
  areaModelOperationsMul1DigitByWholeHundreds: "Operations Multiplication: Multiply 1-digit by whole hundreds",
  areaModelOperationsMul1DigitByWholeTensOrHundreds: "Operations Multiplication: Multiply 1-digit by whole tens or hundreds",
  areaModelOperationsMulWholeTensByWholeTens: "Operations Multiplication: Multiply whole tens by whole tens",
  areaModelOperationsMulByWholeTensMissingFactor: "Operations Multiplication: Multiply by whole tens, missing factor",
  areaModelOperationsMulWholeTensHundredsThousands: "Operations Multiplication: Multiply whole tens, hundreds, thousands",
  areaModelOperationsMulInParts1x2Digits: "Operations Multiplication: Multiply in parts: 1 x 2 digits",
  areaModelOperationsMulInParts1x3Digits: "Operations Multiplication: Multiply in parts: 1 x 3 digits",
  areaModelOperationsMulInPartsNear100: "Operations Multiplication: Multiply in parts: 1-digit x number near 100",
  areaModelOperationsDivision: "Operations: Division",
  areaModelOperationsDivFacts1to10: "Operations Division: Division facts practice (1-10)",
  areaModelOperationsDivFacts1to12: "Operations Division: Division facts practice (1-12)",
  areaModelOperationsDivFactsMissingDividendOrDivisor: "Operations Division: Division facts (missing dividend or divisor)",
  areaModelOperationsDivBy10Or100: "Operations Division: Divide by 10 or 100",
  areaModelOperationsDivByWholeTensOrHundreds: "Operations Division: Divide by whole tens or hundreds",
  areaModelOperationsDivWholeTensOrHundredsBy1Digit: "Operations Division: Divide whole tens or hundreds by 1-digit",
  areaModelOperationsDivSingleDigitNoRemainder: "Operations Division: Single digit division (no remainder)",
  areaModelOperationsDivWithRemainder1to100: "Operations Division: Division with remainder (1-100)",
  areaModelOperationsDivWithRemainderDivisorWholeTen: "Operations Division: Division with remainder, divisor a whole ten",
  areaModelOperationsDivWithRemainderDivisorWholeHundred: "Operations Division: Division with remainder, divisor a whole hundred",
  trailingMissingQuotient: "Trailing Zeros: Missing Quotient",
  trailingMissingProduct: "Trailing Zeros: Missing Product",
  trailingMissingDivisor: "Trailing Zeros: Missing Divisor",
  trailingMissingFactor: "Trailing Zeros: Missing Factor",
  trailingMissingDividend: "Trailing Zeros: Missing Dividend",
  factors: "Factors",
  factorFind4to50: "Factors: Find the Factors of a Number (4 to 50)",
  factorFind4to100: "Factors: Find the Factors of a Number (4 to 100)",
  factorPrimeTrees: "Factors: Prime Factor Trees",
  factorPrimeFactors: "Factors: Prime Factors",
  factorDivisibilityRules: "Factors: Divisibility Rules",
  factorMultiplesWholeNumbers: "Factors: Multiples of Whole Numbers",
};

const OPERATION_CARD_LABELS = {
  add: "Addition (+)",
  sub: "Subtraction (-)",
  mul: "Multiplication (x)",
  div: "Division (÷)",
  mixed: "Mixed Ops",
  fractions: "Fractions",
  fracAdd: "Fractions: Add (+)",
  fracSub: "Fractions: Subtract (-)",
  fracAddLike: "Frac Add: Like",
  fracAddFractionsAndMixed: "Frac Add: + Mixed",
  fracAddMixedNumbers: "Frac Add: Mixed + Mixed",
  fracAddCompleteWholeImproper: "Frac Add: Complete Whole (Imp)",
  fracAddCompleteWholeMixed: "Frac Add: Complete Whole (Mix)",
  fracSubLike: "Frac Sub: Like",
  fracSubFromWholeNumbers: "Frac Sub: From Whole",
  fracSubFromMixedNumbers: "Frac Sub: From Mixed",
  fracSubMixedFromWholeNumbers: "Frac Sub: Mix From Whole",
  fracSubMixedNumbers: "Frac Sub: Mixed",
  fracSubMixedMissingNumber: "Frac Sub: Mixed Missing",
  fracMul: "Fractions: Multiply (x)",
  fracDiv: "Fractions: Divide (÷)",
  fracEq: "Equivalent Fractions",
  fracEqTwo: "Frac Eq: Basic",
  fracEqThree: "Frac Eq: 3 Fractions",
  fracSimp: "Simplify Fractions",
  fracSimpProper: "Frac Simp: Proper",
  fracSimpProperImproper: "Frac Simp: Proper+Improper",
  fracConv: "Improper ↔ Mixed",
  fracConvMixedToFractions: "Frac Conv: Mix→Frac",
  fracConvMixedToFractionsHarder: "Frac Conv: Mix→Frac Hard",
  fracConvFractionsToMixed: "Frac Conv: Frac→Mix",
  fracConvFractionsToMixedHarder: "Frac Conv: Frac→Mix Hard",
  fracOneMinus: "1 Minus",
  numbers: "Numbers",
  numAdd10: "Numbers: Add Up To 10",
  numDouble: "Numbers: Double Facts",
  numDoublePlus1: "Numbers: Double Facts + 1",
  numSplit: "Numbers: Number Splits",
  numFindTens: "Numbers: Finding Tens",
  numSkip10From10: "Skip 10 (1-10)",
  numSkip10From100: "Skip 10 (1-100)",
  numSkip20: "Skip 20",
  numSkip25: "Skip 25",
  numSkip50: "Skip 50",
  numSkip100: "Skip 100",
  numBack2: "Back by 2",
  numBack5: "Back by 5",
  numBack10: "Back by 10",
  numExpandToStandard3: "Expand→Std 3D",
  numExpandToStandard4: "Expand→Std 4D",
  numExpandToStandard5: "Expand→Std 5D",
  numExpandToStandard6: "Expand→Std 6D",
  numExpandMissingToStandard3: "Missing→Std 3D",
  numExpandMissingToStandard4: "Missing→Std 4D",
  numExpandMissingToStandard5: "Missing→Std 5D",
  numExpandMissingToStandard6: "Missing→Std 6D",
  numExpanded: "Numbers: Expanded Form (Legacy Mixed)",
  numExpandedNumeric: "Expanded: Numeric",
  numExpandedWords: "Expanded: Words",
  numExpandedMultiply: "Expanded: Multiply",
  placeValueStandard: "Place Values",
  missingParts: "Operations With Missing Parts",
  missingAddend: "Missing Addend",
  missingMinuend: "Missing Minuend",
  missingSubtrahend: "Missing Subtrahend",
  timesAs: "Times As",
  timesAsMissingFactorBlank: "Times As: Missing Factor Blank",
  timesAsMissingProductWhat: "Times As: Missing Product What",
  timesAsMissingProductBlank: "Times As: Missing Product Blank",
  timesAsMissingFactorWhat: "Times As: Missing Factor What",
  timesAsSolveMissingFactorBlank: "Times As: Missing Factor Blank (Answer)",
  timesAsSolveMissingProductWhat: "Times As: Missing Product What (Answer)",
  timesAsSolveMissingProductBlank: "Times As: Missing Product Blank (Answer)",
  timesAsSolveMissingFactorWhat: "Times As: Missing Factor What (Answer)",
  areaModels: "Area Models",
  areaModelCreateRectangle: "Area: Create Rectangle",
  areaModelFillValues: "Area: Fill Missing Values",
  areaModelSectionAreas: "Area: Section Areas",
  areaModelTotalArea: "Area: Total Area",
  operations: "Operations",
  areaModelOperationsAddNoCarry: "Ops: 2D No Carry",
  areaModelOperationsAddUnder100: "Ops: 2D Under 100",
  areaModelOperationsAdd2Digit: "Ops: 2D Add",
  areaModelOperationsAdd3AddendsMixed: "Ops: 1D + 2D + 2D",
  areaModelOperationsAddWholeTens: "Ops: Whole Tens",
  areaModelOperationsAddMultipleWholeTens: "Ops: Multi Whole Tens (3-4)",
  areaModelOperationsAddWholeHundreds: "Ops: Whole Hundreds",
  areaModelOperationsAddMultipleWholeHundreds: "Ops: Multi Whole Hundreds (3-4)",
  areaModelOperationsAddWholeNumbers3Addends: "Ops: Whole #s (3)",
  areaModelOperationsSubWithin100: "Sub: Within 0-100",
  areaModelOperationsSubFromWholeHundreds2Digit: "Sub: 2D from 100s",
  areaModelOperationsSubWholeTens: "Sub: Whole Tens",
  areaModelOperationsSubWholeTensHarder: "Sub: Whole Tens Harder",
  areaModelOperationsSubWholeHundreds: "Sub: Whole Hundreds",
  areaModelOperationsSubWholeHundredsHarder: "Sub: Whole Hundreds Harder",
  areaModelOperationsSubFrom1000: "Sub: From 1,000",
  areaModelOperationsSubFromWholeThousands: "Sub: From 1000s",
  areaModelOperationsMissingMinuend2Digit: "Sub: Missing Minuend 2D",
  areaModelOperationsMissingMinuendWholeTens: "Sub: Missing Minuend 10s",
  areaModelOperationsMissingMinuendGeneral: "Sub: Missing Minuend",
  areaModelOperationsMultiplication: "Ops: Multiplication",
  areaModelOperationsMulTables2to10: "Mul: Tables 2-10",
  areaModelOperationsMulTables2to12: "Mul: Tables 2-12",
  areaModelOperationsMulTables2to10MissingFactor: "Mul: 2-10 Missing Factor",
  areaModelOperationsMulTables2to12MissingFactor: "Mul: 2-12 Missing Factor",
  areaModelOperationsMulCommutativeProperty: "Mul: Commutative",
  areaModelOperationsMulAssociativeProperty: "Mul: Associative",
  areaModelOperationsMulDistributiveProperty: "Mul: Distributive",
  areaModelOperationsMul1DigitByWholeTens: "Mul: 1D x Tens",
  areaModelOperationsMul1DigitByWholeHundreds: "Mul: 1D x 100s",
  areaModelOperationsMul1DigitByWholeTensOrHundreds: "Mul: 1D x Tens/100s",
  areaModelOperationsMulWholeTensByWholeTens: "Mul: Tens x Tens",
  areaModelOperationsMulByWholeTensMissingFactor: "Mul: Tens Missing Factor",
  areaModelOperationsMulWholeTensHundredsThousands: "Mul: Tens x 10/100/1000s",
  areaModelOperationsMulInParts1x2Digits: "Mul: In Parts 1x2D",
  areaModelOperationsMulInParts1x3Digits: "Mul: In Parts 1x3D",
  areaModelOperationsMulInPartsNear100: "Mul: In Parts Near 100",
  areaModelOperationsDivision: "Ops: Division",
  areaModelOperationsDivFacts1to10: "Div: Facts 1-10",
  areaModelOperationsDivFacts1to12: "Div: Facts 1-12",
  areaModelOperationsDivFactsMissingDividendOrDivisor: "Div: Missing Dividend/Divisor",
  areaModelOperationsDivBy10Or100: "Div: By 10/100",
  areaModelOperationsDivByWholeTensOrHundreds: "Div: By Whole 10s/100s",
  areaModelOperationsDivWholeTensOrHundredsBy1Digit: "Div: Whole 10s/100s by 1D",
  areaModelOperationsDivSingleDigitNoRemainder: "Div: 1D No Remainder",
  areaModelOperationsDivWithRemainder1to100: "Div: Remainder 1-100",
  areaModelOperationsDivWithRemainderDivisorWholeTen: "Div: Remainder ÷ Whole Ten",
  areaModelOperationsDivWithRemainderDivisorWholeHundred: "Div: Remainder ÷ Whole Hundred",
  trailingZeros: "Trailing Zeros",
  trailingMissingQuotient: "TZ: Missing Quotient",
  trailingMissingProduct: "TZ: Missing Product",
  trailingMissingDivisor: "TZ: Missing Divisor",
  trailingMissingFactor: "TZ: Missing Factor",
  trailingMissingDividend: "TZ: Missing Dividend",
  factors: "Factors",
  factorFind4to50: "Factors: Find 4-50",
  factorFind4to100: "Factors: Find 4-100",
  factorPrimeTrees: "Factors: Prime Trees",
  factorPrimeFactors: "Factors: Prime Factors",
  factorDivisibilityRules: "Factors: Rules",
  factorMultiplesWholeNumbers: "Factors: Multiples",
};

const FRACTION_OPERATION_KEYS = [
  "fracAdd",
  "fracSub",
  "fracAddLike",
  "fracAddFractionsAndMixed",
  "fracAddMixedNumbers",
  "fracAddCompleteWholeImproper",
  "fracAddCompleteWholeMixed",
  "fracSubLike",
  "fracSubFromWholeNumbers",
  "fracSubFromMixedNumbers",
  "fracSubMixedFromWholeNumbers",
  "fracSubMixedNumbers",
  "fracSubMixedMissingNumber",
  "fracMul",
  "fracDiv",
  "fracEq",
  "fracEqTwo",
  "fracEqThree",
  "fracSimp",
  "fracSimpProper",
  "fracSimpProperImproper",
  "fracConv",
  "fracConvMixedToFractions",
  "fracConvMixedToFractionsHarder",
  "fracConvFractionsToMixed",
  "fracConvFractionsToMixedHarder",
  "fracOneMinus",
];
const NUMBER_OPERATION_KEYS = [
  "numAdd10",
  "numDouble",
  "numDoublePlus1",
  "numSplit",
  "numFindTens",
  "numSkip10From10",
  "numSkip10From100",
  "numSkip20",
  "numSkip25",
  "numSkip50",
  "numSkip100",
  "numBack2",
  "numBack5",
  "numBack10",
  "numExpandToStandard3",
  "numExpandToStandard4",
  "numExpandToStandard5",
  "numExpandToStandard6",
  "numExpandMissingToStandard3",
  "numExpandMissingToStandard4",
  "numExpandMissingToStandard5",
  "numExpandMissingToStandard6",
  "numExpanded",
  "numExpandedNumeric",
  "numExpandedWords",
  "numExpandedMultiply",
];
const TRAILING_ZERO_OPERATION_KEYS = [
  "trailingMissingQuotient",
  "trailingMissingProduct",
  "trailingMissingDivisor",
  "trailingMissingFactor",
  "trailingMissingDividend",
];
const FACTOR_OPERATION_KEYS = [
  "factorFind4to50",
  "factorFind4to100",
  "factorPrimeTrees",
  "factorPrimeFactors",
  "factorDivisibilityRules",
  "factorMultiplesWholeNumbers",
];
const PLACE_VALUE_OPERATION_KEYS = ["placeValueStandard"];
const MISSING_PARTS_OPERATION_KEYS = ["missingAddend", "missingMinuend", "missingSubtrahend"];
const TIMES_AS_EQUATION_OPERATION_KEYS = [
  "timesAsMissingFactorBlank",
  "timesAsMissingProductWhat",
  "timesAsMissingProductBlank",
  "timesAsMissingFactorWhat",
];
const TIMES_AS_NUMERIC_OPERATION_KEYS = [
  "timesAsSolveMissingFactorBlank",
  "timesAsSolveMissingProductWhat",
  "timesAsSolveMissingProductBlank",
  "timesAsSolveMissingFactorWhat",
];
const TIMES_AS_OPERATION_KEYS = [
  ...TIMES_AS_EQUATION_OPERATION_KEYS,
  ...TIMES_AS_NUMERIC_OPERATION_KEYS,
];
const AREA_MODEL_CREATE_OPERATION_KEYS = ["areaModelCreateRectangle"];
const AREA_MODEL_FILL_OPERATION_KEYS = ["areaModelFillValues"];
const AREA_MODEL_SECTION_OPERATION_KEYS = ["areaModelSectionAreas"];
const AREA_MODEL_TOTAL_OPERATION_KEYS = ["areaModelTotalArea"];
const AREA_MODEL_ADDITION_OPERATION_KEYS = [
  "areaModelOperationsAddNoCarry",
  "areaModelOperationsAddUnder100",
  "areaModelOperationsAdd2Digit",
  "areaModelOperationsAdd3AddendsMixed",
  "areaModelOperationsAddWholeTens",
  "areaModelOperationsAddMultipleWholeTens",
  "areaModelOperationsAddWholeHundreds",
  "areaModelOperationsAddMultipleWholeHundreds",
  "areaModelOperationsAddWholeNumbers3Addends",
];
const AREA_MODEL_SUBTRACTION_OPERATION_KEYS = [
  "areaModelOperationsSubWithin100",
  "areaModelOperationsSubFromWholeHundreds2Digit",
  "areaModelOperationsSubWholeTens",
  "areaModelOperationsSubWholeTensHarder",
  "areaModelOperationsSubWholeHundreds",
  "areaModelOperationsSubWholeHundredsHarder",
  "areaModelOperationsSubFrom1000",
  "areaModelOperationsSubFromWholeThousands",
  "areaModelOperationsMissingMinuend2Digit",
  "areaModelOperationsMissingMinuendWholeTens",
  "areaModelOperationsMissingMinuendGeneral",
];
const AREA_MODEL_MULTIPLICATION_OPERATION_KEYS = [
  "areaModelOperationsMulTables2to10",
  "areaModelOperationsMulTables2to12",
  "areaModelOperationsMulTables2to10MissingFactor",
  "areaModelOperationsMulTables2to12MissingFactor",
  "areaModelOperationsMulCommutativeProperty",
  "areaModelOperationsMulAssociativeProperty",
  "areaModelOperationsMulDistributiveProperty",
  "areaModelOperationsMul1DigitByWholeTens",
  "areaModelOperationsMul1DigitByWholeHundreds",
  "areaModelOperationsMul1DigitByWholeTensOrHundreds",
  "areaModelOperationsMulWholeTensByWholeTens",
  "areaModelOperationsMulByWholeTensMissingFactor",
  "areaModelOperationsMulWholeTensHundredsThousands",
  "areaModelOperationsMulInParts1x2Digits",
  "areaModelOperationsMulInParts1x3Digits",
  "areaModelOperationsMulInPartsNear100",
];
const AREA_MODEL_DIVISION_OPERATION_KEYS = [
  "areaModelOperationsDivFacts1to10",
  "areaModelOperationsDivFacts1to12",
  "areaModelOperationsDivFactsMissingDividendOrDivisor",
  "areaModelOperationsDivBy10Or100",
  "areaModelOperationsDivByWholeTensOrHundreds",
  "areaModelOperationsDivWholeTensOrHundredsBy1Digit",
  "areaModelOperationsDivSingleDigitNoRemainder",
  "areaModelOperationsDivWithRemainder1to100",
  "areaModelOperationsDivWithRemainderDivisorWholeTen",
  "areaModelOperationsDivWithRemainderDivisorWholeHundred",
];
const AREA_MODEL_ROOT_OPERATIONS_OPERATION_KEYS = [
  "areaModelOperationsMultiplication",
  "areaModelOperationsDivision",
];
const AREA_MODEL_ARITH_OPERATION_KEYS = [
  ...AREA_MODEL_ADDITION_OPERATION_KEYS,
  ...AREA_MODEL_SUBTRACTION_OPERATION_KEYS,
  ...AREA_MODEL_MULTIPLICATION_OPERATION_KEYS,
  ...AREA_MODEL_DIVISION_OPERATION_KEYS,
  ...AREA_MODEL_ROOT_OPERATIONS_OPERATION_KEYS,
];
const OPERATIONS_OPERATION_KEYS = [...AREA_MODEL_ARITH_OPERATION_KEYS];
const AREA_MODEL_OPERATION_KEYS = [
  "areaModels",
  ...AREA_MODEL_CREATE_OPERATION_KEYS,
  ...AREA_MODEL_FILL_OPERATION_KEYS,
  ...AREA_MODEL_SECTION_OPERATION_KEYS,
  ...AREA_MODEL_TOTAL_OPERATION_KEYS,
];
const AREA_MODEL_TYPES = [
  { key: "1x1", leftDigits: 1, rightDigits: 1 },
  { key: "2x1", leftDigits: 2, rightDigits: 1 },
  { key: "2x2", leftDigits: 2, rightDigits: 2 },
  { key: "3x1", leftDigits: 3, rightDigits: 1 },
  { key: "3x2", leftDigits: 3, rightDigits: 2 },
  { key: "3x3", leftDigits: 3, rightDigits: 3 },
];
const FRACTION_DENOMINATOR_MODES = ["any", "common", "uncommon"];
const FRACTION_FORM_KEYS = ["proper", "improper", "mixed"];

const CLASSIC_CARDS = [
  { key: "add", label: OPERATION_CARD_LABELS.add, locked: false },
  { key: "sub", label: OPERATION_CARD_LABELS.sub, locked: false },
  { key: "mul", label: OPERATION_CARD_LABELS.mul, locked: false },
  { key: "div", label: OPERATION_CARD_LABELS.div, locked: false },
];

const EXTRA_CARDS = [
  { key: "mixed", label: OPERATION_CARD_LABELS.mixed, locked: false },
  { key: "fractions", label: OPERATION_CARD_LABELS.fractions, locked: false },
  { key: "numbers", label: OPERATION_CARD_LABELS.numbers, locked: false },
  { key: "trailingZeros", label: OPERATION_CARD_LABELS.trailingZeros, locked: false },
  { key: "placeValueStandard", label: OPERATION_CARD_LABELS.placeValueStandard, locked: false },
  { key: "missingParts", label: OPERATION_CARD_LABELS.missingParts, locked: false },
  { key: "timesAs", label: OPERATION_CARD_LABELS.timesAs, locked: false },
  { key: "areaModels", label: OPERATION_CARD_LABELS.areaModels, locked: false },
  { key: "operations", label: OPERATION_CARD_LABELS.operations, locked: false },
  { key: "factors", label: OPERATION_CARD_LABELS.factors, locked: false },
];

const state = {
  showExtras: false,
  currentOperation: "add",
  level: 1,
  focusNumbers: [4],
  tableDepth: 12,
  shuffle: true,
  timed: true,
  deliveryMode: "visual",
  totalQuestions: 12,
  timeLimitSeconds: 120,
  session: null,
  timerInterval: null,
  currentScreen: "home",
  previousScreen: "home",
  customizeRestrictionActive: false,
  customizeLevel: 1,
  fractionCustomize: defaultFractionCustomize(),
  insightsTab: "scoreboard",
  historyFilterOperation: "all",
  historyFilterDifficulty: "all",
  auth: {
    ready: false,
    available: false,
    mode: "signin",
    accountTab: "medals",
    user: null,
    profile: null,
    role: null,
    signupRole: "student",
    pendingSignupRole: null,
    pendingTutorCode: "",
    profileIcon: "👤",
    studentTutorLinkStatus: "",
    tutorStatus: "",
    tutorStudents: [],
    selectedTutorStudentId: "",
    busy: false,
    message: "Sign in to keep your progress tied to your account on this device.",
    messageKind: "info",
  },
  settings: loadAppSettings(),
  stats: loadStats(GUEST_USER_ID),
};

let firebaseAuth = null;
let feedbackTimeoutId = null;
let feedbackTapHandler = null;
let dailyGoalDraft = DAILY_SESSION_GOAL;
let speechUtteranceId = 0;
let speechVoicesListenerAttached = false;

function ensureAreaModelChoiceBoardElement() {
  const fromId = document.getElementById("area-model-choice-board");
  if (fromId) return fromId;
  const existing = document.querySelector("#practice-screen .area-model-choice-board");
  if (existing) return existing;

  const practiceScreen = document.getElementById("practice-screen");
  if (!practiceScreen) return null;
  const board = document.createElement("div");
  board.id = "area-model-choice-board";
  board.className = "area-model-choice-board hidden";
  board.setAttribute("aria-live", "polite");

  const answerBar = practiceScreen.querySelector(".answer-bar");
  const keypad = document.getElementById("keypad");
  if (answerBar && answerBar.parentElement === practiceScreen) {
    practiceScreen.insertBefore(board, answerBar);
  } else if (keypad && keypad.parentElement === practiceScreen) {
    practiceScreen.insertBefore(board, keypad);
  } else {
    practiceScreen.append(board);
  }
  return board;
}

const el = {
  screens: {
    home: document.getElementById("home-screen"),
    setup: document.getElementById("setup-screen"),
    practice: document.getElementById("practice-screen"),
    results: document.getElementById("results-screen"),
    insights: document.getElementById("insights-screen"),
    journey: document.getElementById("journey-screen"),
  },
  cardsList: document.getElementById("cards-list"),
  homeModeActions: document.getElementById("home-mode-actions"),
  cardsToggle: document.getElementById("cards-toggle"),
  lessonsBtn: document.getElementById("lessons-btn"),
  dockLessonsBtn: document.getElementById("dock-lessons-btn"),
  dockTrainingBtn: document.getElementById("dock-training-btn"),
  themeToggle: document.getElementById("theme-toggle"),
  profileBtn: document.getElementById("profile-btn"),
  dailyQuestBtn: document.getElementById("daily-quest-btn"),
  dailyQuestIcon: document.getElementById("daily-quest-icon"),
  dailyQuestBadge: document.getElementById("daily-quest-badge"),
  homeSettingsBtn: document.getElementById("home-settings-btn"),
  setupAccountBtn: document.getElementById("setup-account-btn"),
  openInsightsHome: document.getElementById("open-insights-home"),
  openInsightsSetup: document.getElementById("open-insights-setup"),
  openCustomize: document.getElementById("open-customize"),
  setupTitle: document.getElementById("setup-operation-title"),
  setupBack: document.getElementById("setup-back"),
  levelPicks: document.getElementById("level-picks"),
  customizeLevelPicks: document.getElementById("customize-level-picks"),
  customizeFocusLabel: document.getElementById("customize-focus-label"),
  focusGrid: document.getElementById("focus-grid"),
  fractionCustomizeSection: document.getElementById("fraction-customize-section"),
  fractionDenAny: document.getElementById("fraction-den-any"),
  fractionDenCommon: document.getElementById("fraction-den-common"),
  fractionDenUncommon: document.getElementById("fraction-den-uncommon"),
  fractionFormPicks: document.getElementById("fraction-form-picks"),
  depthDown: document.getElementById("depth-down"),
  depthUp: document.getElementById("depth-up"),
  depthValue: document.getElementById("depth-value"),
  shuffleNo: document.getElementById("shuffle-no"),
  shuffleYes: document.getElementById("shuffle-yes"),
  modeTimed: document.getElementById("mode-timed"),
  modeUntimed: document.getElementById("mode-untimed"),
  deliveryVisual: document.getElementById("delivery-visual"),
  deliveryAudio: document.getElementById("delivery-audio"),
  timeDown: document.getElementById("time-down"),
  timeUp: document.getElementById("time-up"),
  timeValue: document.getElementById("time-value"),
  questionDown: document.getElementById("question-down"),
  questionUp: document.getElementById("question-up"),
  questionValue: document.getElementById("question-value"),
  startBtn: document.getElementById("start-btn"),
  practiceBack: document.getElementById("practice-back"),
  practiceProgress: document.getElementById("practice-progress"),
  practiceTimer: document.getElementById("practice-timer"),
  problemText: document.getElementById("problem-text"),
  problemAudioHint: document.getElementById("problem-audio-hint"),
  answerBar: document.getElementById("answer-bar") || document.querySelector("#practice-screen .answer-bar"),
  answerInput: document.getElementById("answer-input"),
  areaModelChoiceBoard: ensureAreaModelChoiceBoardElement(),
  keypad: document.getElementById("keypad"),
  keypadSignButton: document.querySelector('#keypad button[data-key="neg"]'),
  equationKeys: document.querySelectorAll("#keypad .equation-key"),
  overlay: document.getElementById("feedback-overlay"),
  overlayMessage: document.getElementById("feedback-message"),
  resultCorrect: document.getElementById("result-correct"),
  resultIncorrect: document.getElementById("result-incorrect"),
  resultAccuracy: document.getElementById("result-accuracy"),
  resultTime: document.getElementById("result-time"),
  resultRoundPoints: document.getElementById("result-round-points"),
  playAgainBtn: document.getElementById("play-again-btn"),
  redoIncorrectBtn: document.getElementById("redo-incorrect-btn"),
  resultStatsBtn: document.getElementById("result-stats-btn"),
  homeBtn: document.getElementById("home-btn"),
  insightsBack: document.getElementById("insights-back"),
  insightsTabs: document.getElementById("insights-tabs"),
  openJourney: document.getElementById("open-journey"),
  panelScoreboard: document.getElementById("panel-scoreboard"),
  panelTrends: document.getElementById("panel-trends"),
  panelProgress: document.getElementById("panel-progress"),
  panelMisses: document.getElementById("panel-misses"),
  panelHistory: document.getElementById("panel-history"),
  scoreboardOperationTitle: document.getElementById("scoreboard-operation-title"),
  scoreboardRows: document.getElementById("scoreboard-rows"),
  scoreboardDifficultyList: document.getElementById("scoreboard-difficulty-list"),
  trendLast10: document.getElementById("trend-last10"),
  trendOverallPercentile: document.getElementById("trend-overall-percentile"),
  trendAvgTime: document.getElementById("trend-avg-time"),
  trendTotalAttempts: document.getElementById("trend-total-attempts"),
  trendBreakdownOperation: document.getElementById("trend-breakdown-operation"),
  trendBreakdownMode: document.getElementById("trend-breakdown-mode"),
  trendBreakdownDelivery: document.getElementById("trend-breakdown-delivery"),
  progressOperationTitle: document.getElementById("progress-operation-title"),
  progressGrid: document.getElementById("progress-grid"),
  missesOperationTitle: document.getElementById("misses-operation-title"),
  missesList: document.getElementById("misses-list"),
  historyOperationFilter: document.getElementById("history-operation-filter"),
  historyDifficultyFilter: document.getElementById("history-difficulty-filter"),
  historyList: document.getElementById("history-list"),
  journeyBack: document.getElementById("journey-back"),
  journeyAccountBtn: document.getElementById("journey-account-btn"),
  journeySetDailyGoal: document.getElementById("journey-set-daily-goal"),
  journeyRing: document.getElementById("journey-ring"),
  journeyGoalStatus: document.getElementById("journey-goal-status"),
  journeyWeekStrip: document.getElementById("journey-week-strip"),
  journeyPracticeList: document.getElementById("journey-practice-list"),
  journeyDayCount: document.getElementById("journey-day-count"),
  journeyStreak: document.getElementById("journey-streak"),
  journeyRecord: document.getElementById("journey-record"),
  journeyWalletPoints: document.getElementById("journey-wallet-points"),
  journeySaversCount: document.getElementById("journey-savers-count"),
  journeyBuySaver: document.getElementById("journey-buy-saver"),
  journeyUseSaver: document.getElementById("journey-use-saver"),
  journeySaverStatus: document.getElementById("journey-saver-status"),
  dailyGoalOverlay: document.getElementById("daily-goal-overlay"),
  dailyGoalClose: document.getElementById("daily-goal-close"),
  dailyGoalDown: document.getElementById("daily-goal-down"),
  dailyGoalUp: document.getElementById("daily-goal-up"),
  dailyGoalValue: document.getElementById("daily-goal-value"),
  dailyGoalSave: document.getElementById("daily-goal-save"),
  dailyGoalStatus: document.getElementById("daily-goal-status"),
  lessonsOverlay: document.getElementById("lessons-overlay"),
  lessonsClose: document.getElementById("lessons-close"),
  lessonsModeGrid: document.getElementById("lessons-mode-grid"),
  fractionsOverlay: document.getElementById("fractions-overlay"),
  fractionsClose: document.getElementById("fractions-close"),
  fractionsModeGrid: document.getElementById("fractions-mode-grid"),
  fractionAddOverlay: document.getElementById("fraction-add-overlay"),
  fractionAddClose: document.getElementById("fraction-add-close"),
  fractionAddModeGrid: document.getElementById("fraction-add-mode-grid"),
  fractionSubOverlay: document.getElementById("fraction-sub-overlay"),
  fractionSubClose: document.getElementById("fraction-sub-close"),
  fractionSubModeGrid: document.getElementById("fraction-sub-mode-grid"),
  fractionConvertOverlay: document.getElementById("fraction-convert-overlay"),
  fractionConvertClose: document.getElementById("fraction-convert-close"),
  fractionConvertModeGrid: document.getElementById("fraction-convert-mode-grid"),
  fractionSimplifyOverlay: document.getElementById("fraction-simplify-overlay"),
  fractionSimplifyClose: document.getElementById("fraction-simplify-close"),
  fractionSimplifyModeGrid: document.getElementById("fraction-simplify-mode-grid"),
  fractionEquivalentOverlay: document.getElementById("fraction-equivalent-overlay"),
  fractionEquivalentClose: document.getElementById("fraction-equivalent-close"),
  fractionEquivalentModeGrid: document.getElementById("fraction-equivalent-mode-grid"),
  numbersOverlay: document.getElementById("numbers-overlay"),
  numbersClose: document.getElementById("numbers-close"),
  numbersModeGrid: document.getElementById("numbers-mode-grid"),
  expandedOverlay: document.getElementById("expanded-overlay"),
  expandedClose: document.getElementById("expanded-close"),
  expandedModeGrid: document.getElementById("expanded-mode-grid"),
  trailingZerosOverlay: document.getElementById("trailing-zeros-overlay"),
  trailingZerosClose: document.getElementById("trailing-zeros-close"),
  trailingZerosModeGrid: document.getElementById("trailing-zeros-mode-grid"),
  factorsOverlay: document.getElementById("factors-overlay"),
  factorsClose: document.getElementById("factors-close"),
  factorsModeGrid: document.getElementById("factors-mode-grid"),
  missingPartsOverlay: document.getElementById("missing-parts-overlay"),
  missingPartsClose: document.getElementById("missing-parts-close"),
  missingPartsModeGrid: document.getElementById("missing-parts-mode-grid"),
  timesAsOverlay: document.getElementById("times-as-overlay"),
  timesAsClose: document.getElementById("times-as-close"),
  timesAsModeGrid: document.getElementById("times-as-mode-grid"),
  areaModelsOverlay: document.getElementById("area-models-overlay"),
  areaModelsClose: document.getElementById("area-models-close"),
  areaModelsModeGrid: document.getElementById("area-models-mode-grid"),
  areaModelOperationsOverlay: document.getElementById("area-model-operations-overlay"),
  areaModelOperationsClose: document.getElementById("area-model-operations-close"),
  areaModelOperationsModeGrid: document.getElementById("area-model-operations-mode-grid"),
  areaModelAdditionOverlay: document.getElementById("area-model-addition-overlay"),
  areaModelAdditionClose: document.getElementById("area-model-addition-close"),
  areaModelAdditionModeGrid: document.getElementById("area-model-addition-mode-grid"),
  areaModelSubtractionOverlay: document.getElementById("area-model-subtraction-overlay"),
  areaModelSubtractionClose: document.getElementById("area-model-subtraction-close"),
  areaModelSubtractionModeGrid: document.getElementById("area-model-subtraction-mode-grid"),
  areaModelMultiplicationOverlay: document.getElementById("area-model-multiplication-overlay"),
  areaModelMultiplicationClose: document.getElementById("area-model-multiplication-close"),
  areaModelMultiplicationModeGrid: document.getElementById("area-model-multiplication-mode-grid"),
  areaModelDivisionOverlay: document.getElementById("area-model-division-overlay"),
  areaModelDivisionClose: document.getElementById("area-model-division-close"),
  areaModelDivisionModeGrid: document.getElementById("area-model-division-mode-grid"),
  customizeOverlay: document.getElementById("customize-overlay"),
  customizeClose: document.getElementById("customize-close"),
  customizeStandard: document.getElementById("customize-standard-btn"),
  customizeApply: document.getElementById("customize-apply-btn"),
  customizeStatus: document.getElementById("customize-status"),
  settingsOverlay: document.getElementById("settings-overlay"),
  settingsClose: document.getElementById("settings-close"),
  settingsToggles: document.querySelectorAll(".settings-toggle"),
  settingsClearStats: document.getElementById("settings-clear-stats"),
  settingsOpenMedals: document.getElementById("settings-open-medals"),
  settingsReviewBtn: document.getElementById("settings-review-btn"),
  settingsStatus: document.getElementById("settings-status"),
  questOverlay: document.getElementById("quest-overlay"),
  questClose: document.getElementById("quest-close"),
  questMedalIcon: document.getElementById("quest-medal-icon"),
  questMedalTitle: document.getElementById("quest-medal-title"),
  questMedalProgress: document.getElementById("quest-medal-progress"),
  questList: document.getElementById("quest-list"),
  questOpenMisses: document.getElementById("quest-open-misses"),
  authOverlay: document.getElementById("auth-overlay"),
  authClose: document.getElementById("auth-close"),
  authStatus: document.getElementById("auth-status"),
  authSignedOut: document.getElementById("auth-signed-out"),
  authSignedIn: document.getElementById("auth-signed-in"),
  authModeSignin: document.getElementById("auth-mode-signin"),
  authModeSignup: document.getElementById("auth-mode-signup"),
  authEmailForm: document.getElementById("auth-email-form"),
  authEmail: document.getElementById("auth-email"),
  authPassword: document.getElementById("auth-password"),
  authSignupRoleWrap: document.getElementById("auth-signup-role-wrap"),
  authRoleStudent: document.getElementById("auth-role-student"),
  authRoleTutor: document.getElementById("auth-role-tutor"),
  authTutorCodeLabel: document.getElementById("auth-tutor-code-label"),
  authTutorCode: document.getElementById("auth-tutor-code"),
  authEmailSubmit: document.getElementById("auth-email-submit"),
  authGoogle: document.getElementById("auth-google"),
  authApple: document.getElementById("auth-apple"),
  authProfileIcon: document.getElementById("auth-profile-icon"),
  authUserRole: document.getElementById("auth-user-role"),
  authSwitchRoleBtn: document.getElementById("auth-switch-role-btn"),
  authIconPicker: document.getElementById("auth-icon-picker"),
  authAccountTabMedals: document.getElementById("auth-account-tab-medals"),
  authAccountTabTracker: document.getElementById("auth-account-tab-tracker"),
  authAccountTabTutor: document.getElementById("auth-account-tab-tutor"),
  authAccountPanelMedals: document.getElementById("auth-account-panel-medals"),
  authAccountPanelTracker: document.getElementById("auth-account-panel-tracker"),
  authAccountPanelTutor: document.getElementById("auth-account-panel-tutor"),
  authMedalsEarned: document.getElementById("auth-medals-earned"),
  authMedalsCompleted: document.getElementById("auth-medals-completed"),
  authMedalsUncompleted: document.getElementById("auth-medals-uncompleted"),
  authDailyGoalDown: document.getElementById("auth-daily-goal-down"),
  authDailyGoalUp: document.getElementById("auth-daily-goal-up"),
  authDailyGoalValue: document.getElementById("auth-daily-goal-value"),
  authDailyGoalStatus: document.getElementById("auth-daily-goal-status"),
  authDailyGoalStreakNote: document.getElementById("auth-daily-goal-streak-note"),
  authDailyGoalStrip: document.getElementById("auth-daily-goal-strip"),
  authDailyGoalDays: document.getElementById("auth-daily-goal-days"),
  studentTutorCodeInput: document.getElementById("student-tutor-code-input"),
  studentLinkTutorBtn: document.getElementById("student-link-tutor-btn"),
  studentTutorLinkStatus: document.getElementById("student-tutor-link-status"),
  studentAssignmentList: document.getElementById("student-assignment-list"),
  tutorCodeValue: document.getElementById("tutor-code-value"),
  tutorRefreshStudentsBtn: document.getElementById("tutor-refresh-students-btn"),
  tutorStudentList: document.getElementById("tutor-student-list"),
  tutorStatus: document.getElementById("tutor-status"),
  tutorStudentSummary: document.getElementById("tutor-student-summary"),
  tutorStudentGames: document.getElementById("tutor-student-games"),
  tutorAssignOperation: document.getElementById("tutor-assign-operation"),
  tutorAssignLevel: document.getElementById("tutor-assign-level"),
  tutorAssignMode: document.getElementById("tutor-assign-mode"),
  tutorAssignAddBtn: document.getElementById("tutor-assign-add-btn"),
  tutorAssignSpacedBtn: document.getElementById("tutor-assign-spaced-btn"),
  tutorAssignmentList: document.getElementById("tutor-assignment-list"),
  tutorBlockOperation: document.getElementById("tutor-block-operation"),
  tutorBlockLevel: document.getElementById("tutor-block-level"),
  tutorBlockAddBtn: document.getElementById("tutor-block-add-btn"),
  tutorBlockClearBtn: document.getElementById("tutor-block-clear-btn"),
  tutorBlockList: document.getElementById("tutor-block-list"),
  authOpenJourney: document.getElementById("auth-open-journey"),
  authUserEmail: document.getElementById("auth-user-email"),
  authSignout: document.getElementById("auth-signout"),
};

function createCompatPlaceholderElement(key) {
  const lower = String(key || "").toLowerCase();
  let tag = "div";
  if (lower.includes("form")) {
    tag = "form";
  } else if (
    lower.includes("input") ||
    lower.endsWith("email") ||
    lower.endsWith("password") ||
    lower.endsWith("value")
  ) {
    tag = "input";
  } else if (
    lower.includes("btn") ||
    lower.includes("close") ||
    lower.includes("back") ||
    lower.includes("toggle") ||
    lower.includes("down") ||
    lower.includes("up") ||
    lower.includes("submit") ||
    lower.includes("google") ||
    lower.includes("apple") ||
    lower.includes("student") ||
    lower.includes("tutor")
  ) {
    tag = "button";
  }
  const element = document.createElement(tag);
  if (tag === "button") element.type = "button";
  element.classList.add("hidden", "compat-placeholder");
  element.dataset.compat = "1";
  return element;
}

function ensureCompatElementReferences(node = el, path = []) {
  if (!node || typeof node !== "object") return;
  let placeholderRoot = document.getElementById("__compat-placeholder-root");
  if (!placeholderRoot) {
    placeholderRoot = document.createElement("div");
    placeholderRoot.id = "__compat-placeholder-root";
    placeholderRoot.className = "hidden";
    document.body.append(placeholderRoot);
  }

  for (const [key, value] of Object.entries(node)) {
    if (value === null) {
      const placeholder = createCompatPlaceholderElement(key);
      placeholder.dataset.compatPath = [...path, key].join(".");
      placeholderRoot.append(placeholder);
      node[key] = placeholder;
      continue;
    }

    const isNodeList = typeof NodeList !== "undefined" && value instanceof NodeList;
    const isElement = typeof Element !== "undefined" && value instanceof Element;
    if (isNodeList || isElement || Array.isArray(value)) continue;
    if (value && typeof value === "object") ensureCompatElementReferences(value, [...path, key]);
  }
}

function menuLabelForOperation(operation, fallback = "") {
  const raw = String(OPERATION_LABELS[operation] || OPERATION_CARD_LABELS[operation] || fallback || operation || "");
  return raw
    .replace(/^Operations:\s*/i, "")
    .replace(/^Operations Multiplication:\s*/i, "")
    .replace(/^Operations Division:\s*/i, "")
    .replace(/^Operations Subtraction:\s*/i, "")
    .replace(/^Fractions Add:\s*/i, "")
    .replace(/^Fractions Sub:\s*/i, "")
    .replace(/^Fractions Conv:\s*/i, "")
    .trim();
}

function buildSheetMenuOverlay({
  overlayId,
  closeId,
  titleId,
  title,
  subtitle,
  gridId,
  buttonAttribute,
  buttons,
}) {
  const overlay = document.createElement("div");
  overlay.id = overlayId;
  overlay.className = "sheet-overlay hidden";
  overlay.setAttribute("aria-hidden", "true");

  const panel = document.createElement("div");
  panel.className = "fractions-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", titleId);

  const header = document.createElement("header");
  header.className = "settings-header";

  const close = document.createElement("button");
  close.id = closeId;
  close.className = "icon-btn sheet-back";
  close.type = "button";
  close.setAttribute("aria-label", `Close ${title.toLowerCase()} menu`);
  close.textContent = "‹";

  const h2 = document.createElement("h2");
  h2.id = titleId;
  h2.textContent = title;

  header.append(close, h2);
  panel.append(header);

  const subtitleEl = document.createElement("p");
  subtitleEl.className = "quest-subtitle";
  subtitleEl.textContent = subtitle;
  panel.append(subtitleEl);

  const grid = document.createElement("div");
  grid.id = gridId;
  grid.className = "fractions-mode-grid";

  for (const item of Array.isArray(buttons) ? buttons : []) {
    const value = String(item && item.value ? item.value : "");
    const label = String(item && item.label ? item.label : value);
    if (!value) continue;
    const button = document.createElement("button");
    button.className = "settings-action-btn";
    button.type = "button";
    button.setAttribute(buttonAttribute, value);
    button.textContent = label;
    grid.append(button);
  }

  panel.append(grid);
  overlay.append(panel);
  return overlay;
}

function upsertSheetMenuOverlay(definition) {
  const {
    overlayId,
    overlayKey,
    closeId,
    closeKey,
    gridId,
    gridKey,
  } = definition;
  const titleId = `${overlayId}-title`;
  const overlay = buildSheetMenuOverlay({ ...definition, titleId });
  const existing = document.getElementById(overlayId);
  if (existing) existing.replaceWith(overlay);
  else document.body.append(overlay);

  el[overlayKey] = overlay;
  el[closeKey] = overlay.querySelector(`#${closeId}`);
  el[gridKey] = overlay.querySelector(`#${gridId}`);
}

function buildMissingMenuOverlays() {
  const defs = [
    {
      overlayId: "lessons-overlay",
      overlayKey: "lessonsOverlay",
      closeId: "lessons-close",
      closeKey: "lessonsClose",
      gridId: "lessons-mode-grid",
      gridKey: "lessonsModeGrid",
      title: "Lessons",
      subtitle: "Pick a step-by-step lesson track.",
      buttonAttribute: "data-lesson-operation",
      buttons: [
        { value: "lessonAddition", label: "Lesson: Addition" },
        { value: "lessonSubtraction", label: "Lesson: Subtraction" },
        { value: "lessonMultiplication", label: "Lesson: Multiplication" },
        { value: "lessonDivision", label: "Lesson: Division" },
        { value: "lessonFractions", label: "Lesson: Fractions" },
        { value: "lessonAreaModels", label: "Lesson: Area Models" },
      ],
    },
    {
      overlayId: "fractions-overlay",
      overlayKey: "fractionsOverlay",
      closeId: "fractions-close",
      closeKey: "fractionsClose",
      gridId: "fractions-mode-grid",
      gridKey: "fractionsModeGrid",
      title: "Fractions",
      subtitle: "Pick the fraction skill to practice.",
      buttonAttribute: "data-fraction-operation",
      buttons: [
        { value: "fracAddMenu", label: "Fractions Addition (Like Denominators)" },
        { value: "fracSubMenu", label: "Fractions Subtraction (Like Denominators)" },
        { value: "fracMul", label: "Multiply Fractions" },
        { value: "fracDiv", label: "Divide Fractions" },
        { value: "fracConvMenu", label: "Fractions & Mixed Numbers" },
        { value: "fracSimpMenu", label: "Simplify Fractions" },
        { value: "fracEqMenu", label: "Equivalent Fractions" },
        { value: "fracOneMinus", label: "1 Minus" },
      ],
    },
    {
      overlayId: "fraction-add-overlay",
      overlayKey: "fractionAddOverlay",
      closeId: "fraction-add-close",
      closeKey: "fractionAddClose",
      gridId: "fraction-add-mode-grid",
      gridKey: "fractionAddModeGrid",
      title: "Fractions Addition",
      subtitle: "Pick the addition fraction skill.",
      buttonAttribute: "data-fraction-add-operation",
      buttons: [
        { value: "fracAddLike", label: "Add Like Fractions" },
        { value: "fracAddFractionsAndMixed", label: "Add Fractions and Mixed Numbers" },
        { value: "fracAddMixedNumbers", label: "Add Mixed Numbers" },
        { value: "fracAddCompleteWholeImproper", label: "Completing Whole Numbers (Improper Fractions)" },
        { value: "fracAddCompleteWholeMixed", label: "Completing Whole Numbers (Mixed Numbers)" },
      ],
    },
    {
      overlayId: "fraction-sub-overlay",
      overlayKey: "fractionSubOverlay",
      closeId: "fraction-sub-close",
      closeKey: "fractionSubClose",
      gridId: "fraction-sub-mode-grid",
      gridKey: "fractionSubModeGrid",
      title: "Fractions Subtraction",
      subtitle: "Pick the subtraction fraction skill.",
      buttonAttribute: "data-fraction-sub-operation",
      buttons: [
        { value: "fracSubLike", label: "Subtract Like Fractions" },
        { value: "fracSubFromWholeNumbers", label: "Subtract Fractions from Whole Numbers" },
        { value: "fracSubFromMixedNumbers", label: "Subtract Fractions from Mixed Numbers" },
        { value: "fracSubMixedFromWholeNumbers", label: "Subtract Mixed Numbers from Whole Numbers" },
        { value: "fracSubMixedNumbers", label: "Subtract Mixed Numbers" },
        { value: "fracSubMixedMissingNumber", label: "Subtract Mixed Numbers (Missing Number)" },
      ],
    },
    {
      overlayId: "fraction-convert-overlay",
      overlayKey: "fractionConvertOverlay",
      closeId: "fraction-convert-close",
      closeKey: "fractionConvertClose",
      gridId: "fraction-convert-mode-grid",
      gridKey: "fractionConvertModeGrid",
      title: "Fractions & Mixed Numbers",
      subtitle: "Pick a conversion skill.",
      buttonAttribute: "data-fraction-convert-operation",
      buttons: [
        { value: "fracConvMixedToFractions", label: "Mixed Numbers to Fractions" },
        { value: "fracConvMixedToFractionsHarder", label: "Mixed Numbers to Fractions (Harder)" },
        { value: "fracConvFractionsToMixed", label: "Fractions to Mixed Numbers" },
        { value: "fracConvFractionsToMixedHarder", label: "Fractions to Mixed Numbers (Harder)" },
      ],
    },
    {
      overlayId: "fraction-simplify-overlay",
      overlayKey: "fractionSimplifyOverlay",
      closeId: "fraction-simplify-close",
      closeKey: "fractionSimplifyClose",
      gridId: "fraction-simplify-mode-grid",
      gridKey: "fractionSimplifyModeGrid",
      title: "Simplify Fractions",
      subtitle: "Pick a simplify skill.",
      buttonAttribute: "data-fraction-simplify-operation",
      buttons: [
        { value: "fracSimpProper", label: "Simplify Proper Fractions" },
        { value: "fracSimpProperImproper", label: "Simplify Proper and Improper Fractions" },
      ],
    },
    {
      overlayId: "fraction-equivalent-overlay",
      overlayKey: "fractionEquivalentOverlay",
      closeId: "fraction-equivalent-close",
      closeKey: "fractionEquivalentClose",
      gridId: "fraction-equivalent-mode-grid",
      gridKey: "fractionEquivalentModeGrid",
      title: "Equivalent Fractions",
      subtitle: "Pick an equivalent-fractions skill.",
      buttonAttribute: "data-fraction-equivalent-operation",
      buttons: [
        { value: "fracEqTwo", label: "Equivalent Fractions" },
        { value: "fracEqThree", label: "Equivalent Fractions (3 Fractions)" },
      ],
    },
    {
      overlayId: "numbers-overlay",
      overlayKey: "numbersOverlay",
      closeId: "numbers-close",
      closeKey: "numbersClose",
      gridId: "numbers-mode-grid",
      gridKey: "numbersModeGrid",
      title: "Numbers",
      subtitle: "Pick the numbers skill to practice.",
      buttonAttribute: "data-number-operation",
      buttons: [
        { value: "numAdd10", label: "Add Up To 10" },
        { value: "numDouble", label: "Double Facts" },
        { value: "numDoublePlus1", label: "Double Facts + 1" },
        { value: "numSplit", label: "Number Splits" },
        { value: "numFindTens", label: "Finding Tens" },
        { value: "numSkip10From10", label: "Skip Count by 10 (Start 1-10)" },
        { value: "numSkip10From100", label: "Skip Count by 10 (Start 1-100)" },
        { value: "numSkip20", label: "Skip Count by 20" },
        { value: "numSkip25", label: "Skip Count by 25 (Start at 25s)" },
        { value: "numSkip50", label: "Skip Count by 50 (Start at 50s)" },
        { value: "numSkip100", label: "Skip Count by 100" },
        { value: "numBack2", label: "Count Backwards by 2" },
        { value: "numBack5", label: "Count Backwards by 5" },
        { value: "numBack10", label: "Count Backwards by 10" },
        { value: "numExpandToStandard3", label: "Expansion to Standard 3 Digit" },
        { value: "numExpandToStandard4", label: "Expansion to Standard 4 Digit" },
        { value: "numExpandToStandard5", label: "Expansion to Standard 5 Digit" },
        { value: "numExpandToStandard6", label: "Expansion to Standard 6 Digit" },
        { value: "numExpandMissingToStandard3", label: "Find Missing in Expanded Form 3 Digit" },
        { value: "numExpandMissingToStandard4", label: "Find Missing in Expanded Form 4 Digit" },
        { value: "numExpandMissingToStandard5", label: "Find Missing in Expanded Form 5 Digit" },
        { value: "numExpandMissingToStandard6", label: "Find Missing in Expanded Form 6 Digit" },
        { value: "expandedMenu", label: "Expanded Form" },
      ],
    },
    {
      overlayId: "expanded-overlay",
      overlayKey: "expandedOverlay",
      closeId: "expanded-close",
      closeKey: "expandedClose",
      gridId: "expanded-mode-grid",
      gridKey: "expandedModeGrid",
      title: "Expanded Form",
      subtitle: "Pick the expanded-form style.",
      buttonAttribute: "data-expanded-operation",
      buttons: [
        { value: "numExpandedNumeric", label: "Numeric Form" },
        { value: "numExpandedWords", label: "Place-Value Words" },
        { value: "numExpandedMultiply", label: "Multiply Form" },
      ],
    },
    {
      overlayId: "trailing-zeros-overlay",
      overlayKey: "trailingZerosOverlay",
      closeId: "trailing-zeros-close",
      closeKey: "trailingZerosClose",
      gridId: "trailing-zeros-mode-grid",
      gridKey: "trailingZerosModeGrid",
      title: "Trailing Zeros",
      subtitle: "Pick a trailing-zeros missing-value skill.",
      buttonAttribute: "data-trailing-operation",
      buttons: TRAILING_ZERO_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "factors-overlay",
      overlayKey: "factorsOverlay",
      closeId: "factors-close",
      closeKey: "factorsClose",
      gridId: "factors-mode-grid",
      gridKey: "factorsModeGrid",
      title: "Factors",
      subtitle: "Pick the factoring or multiples skill to practice.",
      buttonAttribute: "data-factor-operation",
      buttons: FACTOR_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "missing-parts-overlay",
      overlayKey: "missingPartsOverlay",
      closeId: "missing-parts-close",
      closeKey: "missingPartsClose",
      gridId: "missing-parts-mode-grid",
      gridKey: "missingPartsModeGrid",
      title: "Operations With Missing Parts",
      subtitle: "Pick the missing-part operation to practice.",
      buttonAttribute: "data-missing-operation",
      buttons: MISSING_PARTS_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "times-as-overlay",
      overlayKey: "timesAsOverlay",
      closeId: "times-as-close",
      closeKey: "timesAsClose",
      gridId: "times-as-mode-grid",
      gridKey: "timesAsModeGrid",
      title: "Times As",
      subtitle: "Pick the solution style.",
      buttonAttribute: "data-times-as-operation",
      buttons: TIMES_AS_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "area-models-overlay",
      overlayKey: "areaModelsOverlay",
      closeId: "area-models-close",
      closeKey: "areaModelsClose",
      gridId: "area-models-mode-grid",
      gridKey: "areaModelsModeGrid",
      title: "Area Models",
      subtitle: "Pick the area-model skill.",
      buttonAttribute: "data-area-model-operation",
      buttons: [
        { value: "areaModelCreateRectangle", label: menuLabelForOperation("areaModelCreateRectangle") },
        { value: "areaModelFillValues", label: menuLabelForOperation("areaModelFillValues") },
        { value: "areaModelSectionAreas", label: menuLabelForOperation("areaModelSectionAreas") },
        { value: "areaModelTotalArea", label: menuLabelForOperation("areaModelTotalArea") },
      ],
    },
    {
      overlayId: "area-model-operations-overlay",
      overlayKey: "areaModelOperationsOverlay",
      closeId: "area-model-operations-close",
      closeKey: "areaModelOperationsClose",
      gridId: "area-model-operations-mode-grid",
      gridKey: "areaModelOperationsModeGrid",
      title: "Operations",
      subtitle: "Pick the operation skill group.",
      buttonAttribute: "data-area-model-operations-operation",
      buttons: [
        { value: "areaModelOperationsAdditionMenu", label: "Addition" },
        { value: "areaModelOperationsSubtractionMenu", label: "Subtraction" },
        { value: "areaModelOperationsMultiplicationMenu", label: "Multiplication" },
        { value: "areaModelOperationsDivisionMenu", label: "Division" },
      ],
    },
    {
      overlayId: "area-model-addition-overlay",
      overlayKey: "areaModelAdditionOverlay",
      closeId: "area-model-addition-close",
      closeKey: "areaModelAdditionClose",
      gridId: "area-model-addition-mode-grid",
      gridKey: "areaModelAdditionModeGrid",
      title: "Operations: Addition",
      subtitle: "Pick the addition subsection.",
      buttonAttribute: "data-area-model-addition-operation",
      buttons: AREA_MODEL_ADDITION_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "area-model-subtraction-overlay",
      overlayKey: "areaModelSubtractionOverlay",
      closeId: "area-model-subtraction-close",
      closeKey: "areaModelSubtractionClose",
      gridId: "area-model-subtraction-mode-grid",
      gridKey: "areaModelSubtractionModeGrid",
      title: "Operations: Subtraction",
      subtitle: "Pick the subtraction subsection.",
      buttonAttribute: "data-area-model-subtraction-operation",
      buttons: AREA_MODEL_SUBTRACTION_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "area-model-multiplication-overlay",
      overlayKey: "areaModelMultiplicationOverlay",
      closeId: "area-model-multiplication-close",
      closeKey: "areaModelMultiplicationClose",
      gridId: "area-model-multiplication-mode-grid",
      gridKey: "areaModelMultiplicationModeGrid",
      title: "Operations: Multiplication",
      subtitle: "Pick the multiplication subsection.",
      buttonAttribute: "data-area-model-multiplication-operation",
      buttons: AREA_MODEL_MULTIPLICATION_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
    {
      overlayId: "area-model-division-overlay",
      overlayKey: "areaModelDivisionOverlay",
      closeId: "area-model-division-close",
      closeKey: "areaModelDivisionClose",
      gridId: "area-model-division-mode-grid",
      gridKey: "areaModelDivisionModeGrid",
      title: "Operations: Division",
      subtitle: "Pick the division subsection.",
      buttonAttribute: "data-area-model-division-operation",
      buttons: AREA_MODEL_DIVISION_OPERATION_KEYS.map((operation) => ({ value: operation, label: menuLabelForOperation(operation) })),
    },
  ];

  for (const definition of defs) upsertSheetMenuOverlay(definition);
}

function init() {
  ensureCompatElementReferences();
  const runInitStep = (label, fn) => {
    try {
      fn();
    } catch (error) {
      // Keep the app interactive even if a non-critical section fails to initialize.
      console.error(`[init] ${label} failed`, error);
    }
  };

  runInitStep("applyAppSettings", applyAppSettings);
  runInitStep("primeSpeechVoices", primeSpeechVoices);
  runInitStep("buildMissingMenuOverlays", buildMissingMenuOverlays);
  runInitStep("renderCards", renderCards);
  runInitStep("bindEvents", bindEvents);
  runInitStep("renderFocusGrid", renderFocusGrid);
  runInitStep("renderSetup", renderSetup);
  runInitStep("renderInsights", renderInsights);
  runInitStep("renderJourney", renderJourney);
  runInitStep("renderDailyQuestTracker", renderDailyQuestTracker);
  runInitStep("renderAuth", renderAuth);
  runInitStep("initAuth", initAuth);
  runInitStep("registerServiceWorker", registerServiceWorker);
}

function bindEvents() {
  el.cardsToggle.addEventListener("click", () => {
    state.showExtras = !state.showExtras;
    renderCards();
  });
  el.lessonsBtn.addEventListener("click", openLessonsOverlay);
  el.dockLessonsBtn.addEventListener("click", () => {
    state.showExtras = true;
    renderCards();
    if (state.currentScreen !== "home") switchScreen("home");
    openLessonsOverlay();
  });
  el.dockTrainingBtn.addEventListener("click", () => {
    state.showExtras = true;
    renderCards();
    if (state.currentScreen !== "home") switchScreen("home");
  });

  el.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });
  el.profileBtn.addEventListener("click", openAuthOverlay);
  el.dailyQuestBtn.addEventListener("click", openQuestOverlay);
  el.homeSettingsBtn.addEventListener("click", openSettingsOverlay);
  el.setupAccountBtn.addEventListener("click", openAuthOverlay);
  el.openCustomize.addEventListener("click", openCustomizeOverlay);

  el.openInsightsHome.addEventListener("click", () => openInsights("scoreboard"));
  el.openInsightsSetup.addEventListener("click", () => openInsights("progress"));

  el.setupBack.addEventListener("click", () => switchScreen("home"));
  el.practiceBack.addEventListener("click", () => {
    stopSpeech();
    stopTimer();
    switchScreen("setup");
  });

  el.levelPicks.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-level]");
    if (!button) return;
    state.level = Number(button.dataset.level);
    renderSetup();
  });

  el.customizeLevelPicks.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-customize-level]");
    if (!button) return;
    state.customizeLevel = clampNumber(Number(button.dataset.customizeLevel) || 1, 1, 3);
    renderSetup();
  });

  el.focusGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-number]");
    if (!button) return;

    const number = Number(button.dataset.number);
    if (state.focusNumbers.includes(number)) {
      if (state.focusNumbers.length === 1) return;
      state.focusNumbers = state.focusNumbers.filter((n) => n !== number);
    } else {
      state.focusNumbers = [...state.focusNumbers, number].sort((a, b) => a - b);
    }
    renderSetup();
  });

  el.fractionDenAny.addEventListener("click", () => {
    state.fractionCustomize.denominatorMode = "any";
    renderSetup();
  });
  el.fractionDenCommon.addEventListener("click", () => {
    state.fractionCustomize.denominatorMode = "common";
    renderSetup();
  });
  el.fractionDenUncommon.addEventListener("click", () => {
    state.fractionCustomize.denominatorMode = "uncommon";
    renderSetup();
  });
  el.fractionFormPicks.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-form]");
    if (!button) return;
    const key = String(button.dataset.fractionForm || "");
    if (!FRACTION_FORM_KEYS.includes(key)) return;
    const forms = normalizeFractionForms(state.fractionCustomize.forms);
    forms[key] = !forms[key];
    if (!forms.proper && !forms.improper && !forms.mixed) forms[key] = true;
    state.fractionCustomize.forms = forms;
    renderSetup();
  });

  el.depthDown.addEventListener("click", () => {
    state.tableDepth = Math.max(3, state.tableDepth - 1);
    renderSetup();
  });

  el.depthUp.addEventListener("click", () => {
    state.tableDepth = Math.min(30, state.tableDepth + 1);
    renderSetup();
  });

  el.shuffleNo.addEventListener("click", () => {
    state.shuffle = false;
    renderSetup();
  });

  el.shuffleYes.addEventListener("click", () => {
    state.shuffle = true;
    renderSetup();
  });

  el.modeTimed.addEventListener("click", () => {
    state.timed = true;
    renderSetup();
  });

  el.modeUntimed.addEventListener("click", () => {
    state.timed = false;
    renderSetup();
  });

  el.deliveryVisual.addEventListener("click", () => {
    state.deliveryMode = "visual";
    renderSetup();
  });

  el.deliveryAudio.addEventListener("click", () => {
    state.deliveryMode = "audio";
    renderSetup();
  });

  el.timeDown.addEventListener("click", () => {
    const currentMinutes = getTimedMinutes();
    setTimedMinutes(currentMinutes - 1);
    renderSetup();
  });
  el.timeUp.addEventListener("click", () => {
    const currentMinutes = getTimedMinutes();
    setTimedMinutes(currentMinutes + 1);
    renderSetup();
  });
  el.questionDown.addEventListener("click", () => {
    state.totalQuestions = clampNumber(state.totalQuestions - 1, 1, 100);
    renderSetup();
  });
  el.questionUp.addEventListener("click", () => {
    state.totalQuestions = clampNumber(state.totalQuestions + 1, 1, 100);
    renderSetup();
  });

  el.startBtn.addEventListener("click", startSession);
  el.playAgainBtn.addEventListener("click", startSession);
  el.redoIncorrectBtn.addEventListener("click", startRedoIncorrectSession);
  el.resultStatsBtn.addEventListener("click", () => openInsights("history"));
  el.homeBtn.addEventListener("click", () => switchScreen("home"));

  el.answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitAnswer();
    }
  });

  el.keypad.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-key]");
    if (!button) return;
    processKey(button.dataset.key);
  });

  el.areaModelChoiceBoard.addEventListener("click", (event) => {
    const choiceButton = event.target.closest("button[data-choice-index]");
    if (choiceButton) {
      const choiceIndex = Number(choiceButton.dataset.choiceIndex);
      submitChoiceAnswer(choiceIndex);
      return;
    }

    const slotButton = event.target.closest("button[data-fill-slot]");
    if (slotButton) {
      selectAreaFillSlot(String(slotButton.dataset.fillSlot || ""));
      return;
    }

    const valueButton = event.target.closest("button[data-fill-choice-id]");
    if (valueButton) {
      applyAreaFillChoice(String(valueButton.dataset.fillChoiceId || ""));
      return;
    }

    const sectionSlotButton = event.target.closest("button[data-section-slot]");
    if (sectionSlotButton) {
      selectAreaSectionSlot(Number(sectionSlotButton.dataset.sectionSlot));
      return;
    }

    const sectionValueButton = event.target.closest("button[data-section-choice-id]");
    if (sectionValueButton) {
      applyAreaSectionChoice(String(sectionValueButton.dataset.sectionChoiceId || ""));
      return;
    }

    if (event.target.closest("button[data-fill-submit]")) {
      submitAreaFillAnswer();
      return;
    }

    if (event.target.closest("button[data-fill-clear]")) {
      clearAreaFillSelections();
      return;
    }

    if (event.target.closest("button[data-section-submit]")) {
      submitAreaSectionAnswer();
      return;
    }

    if (event.target.closest("button[data-section-clear]")) clearAreaSectionSelections();
  });

  el.insightsBack.addEventListener("click", () => {
    const target = state.previousScreen || "home";
    switchScreen(target);
  });

  el.openJourney.addEventListener("click", () => {
    renderJourney();
    switchScreen("journey");
  });

  el.journeyBack.addEventListener("click", () => {
    renderInsights();
    switchScreen("insights");
  });
  el.journeyAccountBtn.addEventListener("click", openAuthOverlay);
  if (el.journeySetDailyGoal) el.journeySetDailyGoal.addEventListener("click", openDailyGoalOverlay);
  el.journeyBuySaver.addEventListener("click", buyStreakSaver);
  el.journeyUseSaver.addEventListener("click", useStreakSaverForToday);

  el.dailyGoalClose.addEventListener("click", closeDailyGoalOverlay);
  el.dailyGoalOverlay.addEventListener("click", (event) => {
    if (event.target === el.dailyGoalOverlay) closeDailyGoalOverlay();
  });
  el.dailyGoalDown.addEventListener("click", () => adjustDailyGoalDraft(-1));
  el.dailyGoalUp.addEventListener("click", () => adjustDailyGoalDraft(1));
  el.dailyGoalSave.addEventListener("click", saveDailyGoalFromOverlay);

  el.lessonsClose.addEventListener("click", closeLessonsOverlay);
  el.lessonsOverlay.addEventListener("click", (event) => {
    if (event.target === el.lessonsOverlay) closeLessonsOverlay();
  });
  el.lessonsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-lesson-operation]");
    if (!button) return;
    const operation = String(button.dataset.lessonOperation || "");
    selectLessonOperation(operation);
  });

  el.fractionsClose.addEventListener("click", closeFractionsOverlay);
  el.fractionsOverlay.addEventListener("click", (event) => {
    if (event.target === el.fractionsOverlay) closeFractionsOverlay();
  });
  el.fractionsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-operation]");
    if (!button) return;
    const operation = String(button.dataset.fractionOperation || "");
    selectFractionOperation(operation);
  });
  el.fractionAddClose.addEventListener("click", closeFractionAddOverlay);
  el.fractionAddOverlay.addEventListener("click", (event) => {
    if (event.target === el.fractionAddOverlay) closeFractionAddOverlay();
  });
  el.fractionAddModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-add-operation]");
    if (!button) return;
    const operation = String(button.dataset.fractionAddOperation || "");
    selectFractionAddOperation(operation);
  });
  el.fractionSubClose.addEventListener("click", closeFractionSubOverlay);
  el.fractionSubOverlay.addEventListener("click", (event) => {
    if (event.target === el.fractionSubOverlay) closeFractionSubOverlay();
  });
  el.fractionSubModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-sub-operation]");
    if (!button) return;
    const operation = String(button.dataset.fractionSubOperation || "");
    selectFractionSubOperation(operation);
  });
  el.fractionConvertClose.addEventListener("click", closeFractionConvertOverlay);
  el.fractionConvertOverlay.addEventListener("click", (event) => {
    if (event.target === el.fractionConvertOverlay) closeFractionConvertOverlay();
  });
  el.fractionConvertModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-convert-operation]");
    if (!button) return;
    const operation = String(button.dataset.fractionConvertOperation || "");
    selectFractionConvertOperation(operation);
  });
  el.fractionSimplifyClose.addEventListener("click", closeFractionSimplifyOverlay);
  el.fractionSimplifyOverlay.addEventListener("click", (event) => {
    if (event.target === el.fractionSimplifyOverlay) closeFractionSimplifyOverlay();
  });
  el.fractionSimplifyModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-simplify-operation]");
    if (!button) return;
    const operation = String(button.dataset.fractionSimplifyOperation || "");
    selectFractionSimplifyOperation(operation);
  });
  el.fractionEquivalentClose.addEventListener("click", closeFractionEquivalentOverlay);
  el.fractionEquivalentOverlay.addEventListener("click", (event) => {
    if (event.target === el.fractionEquivalentOverlay) closeFractionEquivalentOverlay();
  });
  el.fractionEquivalentModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-fraction-equivalent-operation]");
    if (!button) return;
    const operation = String(button.dataset.fractionEquivalentOperation || "");
    selectFractionEquivalentOperation(operation);
  });
  el.numbersClose.addEventListener("click", closeNumbersOverlay);
  el.numbersOverlay.addEventListener("click", (event) => {
    if (event.target === el.numbersOverlay) closeNumbersOverlay();
  });
  el.numbersModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-number-operation]");
    if (!button) return;
    const operation = String(button.dataset.numberOperation || "");
    selectNumbersOperation(operation);
  });
  el.expandedClose.addEventListener("click", closeExpandedOverlay);
  el.expandedOverlay.addEventListener("click", (event) => {
    if (event.target === el.expandedOverlay) closeExpandedOverlay();
  });
  el.expandedModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-expanded-operation]");
    if (!button) return;
    const operation = String(button.dataset.expandedOperation || "");
    selectExpandedOperation(operation);
  });
  el.trailingZerosClose.addEventListener("click", closeTrailingZerosOverlay);
  el.trailingZerosOverlay.addEventListener("click", (event) => {
    if (event.target === el.trailingZerosOverlay) closeTrailingZerosOverlay();
  });
  el.trailingZerosModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-trailing-operation]");
    if (!button) return;
    const operation = String(button.dataset.trailingOperation || "");
    selectTrailingZerosOperation(operation);
  });
  el.factorsClose.addEventListener("click", closeFactorsOverlay);
  el.factorsOverlay.addEventListener("click", (event) => {
    if (event.target === el.factorsOverlay) closeFactorsOverlay();
  });
  el.factorsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-factor-operation]");
    if (!button) return;
    const operation = String(button.dataset.factorOperation || "");
    selectFactorsOperation(operation);
  });
  el.missingPartsClose.addEventListener("click", closeMissingPartsOverlay);
  el.missingPartsOverlay.addEventListener("click", (event) => {
    if (event.target === el.missingPartsOverlay) closeMissingPartsOverlay();
  });
  el.missingPartsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-missing-operation]");
    if (!button) return;
    const operation = String(button.dataset.missingOperation || "");
    selectMissingPartsOperation(operation);
  });
  el.timesAsClose.addEventListener("click", closeTimesAsOverlay);
  el.timesAsOverlay.addEventListener("click", (event) => {
    if (event.target === el.timesAsOverlay) closeTimesAsOverlay();
  });
  el.timesAsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-times-as-operation]");
    if (!button) return;
    const operation = String(button.dataset.timesAsOperation || "");
    selectTimesAsOperation(operation);
  });

  el.areaModelsClose.addEventListener("click", closeAreaModelsOverlay);
  el.areaModelsOverlay.addEventListener("click", (event) => {
    if (event.target === el.areaModelsOverlay) closeAreaModelsOverlay();
  });
  el.areaModelsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area-model-operation]");
    if (!button) return;
    const operation = String(button.dataset.areaModelOperation || "");
    selectAreaModelOperation(operation);
  });
  el.areaModelOperationsClose.addEventListener("click", closeAreaModelOperationsOverlay);
  el.areaModelOperationsOverlay.addEventListener("click", (event) => {
    if (event.target === el.areaModelOperationsOverlay) closeAreaModelOperationsOverlay();
  });
  el.areaModelOperationsModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area-model-operations-operation]");
    if (!button) return;
    const operation = String(button.dataset.areaModelOperationsOperation || "");
    selectAreaModelOperationsOperation(operation);
  });
  el.areaModelAdditionClose.addEventListener("click", closeAreaModelAdditionOverlay);
  el.areaModelAdditionOverlay.addEventListener("click", (event) => {
    if (event.target === el.areaModelAdditionOverlay) closeAreaModelAdditionOverlay();
  });
  el.areaModelAdditionModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area-model-addition-operation]");
    if (!button) return;
    const operation = String(button.dataset.areaModelAdditionOperation || "");
    selectAreaModelAdditionOperation(operation);
  });
  el.areaModelSubtractionClose.addEventListener("click", closeAreaModelSubtractionOverlay);
  el.areaModelSubtractionOverlay.addEventListener("click", (event) => {
    if (event.target === el.areaModelSubtractionOverlay) closeAreaModelSubtractionOverlay();
  });
  el.areaModelSubtractionModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area-model-subtraction-operation]");
    if (!button) return;
    const operation = String(button.dataset.areaModelSubtractionOperation || "");
    selectAreaModelSubtractionOperation(operation);
  });
  el.areaModelMultiplicationClose.addEventListener("click", closeAreaModelMultiplicationOverlay);
  el.areaModelMultiplicationOverlay.addEventListener("click", (event) => {
    if (event.target === el.areaModelMultiplicationOverlay) closeAreaModelMultiplicationOverlay();
  });
  el.areaModelMultiplicationModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area-model-multiplication-operation]");
    if (!button) return;
    const operation = String(button.dataset.areaModelMultiplicationOperation || "");
    selectAreaModelMultiplicationOperation(operation);
  });
  el.areaModelDivisionClose.addEventListener("click", closeAreaModelDivisionOverlay);
  el.areaModelDivisionOverlay.addEventListener("click", (event) => {
    if (event.target === el.areaModelDivisionOverlay) closeAreaModelDivisionOverlay();
  });
  el.areaModelDivisionModeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-area-model-division-operation]");
    if (!button) return;
    const operation = String(button.dataset.areaModelDivisionOperation || "");
    selectAreaModelDivisionOperation(operation);
  });

  el.customizeClose.addEventListener("click", closeCustomizeOverlay);
  el.customizeOverlay.addEventListener("click", (event) => {
    if (event.target === el.customizeOverlay) closeCustomizeOverlay();
  });
  el.customizeStandard.addEventListener("click", useStandardMode);
  el.customizeApply.addEventListener("click", applyCustomizeRestriction);

  el.settingsClose.addEventListener("click", closeSettingsOverlay);
  el.settingsOverlay.addEventListener("click", (event) => {
    if (event.target === el.settingsOverlay) closeSettingsOverlay();
  });
  for (const group of el.settingsToggles) {
    group.addEventListener("click", handleSettingsToggleClick);
  }
  el.settingsClearStats.addEventListener("click", clearScoresAndStreak);
  el.settingsOpenMedals.addEventListener("click", () => {
    closeSettingsOverlay();
    openAuthOverlay();
  });
  el.settingsReviewBtn.addEventListener("click", () => {
    closeSettingsOverlay();
    openInsights("trends");
  });

  el.questClose.addEventListener("click", closeQuestOverlay);
  el.questOverlay.addEventListener("click", (event) => {
    if (event.target === el.questOverlay) closeQuestOverlay();
  });
  el.questOpenMisses.addEventListener("click", () => {
    closeQuestOverlay();
    openInsights("misses");
  });

  el.insightsTabs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-insight-tab]");
    if (!button) return;
    state.insightsTab = button.dataset.insightTab;
    renderInsightsTabs();
  });

  el.progressGrid.addEventListener("click", (event) => {
    const tile = event.target.closest("button[data-detail]");
    if (!tile) return;
    flashFeedback(tile.dataset.detail, "correct", 700);
  });

  el.historyOperationFilter.addEventListener("change", (event) => {
    state.historyFilterOperation = String(event.target.value || "all");
    renderHistory();
  });
  el.historyDifficultyFilter.addEventListener("change", (event) => {
    state.historyFilterDifficulty = String(event.target.value || "all");
    renderHistory();
  });

  el.authClose.addEventListener("click", closeAuthOverlay);
  el.authOverlay.addEventListener("click", (event) => {
    if (event.target === el.authOverlay) closeAuthOverlay();
  });

  el.authModeSignin.addEventListener("click", () => setAuthMode("signin"));
  el.authModeSignup.addEventListener("click", () => setAuthMode("signup"));
  el.authRoleStudent.addEventListener("click", () => setSignupRole("student"));
  el.authRoleTutor.addEventListener("click", () => setSignupRole("tutor"));
  el.authAccountTabMedals.addEventListener("click", () => setAuthAccountTab("medals"));
  el.authAccountTabTracker.addEventListener("click", () => setAuthAccountTab("tracker"));
  el.authAccountTabTutor.addEventListener("click", () => setAuthAccountTab("tutor"));
  el.authDailyGoalDown.addEventListener("click", () => adjustDailyGoalSetting(-1));
  el.authDailyGoalUp.addEventListener("click", () => adjustDailyGoalSetting(1));
  el.studentLinkTutorBtn.addEventListener("click", linkCurrentStudentToTutorFromInput);
  el.studentTutorCodeInput.addEventListener("input", () => {
    const sanitized = sanitizeTutorCode(el.studentTutorCodeInput.value);
    if (el.studentTutorCodeInput.value !== sanitized) el.studentTutorCodeInput.value = sanitized;
  });
  el.tutorRefreshStudentsBtn.addEventListener("click", refreshTutorStudents);
  el.tutorAssignAddBtn.addEventListener("click", addTutorAssignmentToSelectedStudent);
  el.tutorAssignSpacedBtn.addEventListener("click", addTutorSpacedAssignmentToSelectedStudent);
  el.tutorBlockAddBtn.addEventListener("click", addTutorBlockToSelectedStudent);
  el.tutorBlockClearBtn.addEventListener("click", clearTutorBlocksForSelectedStudent);
  el.tutorStudentList.addEventListener("click", handleTutorStudentListClick);
  el.tutorStudentSummary.addEventListener("click", handleTutorStudentSummaryClick);
  el.tutorAssignmentList.addEventListener("click", handleTutorAssignmentListClick);
  el.tutorBlockList.addEventListener("click", handleTutorBlockListClick);
  el.authEmailForm.addEventListener("submit", handleEmailAuthSubmit);
  el.authGoogle.addEventListener("click", signInWithGoogle);
  el.authApple.addEventListener("click", signInWithApple);
  el.authSwitchRoleBtn.addEventListener("click", toggleCurrentAccountRole);
  el.authIconPicker.addEventListener("click", handleProfileIconPick);
  el.authOpenJourney.addEventListener("click", () => {
    closeAuthOverlay();
    renderJourney();
    switchScreen("journey");
  });
  el.authSignout.addEventListener("click", signOutCurrentUser);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!el.settingsOverlay.classList.contains("hidden")) {
      closeSettingsOverlay();
      return;
    }
    if (!el.dailyGoalOverlay.classList.contains("hidden")) {
      closeDailyGoalOverlay();
      return;
    }
    if (!el.lessonsOverlay.classList.contains("hidden")) {
      closeLessonsOverlay();
      return;
    }
    if (!el.fractionsOverlay.classList.contains("hidden")) {
      closeFractionsOverlay();
      return;
    }
    if (!el.fractionAddOverlay.classList.contains("hidden")) {
      closeFractionAddOverlay();
      return;
    }
    if (!el.fractionSubOverlay.classList.contains("hidden")) {
      closeFractionSubOverlay();
      return;
    }
    if (!el.fractionConvertOverlay.classList.contains("hidden")) {
      closeFractionConvertOverlay();
      return;
    }
    if (!el.fractionSimplifyOverlay.classList.contains("hidden")) {
      closeFractionSimplifyOverlay();
      return;
    }
    if (!el.fractionEquivalentOverlay.classList.contains("hidden")) {
      closeFractionEquivalentOverlay();
      return;
    }
    if (!el.numbersOverlay.classList.contains("hidden")) {
      closeNumbersOverlay();
      return;
    }
    if (!el.expandedOverlay.classList.contains("hidden")) {
      closeExpandedOverlay();
      return;
    }
    if (!el.trailingZerosOverlay.classList.contains("hidden")) {
      closeTrailingZerosOverlay();
      return;
    }
    if (!el.factorsOverlay.classList.contains("hidden")) {
      closeFactorsOverlay();
      return;
    }
    if (!el.missingPartsOverlay.classList.contains("hidden")) {
      closeMissingPartsOverlay();
      return;
    }
    if (!el.timesAsOverlay.classList.contains("hidden")) {
      closeTimesAsOverlay();
      return;
    }
    if (!el.areaModelAdditionOverlay.classList.contains("hidden")) {
      closeAreaModelAdditionOverlay();
      return;
    }
    if (!el.areaModelSubtractionOverlay.classList.contains("hidden")) {
      closeAreaModelSubtractionOverlay();
      return;
    }
    if (!el.areaModelMultiplicationOverlay.classList.contains("hidden")) {
      closeAreaModelMultiplicationOverlay();
      return;
    }
    if (!el.areaModelDivisionOverlay.classList.contains("hidden")) {
      closeAreaModelDivisionOverlay();
      return;
    }
    if (!el.areaModelOperationsOverlay.classList.contains("hidden")) {
      closeAreaModelOperationsOverlay();
      return;
    }
    if (!el.areaModelsOverlay.classList.contains("hidden")) {
      closeAreaModelsOverlay();
      return;
    }
    if (!el.customizeOverlay.classList.contains("hidden")) {
      closeCustomizeOverlay();
      return;
    }
    if (!el.questOverlay.classList.contains("hidden")) {
      closeQuestOverlay();
      return;
    }
    if (!el.authOverlay.classList.contains("hidden")) closeAuthOverlay();
  });
}

function renderCards() {
  const cards = state.showExtras ? EXTRA_CARDS : CLASSIC_CARDS;
  el.cardsList.innerHTML = "";

  for (const card of cards) {
    const button = document.createElement("button");
    button.className = "card-btn";
    button.textContent = card.label;
    if (card.locked) {
      button.disabled = true;
    } else {
      button.addEventListener("click", () => {
        try {
          if (card.key === "fractions") {
            if (isCompatPlaceholderElement(el.fractionsOverlay)) {
              state.currentOperation = "fracConvMixedToFractions";
              renderSetup();
              switchScreen("setup");
            } else {
              openFractionsOverlay();
            }
            return;
          }
          if (card.key === "numbers") {
            if (isCompatPlaceholderElement(el.numbersOverlay)) {
              state.currentOperation = "numAdd10";
              renderSetup();
              switchScreen("setup");
            } else {
              openNumbersOverlay();
            }
            return;
          }
          if (card.key === "trailingZeros") {
            if (isCompatPlaceholderElement(el.trailingZerosOverlay)) {
              state.currentOperation = "trailingMissingProduct";
              renderSetup();
              switchScreen("setup");
            } else {
              openTrailingZerosOverlay();
            }
            return;
          }
          if (card.key === "missingParts") {
            if (isCompatPlaceholderElement(el.missingPartsOverlay)) {
              state.currentOperation = "missingAddend";
              renderSetup();
              switchScreen("setup");
            } else {
              openMissingPartsOverlay();
            }
            return;
          }
          if (card.key === "timesAs") {
            if (isCompatPlaceholderElement(el.timesAsOverlay)) {
              state.currentOperation = "timesAsSolveMissingFactorBlank";
              renderSetup();
              switchScreen("setup");
            } else {
              openTimesAsOverlay();
            }
            return;
          }
          if (card.key === "areaModels") {
            if (isCompatPlaceholderElement(el.areaModelsOverlay)) {
              state.currentOperation = "areaModelCreateRectangle";
              renderSetup();
              switchScreen("setup");
            } else {
              openAreaModelsOverlay();
            }
            return;
          }
          if (card.key === "operations") {
            if (isCompatPlaceholderElement(el.areaModelOperationsOverlay)) {
              state.currentOperation = "areaModelOperationsAdd2Digit";
              renderSetup();
              switchScreen("setup");
            } else {
              openAreaModelOperationsOverlay();
            }
            return;
          }
          if (card.key === "factors") {
            if (isCompatPlaceholderElement(el.factorsOverlay)) {
              state.currentOperation = "factorFind4to50";
              renderSetup();
              switchScreen("setup");
            } else {
              openFactorsOverlay();
            }
            return;
          }
          state.currentOperation = card.key;
          renderSetup();
          switchScreen("setup");
        } catch (error) {
          console.error("[cards] open failed", error);
        }
      });
    }
    el.cardsList.appendChild(button);
  }

  el.cardsToggle.textContent = state.showExtras ? "Home" : "Training";
  if (el.lessonsBtn) el.lessonsBtn.classList.toggle("hidden", !state.showExtras);
  if (el.homeModeActions) el.homeModeActions.classList.toggle("split", state.showExtras);
}

function renderSetup() {
  state.totalQuestions = clampNumber(state.totalQuestions, 1, 100);
  setTimedMinutes(getTimedMinutes());
  state.customizeLevel = clampNumber(state.customizeLevel, 1, 3);
  const label = OPERATION_CARD_LABELS[state.currentOperation] || "Mental Math";
  el.setupTitle.textContent = label;
  state.fractionCustomize = normalizeFractionCustomizeSettings(state.fractionCustomize);

  for (const button of el.levelPicks.querySelectorAll("button[data-level]")) {
    const selected = Number(button.dataset.level) === state.level;
    button.classList.toggle("selected", selected);
  }

  const starText = "★".repeat(Math.max(1, Math.min(3, Number(state.level) || 1)));
  const customStarText = "★".repeat(Math.max(1, Math.min(3, Number(state.customizeLevel) || 1)));
  const focusCount = state.focusNumbers.length;
  const fractionMode = isFractionOperation(state.currentOperation);
  const operationsMode = isOperationsOperation(state.currentOperation);
  const areaModelMode = isAreaModelOperation(state.currentOperation);
  const noCustomizeMode = areaModelMode || operationsMode || isFactorOperation(state.currentOperation);
  const customizeText = noCustomizeMode
    ? "Customize: Not used for this section"
    : fractionMode
      ? state.fractionCustomize.enabled
        ? `Customize: ON (${formatFractionCustomizeSummary(state.fractionCustomize)})`
        : "Customize: Off (standard fractions)"
      : state.customizeRestrictionActive
        ? `Customize: ON (${customStarText} | ${focusCount} ${focusCount === 1 ? "number" : "numbers"})`
        : "Customize: Off (standard numbers)";
  el.openCustomize.textContent = customizeText;
  el.openCustomize.disabled = noCustomizeMode;
  el.openCustomize.classList.toggle(
    "customized",
    !noCustomizeMode && (fractionMode ? state.fractionCustomize.enabled : state.customizeRestrictionActive),
  );

  el.depthValue.textContent = String(state.tableDepth);
  el.shuffleYes.classList.toggle("selected", state.shuffle);
  el.shuffleNo.classList.toggle("selected", !state.shuffle);
  el.modeTimed.classList.toggle("selected", state.timed);
  el.modeUntimed.classList.toggle("selected", !state.timed);
  if (areaModelMode) state.deliveryMode = "visual";
  const audioMode = normalizeDeliveryMode(state.deliveryMode) === "audio";
  el.deliveryAudio.disabled = areaModelMode;
  el.deliveryVisual.disabled = false;
  el.deliveryVisual.classList.toggle("selected", !audioMode);
  el.deliveryAudio.classList.toggle("selected", audioMode);
  const minutes = getTimedMinutes();
  el.modeTimed.textContent = `Timed (${minutes} min)`;
  el.modeUntimed.textContent = `Untimed (${state.totalQuestions} problems)`;
  el.timeValue.textContent = String(minutes);
  el.questionValue.textContent = String(state.totalQuestions);
  updateAnswerInputMode();
  renderKeypadEntryMode();
  renderCustomizeStatus();
  renderFocusGrid();
  renderCustomizeControls();
}

function renderFocusGrid() {
  const symbol = getOperationSymbol(state.currentOperation);
  const isDivision = state.currentOperation === "div";
  el.focusGrid.innerHTML = "";
  for (let i = 1; i <= 12; i += 1) {
    const button = document.createElement("button");
    button.className = "chip focus-btn";
    button.textContent = isDivision ? `... ${symbol} ${i}` : `${i} ${symbol} ...`;
    button.dataset.number = String(i);
    if (state.focusNumbers.includes(i)) button.classList.add("selected");
    el.focusGrid.appendChild(button);
  }
}

function renderCustomizeControls() {
  const fractionMode = isFractionOperation(state.currentOperation);
  const noCustomizeMode =
    isAreaModelOperation(state.currentOperation) ||
    isOperationsOperation(state.currentOperation) ||
    isFactorOperation(state.currentOperation);
  for (const button of el.customizeLevelPicks.querySelectorAll("button[data-customize-level]")) {
    const selected = Number(button.dataset.customizeLevel) === Number(state.customizeLevel);
    button.classList.toggle("selected", selected);
  }

  el.customizeFocusLabel.classList.toggle("hidden", fractionMode || noCustomizeMode);
  el.focusGrid.classList.toggle("hidden", fractionMode || noCustomizeMode);
  el.fractionCustomizeSection.classList.toggle("hidden", !fractionMode);
  if (!fractionMode) return;

  const settings = normalizeFractionCustomizeSettings(state.fractionCustomize);
  state.fractionCustomize.denominatorMode = settings.denominatorMode;
  state.fractionCustomize.forms = settings.forms;

  el.fractionDenAny.classList.toggle("selected", settings.denominatorMode === "any");
  el.fractionDenCommon.classList.toggle("selected", settings.denominatorMode === "common");
  el.fractionDenUncommon.classList.toggle("selected", settings.denominatorMode === "uncommon");

  for (const button of el.fractionFormPicks.querySelectorAll("button[data-fraction-form]")) {
    const key = String(button.dataset.fractionForm || "");
    button.classList.toggle("selected", Boolean(settings.forms[key]));
  }
}

function switchScreen(screenName) {
  for (const [name, screen] of Object.entries(el.screens)) {
    screen.classList.toggle("active", name === screenName);
  }

  state.currentScreen = screenName;
  const analyticsMode = screenName === "insights" || screenName === "journey";
  document.body.classList.toggle("analytics-mode", analyticsMode);

  if (screenName === "practice") {
    setTimeout(() => {
      if (!el.answerBar.classList.contains("hidden")) el.answerInput.focus();
    }, 50);
  }
}

function openInsights(tabName = "scoreboard") {
  state.previousScreen = state.currentScreen;
  state.insightsTab = tabName;
  renderInsights();
  switchScreen("insights");
}

function isCompatPlaceholderElement(node) {
  return Boolean(node && node.dataset && node.dataset.compat === "1");
}

function openCustomizeOverlay() {
  if (
    isAreaModelOperation(state.currentOperation) ||
    isOperationsOperation(state.currentOperation) ||
    isFactorOperation(state.currentOperation)
  ) return;
  renderSetup();
  el.customizeOverlay.classList.remove("hidden");
  el.customizeOverlay.setAttribute("aria-hidden", "false");
}

function closeCustomizeOverlay() {
  el.customizeOverlay.classList.add("hidden");
  el.customizeOverlay.setAttribute("aria-hidden", "true");
}

function applyCustomizeRestriction() {
  if (isFractionOperation(state.currentOperation)) {
    state.fractionCustomize.enabled = true;
  } else {
    state.customizeRestrictionActive = true;
  }
  renderSetup();
  closeCustomizeOverlay();
}

function useStandardMode() {
  if (isFractionOperation(state.currentOperation)) {
    state.fractionCustomize.enabled = false;
  } else {
    state.customizeRestrictionActive = false;
  }
  renderSetup();
  closeCustomizeOverlay();
}

function renderCustomizeStatus() {
  if (!el.customizeStatus) return;
  if (
    isAreaModelOperation(state.currentOperation) ||
    isOperationsOperation(state.currentOperation) ||
    isFactorOperation(state.currentOperation)
  ) {
    el.customizeStatus.textContent = "This section uses fixed question formats and does not use number customization.";
    return;
  }
  if (isFractionOperation(state.currentOperation)) {
    if (state.fractionCustomize.enabled) {
      el.customizeStatus.textContent = `Custom fraction mode is ON: ${formatFractionCustomizeSummary(state.fractionCustomize)}.`;
    } else {
      el.customizeStatus.textContent = "Standard fraction mode is ON.";
    }
    return;
  }
  if (state.customizeRestrictionActive) {
    const customStars = "★".repeat(Math.max(1, Math.min(3, Number(state.customizeLevel) || 1)));
    el.customizeStatus.textContent = `Custom mode is ON (${customStars}). Selected numbers are restricted for upcoming problems.`;
  } else {
    el.customizeStatus.textContent = "Standard mode is ON. Numbers are not restricted.";
  }
}

function openLessonsOverlay() {
  el.lessonsOverlay.classList.remove("hidden");
  el.lessonsOverlay.setAttribute("aria-hidden", "false");
}

function closeLessonsOverlay() {
  el.lessonsOverlay.classList.add("hidden");
  el.lessonsOverlay.setAttribute("aria-hidden", "true");
}

function selectLessonOperation(operation) {
  const lessonMap = {
    lessonAddition: "add",
    lessonSubtraction: "sub",
    lessonMultiplication: "mul",
    lessonDivision: "div",
    lessonFractions: "fracAddLike",
    lessonAreaModels: "areaModelCreateRectangle",
  };
  const targetOperation = lessonMap[String(operation || "")];
  if (!targetOperation || !OPERATION_LABELS.hasOwnProperty(targetOperation)) return;

  // Lessons start in a guided baseline: easy, untimed, ordered.
  state.currentOperation = targetOperation;
  state.level = 1;
  state.timed = false;
  state.totalQuestions = 12;
  state.shuffle = false;
  state.customizeRestrictionActive = false;
  state.fractionCustomize.enabled = false;

  closeLessonsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFractionsOverlay() {
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  el.fractionsOverlay.classList.remove("hidden");
  el.fractionsOverlay.setAttribute("aria-hidden", "false");
}

function closeFractionsOverlay() {
  el.fractionsOverlay.classList.add("hidden");
  el.fractionsOverlay.setAttribute("aria-hidden", "true");
}

function selectFractionOperation(operation) {
  if (operation === "fracAddMenu") {
    closeFractionsOverlay();
    openFractionAddOverlay();
    return;
  }
  if (operation === "fracSubMenu") {
    closeFractionsOverlay();
    openFractionSubOverlay();
    return;
  }
  if (operation === "fracConvMenu") {
    closeFractionsOverlay();
    openFractionConvertOverlay();
    return;
  }
  if (operation === "fracSimpMenu") {
    closeFractionsOverlay();
    openFractionSimplifyOverlay();
    return;
  }
  if (operation === "fracEqMenu") {
    closeFractionsOverlay();
    openFractionEquivalentOverlay();
    return;
  }
  if (!FRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  closeFractionsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFractionAddOverlay() {
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  el.fractionAddOverlay.classList.remove("hidden");
  el.fractionAddOverlay.setAttribute("aria-hidden", "false");
}

function closeFractionAddOverlay() {
  el.fractionAddOverlay.classList.add("hidden");
  el.fractionAddOverlay.setAttribute("aria-hidden", "true");
}

function selectFractionAddOperation(operation) {
  if (!FRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  closeFractionsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFractionSubOverlay() {
  closeFractionAddOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  el.fractionSubOverlay.classList.remove("hidden");
  el.fractionSubOverlay.setAttribute("aria-hidden", "false");
}

function closeFractionSubOverlay() {
  el.fractionSubOverlay.classList.add("hidden");
  el.fractionSubOverlay.setAttribute("aria-hidden", "true");
}

function selectFractionSubOperation(operation) {
  if (!FRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  closeFractionsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFractionConvertOverlay() {
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  el.fractionConvertOverlay.classList.remove("hidden");
  el.fractionConvertOverlay.setAttribute("aria-hidden", "false");
}

function closeFractionConvertOverlay() {
  el.fractionConvertOverlay.classList.add("hidden");
  el.fractionConvertOverlay.setAttribute("aria-hidden", "true");
}

function selectFractionConvertOperation(operation) {
  if (!FRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  closeFractionsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFractionSimplifyOverlay() {
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionEquivalentOverlay();
  el.fractionSimplifyOverlay.classList.remove("hidden");
  el.fractionSimplifyOverlay.setAttribute("aria-hidden", "false");
}

function closeFractionSimplifyOverlay() {
  el.fractionSimplifyOverlay.classList.add("hidden");
  el.fractionSimplifyOverlay.setAttribute("aria-hidden", "true");
}

function selectFractionSimplifyOperation(operation) {
  if (!FRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  closeFractionsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFractionEquivalentOverlay() {
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  el.fractionEquivalentOverlay.classList.remove("hidden");
  el.fractionEquivalentOverlay.setAttribute("aria-hidden", "false");
}

function closeFractionEquivalentOverlay() {
  el.fractionEquivalentOverlay.classList.add("hidden");
  el.fractionEquivalentOverlay.setAttribute("aria-hidden", "true");
}

function selectFractionEquivalentOperation(operation) {
  if (!FRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFractionAddOverlay();
  closeFractionSubOverlay();
  closeFractionConvertOverlay();
  closeFractionSimplifyOverlay();
  closeFractionEquivalentOverlay();
  closeFractionsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openNumbersOverlay() {
  el.numbersOverlay.classList.remove("hidden");
  el.numbersOverlay.setAttribute("aria-hidden", "false");
}

function closeNumbersOverlay() {
  el.numbersOverlay.classList.add("hidden");
  el.numbersOverlay.setAttribute("aria-hidden", "true");
}

function selectNumbersOperation(operation) {
  if (operation === "expandedMenu") {
    closeNumbersOverlay();
    openExpandedOverlay();
    return;
  }
  if (!NUMBER_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeNumbersOverlay();
  renderSetup();
  switchScreen("setup");
}

function openExpandedOverlay() {
  el.expandedOverlay.classList.remove("hidden");
  el.expandedOverlay.setAttribute("aria-hidden", "false");
}

function closeExpandedOverlay() {
  el.expandedOverlay.classList.add("hidden");
  el.expandedOverlay.setAttribute("aria-hidden", "true");
}

function selectExpandedOperation(operation) {
  const expandedKeys = ["numExpandedNumeric", "numExpandedWords", "numExpandedMultiply"];
  if (!expandedKeys.includes(operation)) return;
  state.currentOperation = operation;
  closeExpandedOverlay();
  renderSetup();
  switchScreen("setup");
}

function openTrailingZerosOverlay() {
  el.trailingZerosOverlay.classList.remove("hidden");
  el.trailingZerosOverlay.setAttribute("aria-hidden", "false");
}

function closeTrailingZerosOverlay() {
  el.trailingZerosOverlay.classList.add("hidden");
  el.trailingZerosOverlay.setAttribute("aria-hidden", "true");
}

function selectTrailingZerosOperation(operation) {
  if (!TRAILING_ZERO_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeTrailingZerosOverlay();
  renderSetup();
  switchScreen("setup");
}

function openFactorsOverlay() {
  el.factorsOverlay.classList.remove("hidden");
  el.factorsOverlay.setAttribute("aria-hidden", "false");
}

function closeFactorsOverlay() {
  el.factorsOverlay.classList.add("hidden");
  el.factorsOverlay.setAttribute("aria-hidden", "true");
}

function selectFactorsOperation(operation) {
  if (!FACTOR_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeFactorsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openMissingPartsOverlay() {
  el.missingPartsOverlay.classList.remove("hidden");
  el.missingPartsOverlay.setAttribute("aria-hidden", "false");
}

function closeMissingPartsOverlay() {
  el.missingPartsOverlay.classList.add("hidden");
  el.missingPartsOverlay.setAttribute("aria-hidden", "true");
}

function selectMissingPartsOperation(operation) {
  if (!MISSING_PARTS_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeMissingPartsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openTimesAsOverlay() {
  el.timesAsOverlay.classList.remove("hidden");
  el.timesAsOverlay.setAttribute("aria-hidden", "false");
}

function closeTimesAsOverlay() {
  el.timesAsOverlay.classList.add("hidden");
  el.timesAsOverlay.setAttribute("aria-hidden", "true");
}

function selectTimesAsOperation(operation) {
  if (!TIMES_AS_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeTimesAsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openAreaModelsOverlay() {
  closeAreaModelOperationsOverlay();
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  el.areaModelsOverlay.classList.remove("hidden");
  el.areaModelsOverlay.setAttribute("aria-hidden", "false");
}

function closeAreaModelsOverlay() {
  el.areaModelsOverlay.classList.add("hidden");
  el.areaModelsOverlay.setAttribute("aria-hidden", "true");
}

function openAreaModelOperationsOverlay() {
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  el.areaModelOperationsOverlay.classList.remove("hidden");
  el.areaModelOperationsOverlay.setAttribute("aria-hidden", "false");
}

function closeAreaModelOperationsOverlay() {
  el.areaModelOperationsOverlay.classList.add("hidden");
  el.areaModelOperationsOverlay.setAttribute("aria-hidden", "true");
}

function openAreaModelAdditionOverlay() {
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  el.areaModelAdditionOverlay.classList.remove("hidden");
  el.areaModelAdditionOverlay.setAttribute("aria-hidden", "false");
}

function closeAreaModelAdditionOverlay() {
  el.areaModelAdditionOverlay.classList.add("hidden");
  el.areaModelAdditionOverlay.setAttribute("aria-hidden", "true");
}

function openAreaModelSubtractionOverlay() {
  closeAreaModelAdditionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  el.areaModelSubtractionOverlay.classList.remove("hidden");
  el.areaModelSubtractionOverlay.setAttribute("aria-hidden", "false");
}

function closeAreaModelSubtractionOverlay() {
  el.areaModelSubtractionOverlay.classList.add("hidden");
  el.areaModelSubtractionOverlay.setAttribute("aria-hidden", "true");
}

function openAreaModelMultiplicationOverlay() {
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelDivisionOverlay();
  el.areaModelMultiplicationOverlay.classList.remove("hidden");
  el.areaModelMultiplicationOverlay.setAttribute("aria-hidden", "false");
}

function closeAreaModelMultiplicationOverlay() {
  el.areaModelMultiplicationOverlay.classList.add("hidden");
  el.areaModelMultiplicationOverlay.setAttribute("aria-hidden", "true");
}

function openAreaModelDivisionOverlay() {
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  el.areaModelDivisionOverlay.classList.remove("hidden");
  el.areaModelDivisionOverlay.setAttribute("aria-hidden", "false");
}

function closeAreaModelDivisionOverlay() {
  el.areaModelDivisionOverlay.classList.add("hidden");
  el.areaModelDivisionOverlay.setAttribute("aria-hidden", "true");
}

function selectAreaModelOperation(operation) {
  if (!AREA_MODEL_OPERATION_KEYS.includes(operation) || operation === "areaModels") return;
  state.currentOperation = operation;
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  closeAreaModelOperationsOverlay();
  closeAreaModelsOverlay();
  renderSetup();
  switchScreen("setup");
}

function selectAreaModelOperationsOperation(operation) {
  if (operation === "areaModelOperationsAdditionMenu") {
    closeAreaModelOperationsOverlay();
    openAreaModelAdditionOverlay();
    return;
  }
  if (operation === "areaModelOperationsSubtractionMenu") {
    closeAreaModelOperationsOverlay();
    openAreaModelSubtractionOverlay();
    return;
  }
  if (operation === "areaModelOperationsMultiplicationMenu") {
    closeAreaModelOperationsOverlay();
    openAreaModelMultiplicationOverlay();
    return;
  }
  if (operation === "areaModelOperationsDivisionMenu") {
    closeAreaModelOperationsOverlay();
    openAreaModelDivisionOverlay();
    return;
  }
  if (!AREA_MODEL_ROOT_OPERATIONS_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  closeAreaModelOperationsOverlay();
  closeAreaModelsOverlay();
  renderSetup();
  switchScreen("setup");
}

function selectAreaModelAdditionOperation(operation) {
  if (!AREA_MODEL_ADDITION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  closeAreaModelOperationsOverlay();
  closeAreaModelsOverlay();
  renderSetup();
  switchScreen("setup");
}

function selectAreaModelSubtractionOperation(operation) {
  if (!AREA_MODEL_SUBTRACTION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  closeAreaModelOperationsOverlay();
  closeAreaModelsOverlay();
  renderSetup();
  switchScreen("setup");
}

function selectAreaModelMultiplicationOperation(operation) {
  if (!AREA_MODEL_MULTIPLICATION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  closeAreaModelOperationsOverlay();
  closeAreaModelsOverlay();
  renderSetup();
  switchScreen("setup");
}

function selectAreaModelDivisionOperation(operation) {
  if (!AREA_MODEL_DIVISION_OPERATION_KEYS.includes(operation)) return;
  state.currentOperation = operation;
  closeAreaModelAdditionOverlay();
  closeAreaModelSubtractionOverlay();
  closeAreaModelMultiplicationOverlay();
  closeAreaModelDivisionOverlay();
  closeAreaModelOperationsOverlay();
  closeAreaModelsOverlay();
  renderSetup();
  switchScreen("setup");
}

function openDailyGoalOverlay() {
  dailyGoalDraft = getDailyGoal();
  renderDailyGoalOverlay();
  setDailyGoalOverlayStatus("");
  el.dailyGoalOverlay.classList.remove("hidden");
  el.dailyGoalOverlay.setAttribute("aria-hidden", "false");
}

function closeDailyGoalOverlay() {
  el.dailyGoalOverlay.classList.add("hidden");
  el.dailyGoalOverlay.setAttribute("aria-hidden", "true");
}

function renderDailyGoalOverlay() {
  el.dailyGoalValue.textContent = formatDailyGoalLabel(dailyGoalDraft);
}

function adjustDailyGoalDraft(delta) {
  dailyGoalDraft = clampNumber(dailyGoalDraft + Number(delta || 0), 1, 20);
  renderDailyGoalOverlay();
}

function saveDailyGoalFromOverlay() {
  const changed = setDailyGoal(dailyGoalDraft);
  if (changed) setDailyGoalOverlayStatus(`Saved: ${formatDailyGoalLabel(dailyGoalDraft)}.`, "success");
  else setDailyGoalOverlayStatus("Daily goal unchanged.");
  closeDailyGoalOverlay();
}

function setDailyGoalOverlayStatus(message, kind = "info") {
  if (!el.dailyGoalStatus) return;
  el.dailyGoalStatus.textContent = message || "";
  el.dailyGoalStatus.style.color = kind === "error" ? "#a53030" : "rgba(15, 15, 18, 0.75)";
}

function adjustDailyGoalSetting(delta) {
  const current = getDailyGoal();
  const next = clampNumber(current + Number(delta || 0), 1, 20);
  if (next === current) return;
  setDailyGoal(next);
  if (el.authDailyGoalStatus) el.authDailyGoalStatus.textContent = `Saved: ${formatDailyGoalLabel(next)}.`;
}

function getDailyGoal() {
  ensureProgressState();
  const value = Number(state.stats.progress.dailyGoal);
  if (!Number.isFinite(value)) return DAILY_SESSION_GOAL;
  return clampNumber(value, 1, 20);
}

function setDailyGoal(value) {
  ensureProgressState();
  const nextGoal = clampNumber(value, 1, 20);
  const prevGoal = getDailyGoal();
  if (nextGoal === prevGoal) return false;

  state.stats.progress.dailyGoal = nextGoal;
  persistStatsSilently();
  renderJourney();
  renderAuth();
  return true;
}

function getTimedMinutes() {
  const rawSeconds = Number(state.timeLimitSeconds);
  if (!Number.isFinite(rawSeconds) || rawSeconds <= 0) return 2;
  return clampNumber(Math.round(rawSeconds / 60), 1, 10);
}

function setTimedMinutes(minutes) {
  const safeMinutes = clampNumber(minutes, 1, 10);
  state.timeLimitSeconds = safeMinutes * 60;
}

function formatDailyGoalLabel(goal) {
  const count = clampNumber(goal, 1, 20);
  return `${count} ${count === 1 ? "game" : "games"}/day`;
}

function getWalletPoints() {
  ensureProgressState();
  return Math.max(0, Math.floor(Number(state.stats.progress.walletPoints) || 0));
}

function getStreakSaverCount() {
  ensureProgressState();
  return Math.max(0, Math.floor(Number(state.stats.progress.streakSavers) || 0));
}

function getStreakSkipDays() {
  ensureProgressState();
  const source = state.stats.progress.streakSkipDays;
  if (!source || typeof source !== "object") return {};
  const output = {};
  for (const [dayKey, value] of Object.entries(source)) {
    if (!value) continue;
    const safeKey = String(dayKey || "").trim();
    if (!safeKey) continue;
    output[safeKey] = true;
  }
  return output;
}

function setJourneySaverStatus(message, kind = "info") {
  if (!el.journeySaverStatus) return;
  el.journeySaverStatus.textContent = message || "";
  el.journeySaverStatus.style.color = kind === "error" ? "#a53030" : "rgba(15, 15, 18, 0.75)";
}

function buyStreakSaver() {
  if (getCurrentAccountRole() === "tutor") {
    setJourneySaverStatus("Tutor accounts cannot buy streak savers.", "error");
    return;
  }
  ensureProgressState();
  const wallet = getWalletPoints();
  if (wallet < STREAK_SAVER_COST) {
    setJourneySaverStatus(`Need ${STREAK_SAVER_COST} points to buy a Streak Saver.`, "error");
    return;
  }

  state.stats.progress.walletPoints = wallet - STREAK_SAVER_COST;
  state.stats.progress.streakSavers = getStreakSaverCount() + 1;
  persistStatsSilently();
  renderJourney();
  renderAuth();
  setJourneySaverStatus(`Bought 1 Streak Saver for ${STREAK_SAVER_COST} points.`);
}

function useStreakSaverForToday() {
  if (getCurrentAccountRole() === "tutor") {
    setJourneySaverStatus("Tutor accounts do not use streak savers.", "error");
    return;
  }
  ensureProgressState();
  const todayKey = toLocalDayKey(new Date());
  const dailyGoal = getDailyGoal();
  const todayCount = Number(buildDailySessionCounts(state.stats.sessions)[todayKey]) || 0;
  if (todayCount >= dailyGoal) {
    setJourneySaverStatus("Daily goal is already completed today. No saver needed.");
    return;
  }

  const savers = getStreakSaverCount();
  if (savers <= 0) {
    setJourneySaverStatus("No Streak Savers available. Buy one first.", "error");
    return;
  }

  const skipDays = getStreakSkipDays();
  if (skipDays[todayKey]) {
    setJourneySaverStatus("A saver is already active for today.");
    return;
  }

  skipDays[todayKey] = true;
  state.stats.progress.streakSkipDays = skipDays;
  state.stats.progress.streakSavers = savers - 1;
  persistStatsSilently();
  renderJourney();
  renderAuth();
  setJourneySaverStatus("Streak Saver used for today. Your streak is protected.");
}

function openSettingsOverlay() {
  renderSettingsPanel();
  setSettingsStatus("");
  el.settingsOverlay.classList.remove("hidden");
  el.settingsOverlay.setAttribute("aria-hidden", "false");
}

function closeSettingsOverlay() {
  el.settingsOverlay.classList.add("hidden");
  el.settingsOverlay.setAttribute("aria-hidden", "true");
}

function openQuestOverlay() {
  renderDailyQuestTracker();
  el.questOverlay.classList.remove("hidden");
  el.questOverlay.setAttribute("aria-hidden", "false");
}

function closeQuestOverlay() {
  el.questOverlay.classList.add("hidden");
  el.questOverlay.setAttribute("aria-hidden", "true");
}

function setSettingsStatus(message, kind = "info") {
  if (!el.settingsStatus) return;
  el.settingsStatus.textContent = message || "";
  el.settingsStatus.style.color = kind === "error" ? "#a53030" : "rgba(15, 15, 18, 0.75)";
}

function renderSettingsPanel() {
  for (const group of el.settingsToggles) {
    const key = group.dataset.setting;
    const selectedValue = state.settings[key];
    for (const button of group.querySelectorAll("button[data-value]")) {
      button.classList.toggle("selected", button.dataset.value === selectedValue);
    }
  }
}

function handleSettingsToggleClick(event) {
  const button = event.target.closest("button[data-value]");
  if (!button) return;
  const group = event.currentTarget;
  const key = group.dataset.setting;
  if (!key) return;
  setAppSetting(key, button.dataset.value);
}

function setAppSetting(key, value) {
  const next = normalizeAppSettings({ ...state.settings, [key]: value });
  if (next[key] === state.settings[key]) return;
  state.settings = next;
  saveAppSettings();
  applyAppSettings();
  if (key === "speakingVoice") {
    primeSpeechVoices();
    const inAudioPractice =
      state.currentScreen === "practice"
      && state.session
      && !state.session.ended
      && normalizeDeliveryMode(state.session.deliveryMode || state.deliveryMode) === "audio";
    if (inAudioPractice) {
      stopSpeech();
      const current = state.session.questions[state.session.index];
      if (current) speakQuestion(current);
    }
  }
  renderSettingsPanel();

  if (key === "clearMistakeLog" && value === "auto") {
    maybeAutoClearMistakes();
    saveStats();
    const uid = getCurrentUserId();
    if (uid !== GUEST_USER_ID) saveStatsToFirestore(uid, state.stats).catch(() => {});
  }

  renderSetup();
  renderInsights();
  renderDailyQuestTracker();
}

function applyAppSettings() {
  document.body.classList.toggle("keypad-calculator", state.settings.keypadStyle === "calculator");
  document.body.classList.toggle("answer-entry-rtl", state.settings.answerEntry === "rtl");
}

function clearScoresAndStreak() {
  const confirmed = window.confirm("Clear all saved scores, streaks, mistakes, and progress for this account?");
  if (!confirmed) return;

  state.stats = defaultStats();
  ensureProgressState();
  saveStats();
  const uid = getCurrentUserId();
  if (uid !== GUEST_USER_ID) {
    saveStatsToFirestore(uid, state.stats).catch(() => {});
  }

  renderInsights();
  renderJourney();
  renderAuth();
  renderDailyQuestTracker();
  setSettingsStatus("Scores, streaks, and mistake data cleared.");
}

function renderDailyQuestTracker() {
  const quest = buildDailyQuestData();
  const total = quest.items.length;
  const completed = quest.items.filter((item) => item.progress >= item.target).length;
  const medal = getDailyMedalInfo(completed, total);

  if (el.dailyQuestIcon) el.dailyQuestIcon.textContent = medal.icon;
  if (el.dailyQuestBadge) el.dailyQuestBadge.textContent = `${completed}/${Math.max(total, 1)}`;
  if (!el.questList) return;

  el.questMedalIcon.textContent = medal.icon;
  el.questMedalTitle.textContent = medal.title;
  el.questMedalProgress.textContent = `${completed}/${total} complete`;
  el.questList.innerHTML = "";

  if (total === 0) {
    const empty = document.createElement("div");
    empty.className = "quest-item";
    empty.innerHTML = `
      <div class="quest-item-head">
        <div class="quest-item-title">No weak-point quests yet</div>
        <div class="quest-item-medal">⭐</div>
      </div>
      <div class="quest-item-detail">Play one round so the tracker can target the student’s weak facts.</div>
    `;
    el.questList.appendChild(empty);
    return;
  }

  for (const item of quest.items) {
    const done = item.progress >= item.target;
    const percent = Math.max(0, Math.min(100, Math.round((item.progress / item.target) * 100)));
    const row = document.createElement("article");
    row.className = `quest-item ${done ? "done" : ""}`.trim();
    row.innerHTML = `
      <div class="quest-item-head">
        <div class="quest-item-title">${item.title}</div>
        <div class="quest-item-medal">${done ? "🏅" : "⭐"}</div>
      </div>
      <div class="quest-item-detail">${item.detail}</div>
      <div class="quest-progress"><div class="quest-progress-bar" style="width:${percent}%"></div></div>
      <div class="quest-progress-copy">${item.progress}/${item.target} correct today</div>
    `;
    el.questList.appendChild(row);
  }
}

function getDailyMedalInfo(completed, total) {
  if (total > 0 && completed >= total) return { icon: "🥇", title: "Gold medal earned today" };
  if (total > 0 && completed >= Math.ceil(total * 0.67)) return { icon: "🥈", title: "Silver pace on today’s quests" };
  if (completed > 0) return { icon: "🥉", title: "Bronze quest progress today" };
  return { icon: "⭐", title: "Start today’s weak-point quest" };
}

function buildDailyQuestData() {
  const todayAttempts = getTodayAttempts();
  const items = [];
  const used = new Set();

  for (const item of buildWeakFactQuests(todayAttempts)) {
    if (items.length >= 3) break;
    if (used.has(item.id)) continue;
    used.add(item.id);
    items.push(item);
  }

  if (items.length < 3) {
    for (const item of buildWeakTableQuests(todayAttempts)) {
      if (items.length >= 3) break;
      if (used.has(item.id)) continue;
      used.add(item.id);
      items.push(item);
    }
  }

  if (items.length === 0) {
    const weakest = getWeakestOperation();
    const progress = todayAttempts.filter((attempt) => attempt.isCorrect && attempt.operation === weakest).length;
    items.push({
      id: `warmup:${weakest}`,
      title: `${OPERATION_LABELS[weakest] || "Addition"} warm-up`,
      detail: "Build fresh weak-point data by answering this operation correctly today.",
      progress,
      target: 10,
    });
  }

  return { items };
}

function getTodayAttempts() {
  const todayKey = toLocalDayKey(new Date());
  const attempts = [];

  for (const session of state.stats.sessions) {
    if (toLocalDayKey(session.ts) !== todayKey) continue;
    const sessionAttempts = Array.isArray(session.attempts) ? session.attempts : [];
    for (const attempt of sessionAttempts) {
      attempts.push({
        isCorrect: Boolean(attempt.isCorrect),
        operation: attempt.operation || session.operation || "add",
        tableNumber: Math.max(1, Math.min(12, Number(attempt.tableNumber) || 1)),
        prompt: attempt.prompt || "",
        correctAnswer: attempt.correctAnswer,
      });
    }
  }

  return attempts;
}

function buildWeakFactQuests(todayAttempts) {
  const entries = Object.entries(state.stats.misses || {})
    .map(([id, entry]) => ({ id, ...entry }))
    .filter((entry) => Number(entry.count) > 0)
    .sort((a, b) => Number(b.count) - Number(a.count) || parseTimestamp(b.lastMissAt) - parseTimestamp(a.lastMissAt))
    .slice(0, 12);

  return entries.map((entry) => {
    const progress = todayAttempts.filter(
      (attempt) => attempt.isCorrect && getAttemptMissKey(attempt) === entry.id,
    ).length;
    const target = Math.min(8, Math.max(3, Number(entry.count) + 1));
    const operationLabel = OPERATION_LABELS[entry.operation] || "Mixed Ops";
    return {
      id: `fact:${entry.id}`,
      title: `${entry.prompt} = ${entry.answer}`,
      detail: `${operationLabel} weak fact (missed ${entry.count}x).`,
      progress,
      target,
    };
  });
}

function buildWeakTableQuests(todayAttempts) {
  const candidates = [];
  for (const operation of ["add", "sub", "mul", "div"]) {
    const tableStats = state.stats.tableStats[operation] || {};
    for (let table = 1; table <= 12; table += 1) {
      const row = tableStats[table];
      if (!row) continue;
      const attempts = Number(row.attempts) || 0;
      if (attempts < 4) continue;
      const correct = Number(row.correct) || 0;
      const accuracy = attempts > 0 ? correct / attempts : 0;
      const weaknessScore = (1 - accuracy) * attempts;
      if (weaknessScore < 1.1) continue;
      candidates.push({ operation, table, accuracy, weaknessScore });
    }
  }

  candidates.sort((a, b) => b.weaknessScore - a.weaknessScore);

  return candidates.slice(0, 8).map((candidate) => {
    const progress = todayAttempts.filter(
      (attempt) =>
        attempt.isCorrect &&
        attempt.operation === candidate.operation &&
        Number(attempt.tableNumber) === candidate.table,
    ).length;
    const target = Math.min(10, Math.max(4, Math.round(candidate.weaknessScore) + 2));
    return {
      id: `table:${candidate.operation}:${candidate.table}`,
      title: `${OPERATION_LABELS[candidate.operation]} table ${candidate.table}`,
      detail: `${Math.round(candidate.accuracy * 100)}% accuracy so far.`,
      progress,
      target,
    };
  });
}

function getWeakestOperation() {
  const totals = { add: 0, sub: 0, mul: 0, div: 0 };
  for (const entry of Object.values(state.stats.misses || {})) {
    const op = entry.operation;
    if (!totals.hasOwnProperty(op)) continue;
    totals[op] += Number(entry.count) || 0;
  }

  const ordered = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  if (ordered[0][1] === 0) return state.currentOperation === "mixed" ? "add" : state.currentOperation;
  return ordered[0][0];
}

function getAttemptMissKey(attempt) {
  const op = attempt.operation || "add";
  return `${op}:${attempt.prompt}=${String(attempt.correctAnswer)}`;
}

function initAuth() {
  const config = window.MENTAL_MATH_FIREBASE_CONFIG;
  if (!hasFirebaseAuthSdk()) {
    setAuthUnavailable("Account services could not load. Refresh and try again.");
    return;
  }
  if (!isValidFirebaseConfig(config)) {
    setAuthUnavailable("Account setup is not configured yet. Add Firebase settings in firebase-config.js.");
    return;
  }

  try {
    if (!window.firebase.apps.length) window.firebase.initializeApp(config);
    firebaseAuth = window.firebase.auth();
    state.db = window.firebase.firestore();
    state.auth.ready = true;
    state.auth.available = true;
    setAuthMessage("Sign in to keep your progress tied to your account on this device.");
    firebaseAuth.onAuthStateChanged(async (user) => {
      state.auth.user = user || null;
      state.stats = loadStats(getCurrentUserId());
      state.auth.profileIcon = user ? loadProfileIcon(user.uid) : "👤";
      if (user) {
        await syncAuthUserProfile(user);
        const identity = user.email || user.displayName || "your account";
        setAuthMessage(`Signed in as ${identity}.`);
      } else {
        state.auth.profile = null;
        state.auth.role = null;
        state.auth.tutorStudents = [];
        state.auth.selectedTutorStudentId = "";
        state.auth.pendingSignupRole = null;
        state.auth.pendingTutorCode = "";
        setAuthMessage("Sign in to keep your progress tied to your account on this device.");
      }
      renderInsights();
      renderJourney();
      renderDailyQuestTracker();
      renderAuth();
    });
  } catch {
    setAuthUnavailable("Could not initialize account services. Check your Firebase settings.");
    return;
  }

  renderAuth();
}

function hasFirebaseAuthSdk() {
  if (typeof window.firebase === "undefined") return false;
  return typeof window.firebase.initializeApp === "function" && typeof window.firebase.auth === "function";
}

function isValidFirebaseConfig(config) {
  if (!config || typeof config !== "object") return false;
  const required = ["apiKey", "authDomain", "projectId", "appId"];
  return required.every((key) => typeof config[key] === "string" && config[key].trim() !== "");
}

function setAuthUnavailable(message) {
  state.auth.ready = true;
  state.auth.available = false;
  setAuthMessage(message, "error");
  renderAuth();
}

function openAuthOverlay() {
  try {
    state.auth.accountTab = getCurrentAccountRole() === "tutor" ? "tutor" : "medals";
    el.authOverlay.classList.remove("hidden");
    el.authOverlay.setAttribute("aria-hidden", "false");
    renderAuth();
    if (state.auth.user && state.db) {
      refreshCurrentAuthProfile()
        .then(() => {
          if (getCurrentAccountRole() === "tutor") return refreshTutorStudents();
          return undefined;
        })
        .catch(() => {})
        .finally(() => {
          renderAuth();
        });
    }
  } catch (error) {
    console.error("[auth] failed to open account overlay", error);
  }
}

function closeAuthOverlay() {
  el.authOverlay.classList.add("hidden");
  el.authOverlay.setAttribute("aria-hidden", "true");
}

function setAuthMode(mode) {
  if (mode !== "signin" && mode !== "signup") return;
  state.auth.mode = mode;
  if (state.auth.messageKind === "error") {
    setAuthMessage("Sign in to keep your progress tied to your account on this device.");
  }
  renderAuth();
}

function setSignupRole(role) {
  if (!ACCOUNT_ROLES.includes(role)) return;
  state.auth.signupRole = role;
  renderAuth();
}

function setAuthAccountTab(tab) {
  if (tab !== "medals" && tab !== "tracker" && tab !== "tutor") return;
  state.auth.accountTab = tab;
  renderAuthAccountTabs();
}

function setAuthBusy(isBusy) {
  state.auth.busy = isBusy;
  renderAuth();
}

function setAuthMessage(message, kind = "info") {
  state.auth.message = message;
  state.auth.messageKind = kind;
}

function getCurrentAccountRole() {
  const raw = state.auth.role || (state.auth.profile && state.auth.profile.role) || "student";
  return ACCOUNT_ROLES.includes(raw) ? raw : "student";
}

function renderAuth() {
  const isSignedIn = Boolean(state.auth.user);
  const controlsDisabled = !state.auth.available || state.auth.busy;
  const signupMode = state.auth.mode === "signup";
  const signupIsStudent = state.auth.signupRole === "student";

  el.authSignedOut.classList.toggle("hidden", isSignedIn);
  el.authSignedIn.classList.toggle("hidden", !isSignedIn);
  el.authModeSignin.classList.toggle("selected", state.auth.mode === "signin");
  el.authModeSignup.classList.toggle("selected", state.auth.mode === "signup");
  el.authSignupRoleWrap.classList.toggle("hidden", !signupMode);
  el.authRoleStudent.classList.toggle("selected", signupIsStudent);
  el.authRoleTutor.classList.toggle("selected", !signupIsStudent);
  el.authTutorCodeLabel.classList.toggle("hidden", !signupIsStudent);
  el.authTutorCode.classList.toggle("hidden", !signupIsStudent);

  const emailActionLabel = state.auth.mode === "signup" ? "Create account with email" : "Sign in with email";
  const emailPasswordAutocomplete = state.auth.mode === "signup" ? "new-password" : "current-password";
  el.authEmailSubmit.textContent = emailActionLabel;
  el.authPassword.setAttribute("autocomplete", emailPasswordAutocomplete);

  el.authModeSignin.disabled = controlsDisabled;
  el.authModeSignup.disabled = controlsDisabled;
  el.authEmail.disabled = controlsDisabled;
  el.authPassword.disabled = controlsDisabled;
  el.authEmailSubmit.disabled = controlsDisabled;
  el.authGoogle.disabled = controlsDisabled;
  el.authApple.disabled = controlsDisabled;
  el.authRoleStudent.disabled = controlsDisabled || !signupMode;
  el.authRoleTutor.disabled = controlsDisabled || !signupMode;
  el.authTutorCode.disabled = controlsDisabled || !signupMode || !signupIsStudent;
  for (const iconButton of el.authIconPicker.querySelectorAll("button[data-icon]")) {
    iconButton.disabled = state.auth.busy || !isSignedIn;
  }
  el.authOpenJourney.disabled = state.auth.busy || !isSignedIn;
  el.authSignout.disabled = state.auth.busy || !isSignedIn;
  el.authSwitchRoleBtn.disabled = state.auth.busy || !isSignedIn;
  const currentRole = getCurrentAccountRole();
  const isTutorRole = isSignedIn && currentRole === "tutor";
  const isStudentRole = isSignedIn && currentRole === "student";
  const isLinkedStudent = isStudentRole && Boolean(state.auth.profile && state.auth.profile.linkedTutorId);
  const tutorControlsDisabled = controlsDisabled || !isTutorRole;
  const studentControlsDisabled = controlsDisabled || !isStudentRole;
  el.studentTutorCodeInput.disabled = studentControlsDisabled || isLinkedStudent;
  el.studentLinkTutorBtn.disabled = studentControlsDisabled || isLinkedStudent;
  el.studentLinkTutorBtn.textContent = isLinkedStudent ? "Linked" : "Link Tutor";
  el.tutorRefreshStudentsBtn.disabled = tutorControlsDisabled;
  el.tutorAssignOperation.disabled = tutorControlsDisabled;
  el.tutorAssignLevel.disabled = tutorControlsDisabled;
  el.tutorAssignMode.disabled = tutorControlsDisabled;
  el.tutorAssignAddBtn.disabled = tutorControlsDisabled;
  el.tutorAssignSpacedBtn.disabled = tutorControlsDisabled;
  el.tutorBlockOperation.disabled = tutorControlsDisabled;
  el.tutorBlockLevel.disabled = tutorControlsDisabled;
  el.tutorBlockAddBtn.disabled = tutorControlsDisabled;
  el.tutorBlockClearBtn.disabled = tutorControlsDisabled;
  const accountTabsDisabled = state.auth.busy || !isSignedIn;
  el.authAccountTabMedals.disabled = accountTabsDisabled;
  el.authAccountTabTracker.disabled = accountTabsDisabled;

  if (isSignedIn) {
    const email = state.auth.user.email || state.auth.user.displayName || "Hidden email";
    el.authUserEmail.textContent = email;
    el.authUserRole.textContent = getCurrentAccountRole() === "tutor" ? "Tutor" : "Student";
    el.authSwitchRoleBtn.textContent =
      getCurrentAccountRole() === "tutor" ? "Switch to Student Role" : "Switch to Tutor Role";
    renderSignedInAccountDetails();
  } else {
    el.authUserEmail.textContent = "-";
    el.authUserRole.textContent = "Student";
    el.authSwitchRoleBtn.textContent = "Switch to Tutor Role";
    el.authProfileIcon.textContent = "👤";
    state.auth.role = null;
    state.auth.profile = null;
    state.auth.tutorStudents = [];
    state.auth.selectedTutorStudentId = "";
    state.auth.studentTutorLinkStatus = "";
    state.auth.tutorStatus = "";
    state.auth.accountTab = "medals";
    renderMedalGroup(el.authMedalsEarned, [], "Sign in to see your medals.");
    renderMedalGroup(el.authMedalsCompleted, [], "Sign in to track completed medals.");
    renderMedalGroup(el.authMedalsUncompleted, [], "Sign in to track remaining medals.");
    el.authDailyGoalValue.textContent = formatDailyGoalLabel(DAILY_SESSION_GOAL);
    el.authDailyGoalStatus.textContent = "";
    el.authDailyGoalStreakNote.textContent = "Sign in to track daily streaks with a 1-day grace.";
    el.authDailyGoalDays.textContent = "";
    el.studentTutorLinkStatus.textContent = "";
    el.studentAssignmentList.innerHTML = "";
    el.tutorCodeValue.textContent = "------";
    el.tutorStatus.textContent = "";
    el.tutorStudentList.innerHTML = "";
    el.tutorStudentSummary.innerHTML = "";
    el.tutorStudentGames.innerHTML = "";
    el.tutorAssignmentList.innerHTML = "";
    el.tutorBlockList.innerHTML = "";
    renderDailyRequirementStrip(el.authDailyGoalStrip, {}, DAILY_SESSION_GOAL, 14);
  }

  renderAuthAccountTabs();

  const defaultMessage = state.auth.available
    ? "Sign in to keep your progress tied to your account on this device."
    : "Account setup is not configured yet. Add Firebase settings in firebase-config.js.";
  el.authStatus.textContent = state.auth.message || defaultMessage;
  el.authStatus.classList.toggle("error", state.auth.messageKind === "error");

  renderProfileButton();
}

function renderAuthAccountTabs() {
  const isSignedIn = Boolean(state.auth.user);
  const isTutor = isSignedIn && getCurrentAccountRole() === "tutor";
  const accountTabsDisabled = state.auth.busy || !isSignedIn;

  el.authAccountTabTutor.classList.toggle("hidden", !isTutor);
  el.authAccountTabMedals.classList.toggle("hidden", isTutor);
  el.authAccountTabTracker.classList.toggle("hidden", isTutor);
  el.authAccountTabTutor.disabled = accountTabsDisabled || !isTutor;
  el.authAccountTabMedals.disabled = accountTabsDisabled || isTutor;
  el.authAccountTabTracker.disabled = accountTabsDisabled || isTutor;

  if (isTutor && state.auth.accountTab !== "tutor") state.auth.accountTab = "tutor";
  if (!isTutor && state.auth.accountTab === "tutor") state.auth.accountTab = "medals";

  const isMedalsTab = state.auth.accountTab === "medals";
  const isTrackerTab = state.auth.accountTab === "tracker";
  const isTutorTab = state.auth.accountTab === "tutor" && isTutor;

  el.authAccountTabMedals.classList.toggle("selected", isMedalsTab);
  el.authAccountTabTracker.classList.toggle("selected", isTrackerTab);
  el.authAccountTabTutor.classList.toggle("selected", isTutorTab);
  el.authAccountPanelMedals.classList.toggle("hidden", !isMedalsTab || isTutor);
  el.authAccountPanelTracker.classList.toggle("hidden", !isTrackerTab || isTutor);
  el.authAccountPanelTutor.classList.toggle("hidden", !isTutorTab);
}

function renderProfileButton() {
  const user = state.auth.user;
  const isSignedIn = Boolean(user);
  const label = isSignedIn ? getCurrentProfileIcon() : "👤";

  const ariaLabel = isSignedIn ? "Account (signed in)" : "Sign in or create account";
  updateAccountButton(el.profileBtn, label, isSignedIn, ariaLabel);
  updateAccountButton(el.setupAccountBtn, label, isSignedIn, ariaLabel);
  updateAccountButton(el.journeyAccountBtn, label, isSignedIn, ariaLabel);
}

function updateAccountButton(button, label, isSignedIn, ariaLabel) {
  if (!button) return;
  button.textContent = label;
  button.classList.toggle("signed-in", isSignedIn);
  button.setAttribute("aria-label", ariaLabel);
}

function handleProfileIconPick(event) {
  const iconButton = event.target.closest("button[data-icon]");
  if (!iconButton || !state.auth.user || state.auth.busy) return;

  const icon = sanitizeProfileIcon(iconButton.dataset.icon);
  if (!icon) return;

  state.auth.profileIcon = icon;
  saveProfileIcon(state.auth.user.uid, icon);
  renderAuth();
}

function renderSignedInAccountDetails() {
  const icon = getCurrentProfileIcon();
  el.authProfileIcon.textContent = icon;
  renderIconPickerSelection(icon);

  const role = getCurrentAccountRole();
  if (role === "tutor") {
    el.authOpenJourney.classList.add("hidden");
    renderTutorAccountDetails();
    return;
  }

  el.authOpenJourney.classList.remove("hidden");

  const snapshot = buildAccountSnapshot();
  const allMedals = buildAllAccountMedals(snapshot);
  const didUnlockNew = applyPersistentMedalUnlocks(allMedals);
  const completedMedals = allMedals.filter((medal) => medal.earned);
  const uncompletedMedals = allMedals.filter((medal) => !medal.earned);

  renderMedalGroup(el.authMedalsEarned, completedMedals, "No medals earned yet. Keep practicing.");
  renderMedalGroup(el.authMedalsCompleted, completedMedals, "No completed medals yet.");
  renderMedalGroup(el.authMedalsUncompleted, uncompletedMedals, "All medals completed.");
  renderAccountDailyGoalDetails(snapshot);
  renderStudentTutorLinkStatus();
  renderStudentAssignmentList();

  if (didUnlockNew) persistStatsSilently();
}

function renderAccountDailyGoalDetails(snapshot) {
  const dailyGoal = snapshot.dailyGoal || DAILY_SESSION_GOAL;
  el.authDailyGoalValue.textContent = formatDailyGoalLabel(dailyGoal);
  el.authDailyGoalStatus.textContent = `${snapshot.todayCompleted}/${dailyGoal} completed today`;
  el.authDailyGoalStreakNote.textContent = `Streak grace: miss 1 day and still keep your streak. Current: ${snapshot.streak.current} day${snapshot.streak.current === 1 ? "" : "s"}.`;
  renderDailyRequirementStrip(el.authDailyGoalStrip, snapshot.dailySessionCounts, dailyGoal, 14, snapshot.streakSkipDays);
  el.authDailyGoalDays.textContent = buildCompletedDaySummary(snapshot.dailySessionCounts, dailyGoal, 14, snapshot.streakSkipDays);
}

function renderIconPickerSelection(selectedIcon) {
  for (const iconButton of el.authIconPicker.querySelectorAll("button[data-icon]")) {
    const matches = iconButton.dataset.icon === selectedIcon;
    iconButton.classList.toggle("selected", matches);
  }
}

function buildAccountSnapshot() {
  const sessions = [...state.stats.sessions];
  const attempts = getTrendAttempts();
  const progress = normalizeProgressState(state.stats.progress);
  const dailyGoal = getDailyGoal();
  const dailySessionCounts = buildDailySessionCounts(sessions);
  const streakSkipDays = getStreakSkipDays();

  const todayKey = toLocalDayKey(new Date());
  const todayCompleted = Number(dailySessionCounts[todayKey]) || 0;
  const completedDayKeys = getCompletedDayKeys(dailySessionCounts, dailyGoal, streakSkipDays);
  const streak = getStreakStats(completedDayKeys, todayKey, true);

  const totalSessions = sessions.length;
  const totalCorrect = sessions.reduce((sum, session) => sum + (Number(session.correct) || 0), 0);
  const avgAccuracy =
    totalSessions > 0
      ? Math.round(sessions.reduce((sum, session) => sum + (Number(session.accuracy) || 0), 0) / totalSessions)
      : 0;
  const operationsUsed = new Set(
    sessions
      .map((session) => session.operation)
      .filter((operation) => ["add", "sub", "mul", "div"].includes(operation)),
  ).size;

  const weekStartMs = Date.now() - 6 * 86400000;
  const sessionsLast7 = sessions.filter((session) => parseTimestamp(session.ts) >= weekStartMs).length;
  const totalAttempts = attempts.length;
  const avgSeconds =
    totalAttempts > 0
      ? attempts.reduce((sum, attempt) => sum + Math.max(0, Number(attempt.elapsedMs) || 0), 0) / 1000 / totalAttempts
      : 0;

  return {
    todayCompleted,
    dailyGoal,
    dailySessionCounts,
    streakSkipDays,
    streak,
    totalSessions,
    totalCorrect,
    avgAccuracy,
    operationsUsed,
    sessionsLast7,
    totalAttempts,
    avgSeconds,
    pointsGathered: progress.totalNet,
    walletPoints: progress.walletPoints,
    streakSavers: progress.streakSavers,
    unlockLevel: progress.unlockLevel,
  };
}

function buildAchievementMedals(snapshot) {
  const coreMedals = [
    {
      key: "ach.session_starter",
      icon: "🥉",
      name: "Session Starter",
      detail: "Complete your first practice session.",
      progress: `${Math.min(snapshot.totalSessions, 1)}/1 session`,
      earned: snapshot.totalSessions >= 1,
    },
    {
      key: "ach.accuracy_ace",
      icon: "🎖",
      name: "Accuracy Ace",
      detail: "Hold at least 96% average accuracy.",
      progress: `${snapshot.avgAccuracy}% / 96%`,
      earned: snapshot.totalSessions >= 10 && snapshot.avgAccuracy >= 96,
    },
    {
      key: "ach.century_club",
      icon: "🏅",
      name: "Century Club",
      detail: "Solve 100 problems correctly.",
      progress: `${Math.min(snapshot.totalCorrect, 100)}/100 correct`,
      earned: snapshot.totalCorrect >= 100,
    },
    {
      key: "ach.streak_master",
      icon: "🏆",
      name: "Streak Master",
      detail: "Build a 7-day best streak.",
      progress: `${Math.min(snapshot.streak.best, 7)}/7 days`,
      earned: snapshot.streak.best >= 7,
    },
  ];

  return [...coreMedals, ...buildOperationTableAchievementMedals()];
}

function buildOperationTableAchievementMedals() {
  const operations = [
    { key: "add", label: "Addition", icon: "➕" },
    { key: "sub", label: "Subtraction", icon: "➖" },
    { key: "mul", label: "Multiplication", icon: "✖️" },
    { key: "div", label: "Division", icon: "➗" },
  ];
  const medals = [];
  const attemptsTarget = 25;

  for (const operation of operations) {
    const rows = state.stats.tableStats && state.stats.tableStats[operation.key] ? state.stats.tableStats[operation.key] : {};

    for (let table = 1; table <= 12; table += 1) {
      const row = rows[table] || { attempts: 0, correct: 0, incorrect: 0 };
      const attempts = Math.max(0, Number(row.attempts) || 0);
      const correct = Math.max(0, Number(row.correct) || 0);
      const accuracyRaw = attempts > 0 ? (correct / attempts) * 100 : 0;
      const accuracyDisplay = attempts > 0 ? `${Math.round(accuracyRaw)}%` : "--";
      const earned = attempts >= attemptsTarget && accuracyRaw > 98;

      medals.push({
        key: `ach.table.${operation.key}.${table}`,
        icon: operation.icon,
        name: `${operation.label} ${table} Ace`,
        detail: `Earn over 98% on ${operation.label.toLowerCase()} table ${table}.`,
        progress: `${accuracyDisplay} | ${Math.min(attempts, attemptsTarget)}/${attemptsTarget} reps`,
        earned,
      });
    }
  }

  return medals;
}

function buildGoalMedals(snapshot) {
  const avgSecondsText = snapshot.totalAttempts > 0 ? `${snapshot.avgSeconds.toFixed(1)}s` : "--";
  return [
    {
      key: "goal.daily_goal",
      icon: "🎯",
      name: "Daily Goal",
      detail: "Complete today's practice goal.",
      progress: `${snapshot.todayCompleted}/${snapshot.dailyGoal} today`,
      earned: snapshot.todayCompleted >= snapshot.dailyGoal,
    },
    {
      key: "goal.weekly_goal",
      icon: "📅",
      name: "Weekly Goal",
      detail: "Complete 10 sessions this week.",
      progress: `${Math.min(snapshot.sessionsLast7, 10)}/10 sessions`,
      earned: snapshot.sessionsLast7 >= 10,
    },
    {
      key: "goal.operation_explorer",
      icon: "🧮",
      name: "Operation Explorer",
      detail: "Practice all four operations.",
      progress: `${snapshot.operationsUsed}/4 operations`,
      earned: snapshot.operationsUsed >= 4,
    },
    {
      key: "goal.fast_focus",
      icon: "⚡",
      name: "Fast Focus",
      detail: "Average 4.0s/question or less.",
      progress: `${avgSecondsText} / 4.0s`,
      earned: snapshot.totalAttempts >= 20 && snapshot.avgSeconds <= 4,
    },
    {
      key: "goal.unlock_runner",
      icon: "🔓",
      name: "Unlock Runner",
      detail: "Reach unlock level 3.",
      progress: `Level ${snapshot.unlockLevel} / 3`,
      earned: snapshot.unlockLevel >= 3,
    },
  ];
}

function buildAllAccountMedals(snapshot) {
  return [...buildAchievementMedals(snapshot), ...buildGoalMedals(snapshot)];
}

function applyPersistentMedalUnlocks(medals) {
  ensureProgressState();
  const unlocks = getMedalUnlockMap();
  let changed = false;

  for (const medal of medals) {
    const key = String(medal.key || "");
    const wasUnlocked = Boolean(unlocks[key]);
    const earnedNow = Boolean(medal.earned);
    if (earnedNow && !wasUnlocked) {
      unlocks[key] = true;
      changed = true;
    }
    medal.earned = wasUnlocked || earnedNow;
  }

  return changed;
}

function getMedalUnlockMap() {
  ensureProgressState();
  if (!state.stats.progress.medalsUnlocked || typeof state.stats.progress.medalsUnlocked !== "object") {
    state.stats.progress.medalsUnlocked = {};
  }
  return state.stats.progress.medalsUnlocked;
}

function persistStatsSilently() {
  saveStats();
  const uid = getCurrentUserId();
  if (uid !== GUEST_USER_ID) {
    saveStatsToFirestore(uid, state.stats).catch(() => {});
  }
}

function renderMedalGroup(container, medals, emptyMessage = "No medals yet.") {
  if (!container) return;
  container.innerHTML = "";

  if (!Array.isArray(medals) || medals.length === 0) {
    const placeholder = document.createElement("div");
    placeholder.className = "medal-card placeholder";
    placeholder.innerHTML = `
      <div class="medal-header">
        <span class="medal-icon">⭐</span>
        <span class="medal-name">${emptyMessage}</span>
      </div>
    `;
    container.appendChild(placeholder);
    return;
  }

  for (const medal of medals) {
    const card = document.createElement("div");
    card.className = `medal-card ${medal.earned ? "earned" : "locked"}`.trim();
    card.innerHTML = `
      <div class="medal-header">
        <span class="medal-icon">${medal.icon}</span>
        <span class="medal-name">${medal.name}</span>
      </div>
      <div class="medal-detail">${medal.detail}</div>
      <div class="medal-progress">${medal.progress}</div>
    `;
    container.appendChild(card);
  }
}

function getCurrentProfileIcon() {
  if (!state.auth.user) return "👤";
  return sanitizeProfileIcon(state.auth.profileIcon) || getDefaultProfileIcon();
}

function getDefaultProfileIcon() {
  return PROFILE_ICON_OPTIONS[0] || "👤";
}

async function handleEmailAuthSubmit(event) {
  event.preventDefault();
  if (!firebaseAuth || !state.auth.available) return;

  const email = el.authEmail.value.trim();
  const password = el.authPassword.value;
  if (!email || !password) {
    setAuthMessage("Enter both an email and password.", "error");
    renderAuth();
    return;
  }

  if (!preparePendingSignupContext()) return;

  setAuthBusy(true);
  try {
    if (state.auth.mode === "signup") {
      await firebaseAuth.createUserWithEmailAndPassword(email, password);
      setAuthMessage("Account created successfully.");
    } else {
      await firebaseAuth.signInWithEmailAndPassword(email, password);
      setAuthMessage("Signed in successfully.");
    }
    el.authPassword.value = "";
    closeAuthOverlay();
  } catch (error) {
    setAuthMessage(mapAuthError(error), "error");
  } finally {
    setAuthBusy(false);
  }
}

async function signInWithGoogle() {
  if (!firebaseAuth || !state.auth.available) return;
  const provider = new window.firebase.auth.GoogleAuthProvider();
  await signInWithProvider(provider, "Google");
}

async function signInWithApple() {
  if (!firebaseAuth || !state.auth.available) return;
  const provider = new window.firebase.auth.OAuthProvider("apple.com");
  provider.addScope("email");
  provider.addScope("name");
  await signInWithProvider(provider, "Apple");
}

async function signInWithProvider(provider, providerName) {
  if (!preparePendingSignupContext()) return;
  setAuthBusy(true);
  try {
    await firebaseAuth.signInWithPopup(provider);
    setAuthMessage(`Signed in with ${providerName}.`);
    closeAuthOverlay();
  } catch (error) {
    setAuthMessage(mapAuthError(error), "error");
  } finally {
    setAuthBusy(false);
  }
}

function preparePendingSignupContext() {
  if (state.auth.mode !== "signup") {
    state.auth.pendingSignupRole = null;
    state.auth.pendingTutorCode = "";
    return true;
  }

  if (!ACCOUNT_ROLES.includes(state.auth.signupRole)) {
    setAuthMessage("Choose account type: Student or Tutor.", "error");
    renderAuth();
    return false;
  }

  state.auth.pendingSignupRole = state.auth.signupRole;
  const tutorCode = sanitizeTutorCode(el.authTutorCode.value);
  state.auth.pendingTutorCode = state.auth.signupRole === "student" ? tutorCode : "";
  return true;
}

async function signOutCurrentUser() {
  if (!firebaseAuth || !state.auth.user) return;
  setAuthBusy(true);
  try {
    await firebaseAuth.signOut();
    setAuthMode("signin");
    setAuthMessage("You are signed out.");
    closeAuthOverlay();
  } catch (error) {
    setAuthMessage(mapAuthError(error), "error");
  } finally {
    setAuthBusy(false);
  }
}

async function toggleCurrentAccountRole() {
  if (!state.auth.user || !state.db) return;
  const currentRole = getCurrentAccountRole();
  const nextRole = currentRole === "tutor" ? "student" : "tutor";
  let switchedToTutor = false;

  setAuthBusy(true);
  try {
    const ref = getUserDocRef(state.auth.user.uid);
    if (!ref) return;
    const patch = {
      role: nextRole,
      updatedAt: new Date().toISOString(),
    };
    if (nextRole === "tutor") {
      patch.tutorCode =
        (state.auth.profile && state.auth.profile.tutorCode) || buildTutorCodeFromUid(state.auth.user.uid);
    }
    await ref.set(patch, { merge: true });
    await refreshCurrentAuthProfile();

    if (nextRole === "student") {
      state.auth.tutorStudents = [];
      state.auth.selectedTutorStudentId = "";
      state.auth.tutorStatus = "";
    } else {
      switchedToTutor = true;
    }
    setAuthMessage(`Account role changed to ${nextRole}.`);
  } catch (error) {
    const text = error && error.message ? error.message : "Could not switch account role.";
    setAuthMessage(text, "error");
  } finally {
    setAuthBusy(false);
  }

  if (switchedToTutor) await refreshTutorStudents();
  else renderAuth();
}

function mapAuthError(error) {
  const code = error && typeof error.code === "string" ? error.code : "";
  const currentDomain = getCurrentDomainForAuth();
  const errors = {
    "auth/email-already-in-use": "That email is already in use. Try signing in instead.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Password is too weak. Use at least 6 characters.",
    "auth/wrong-password": "Password is incorrect.",
    "auth/user-not-found": "No account found for this email.",
    "auth/account-exists-with-different-credential": "An account already exists with a different sign-in method.",
    "auth/unauthorized-domain": `Google sign-in is blocked for this domain (${currentDomain}). In Firebase Console -> Authentication -> Settings -> Authorized domains, add "${currentDomain}" and try again.`,
    "auth/popup-blocked": "Popup was blocked by your browser. Allow popups and try again.",
    "auth/popup-closed-by-user": "The sign-in popup was closed before completing sign-in.",
    "auth/cancelled-popup-request": "Sign-in popup request was canceled.",
    "auth/network-request-failed": "Network issue during sign-in. Check connection and try again.",
  };
  if (errors[code]) return errors[code];
  if (error && typeof error.message === "string" && error.message.trim()) return error.message;
  return "Authentication failed. Please try again.";
}

function getCurrentDomainForAuth() {
  const hostname = window.location && typeof window.location.hostname === "string" ? window.location.hostname : "";
  return hostname || "localhost";
}

function normalizeAccountRole(role) {
  const value = String(role || "").trim().toLowerCase();
  return ACCOUNT_ROLES.includes(value) ? value : "";
}

function sanitizeTutorCode(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, TUTOR_CODE_LENGTH);
}

function mapTutorLinkError(error) {
  const code = error && typeof error.code === "string" ? error.code : "";
  if (code === "permission-denied") {
    return "Tutor linking is blocked by Firestore rules. Ask admin to allow tutor-code lookup and student link writes.";
  }
  if (code === "unavailable") {
    return "Network unavailable. Check connection and try linking again.";
  }
  if (error && typeof error.message === "string" && /insufficient permissions/i.test(error.message)) {
    return "Tutor linking is blocked by Firestore rules. Ask admin to allow tutor-code lookup and student link writes.";
  }
  if (error && typeof error.message === "string" && error.message.trim()) return error.message;
  return "Could not link tutor with that code.";
}

function buildTutorCodeFromUid(uid) {
  const compact = sanitizeTutorCode(uid);
  const fallback = "TUTORX";
  const seed = compact || fallback;
  return seed.slice(0, TUTOR_CODE_LENGTH).padEnd(TUTOR_CODE_LENGTH, "X");
}

function defaultTutorControls() {
  return {
    assignments: [],
    blockedNoCredit: {},
  };
}

function normalizeTutorControls(raw) {
  const source = raw && typeof raw === "object" ? raw : {};
  const assignments = [];
  const rawAssignments = Array.isArray(source.assignments) ? source.assignments : [];

  for (const assignment of rawAssignments) {
    if (!assignment || typeof assignment !== "object") continue;
    const type = String(assignment.type || "standard").trim().toLowerCase();
    const operation = String(assignment.operation || "").trim();
    const level = clampNumber(Number(assignment.level) || 1, 1, 3);
    const mode = String(assignment.mode || "any").trim();
    if (!["standard", "spaced"].includes(type)) continue;
    if (!OPERATION_LABELS.hasOwnProperty(operation)) continue;
    if (!["timed", "untimed", "any"].includes(mode)) continue;
    assignments.push({
      id: String(assignment.id || createId()),
      type,
      operation,
      level,
      mode,
      createdAt: assignment.createdAt || new Date().toISOString(),
    });
  }

  const blockedNoCredit = {};
  const rawBlocked = source.blockedNoCredit && typeof source.blockedNoCredit === "object" ? source.blockedNoCredit : {};
  for (const [key, value] of Object.entries(rawBlocked)) {
    if (!value) continue;
    const [operation, levelRaw] = String(key).split(":");
    const level = clampNumber(Number(levelRaw) || 0, 1, 3);
    if (!OPERATION_LABELS.hasOwnProperty(operation)) continue;
    blockedNoCredit[`${operation}:${level}`] = true;
  }

  return {
    assignments,
    blockedNoCredit,
  };
}

function normalizeLinkedStudentIds(ids) {
  if (!Array.isArray(ids)) return [];
  const unique = new Set();
  for (const id of ids) {
    const value = String(id || "").trim();
    if (!value) continue;
    unique.add(value);
  }
  return [...unique];
}

function normalizeUserProfileData(raw, user = null) {
  const source = raw && typeof raw === "object" ? raw : {};
  const role =
    normalizeAccountRole(source.role) ||
    normalizeAccountRole(state.auth.pendingSignupRole) ||
    normalizeAccountRole(state.auth.signupRole) ||
    "student";
  const emailLower = String(source.emailLower || (user && user.email) || "")
    .trim()
    .toLowerCase();
  const linkedStudentIds = normalizeLinkedStudentIds(source.linkedStudentIds);
  const linkedTutorId = String(source.linkedTutorId || "").trim();
  const linkedTutorCode = sanitizeTutorCode(source.linkedTutorCode || "");
  const tutorCode = sanitizeTutorCode(source.tutorCode || (role === "tutor" ? buildTutorCodeFromUid(user && user.uid) : ""));
  const tutorControls = normalizeTutorControls(source.tutorControls);

  return {
    role,
    emailLower,
    linkedStudentIds,
    linkedTutorId,
    linkedTutorCode,
    tutorCode,
    tutorControls,
  };
}

function parseStatsPayloadFromUserDoc(data) {
  const source = data && typeof data === "object" ? data : {};
  const sessions = Array.isArray(source.sessions) ? source.sessions : [];
  const hasProgressObject = source.progress && typeof source.progress === "object";
  const progress = hasProgressObject ? normalizeProgressState(source.progress) : deriveProgressFromSessions(sessions);
  return {
    sessions,
    misses: source.misses && typeof source.misses === "object" ? source.misses : {},
    tableStats: source.tableStats && typeof source.tableStats === "object" ? source.tableStats : {},
    progress,
  };
}

async function ensureUserProfileDocument(user) {
  if (!user || !state.db) return;
  const ref = getUserDocRef(user.uid);
  if (!ref) return;

  const nowIso = new Date().toISOString();
  const snap = await ref.get();
  const data = snap.exists ? snap.data() || {} : {};
  const normalized = normalizeUserProfileData(data, user);

  const patch = {
    role: normalized.role,
    emailLower: normalized.emailLower,
    displayEmail: user.email || normalized.emailLower || "",
    updatedAt: nowIso,
  };

  if (!snap.exists) {
    patch.createdAt = nowIso;
    patch.linkedStudentIds = [];
    patch.linkedTutorId = "";
    patch.linkedTutorCode = "";
    patch.tutorControls = defaultTutorControls();
  } else {
    if (!Array.isArray(data.linkedStudentIds)) patch.linkedStudentIds = normalized.linkedStudentIds;
    if (typeof data.linkedTutorId !== "string") patch.linkedTutorId = normalized.linkedTutorId;
    if (typeof data.linkedTutorCode !== "string") patch.linkedTutorCode = normalized.linkedTutorCode;
    if (!data.tutorControls || typeof data.tutorControls !== "object") patch.tutorControls = normalized.tutorControls;
  }

  if (normalized.role === "tutor" && !normalized.tutorCode) patch.tutorCode = buildTutorCodeFromUid(user.uid);

  await ref.set(patch, { merge: true });
}

async function refreshCurrentAuthProfile() {
  if (!state.auth.user || !state.db) return;
  const ref = getUserDocRef(state.auth.user.uid);
  if (!ref) return;
  const snap = await ref.get();
  const data = snap.exists ? snap.data() || {} : {};
  const profile = normalizeUserProfileData(data, state.auth.user);
  state.auth.profile = profile;
  state.auth.role = profile.role;
}

async function syncAuthUserProfile(user) {
  if (!user || !state.db) return;
  try {
    await ensureUserProfileDocument(user);
    await refreshCurrentAuthProfile();

    if (getCurrentAccountRole() === "student" && state.auth.pendingTutorCode) {
      await linkCurrentStudentToTutorCode(state.auth.pendingTutorCode, { silent: true });
    }

    if (getCurrentAccountRole() === "tutor") {
      await refreshTutorStudents();
    } else {
      state.auth.tutorStudents = [];
      state.auth.selectedTutorStudentId = "";
    }
  } catch {
    setAuthMessage("Signed in, but we could not load role profile data yet.", "error");
  } finally {
    state.auth.pendingSignupRole = null;
    state.auth.pendingTutorCode = "";
  }
}

function renderStudentTutorLinkStatus() {
  if (getCurrentAccountRole() !== "student") {
    el.studentTutorLinkStatus.textContent = "";
    return;
  }
  const linkedCode = state.auth.profile && state.auth.profile.linkedTutorCode ? state.auth.profile.linkedTutorCode : "";
  if (linkedCode) {
    el.studentTutorLinkStatus.textContent =
      state.auth.studentTutorLinkStatus || `Linked to tutor code ${linkedCode}. Only your tutor can unlink this connection.`;
  } else {
    el.studentTutorLinkStatus.textContent =
      state.auth.studentTutorLinkStatus || "Not linked to a tutor yet.";
  }
}

function renderStudentAssignmentList() {
  if (getCurrentAccountRole() !== "student") {
    el.studentAssignmentList.innerHTML = "";
    return;
  }

  const controls = normalizeTutorControls(state.auth.profile && state.auth.profile.tutorControls);
  const blockedKeys = Object.keys(controls.blockedNoCredit || {}).sort();

  if (!controls.assignments.length && !blockedKeys.length) {
    el.studentAssignmentList.innerHTML = `<div class="tutor-assignment-row">No tutor assignments set yet.</div>`;
    return;
  }

  const assignmentRows = controls.assignments
    .map((assignment) => `<div class="tutor-assignment-row">${formatAssignmentLabel(assignment)}</div>`)
    .join("");
  const blockedRows = blockedKeys
    .map((key) => `<div class="tutor-assignment-row">${formatBlockedLabel(key)}</div>`)
    .join("");

  const assignmentSection = assignmentRows
    ? `<div class="tutor-assignment-row"><strong>Assigned:</strong></div>${assignmentRows}`
    : "";
  const blockedSection = blockedRows ? `<div class="tutor-assignment-row"><strong>No-Credit:</strong></div>${blockedRows}` : "";
  el.studentAssignmentList.innerHTML = `${assignmentSection}${blockedSection}`;
}

async function linkCurrentStudentToTutorFromInput() {
  if (!state.auth.user || getCurrentAccountRole() !== "student") return;
  const code = sanitizeTutorCode(el.studentTutorCodeInput.value);
  if (!code) {
    state.auth.studentTutorLinkStatus = "Enter a valid tutor code.";
    renderAuth();
    return;
  }
  setAuthBusy(true);
  try {
    await linkCurrentStudentToTutorCode(code, { silent: false });
    el.studentTutorCodeInput.value = "";
  } catch (error) {
    const text = mapTutorLinkError(error);
    state.auth.studentTutorLinkStatus = text;
  } finally {
    setAuthBusy(false);
  }
}

async function linkCurrentStudentToTutorCode(code, options = {}) {
  if (!state.db || !state.auth.user) return;
  const safeCode = sanitizeTutorCode(code);
  if (!safeCode) return;
  const existingTutorId = String(state.auth.profile && state.auth.profile.linkedTutorId ? state.auth.profile.linkedTutorId : "").trim();
  const existingTutorCode = sanitizeTutorCode(
    state.auth.profile && state.auth.profile.linkedTutorCode ? state.auth.profile.linkedTutorCode : "",
  );
  if (existingTutorId) {
    if (existingTutorCode === safeCode) {
      state.auth.studentTutorLinkStatus = `Already linked to tutor code ${safeCode}.`;
      if (!options.silent) renderAuth();
      return;
    }
    throw new Error("This account is already linked to a tutor. Only the tutor can unlink or change it.");
  }

  const querySnap = await state.db
    .collection("users")
    .where("role", "==", "tutor")
    .where("tutorCode", "==", safeCode)
    .limit(1)
    .get();
  if (!querySnap || querySnap.empty) throw new Error("Tutor code not found.");

  const tutorDoc = querySnap.docs[0];
  const tutorId = tutorDoc.id;
  if (tutorId === state.auth.user.uid) throw new Error("You cannot link your own tutor code.");

  const tutorData = tutorDoc.data() || {};
  const tutorRole = normalizeAccountRole(tutorData.role);
  if (tutorRole !== "tutor") throw new Error("That code is not linked to a tutor account.");

  const fieldValue = window.firebase && window.firebase.firestore ? window.firebase.firestore.FieldValue : null;
  if (!fieldValue || typeof fieldValue.arrayUnion !== "function") throw new Error("Tutor linking is unavailable right now.");

  const nowIso = new Date().toISOString();
  const studentRef = getUserDocRef(state.auth.user.uid);
  const tutorRef = getUserDocRef(tutorId);

  await studentRef.set(
    {
      linkedTutorId: tutorId,
      linkedTutorCode: safeCode,
      updatedAt: nowIso,
    },
    { merge: true },
  );

  let tutorLinkWriteBlocked = false;
  try {
    await tutorRef.set(
      {
        linkedStudentIds: fieldValue.arrayUnion(state.auth.user.uid),
        updatedAt: nowIso,
      },
      { merge: true },
    );
  } catch (error) {
    const codeValue = error && typeof error.code === "string" ? error.code : "";
    if (codeValue === "permission-denied") tutorLinkWriteBlocked = true;
    else throw error;
  }

  await refreshCurrentAuthProfile();
  state.auth.studentTutorLinkStatus = tutorLinkWriteBlocked
    ? `Linked to tutor ${safeCode}. Tutor profile sync is restricted by Firestore rules.`
    : `Linked to tutor ${safeCode}.`;
  if (!options.silent) renderAuth();
}

async function refreshTutorStudents() {
  if (!state.auth.user || getCurrentAccountRole() !== "tutor" || !state.db) return;
  setAuthBusy(true);
  try {
    await refreshCurrentAuthProfile();
    const profile = state.auth.profile || {};
    const studentDataById = new Map();
    const profileLinkedIds = normalizeLinkedStudentIds(profile.linkedStudentIds || []);

    for (const studentId of profileLinkedIds) {
      const ref = getUserDocRef(studentId);
      if (!ref) continue;
      const snap = await ref.get();
      if (!snap.exists) continue;
      studentDataById.set(studentId, snap.data() || {});
    }

    try {
      const querySnap = await state.db
        .collection("users")
        .where("linkedTutorId", "==", state.auth.user.uid)
        .get();
      for (const doc of querySnap.docs) {
        studentDataById.set(doc.id, doc.data() || {});
      }
    } catch {
      // Ignore and continue with profile-linked ids if tutor-linked query is restricted.
    }

    const rows = [];
    for (const [studentId, data] of studentDataById.entries()) {
      const studentProfile = normalizeUserProfileData(data, { uid: studentId, email: data.emailLower || "" });
      if (studentProfile.role !== "student") continue;
      const stats = parseStatsPayloadFromUserDoc(data);
      const snapshot = buildTutorStudentSnapshot(stats);
      rows.push({
        uid: studentId,
        profile: studentProfile,
        stats,
        snapshot,
        email: String(data.displayEmail || data.emailLower || `student-${studentId.slice(0, 6)}`),
      });
    }

    rows.sort((a, b) => a.email.localeCompare(b.email));
    state.auth.tutorStudents = rows;
    if (!rows.find((row) => row.uid === state.auth.selectedTutorStudentId)) {
      state.auth.selectedTutorStudentId = rows[0] ? rows[0].uid : "";
    }
    state.auth.tutorStatus = rows.length
      ? `Loaded ${rows.length} linked student account${rows.length === 1 ? "" : "s"}.`
      : "No linked students yet. Have students enter your tutor code.";
  } catch (error) {
    const text = error && error.message ? error.message : "Could not refresh students.";
    state.auth.tutorStatus = text;
  } finally {
    setAuthBusy(false);
  }
}

function getSelectedTutorStudent() {
  return state.auth.tutorStudents.find((student) => student.uid === state.auth.selectedTutorStudentId) || null;
}

function buildTutorStudentSnapshot(stats) {
  const sessions = Array.isArray(stats.sessions) ? stats.sessions : [];
  const totalSessions = sessions.length;
  const avgAccuracy =
    totalSessions > 0
      ? Math.round(sessions.reduce((sum, session) => sum + (Number(session.accuracy) || 0), 0) / totalSessions)
      : 0;
  const avgSeconds =
    totalSessions > 0
      ? Number(
          (
            sessions.reduce((sum, session) => sum + (Number(session.secondsPerProblem) || 0), 0) /
            totalSessions
          ).toFixed(1),
        )
      : 0;
  const operationCounts = {};
  for (const key of Object.keys(OPERATION_LABELS)) {
    operationCounts[key] = 0;
  }
  const levelCounts = { 1: 0, 2: 0, 3: 0 };

  for (const session of sessions) {
    const operation = String(session.operation || "add");
    if (!operationCounts.hasOwnProperty(operation)) operationCounts[operation] = 0;
    operationCounts[operation] += 1;
    const level = clampNumber(Number(session.level) || 1, 1, 3);
    levelCounts[level] += 1;
  }

  const lastSession = sessions[0] || null;
  return {
    totalSessions,
    avgAccuracy,
    avgSeconds,
    operationCounts,
    levelCounts,
    lastPlayedLabel: lastSession
      ? `${OPERATION_LABELS[lastSession.operation] || "Mixed Ops"} · L${clampNumber(Number(lastSession.level) || 1, 1, 3)}`
      : "No sessions yet",
    points: Number(stats.progress && stats.progress.totalNet) || 0,
  };
}

function renderTutorAccountDetails() {
  const profile = state.auth.profile || normalizeUserProfileData({}, state.auth.user);
  el.tutorCodeValue.textContent = profile.tutorCode || buildTutorCodeFromUid(state.auth.user.uid);
  el.tutorStatus.textContent = state.auth.tutorStatus || "";

  renderTutorStudentList();
  renderTutorSelectedStudentDetails();
}

function renderTutorStudentList() {
  el.tutorStudentList.innerHTML = "";
  if (!state.auth.tutorStudents.length) {
    const empty = document.createElement("div");
    empty.className = "tutor-student-row";
    empty.textContent = "No students linked yet.";
    el.tutorStudentList.appendChild(empty);
    return;
  }

  for (const student of state.auth.tutorStudents) {
    const row = document.createElement("div");
    row.className = `tutor-student-row ${student.uid === state.auth.selectedTutorStudentId ? "selected" : ""}`.trim();
    row.innerHTML = `
      <div class="tutor-row-head">
        <strong>${student.email}</strong>
        <button type="button" data-student-id="${student.uid}">View</button>
      </div>
      <div class="tutor-row-meta">${student.snapshot.totalSessions} sessions · ${student.snapshot.avgAccuracy}% accuracy</div>
    `;
    el.tutorStudentList.appendChild(row);
  }
}

function handleTutorStudentListClick(event) {
  const button = event.target.closest("button[data-student-id]");
  if (!button) return;
  state.auth.selectedTutorStudentId = String(button.dataset.studentId || "");
  renderAuth();
}

function renderTutorSelectedStudentDetails() {
  const selected = getSelectedTutorStudent();
  if (!selected) {
    el.tutorStudentSummary.innerHTML = `<div class="auth-journey-tile">Select a student to view details.</div>`;
    el.tutorStudentGames.innerHTML = "";
    el.tutorAssignmentList.innerHTML = "";
    el.tutorBlockList.innerHTML = "";
    return;
  }

  const snapshot = selected.snapshot;
  el.tutorStudentSummary.innerHTML = `
    <div class="auth-journey-tile"><small>Total Sessions</small><strong>${snapshot.totalSessions}</strong></div>
    <div class="auth-journey-tile"><small>Avg Accuracy</small><strong>${snapshot.avgAccuracy}%</strong></div>
    <div class="auth-journey-tile"><small>Avg Time/Question</small><strong>${snapshot.avgSeconds}s</strong></div>
    <div class="auth-journey-tile"><small>Net Points</small><strong>${formatSignedPoints(snapshot.points)}</strong></div>
    <div class="auth-journey-tile standout"><small>Last Played</small><strong>${snapshot.lastPlayedLabel}</strong></div>
    <div class="auth-journey-tile">
      <small>Tutor Control</small>
      <button type="button" data-unlink-student-id="${selected.uid}">Unlink Student</button>
    </div>
  `;

  const gamesRows = Object.entries(snapshot.operationCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!gamesRows.length) {
    el.tutorStudentGames.innerHTML = `<div class="tutor-games-row">No game history yet.</div>`;
  } else {
    el.tutorStudentGames.innerHTML = gamesRows
      .map(
        ([operation, count]) => `
          <div class="tutor-games-row">
            <div class="tutor-row-head">
              <strong>${OPERATION_LABELS[operation] || "Mixed Ops"}</strong>
              <span>${count}</span>
            </div>
          </div>
        `,
      )
      .join("");
  }

  const controls = normalizeTutorControls(selected.profile.tutorControls);
  if (!controls.assignments.length) {
    el.tutorAssignmentList.innerHTML = `<div class="tutor-assignment-row">No assignments yet.</div>`;
  } else {
    el.tutorAssignmentList.innerHTML = controls.assignments
      .map(
        (assignment) => `
          <div class="tutor-assignment-row">
            <div class="tutor-row-head">
              <span>${formatAssignmentLabel(assignment)}</span>
              <button type="button" data-remove-assignment-id="${assignment.id}">Remove</button>
            </div>
          </div>
        `,
      )
      .join("");
  }

  const blockedKeys = Object.keys(controls.blockedNoCredit || {}).sort();
  if (!blockedKeys.length) {
    el.tutorBlockList.innerHTML = `<div class="tutor-assignment-row">No no-credit blocks set.</div>`;
  } else {
    el.tutorBlockList.innerHTML = blockedKeys
      .map(
        (key) => `
          <div class="tutor-assignment-row">
            <div class="tutor-row-head">
              <span>${formatBlockedLabel(key)}</span>
              <button type="button" data-remove-block-key="${key}">Remove</button>
            </div>
          </div>
        `,
      )
      .join("");
  }
}

function handleTutorStudentSummaryClick(event) {
  const button = event.target.closest("button[data-unlink-student-id]");
  if (!button) return;
  const studentId = String(button.dataset.unlinkStudentId || "");
  if (!studentId) return;
  unlinkStudentFromTutor(studentId);
}

function formatAssignmentLabel(assignment) {
  const type = assignment.type === "spaced" ? "spaced" : "standard";
  const operation = OPERATION_LABELS[assignment.operation] || "Mixed Ops";
  const level = `L${clampNumber(Number(assignment.level) || 1, 1, 3)}`;
  const mode = assignment.mode === "any" ? "Any Mode" : assignment.mode === "timed" ? "Timed" : "Untimed";
  if (type === "spaced") return `Spaced Repetition · ${operation} · ${level} · ${mode}`;
  return `${operation} · ${level} · ${mode}`;
}

function formatBlockedLabel(key) {
  const [operation, levelRaw] = String(key).split(":");
  const level = clampNumber(Number(levelRaw) || 1, 1, 3);
  return `${OPERATION_LABELS[operation] || "Mixed Ops"} · Level ${level} (no credit)`;
}

async function addTutorAssignmentToSelectedStudent() {
  const selected = getSelectedTutorStudent();
  if (!selected || !state.auth.user) return;
  const operation = String(el.tutorAssignOperation.value || "add");
  const level = clampNumber(Number(el.tutorAssignLevel.value) || 1, 1, 3);
  const mode = String(el.tutorAssignMode.value || "any");
  if (!OPERATION_LABELS.hasOwnProperty(operation) || !["timed", "untimed", "any"].includes(mode)) return;

  const controls = normalizeTutorControls(selected.profile.tutorControls);
  const duplicate = controls.assignments.some(
    (item) =>
      (item.type === "spaced" ? "spaced" : "standard") === "standard" &&
      item.operation === operation &&
      Number(item.level) === level &&
      item.mode === mode,
  );
  if (duplicate) {
    state.auth.tutorStatus = "That assignment already exists.";
    renderAuth();
    return;
  }

  controls.assignments.push({
    id: createId(),
    type: "standard",
    operation,
    level,
    mode,
    createdAt: new Date().toISOString(),
  });
  await saveSelectedStudentTutorControls(controls, "Assignment saved.");
}

async function addTutorSpacedAssignmentToSelectedStudent() {
  const selected = getSelectedTutorStudent();
  if (!selected || !state.auth.user) return;
  const operation = String(el.tutorAssignOperation.value || "mixed");
  const level = clampNumber(Number(el.tutorAssignLevel.value) || 1, 1, 3);
  const mode = String(el.tutorAssignMode.value || "any");
  if (!OPERATION_LABELS.hasOwnProperty(operation) || !["timed", "untimed", "any"].includes(mode)) return;

  const controls = normalizeTutorControls(selected.profile.tutorControls);
  const duplicate = controls.assignments.some(
    (item) =>
      (item.type === "spaced" ? "spaced" : "standard") === "spaced" &&
      item.operation === operation &&
      Number(item.level) === level &&
      item.mode === mode,
  );
  if (duplicate) {
    state.auth.tutorStatus = "That spaced repetition assignment already exists.";
    renderAuth();
    return;
  }

  controls.assignments.push({
    id: createId(),
    type: "spaced",
    operation,
    level,
    mode,
    createdAt: new Date().toISOString(),
  });
  await saveSelectedStudentTutorControls(controls, "Spaced repetition assignment saved.");
}

function handleTutorAssignmentListClick(event) {
  const button = event.target.closest("button[data-remove-assignment-id]");
  if (!button) return;
  removeTutorAssignmentFromSelectedStudent(String(button.dataset.removeAssignmentId || ""));
}

async function removeTutorAssignmentFromSelectedStudent(assignmentId) {
  const selected = getSelectedTutorStudent();
  if (!selected || !assignmentId) return;
  const controls = normalizeTutorControls(selected.profile.tutorControls);
  controls.assignments = controls.assignments.filter((item) => item.id !== assignmentId);
  await saveSelectedStudentTutorControls(controls, "Assignment removed.");
}

async function addTutorBlockToSelectedStudent() {
  const selected = getSelectedTutorStudent();
  if (!selected) return;
  const operation = String(el.tutorBlockOperation.value || "add");
  const level = clampNumber(Number(el.tutorBlockLevel.value) || 1, 1, 3);
  const key = `${operation}:${level}`;
  const controls = normalizeTutorControls(selected.profile.tutorControls);
  controls.blockedNoCredit[key] = true;
  await saveSelectedStudentTutorControls(controls, "No-credit block saved.");
}

function handleTutorBlockListClick(event) {
  const button = event.target.closest("button[data-remove-block-key]");
  if (!button) return;
  removeTutorBlockFromSelectedStudent(String(button.dataset.removeBlockKey || ""));
}

async function removeTutorBlockFromSelectedStudent(blockKey) {
  const selected = getSelectedTutorStudent();
  if (!selected || !blockKey) return;
  const controls = normalizeTutorControls(selected.profile.tutorControls);
  delete controls.blockedNoCredit[blockKey];
  await saveSelectedStudentTutorControls(controls, "No-credit block removed.");
}

async function clearTutorBlocksForSelectedStudent() {
  const selected = getSelectedTutorStudent();
  if (!selected) return;
  const controls = normalizeTutorControls(selected.profile.tutorControls);
  controls.blockedNoCredit = {};
  await saveSelectedStudentTutorControls(controls, "No-credit blocks cleared.");
}

async function unlinkStudentFromTutor(studentId) {
  if (!state.auth.user || getCurrentAccountRole() !== "tutor" || !state.db) return;
  const safeStudentId = String(studentId || "").trim();
  if (!safeStudentId) return;

  const confirmed = window.confirm("Unlink this student from your tutor account?");
  if (!confirmed) return;

  const fieldValue = window.firebase && window.firebase.firestore ? window.firebase.firestore.FieldValue : null;
  if (!fieldValue || typeof fieldValue.arrayRemove !== "function") {
    state.auth.tutorStatus = "Unlink unavailable right now.";
    renderAuth();
    return;
  }

  setAuthBusy(true);
  try {
    const nowIso = new Date().toISOString();
    const tutorRef = getUserDocRef(state.auth.user.uid);
    const studentRef = getUserDocRef(safeStudentId);
    await Promise.all([
      tutorRef.set(
        {
          linkedStudentIds: fieldValue.arrayRemove(safeStudentId),
          updatedAt: nowIso,
        },
        { merge: true },
      ),
      studentRef.set(
        {
          linkedTutorId: "",
          linkedTutorCode: "",
          tutorControls: defaultTutorControls(),
          updatedAt: nowIso,
        },
        { merge: true },
      ),
    ]);

    state.auth.tutorStatus = "Student unlinked.";
    await refreshTutorStudents();
  } catch (error) {
    const text = error && error.message ? error.message : "Could not unlink student.";
    state.auth.tutorStatus = text;
    renderAuth();
  } finally {
    setAuthBusy(false);
  }
}

async function saveSelectedStudentTutorControls(nextControls, successMessage) {
  const selected = getSelectedTutorStudent();
  if (!selected || !state.db) return;
  setAuthBusy(true);
  try {
    const ref = getUserDocRef(selected.uid);
    await ref.set(
      {
        tutorControls: normalizeTutorControls(nextControls),
        updatedAt: new Date().toISOString(),
      },
      { merge: true },
    );

    selected.profile.tutorControls = normalizeTutorControls(nextControls);
    state.auth.tutorStatus = successMessage;
  } catch (error) {
    const text = error && error.message ? error.message : "Could not save tutor controls.";
    state.auth.tutorStatus = text;
  } finally {
    setAuthBusy(false);
  }
}

function isSessionCreditBlockedByTutor(summary) {
  const role = getCurrentAccountRole();
  if (role === "tutor") {
    return { blocked: true, reason: "Tutor accounts do not earn math points." };
  }
  if (role !== "student") return { blocked: false, reason: "" };
  const controls = normalizeTutorControls(state.auth.profile && state.auth.profile.tutorControls);
  const key = `${summary.operation}:${clampNumber(Number(summary.level) || 1, 1, 3)}`;
  if (controls.blockedNoCredit[key]) {
    return { blocked: true, reason: "No credit for this section (blocked by tutor settings)." };
  }
  return { blocked: false, reason: "" };
}

function startSession(options = {}) {
  const useCustomQuestions = Array.isArray(options.questions) && options.questions.length > 0;
  const sessionTimed = typeof options.timed === "boolean" ? options.timed : state.timed;
  const sessionTimeLimitSeconds = clampNumber(
    Number(options.timeLimitSeconds) || state.timeLimitSeconds,
    10,
    3600,
  );
  const tutorSpacedAssignment = useCustomQuestions ? null : getTutorSpacedAssignmentForSession(sessionTimed);
  const questions = useCustomQuestions ? options.questions.map(cloneQuestionForRedo) : buildQuestionSet(tutorSpacedAssignment);
  const sessionDeliveryMode = isAreaModelOperation(state.currentOperation)
    ? "visual"
    : normalizeDeliveryMode(state.deliveryMode);
  state.session = {
    questions,
    index: 0,
    correct: 0,
    incorrect: 0,
    bonusPoints: 0,
    weightedPoints: 0,
    weightedEarned: 0,
    weightedPenalty: 0,
    mistakes: [],
    attempts: [],
    startTime: Date.now(),
    questionStartedAt: Date.now(),
    remainingSeconds: sessionTimed ? sessionTimeLimitSeconds : 0,
    timed: sessionTimed,
    configuredTimeSeconds: sessionTimed ? sessionTimeLimitSeconds : 0,
    configuredQuestions: sessionTimed ? 0 : questions.length,
    tutorAssignmentType: tutorSpacedAssignment ? tutorSpacedAssignment.type : "",
    tutorAssignmentId: tutorSpacedAssignment ? tutorSpacedAssignment.id : "",
    redoIncorrect: Boolean(options.redoIncorrect),
    deliveryMode: sessionDeliveryMode,
    ended: false,
  };

  stopSpeech();
  stopTimer();
  if (sessionTimed) startTimer();
  renderProblem();
  switchScreen("practice");
}

function getTutorSpacedAssignmentForSession(sessionTimed = state.timed) {
  if (getCurrentAccountRole() !== "student") return null;
  const controls = normalizeTutorControls(state.auth.profile && state.auth.profile.tutorControls);
  if (!controls.assignments.length) return null;

  const mode = sessionTimed ? "timed" : "untimed";
  for (let i = controls.assignments.length - 1; i >= 0; i -= 1) {
    const assignment = controls.assignments[i];
    if ((assignment.type === "spaced" ? "spaced" : "standard") !== "spaced") continue;
    const levelMatches = Number(assignment.level) === Number(state.level);
    const modeMatches = assignment.mode === "any" || assignment.mode === mode;
    const operationMatches = assignment.operation === state.currentOperation;
    if (levelMatches && modeMatches && operationMatches) return assignment;
  }

  return null;
}

function startTimer() {
  updateTimerText();
  state.timerInterval = window.setInterval(() => {
    if (!state.session || state.session.ended) return;
    state.session.remainingSeconds -= 1;
    updateTimerText();
    if (state.session.remainingSeconds <= 0) finishSession();
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerText() {
  if (!state.session) return;
  if (!getActiveSessionTimed()) {
    el.practiceTimer.textContent = "Untimed";
    return;
  }
  el.practiceTimer.textContent = `${Math.max(0, state.session.remainingSeconds)}s`;
}

function getActiveSessionTimed() {
  if (state.session && typeof state.session.timed === "boolean") return state.session.timed;
  return Boolean(state.timed);
}

function buildQuestionSet(tutorSpacedAssignment = null) {
  if (tutorSpacedAssignment && (tutorSpacedAssignment.type === "spaced" ? "spaced" : "standard") === "spaced") {
    const spacedQuestions = buildSpacedRepetitionQuestionSet(tutorSpacedAssignment);
    if (spacedQuestions.length) return state.shuffle ? shuffleArray(spacedQuestions) : spacedQuestions;
  }

  const targetQuestionCount = state.timed ? 100 : clampNumber(state.totalQuestions, 1, 100);
  const questions = [];
  for (let i = 0; i < targetQuestionCount; i += 1) {
    questions.push(generateQuestion());
  }
  return state.shuffle ? shuffleArray(questions) : questions;
}

function buildSpacedRepetitionQuestionSet(assignment) {
  const totalQuestions = Math.max(1, Number(state.totalQuestions) || 1);
  const operations = getSpacedAssignmentOperations(assignment);
  const missedPool = buildSpacedMissedQuestionPool(operations);
  const difficultPool = buildSpacedDifficultQuestionPool(operations, clampNumber(Number(assignment.level) || 1, 1, 3));

  const questions = [];
  const seen = {};
  const missTarget = Math.min(totalQuestions, Math.max(1, Math.round(totalQuestions * 0.6)));
  addQuestionsFromPool(missedPool, missTarget, questions, seen, 2);
  addQuestionsFromPool(difficultPool, totalQuestions, questions, seen, 2);

  let guard = 0;
  while (questions.length < totalQuestions && guard < totalQuestions * 40) {
    const fallbackOperation = operations.length > 1 ? pickRandom(operations) : operations[0] || "add";
    const fallback = generateQuestionForOperation(fallbackOperation, {
      forceLevel: clampNumber(Number(assignment.level) || 1, 1, 3),
      ignoreCustomize: true,
    });
    const key = buildQuestionKey(fallback);
    const used = Number(seen[key]) || 0;
    if (used >= 2) {
      guard += 1;
      continue;
    }
    seen[key] = used + 1;
    questions.push(fallback);
    guard += 1;
  }

  return questions;
}

function addQuestionsFromPool(pool, targetSize, output, seen = {}, maxRepeats = 2) {
  if (!Array.isArray(pool) || !Array.isArray(output)) return;
  for (const question of pool) {
    if (output.length >= targetSize) return;
    if (!question || typeof question !== "object") continue;
    const key = buildQuestionKey(question);
    const used = Number(seen[key]) || 0;
    if (used >= maxRepeats) continue;
    seen[key] = used + 1;
    output.push(cloneQuestionForRedo(question));
  }
}

function getSpacedAssignmentOperations(assignment) {
  const configuredOperation = assignment && OPERATION_LABELS.hasOwnProperty(assignment.operation)
    ? assignment.operation
    : state.currentOperation;
  if (configuredOperation === "mixed") return ["add", "sub", "mul", "div"];
  return [configuredOperation];
}

function buildSpacedMissedQuestionPool(operations) {
  const allowed = new Set(Array.isArray(operations) ? operations : []);
  const entries = Object.values(state.stats.misses || {})
    .filter((entry) => (Number(entry.count) || 0) > 0)
    .sort((a, b) => {
      const countDiff = (Number(b.count) || 0) - (Number(a.count) || 0);
      if (countDiff !== 0) return countDiff;
      return String(b.lastMissAt || "").localeCompare(String(a.lastMissAt || ""));
    });

  const pool = [];
  for (const entry of entries) {
    const fallbackOperation = String(entry.operation || "").trim();
    if (!allowed.has(fallbackOperation)) continue;
    const parsed = parseQuestionFromPrompt(entry.prompt, entry.answer, fallbackOperation);
    if (!parsed) continue;
    const repeats = Math.min(4, Math.max(1, Number(entry.count) || 1));
    for (let i = 0; i < repeats; i += 1) {
      pool.push({ ...parsed });
    }
  }
  return pool;
}

function buildSpacedDifficultQuestionPool(operations, level) {
  const allowed = Array.isArray(operations) ? operations : [];
  const ranked = [];

  for (const operation of allowed) {
    const tableRows =
      state.stats.tableStats && state.stats.tableStats[operation] && typeof state.stats.tableStats[operation] === "object"
        ? state.stats.tableStats[operation]
        : {};
    for (const [tableRaw, row] of Object.entries(tableRows)) {
      const attempts = Number(row && row.attempts) || 0;
      if (attempts < 3) continue;
      const correct = Number(row && row.correct) || 0;
      const accuracy = attempts > 0 ? correct / attempts : 0;
      if (accuracy >= 0.88) continue;
      const incorrect = Math.max(0, attempts - correct);
      const weight = Math.max(1, Math.round((1 - accuracy) * attempts) + incorrect);
      const table = clampNumber(Number(tableRaw) || 1, 1, 12);
      ranked.push({ operation, table, weight });
    }
  }

  ranked.sort((a, b) => b.weight - a.weight);
  const pool = [];
  for (const target of ranked) {
    const repeats = Math.min(3, Math.max(1, target.weight));
    for (let i = 0; i < repeats; i += 1) {
      pool.push(
        generateQuestionForOperation(target.operation, {
          forceLevel: level,
          forcedTableNumber: target.table,
          ignoreCustomize: true,
        }),
      );
    }
  }

  return pool;
}

function parseQuestionFromPrompt(prompt, answer, fallbackOperation = "add") {
  const text = String(prompt || "").trim();
  const match = text.match(/^(-?\d+)\s*([+\-x÷])\s*(-?\d+)$/);
  if (!match) return null;

  const left = Number(match[1]);
  const symbol = match[2];
  const right = Number(match[3]);
  const parsedAnswer = Number(answer);
  if (!Number.isFinite(left) || !Number.isFinite(right) || !Number.isFinite(parsedAnswer)) return null;

  const operationBySymbol = symbol === "+"
    ? "add"
    : symbol === "-"
      ? "sub"
      : symbol === "x"
        ? "mul"
        : symbol === "÷"
          ? "div"
          : "";
  const operation = OPERATION_LABELS.hasOwnProperty(operationBySymbol)
    ? operationBySymbol
    : OPERATION_LABELS.hasOwnProperty(fallbackOperation)
      ? fallbackOperation
      : "add";
  const tableNumber = inferTableNumber(operation, left, right);

  return {
    text: `${left} ${symbol} ${right}`,
    answer: parsedAnswer,
    operation,
    tableNumber,
  };
}

function inferTableNumber(operation, left, right) {
  if (operation === "mul") return clampNumber(left, 1, 12);
  if (operation === "div") return clampNumber(right, 1, 12);
  if (operation === "sub") return clampNumber(Math.abs(right), 1, 12);

  const addCandidates = [Math.abs(left), Math.abs(right)].filter((value) => value >= 1 && value <= 12);
  if (addCandidates.length) return clampNumber(addCandidates[0], 1, 12);
  return clampNumber(Math.abs(left), 1, 12);
}

function buildQuestionKey(question) {
  return `${question.operation}:${question.text}=${question.answer}`;
}

function cloneQuestionForRedo(question) {
  const source = question && typeof question === "object" ? question : {};
  const output = {
    text: String(source.text || source.prompt || ""),
    answer: source.answer !== undefined ? source.answer : source.correctAnswer,
    operation: String(source.operation || state.currentOperation || "add"),
    tableNumber: clampNumber(Number(source.tableNumber) || 1, 1, 12),
  };
  if (source.answerType === "fraction") {
    output.answerType = "fraction";
    output.answerNumerator = Number(source.answerNumerator);
    output.answerDenominator = Number(source.answerDenominator);
    output.requireSimplified = Boolean(source.requireSimplified);
    output.requireMixedInput = Boolean(source.requireMixedInput);
    output.requireImproperInput = Boolean(source.requireImproperInput);
  } else if (source.answerType === "equation") {
    output.answerType = "equation";
    output.acceptedEquations = Array.isArray(source.acceptedEquations)
      ? source.acceptedEquations.map((value) => String(value))
      : [];
  } else if (source.answerType === "choice") {
    output.answerType = "choice";
    output.choiceType = String(source.choiceType || "");
    output.correctChoiceLabel = String(source.correctChoiceLabel || "");
    output.choiceOptions = Array.isArray(source.choiceOptions)
      ? source.choiceOptions.map((option) => ({
        key: String(option && option.key ? option.key : ""),
        label: String(option && option.label ? option.label : ""),
        cols: clampNumber(Number(option && option.cols) || 1, 1, 3),
        rows: clampNumber(Number(option && option.rows) || 1, 1, 3),
      }))
      : [];
    if (output.choiceType === "areaModelTotalArea") {
      output.totalTopValues = Array.isArray(source.totalTopValues)
        ? source.totalTopValues.map((value) => Number(value) || 0)
        : [];
      output.totalSideValues = Array.isArray(source.totalSideValues)
        ? source.totalSideValues.map((value) => Number(value) || 0)
        : [];
      output.totalCellValues = Array.isArray(source.totalCellValues)
        ? source.totalCellValues.map((value) => Number(value) || 0)
        : [];
    }
  } else if (source.answerType === "areaFill") {
    output.answerType = "areaFill";
    output.choiceType = String(source.choiceType || "areaModelFillValues");
    output.fillTopAnswers = Array.isArray(source.fillTopAnswers)
      ? source.fillTopAnswers.map((value) => Number(value) || 0)
      : [];
    output.fillSideAnswers = Array.isArray(source.fillSideAnswers)
      ? source.fillSideAnswers.map((value) => Number(value) || 0)
      : [];
    output.fillChoices = Array.isArray(source.fillChoices)
      ? source.fillChoices.map((choice) => ({
        id: String(choice && choice.id ? choice.id : ""),
        value: Number(choice && choice.value) || 0,
      }))
      : [];
    output.correctChoiceLabel = String(source.correctChoiceLabel || "");
    output.fillTopDraft = output.fillTopAnswers.map(() => "");
    output.fillSideDraft = output.fillSideAnswers.map(() => "");
    output.fillActiveSlot = output.fillTopAnswers.length ? "top:0" : "side:0";
  } else if (source.answerType === "areaSectionFill") {
    output.answerType = "areaSectionFill";
    output.choiceType = String(source.choiceType || "areaModelSectionAreas");
    output.sectionTopValues = Array.isArray(source.sectionTopValues)
      ? source.sectionTopValues.map((value) => Number(value) || 0)
      : [];
    output.sectionSideValues = Array.isArray(source.sectionSideValues)
      ? source.sectionSideValues.map((value) => Number(value) || 0)
      : [];
    output.sectionCellAnswers = Array.isArray(source.sectionCellAnswers)
      ? source.sectionCellAnswers.map((value) => Number(value) || 0)
      : [];
    output.sectionChoices = Array.isArray(source.sectionChoices)
      ? source.sectionChoices.map((choice) => ({
        id: String(choice && choice.id ? choice.id : ""),
        value: Number(choice && choice.value) || 0,
      }))
      : [];
    output.correctChoiceLabel = String(source.correctChoiceLabel || "");
    output.sectionDraft = output.sectionCellAnswers.map(() => "");
    output.sectionActiveIndex = 0;
  }
  return output;
}

function normalizeEquationInput(rawValue) {
  return String(rawValue || "")
    .trim()
    .replace(/,/g, "")
    .replace(/\s+/g, "")
    .replace(/[×*]/g, "x")
    .replace(/[−]/g, "-")
    .toLowerCase();
}

function getActiveAnswerType() {
  if (
    state.session &&
    Array.isArray(state.session.questions) &&
    state.session.index >= 0 &&
    state.session.index < state.session.questions.length
  ) {
    const question = state.session.questions[state.session.index];
    if (question && question.answerType) return String(question.answerType);
  }
  if (isTimesAsEquationOperation(state.currentOperation)) return "equation";
  if (isAreaModelFillOperation(state.currentOperation)) return "areaFill";
  if (isAreaModelSectionOperation(state.currentOperation)) return "areaSectionFill";
  if (isAreaModelTotalOperation(state.currentOperation)) return "choice";
  if (isAreaModelCreateOperation(state.currentOperation)) return "choice";
  if (state.currentOperation === "areaModels") return "choice";
  if (isFactorOperation(state.currentOperation)) return "choice";
  if (isFractionOperation(state.currentOperation)) return "fraction";
  return "number";
}

function buildCustomizeDigitPool(focusNumbers = []) {
  const digits = [];
  const seen = new Set();
  for (const number of Array.isArray(focusNumbers) ? focusNumbers : []) {
    const raw = String(Math.abs(Number(number) || 0));
    for (const char of raw) {
      if (!/^\d$/.test(char)) continue;
      const digit = Number(char);
      if (seen.has(digit)) continue;
      seen.add(digit);
      digits.push(digit);
    }
  }
  if (!digits.length) return [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return digits;
}

function pickFromPool(pool, fallback = 1) {
  const source = Array.isArray(pool) && pool.length ? pool : [fallback];
  return source[randInt(0, source.length - 1)];
}

function buildCustomizedValue(level, focusNumbers, options = {}) {
  const safeLevel = clampNumber(level, 1, 3);
  const digitPool = buildCustomizeDigitPool(focusNumbers);
  const nonZeroPool = digitPool.filter((digit) => digit !== 0);
  const safeNonZeroPool = nonZeroPool.length ? nonZeroPool : [1, 2, 3, 4, 5, 6, 7, 8, 9];

  if (safeLevel === 1) {
    return clampNumber(Number(pickFromPool(focusNumbers, 1)) || 1, 1, 12);
  }

  if (safeLevel === 2) {
    let tens = randInt(1, 9);
    let ones = randInt(0, 9);
    const useOnesFocus = Math.random() < 0.72;
    if (useOnesFocus) {
      ones = pickFromPool(digitPool, ones);
    } else {
      tens = pickFromPool(safeNonZeroPool, tens);
    }
    const containsFocus = digitPool.includes(tens) || digitPool.includes(ones);
    if (!containsFocus) ones = pickFromPool(digitPool, ones);
    return tens * 10 + ones;
  }

  const positions = [0, 1, 2];
  const firstPos = pickFromPool(positions, 0);
  const secondPool = positions.filter((pos) => pos !== firstPos);
  const secondPos = pickFromPool(secondPool, 1);
  const forcedPositions = new Set([firstPos, secondPos]);

  let hundreds = randInt(1, 9);
  let tens = randInt(0, 9);
  let ones = randInt(0, 9);

  for (const pos of forcedPositions) {
    if (pos === 0) hundreds = pickFromPool(safeNonZeroPool, hundreds);
    if (pos === 1) tens = pickFromPool(digitPool, tens);
    if (pos === 2) ones = pickFromPool(digitPool, ones);
  }

  return hundreds * 100 + tens * 10 + ones;
}

function generateQuestion() {
  const operation =
    state.currentOperation === "mixed"
      ? pickRandom(["add", "sub", "mul", "div"])
      : state.currentOperation;
  return generateQuestionForOperation(operation, {
    forceLevel: state.level,
    forceTableDepth: state.tableDepth,
    focusNumbers: state.focusNumbers,
  });
}

function generateQuestionForOperation(operation, options = {}) {
  const safeOperation = OPERATION_LABELS.hasOwnProperty(operation) ? operation : "add";
  if (isFractionOperation(safeOperation)) return generateFractionQuestion(safeOperation, options);
  if (isNumberOperation(safeOperation)) return generateNumberSenseQuestion(safeOperation, options);
  if (isTrailingZeroOperation(safeOperation)) return generateTrailingZeroQuestion(safeOperation, options);
  if (isFactorOperation(safeOperation)) return generateFactorsQuestion(safeOperation, options);
  if (isPlaceValueOperation(safeOperation)) return generatePlaceValueQuestion(safeOperation, options);
  if (isMissingPartsOperation(safeOperation)) return generateMissingPartsQuestion(safeOperation, options);
  if (isTimesAsOperation(safeOperation)) return generateTimesAsQuestion(safeOperation, options);
  if (isOperationsOperation(safeOperation)) return generateAreaModelOperationsQuestion(safeOperation, options);
  if (isAreaModelOperation(safeOperation)) return generateAreaModelQuestion(safeOperation, options);

  const forcedTableRaw = Number(options.forcedTableNumber);
  const forcedTableNumber =
    Number.isFinite(forcedTableRaw) && forcedTableRaw >= 1 && forcedTableRaw <= 12
      ? clampNumber(forcedTableRaw, 1, 12)
      : null;
  const focusCandidates = Array.isArray(options.focusNumbers) ? options.focusNumbers : state.focusNumbers;
  const useCustomRestriction =
    !options.ignoreCustomize &&
    state.customizeRestrictionActive &&
    Array.isArray(focusCandidates) &&
    focusCandidates.length > 0;
  const customLevel = useCustomRestriction ? clampNumber(state.customizeLevel, 1, 3) : null;
  const level = useCustomRestriction ? customLevel : clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const tableDepth = clampNumber(Number(options.forceTableDepth) || state.tableDepth, 3, 30);
  const additionLevelRange = {
    1: { min: 1, max: 12 },
    2: { min: 10, max: 99 },
    3: { min: 100, max: 999 },
  }[level];
  const levelRange = {
    1: { min: 1, max: 12 },
    2: { min: 4, max: 30 },
    3: { min: 9, max: 75 },
  }[level];
  const hasRestriction = forcedTableNumber !== null || useCustomRestriction;
  const focus = forcedTableNumber !== null ? forcedTableNumber : useCustomRestriction ? pickRandom(focusCandidates) : null;
  const useCustomLevelRules = useCustomRestriction && forcedTableNumber === null;
  const min = levelRange.min;
  const max = Math.max(levelRange.max, tableDepth);

  let left = randInt(min, max);
  let right = randInt(min, max);
  let answer = 0;
  let symbol = "+";
  let tableNumber = randInt(1, 12);

  if (safeOperation === "add") {
    if (useCustomLevelRules) {
      if (customLevel === 1) {
        const other = randInt(1, 12);
        if (Math.random() < 0.5) {
          left = focus;
          right = other;
        } else {
          left = other;
          right = focus;
        }
        tableNumber = Math.max(1, Number(focus) || 1);
      } else {
        left = buildCustomizedValue(customLevel, focusCandidates);
        right = buildCustomizedValue(customLevel, focusCandidates);
        tableNumber = Math.max(1, Number(focus) || 1);
      }
    } else if (hasRestriction && focus !== null) {
      const other = randInt(additionLevelRange.min, additionLevelRange.max);
      if (Math.random() < 0.5) {
        left = focus;
        right = other;
      } else {
        left = other;
        right = focus;
      }
      tableNumber = focus;
    } else {
      left = randInt(additionLevelRange.min, additionLevelRange.max);
      right = randInt(additionLevelRange.min, additionLevelRange.max);
    }
    answer = left + right;
    symbol = "+";
  }

  if (safeOperation === "sub") {
    if (useCustomLevelRules) {
      if (customLevel === 1) {
        right = Math.max(1, Number(focus) || 1);
        left = randInt(Math.max(1, right), 12);
      } else {
        left = buildCustomizedValue(customLevel, focusCandidates);
        right = buildCustomizedValue(customLevel, focusCandidates);
        if (left < right) [left, right] = [right, left];
      }
      tableNumber = Math.max(1, Number(focus) || 1);
    } else if (hasRestriction && focus !== null) {
      right = focus;
      left = randInt(Math.max(min, focus), max);
      tableNumber = focus;
    } else {
      left = randInt(min, max);
      right = randInt(min, left);
    }
    answer = left - right;
    symbol = "-";
  }

  if (safeOperation === "mul") {
    if (useCustomLevelRules) {
      if (customLevel === 1) {
        left = Math.max(1, Number(focus) || 1);
        right = randInt(1, 12);
      } else {
        left = buildCustomizedValue(customLevel, focusCandidates);
        right = buildCustomizedValue(customLevel, focusCandidates);
      }
    } else {
      left = hasRestriction && focus !== null ? focus : randInt(1, 12);
      right = randInt(1, tableDepth);
    }
    answer = left * right;
    symbol = "x";
    tableNumber = left;
  }

  if (safeOperation === "div") {
    if (useCustomLevelRules) {
      if (customLevel === 1) {
        right = Math.max(1, Number(focus) || 1);
        answer = randInt(1, 12);
      } else {
        right = Math.max(1, buildCustomizedValue(customLevel, focusCandidates));
        answer = Math.max(1, buildCustomizedValue(customLevel, focusCandidates));
      }
    } else {
      right = hasRestriction && focus !== null ? Math.max(1, focus) : randInt(1, 12);
      answer = randInt(1, tableDepth);
    }
    left = right * answer;
    symbol = "÷";
    tableNumber = right;
  }

  return {
    text: `${left} ${symbol} ${right}`,
    answer,
    operation: safeOperation,
    tableNumber: clampNumber(tableNumber, 1, 12),
  };
}

function generateNumberSenseQuestion(operation, options = {}) {
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const safeOperation = NUMBER_OPERATION_KEYS.includes(operation) ? operation : "numAdd10";

  const buildSkipCountQuestion = ({
    step,
    startMin,
    startMax,
    requireMultiple = 0,
    direction = "forward",
  }) => {
    const safeStep = Math.max(1, Number(step) || 1);
    const safeDirection = direction === "backward" ? "backward" : "forward";
    const rawStartMin = Math.max(1, Math.floor(Number(startMin) || 1));
    const rawStartMax = Math.max(rawStartMin, Math.floor(Number(startMax) || rawStartMin));
    const terms = level === 1 ? 5 : level === 2 ? 6 : 7;
    const minBackwardStart = safeStep * (terms - 1) + 1;
    const safeStartMin = safeDirection === "backward" ? Math.max(rawStartMin, minBackwardStart) : rawStartMin;
    const safeStartMax = Math.max(safeStartMin, rawStartMax);
    let start = safeStartMin;

    if (requireMultiple > 0) {
      const multiple = Math.max(1, Math.floor(Number(requireMultiple) || 1));
      const minBucket = Math.ceil(safeStartMin / multiple);
      const maxBucket = Math.floor(safeStartMax / multiple);
      if (maxBucket >= minBucket) start = randInt(minBucket, maxBucket) * multiple;
      else start = Math.ceil(safeStartMin / multiple) * multiple;
    } else {
      start = randInt(safeStartMin, safeStartMax);
    }
    if (start < safeStartMin) start = safeStartMin;

    const sequence = Array.from(
      { length: terms },
      (_, index) => (safeDirection === "backward" ? start - index * safeStep : start + index * safeStep),
    );
    const missingLow = 1;
    const missingHigh = Math.max(1, terms - 2);
    const missingIndex = randInt(missingLow, missingHigh);
    const shownSequence = sequence
      .map((value, index) => (index === missingIndex ? "?" : formatWholeNumber(value)))
      .join(", ");
    const answer = sequence[missingIndex];
    const promptVerb = safeDirection === "backward" ? "Count backwards" : "Skip count";

    return {
      text: `${promptVerb} by ${safeStep} starting at ${formatWholeNumber(start)}: ${shownSequence}`,
      answer,
      operation: safeOperation,
      tableNumber: clampNumber(Math.round(safeStep / 10), 1, 12),
    };
  };

  const buildExpandedToStandardQuestion = (digitCount) => {
    const safeDigits = clampNumber(Number(digitCount) || 3, 3, 6);
    let value = 0;
    let guard = 0;
    let terms = [];
    while (guard < 120) {
      let raw = String(randInt(1, 9));
      for (let index = 1; index < safeDigits; index += 1) raw += String(randInt(0, 9));
      value = Number(raw);
      terms = buildExpandedTerms(value);
      if (terms.length >= 2) break;
      guard += 1;
    }
    if (!value) value = safeDigits === 3 ? 123 : safeDigits === 4 ? 1234 : safeDigits === 5 ? 12345 : 123456;
    if (!terms.length) terms = buildExpandedTerms(value);
    const expression = terms.map((term) => formatWholeNumber(term.amount)).join(" + ");
    const leadingDigit = Math.floor(value / (10 ** (safeDigits - 1)));
    return {
      text: `Write the ${safeDigits}-digit number: ${expression}`,
      answer: value,
      operation: safeOperation,
      tableNumber: clampNumber(leadingDigit, 1, 12),
    };
  };

  const buildExpandedMissingToStandardQuestion = (digitCount) => {
    const safeDigits = clampNumber(Number(digitCount) || 3, 3, 6);
    let value = 0;
    let guard = 0;
    let terms = [];
    const minimumTerms = Math.min(3, safeDigits);
    while (guard < 160) {
      let raw = String(randInt(1, 9));
      for (let index = 1; index < safeDigits; index += 1) raw += String(randInt(0, 9));
      value = Number(raw);
      terms = buildExpandedTerms(value);
      if (terms.length >= minimumTerms) break;
      guard += 1;
    }
    if (!value) value = safeDigits === 3 ? 485 : safeDigits === 4 ? 7485 : safeDigits === 5 ? 27485 : 327485;
    if (!terms.length) terms = buildExpandedTerms(value);
    const termAmounts = terms.map((term) => term.amount);
    const hiddenIndex = randInt(0, termAmounts.length - 1);
    const hiddenValue = termAmounts[hiddenIndex];
    const displayTerms = shuffleArray(
      termAmounts.map((amount, index) => (index === hiddenIndex ? "____" : formatWholeNumber(amount))),
    );
    const expression = displayTerms.join(" + ");
    const leadingDigit = Math.floor(value / (10 ** (safeDigits - 1)));
    return {
      text: `Find the missing number: ${expression} = ${formatWholeNumber(value)}`,
      answer: hiddenValue,
      operation: safeOperation,
      tableNumber: clampNumber(leadingDigit, 1, 12),
    };
  };

  if (safeOperation === "numAdd10") {
    const left = randInt(0, 10);
    const right = 10 - left;
    return {
      text: `${left} + ${right}`,
      answer: 10,
      operation: safeOperation,
      tableNumber: clampNumber(Math.max(left, right), 1, 12),
    };
  }

  if (safeOperation === "numDouble") {
    const base = level === 1 ? randInt(1, 12) : level === 2 ? randInt(10, 60) : randInt(50, 250);
    return {
      text: `${base} + ${base}`,
      answer: base * 2,
      operation: safeOperation,
      tableNumber: clampNumber(base, 1, 12),
    };
  }

  if (safeOperation === "numDoublePlus1") {
    const base = level === 1 ? randInt(1, 12) : level === 2 ? randInt(10, 60) : randInt(50, 250);
    return {
      text: `${base} + ${base + 1}`,
      answer: base * 2 + 1,
      operation: safeOperation,
      tableNumber: clampNumber(base, 1, 12),
    };
  }

  if (safeOperation === "numSplit") {
    const total = randInt(5, 10);
    const useFivePlus = Math.random() < 0.5;
    if (useFivePlus) {
      const missing = total - 5;
      return {
        text: `5 + ? = ${total}`,
        answer: missing,
        operation: safeOperation,
        tableNumber: clampNumber(total, 1, 12),
      };
    }
    const missing = 10 - total;
    return {
      text: `10 - ? = ${total}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: clampNumber(total, 1, 12),
    };
  }

  if (safeOperation === "numFindTens") {
    if (level === 1) {
      const a = randInt(1, 9);
      const b = 10 - a;
      const c = randInt(1, 9);
      return {
        text: `${a} + ${b} + ${c}`,
        answer: a + b + c,
        operation: safeOperation,
        tableNumber: 10,
      };
    }

    if (level === 2) {
      const count = Math.random() < 0.5 ? 4 : 5;
      const values = [];
      const pairs = Math.floor(count / 2);
      for (let i = 0; i < pairs; i += 1) {
        const left = randInt(1, 9);
        values.push(left, 10 - left);
      }
      if (count % 2 === 1) values.push(randInt(1, 9));
      const shuffled = shuffleArray(values);
      const answer = shuffled.reduce((sum, value) => sum + value, 0);
      return {
        text: shuffled.join(" + "),
        answer,
        operation: safeOperation,
        tableNumber: 10,
      };
    }

    const pairLeft = randInt(10, 99);
    const leftOnes = pairLeft % 10;
    const neededOnes = (10 - leftOnes) % 10;
    const rightTens = randInt(1, 9);
    const pairRight = rightTens * 10 + neededOnes;
    const third = randInt(10, 99);
    return {
      text: `${pairLeft} + ${pairRight} + ${third}`,
      answer: pairLeft + pairRight + third,
      operation: safeOperation,
      tableNumber: clampNumber(Math.round((pairLeft + pairRight) / 10), 1, 12),
    };
  }

  if (safeOperation === "numSkip10From10") {
    return buildSkipCountQuestion({ step: 10, startMin: 1, startMax: 10 });
  }

  if (safeOperation === "numSkip10From100") {
    return buildSkipCountQuestion({ step: 10, startMin: 1, startMax: 100 });
  }

  if (safeOperation === "numSkip20") {
    return buildSkipCountQuestion({ step: 20, startMin: 1, startMax: 100 });
  }

  if (safeOperation === "numSkip25") {
    return buildSkipCountQuestion({ step: 25, startMin: 25, startMax: 250, requireMultiple: 25 });
  }

  if (safeOperation === "numSkip50") {
    return buildSkipCountQuestion({ step: 50, startMin: 50, startMax: 500, requireMultiple: 50 });
  }

  if (safeOperation === "numSkip100") {
    return buildSkipCountQuestion({ step: 100, startMin: 1, startMax: 500 });
  }

  if (safeOperation === "numBack2") {
    return buildSkipCountQuestion({
      step: 2,
      startMin: level === 1 ? 18 : level === 2 ? 50 : 140,
      startMax: level === 1 ? 90 : level === 2 ? 320 : 920,
      direction: "backward",
    });
  }

  if (safeOperation === "numBack5") {
    return buildSkipCountQuestion({
      step: 5,
      startMin: level === 1 ? 35 : level === 2 ? 95 : 275,
      startMax: level === 1 ? 160 : level === 2 ? 600 : 1600,
      direction: "backward",
    });
  }

  if (safeOperation === "numBack10") {
    return buildSkipCountQuestion({
      step: 10,
      startMin: level === 1 ? 70 : level === 2 ? 180 : 520,
      startMax: level === 1 ? 300 : level === 2 ? 1000 : 2600,
      direction: "backward",
    });
  }

  if (safeOperation === "numExpandToStandard3") {
    return buildExpandedToStandardQuestion(3);
  }

  if (safeOperation === "numExpandToStandard4") {
    return buildExpandedToStandardQuestion(4);
  }

  if (safeOperation === "numExpandToStandard5") {
    return buildExpandedToStandardQuestion(5);
  }

  if (safeOperation === "numExpandToStandard6") {
    return buildExpandedToStandardQuestion(6);
  }

  if (safeOperation === "numExpandMissingToStandard3") {
    return buildExpandedMissingToStandardQuestion(3);
  }

  if (safeOperation === "numExpandMissingToStandard4") {
    return buildExpandedMissingToStandardQuestion(4);
  }

  if (safeOperation === "numExpandMissingToStandard5") {
    return buildExpandedMissingToStandardQuestion(5);
  }

  if (safeOperation === "numExpandMissingToStandard6") {
    return buildExpandedMissingToStandardQuestion(6);
  }

  if (safeOperation === "numExpandedNumeric") {
    return generateExpandedMissingValueQuestion(safeOperation, level, "numeric");
  }
  if (safeOperation === "numExpandedWords") {
    return generateExpandedMissingValueQuestion(safeOperation, level, "words");
  }
  if (safeOperation === "numExpandedMultiply") {
    return generateExpandedMissingValueQuestion(safeOperation, level, "multiply");
  }
  return generateExpandedMissingValueQuestion(safeOperation, level, "mixed");
}

function generateExpandedMissingValueQuestion(operation, level, style = "mixed") {
  const rangeByLevel = {
    1: { min: 100, max: 9999 },
    2: { min: 1000, max: 99999 },
    3: { min: 10000, max: 999999 },
  };
  const range = rangeByLevel[clampNumber(level, 1, 3)] || rangeByLevel[2];
  let value = randInt(range.min, range.max);
  let terms = buildExpandedTerms(value);
  let guard = 0;
  while (terms.length < 3 && guard < 50) {
    value = randInt(range.min, range.max);
    terms = buildExpandedTerms(value);
    guard += 1;
  }
  if (!terms.length) {
    value = 1000;
    terms = buildExpandedTerms(value);
  }

  const missingIndex = randInt(0, terms.length - 1);
  const missingTerm = terms[missingIndex];
  const chosenStyle = style === "mixed" ? pickRandom(["numeric", "words", "multiply"]) : style;
  const renderedTerms = terms.map((term, index) => {
    if (index === missingIndex) return "?";
    return formatExpandedTerm(term, chosenStyle);
  });

  return {
    text: `Find missing value: ${formatWholeNumber(value)} = ${renderedTerms.join(" + ")}`,
    answer: missingTerm.amount,
    operation,
    tableNumber: clampNumber(missingTerm.digit, 1, 12),
  };
}

function buildExpandedTerms(value) {
  const number = Math.max(0, Math.floor(Number(value) || 0));
  const placeMeta = [
    { place: 100000, singular: "hundred-thousand", plural: "hundred-thousands" },
    { place: 10000, singular: "ten-thousand", plural: "ten-thousands" },
    { place: 1000, singular: "thousand", plural: "thousands" },
    { place: 100, singular: "hundred", plural: "hundreds" },
    { place: 10, singular: "ten", plural: "tens" },
    { place: 1, singular: "one", plural: "ones" },
  ];
  const terms = [];
  for (const meta of placeMeta) {
    const digit = Math.floor(number / meta.place) % 10;
    if (digit === 0) continue;
    terms.push({
      digit,
      place: meta.place,
      amount: digit * meta.place,
      placeLabel: digit === 1 ? meta.singular : meta.plural,
    });
  }
  return terms;
}

function formatExpandedTerm(term, style) {
  if (style === "words") return `${term.digit} ${term.placeLabel}`;
  if (style === "multiply") return `${term.digit} x ${formatWholeNumber(term.place)}`;
  return formatWholeNumber(term.amount);
}

function formatWholeNumber(value) {
  const number = Math.max(0, Math.floor(Number(value) || 0));
  return number.toLocaleString("en-US");
}

function pickTrailingZeroCount(level) {
  const safeLevel = clampNumber(Number(level) || 1, 1, 3);
  const maxZeros = safeLevel === 1 ? 1 : safeLevel === 2 ? 2 : 3;
  return randInt(0, maxZeros);
}

function generateTrailingZeroQuestion(operation, options = {}) {
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const safeOperation = TRAILING_ZERO_OPERATION_KEYS.includes(operation)
    ? operation
    : "trailingMissingProduct";

  const baseLeft = randInt(1, 12);
  const baseRight = randInt(1, 12);
  const leftZeros = pickTrailingZeroCount(level);
  const rightZeros = pickTrailingZeroCount(level);
  const leftFactor = baseLeft * (10 ** leftZeros);
  const rightFactor = baseRight * (10 ** rightZeros);
  const product = leftFactor * rightFactor;

  if (safeOperation === "trailingMissingProduct") {
    return {
      text: `${leftFactor} x ${rightFactor} = ?`,
      answer: product,
      operation: safeOperation,
      tableNumber: clampNumber(baseLeft, 1, 12),
    };
  }

  if (safeOperation === "trailingMissingFactor") {
    const showLeft = Math.random() < 0.5;
    const knownFactor = showLeft ? leftFactor : rightFactor;
    const missingFactor = showLeft ? rightFactor : leftFactor;
    const knownTable = showLeft ? baseLeft : baseRight;
    return {
      text: `${knownFactor} x ? = ${product}`,
      answer: missingFactor,
      operation: safeOperation,
      tableNumber: clampNumber(knownTable, 1, 12),
    };
  }

  if (safeOperation === "trailingMissingQuotient") {
    return {
      text: `${product} ÷ ${rightFactor} = ?`,
      answer: leftFactor,
      operation: safeOperation,
      tableNumber: clampNumber(baseRight, 1, 12),
    };
  }

  if (safeOperation === "trailingMissingDivisor") {
    return {
      text: `${product} ÷ ? = ${leftFactor}`,
      answer: rightFactor,
      operation: safeOperation,
      tableNumber: clampNumber(baseLeft, 1, 12),
    };
  }

  return {
    text: `? ÷ ${rightFactor} = ${leftFactor}`,
    answer: product,
    operation: safeOperation,
    tableNumber: clampNumber(baseRight, 1, 12),
  };
}

function generateFactorsQuestion(operation, options = {}) {
  const safeOperation = FACTOR_OPERATION_KEYS.includes(operation)
    ? operation
    : "factorFind4to50";
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);

  if (safeOperation === "factorFind4to50") return generateFactorFindQuestion(safeOperation, 4, 50);
  if (safeOperation === "factorFind4to100") return generateFactorFindQuestion(safeOperation, 4, 100);
  if (safeOperation === "factorPrimeTrees") return generatePrimeTreeQuestion(safeOperation, level);
  if (safeOperation === "factorPrimeFactors") return generatePrimeFactorsQuestion(safeOperation, level);
  if (safeOperation === "factorDivisibilityRules") return generateDivisibilityRuleQuestion(safeOperation);
  return generateMultiplesWholeNumbersQuestion(safeOperation, level);
}

function generateFactorFindQuestion(operation, minValue, maxValue) {
  const value = randInt(minValue, maxValue);
  const factors = getAllFactors(value);
  const correctLabel = formatFactorListLabel(factors);
  const distractors = buildFactorListDistractorLabels(value, factors);
  const choice = buildChoiceSet(
    correctLabel,
    distractors,
    () => formatFactorListLabel(getAllFactors(clampNumber(value + randInt(-4, 4), minValue, maxValue))),
  );
  return buildChoiceQuestion({
    text: `Find the factors of ${value}.`,
    operation,
    tableNumber: clampNumber((value % 12) || 12, 1, 12),
    choiceType: "factorChoice",
    choice,
    correctLabel,
  });
}

function generatePrimeTreeQuestion(operation, level) {
  const rangeByLevel = {
    1: { min: 12, max: 60 },
    2: { min: 24, max: 96 },
    3: { min: 36, max: 144 },
  };
  const range = rangeByLevel[clampNumber(level, 1, 3)] || rangeByLevel[2];
  let value = randInt(range.min, range.max);
  let guard = 0;
  while ((isPrimeNumber(value) || getPrimeFactors(value).length < 3) && guard < 80) {
    value = randInt(range.min, range.max);
    guard += 1;
  }
  if (isPrimeNumber(value)) value = 36;

  const pairs = getFactorPairs(value).filter(([left, right]) => left > 1 && right > 1 && left < value && right < value);
  const [left, right] = pairs.length ? pickRandom(pairs) : [2, Math.floor(value / 2)];
  const leftLeaves = getPrimeFactors(left);
  const rightLeaves = getPrimeFactors(right);
  const correctLabel = formatPrimeTreeLabel(value, left, right, leftLeaves, rightLeaves);

  const distractors = [];
  const wrongRight = Math.max(2, right + 1);
  distractors.push(formatPrimeTreeLabel(value, left, wrongRight, getPrimeFactors(left), getPrimeFactors(wrongRight)));

  const wrongLeaves = [...leftLeaves];
  if (wrongLeaves.length) {
    const mutateIndex = randInt(0, wrongLeaves.length - 1);
    wrongLeaves[mutateIndex] += 1;
  }
  distractors.push(formatPrimeTreeLabel(value, left, right, wrongLeaves, rightLeaves));

  if (!isPrimeNumber(left)) {
    distractors.push(`${value} = ${left} x ${right} = ${left} x ${rightLeaves.join(" x ")}`);
  } else if (!isPrimeNumber(right)) {
    distractors.push(`${value} = ${left} x ${right} = ${leftLeaves.join(" x ")} x ${right}`);
  } else {
    const nearLeft = Math.max(2, left + 1);
    distractors.push(formatPrimeTreeLabel(value, nearLeft, right, getPrimeFactors(nearLeft), getPrimeFactors(right)));
  }

  const choice = buildChoiceSet(
    correctLabel,
    distractors,
    () => {
      const altLeft = Math.max(2, left + randInt(-2, 2));
      const altRight = Math.max(2, right + randInt(-2, 2));
      return formatPrimeTreeLabel(value, altLeft, altRight, getPrimeFactors(altLeft), getPrimeFactors(altRight));
    },
  );

  return buildChoiceQuestion({
    text: `Pick the valid prime factor tree for ${value}.`,
    operation,
    tableNumber: clampNumber((value % 12) || 12, 1, 12),
    choiceType: "factorChoice",
    choice,
    correctLabel,
  });
}

function generatePrimeFactorsQuestion(operation, level) {
  const rangeByLevel = {
    1: { min: 12, max: 72 },
    2: { min: 24, max: 120 },
    3: { min: 36, max: 180 },
  };
  const range = rangeByLevel[clampNumber(level, 1, 3)] || rangeByLevel[2];
  let value = randInt(range.min, range.max);
  let guard = 0;
  while (isPrimeNumber(value) && guard < 80) {
    value = randInt(range.min, range.max);
    guard += 1;
  }
  if (isPrimeNumber(value)) value = 48;

  const primeFactors = getPrimeFactors(value);
  const correctLabel = formatPrimeFactorizationLabel(primeFactors);
  const distractors = [];

  if (primeFactors.length > 1) distractors.push(formatPrimeFactorizationLabel(primeFactors.slice(0, -1)));
  const withExtra = [...primeFactors, pickRandom([2, 3, 5, 7])];
  distractors.push(formatPrimeFactorizationLabel(withExtra));
  const mutated = [...primeFactors];
  if (mutated.length) {
    const index = randInt(0, mutated.length - 1);
    mutated[index] = Math.max(2, mutated[index] + 1);
    distractors.push(formatPrimeFactorizationLabel(mutated));
  }
  distractors.push(formatPrimeFactorizationLabel(getPrimeFactors(Math.max(4, value + 1))));

  const choice = buildChoiceSet(
    correctLabel,
    distractors,
    () => formatPrimeFactorizationLabel(getPrimeFactors(randInt(6, 96))),
  );

  return buildChoiceQuestion({
    text: `Pick the prime factorization of ${value}.`,
    operation,
    tableNumber: clampNumber((value % 12) || 12, 1, 12),
    choiceType: "factorChoice",
    choice,
    correctLabel,
  });
}

function generateDivisibilityRuleQuestion(operation) {
  const rules = [
    { divisor: 2, rule: "Last digit is even (0, 2, 4, 6, 8)." },
    { divisor: 3, rule: "Sum of the digits is divisible by 3." },
    { divisor: 5, rule: "Last digit is 0 or 5." },
    { divisor: 9, rule: "Sum of the digits is divisible by 9." },
    { divisor: 10, rule: "Last digit is 0." },
  ];
  const target = pickRandom(rules);
  const correctLabel = target.rule;
  const distractors = shuffleArray(
    rules.filter((rule) => rule.divisor !== target.divisor).map((rule) => rule.rule),
  ).slice(0, 3);
  const choice = buildChoiceSet(correctLabel, distractors, () => "A number is divisible when it ends with 1.");

  return buildChoiceQuestion({
    text: `Which rule checks if a number is divisible by ${target.divisor}?`,
    operation,
    tableNumber: clampNumber(target.divisor, 1, 12),
    choiceType: "factorChoice",
    choice,
    correctLabel,
  });
}

function generateMultiplesWholeNumbersQuestion(operation, level) {
  const maxMultiplierByLevel = { 1: 4, 2: 6, 3: 8 };
  const maxMultiplier = maxMultiplierByLevel[clampNumber(level, 1, 3)] || 6;
  const base = randInt(2, 12);
  const startMultiplier = randInt(1, Math.max(1, maxMultiplier - 3));
  const correctValues = [0, 1, 2, 3].map((offset) => base * (startMultiplier + offset));
  const correctLabel = formatFactorListLabel(correctValues);
  const distractors = [
    formatFactorListLabel([correctValues[0], correctValues[1], correctValues[2] + 1, correctValues[3]]),
    formatFactorListLabel([correctValues[0], correctValues[1], correctValues[2] + base, correctValues[3] + base]),
    formatFactorListLabel([correctValues[0] + 1, correctValues[1] + 2, correctValues[2] + 3, correctValues[3] + 4]),
  ];
  const choice = buildChoiceSet(
    correctLabel,
    distractors,
    () => formatFactorListLabel([base, base * 2, base * 3 + randInt(1, 3), base * 4]),
  );

  return buildChoiceQuestion({
    text: `Pick the list that shows multiples of ${base}.`,
    operation,
    tableNumber: clampNumber(base, 1, 12),
    choiceType: "factorChoice",
    choice,
    correctLabel,
  });
}

function buildChoiceQuestion({ text, operation, tableNumber, choiceType, choice, correctLabel }) {
  const options = Array.isArray(choice && choice.options) ? choice.options : [];
  const correctIndex = clampNumber(Number(choice && choice.correctIndex), 0, Math.max(0, options.length - 1));
  return {
    text,
    answer: correctIndex,
    answerType: "choice",
    choiceType: String(choiceType || "choice"),
    choiceOptions: options,
    correctChoiceLabel: correctLabel,
    operation,
    tableNumber: clampNumber(Number(tableNumber) || 1, 1, 12),
  };
}

function buildChoiceSet(correctLabel, distractorLabels, fallbackBuilder = null) {
  const normalizedCorrect = String(correctLabel || "").trim() || "Correct answer";
  const seen = new Set([normalizedCorrect]);
  const distractors = [];

  for (const label of Array.isArray(distractorLabels) ? distractorLabels : []) {
    const normalized = String(label || "").trim();
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    distractors.push(normalized);
  }

  let guard = 0;
  while (distractors.length < 3 && typeof fallbackBuilder === "function" && guard < 120) {
    const candidate = String(fallbackBuilder(distractors.length) || "").trim();
    if (candidate && !seen.has(candidate)) {
      seen.add(candidate);
      distractors.push(candidate);
    }
    guard += 1;
  }

  while (distractors.length < 3) {
    const fallback = `${normalizedCorrect} (${distractors.length + 2})`;
    if (!seen.has(fallback)) {
      seen.add(fallback);
      distractors.push(fallback);
      continue;
    }
    distractors.push(`Choice ${distractors.length + 2}`);
  }

  const labels = shuffleArray([normalizedCorrect, ...distractors.slice(0, 3)]);
  return {
    options: labels.map((label, index) => ({
      key: `choice-${index + 1}`,
      label,
    })),
    correctIndex: labels.indexOf(normalizedCorrect),
  };
}

function buildFactorListDistractorLabels(value, correctFactors) {
  const correctLabel = formatFactorListLabel(correctFactors);
  const distractors = [];

  const pushList = (values) => {
    const normalized = normalizeFactorListValues(values, value);
    if (!normalized.length) return;
    const label = formatFactorListLabel(normalized);
    if (label !== correctLabel && !distractors.includes(label)) distractors.push(label);
  };

  const nonFactors = [];
  for (let candidate = 2; candidate < value; candidate += 1) {
    if (value % candidate !== 0) nonFactors.push(candidate);
  }

  if (correctFactors.length > 1) {
    const removable = correctFactors.filter((factor) => factor !== 1 && factor !== value);
    const removeTarget = removable.length ? pickRandom(removable) : pickRandom(correctFactors);
    pushList(correctFactors.filter((factor) => factor !== removeTarget));
  }

  if (nonFactors.length) pushList([...correctFactors, pickRandom(nonFactors)]);

  if (correctFactors.length) {
    const mutated = [...correctFactors];
    const index = randInt(0, mutated.length - 1);
    const original = mutated[index];
    const candidates = [original + 1, original - 1, original + 2, original - 2];
    const replacement = candidates.find((candidate) =>
      candidate >= 1 &&
      candidate <= value &&
      value % candidate !== 0 &&
      !mutated.includes(candidate));
    if (replacement !== undefined) {
      mutated[index] = replacement;
      pushList(mutated);
    }
  }

  if (correctFactors.includes(1)) pushList(correctFactors.filter((factor) => factor !== 1));
  if (correctFactors.includes(value)) pushList(correctFactors.filter((factor) => factor !== value));

  const neighbor = value === 4 ? 5 : value - 1;
  pushList(getAllFactors(neighbor));

  return distractors;
}

function normalizeFactorListValues(values, maxValue) {
  const unique = new Set();
  const normalized = [];
  for (const value of Array.isArray(values) ? values : []) {
    const number = Math.floor(Number(value) || 0);
    if (number < 1 || number > maxValue || unique.has(number)) continue;
    unique.add(number);
    normalized.push(number);
  }
  normalized.sort((a, b) => a - b);
  return normalized;
}

function formatFactorListLabel(values) {
  const normalized = Array.isArray(values) ? values : [];
  return normalized.map((value) => String(value)).join(", ");
}

function formatPrimeFactorizationLabel(primeFactors) {
  const normalized = Array.isArray(primeFactors) ? primeFactors : [];
  return normalized.map((value) => String(value)).join(" x ");
}

function getAllFactors(number) {
  const safeNumber = Math.max(1, Math.floor(Number(number) || 1));
  const factors = [];
  for (let candidate = 1; candidate * candidate <= safeNumber; candidate += 1) {
    if (safeNumber % candidate !== 0) continue;
    factors.push(candidate);
    const pair = safeNumber / candidate;
    if (pair !== candidate) factors.push(pair);
  }
  factors.sort((a, b) => a - b);
  return factors;
}

function getFactorPairs(number) {
  const safeNumber = Math.max(1, Math.floor(Number(number) || 1));
  const pairs = [];
  for (let candidate = 1; candidate * candidate <= safeNumber; candidate += 1) {
    if (safeNumber % candidate !== 0) continue;
    pairs.push([candidate, safeNumber / candidate]);
  }
  return pairs;
}

function isPrimeNumber(number) {
  const value = Math.floor(Number(number) || 0);
  if (value < 2) return false;
  for (let candidate = 2; candidate * candidate <= value; candidate += 1) {
    if (value % candidate === 0) return false;
  }
  return true;
}

function getPrimeFactors(number) {
  const factors = [];
  let value = Math.max(2, Math.floor(Number(number) || 2));
  let divisor = 2;
  while (divisor * divisor <= value) {
    while (value % divisor === 0) {
      factors.push(divisor);
      value /= divisor;
    }
    divisor += 1;
  }
  if (value > 1) factors.push(value);
  return factors;
}

function formatPrimeTreeLabel(root, left, right, leftLeaves, rightLeaves) {
  const leftLeafText = Array.isArray(leftLeaves) && leftLeaves.length ? leftLeaves.join(" x ") : String(left);
  const rightLeafText = Array.isArray(rightLeaves) && rightLeaves.length ? rightLeaves.join(" x ") : String(right);
  return `${root} = ${left} x ${right} = ${leftLeafText} x ${rightLeafText}`;
}

function generatePlaceValueQuestion(operation, options = {}) {
  const safeOperation = PLACE_VALUE_OPERATION_KEYS.includes(operation) ? operation : "placeValueStandard";
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const placeMetaByLevel = {
    1: [
      { place: 10, singular: "ten", plural: "tens" },
      { place: 100, singular: "hundred", plural: "hundreds" },
    ],
    2: [
      { place: 10, singular: "ten", plural: "tens" },
      { place: 100, singular: "hundred", plural: "hundreds" },
      { place: 1000, singular: "thousand", plural: "thousands" },
    ],
    3: [
      { place: 10, singular: "ten", plural: "tens" },
      { place: 100, singular: "hundred", plural: "hundreds" },
      { place: 1000, singular: "thousand", plural: "thousands" },
      { place: 10000, singular: "ten-thousand", plural: "ten-thousands" },
    ],
  };
  const placeMeta = pickRandom(placeMetaByLevel[level] || placeMetaByLevel[1]);
  const maxByLimit = Math.max(1, Math.floor(999999 / placeMeta.place));
  const maxByLevel = level === 1 ? 99 : level === 2 ? 999 : 9999;
  const multiplier = randInt(1, Math.max(1, Math.min(maxByLimit, maxByLevel)));
  const label = multiplier === 1 ? placeMeta.singular : placeMeta.plural;
  const answer = multiplier * placeMeta.place;
  return {
    text: `${formatWholeNumber(multiplier)} ${label} = ?`,
    answer,
    operation: safeOperation,
    tableNumber: clampNumber((multiplier % 12) || 12, 1, 12),
  };
}

function generateMissingPartsQuestion(operation, options = {}) {
  const safeOperation = MISSING_PARTS_OPERATION_KEYS.includes(operation) ? operation : "missingAddend";
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const ranges = {
    1: { min: 0, max: 20 },
    2: { min: 10, max: 99 },
    3: { min: 100, max: 999 },
  };
  const range = ranges[level] || ranges[1];

  if (safeOperation === "missingAddend") {
    const left = randInt(range.min, range.max);
    const right = randInt(range.min, range.max);
    const total = left + right;
    if (Math.random() < 0.5) {
      return {
        text: `? + ${right} = ${total}`,
        answer: left,
        operation: safeOperation,
        tableNumber: clampNumber((Math.max(1, right) % 12) || 12, 1, 12),
      };
    }
    return {
      text: `${left} + ? = ${total}`,
      answer: right,
      operation: safeOperation,
      tableNumber: clampNumber((Math.max(1, left) % 12) || 12, 1, 12),
    };
  }

  if (safeOperation === "missingMinuend") {
    const subtrahend = randInt(range.min, range.max);
    const difference = randInt(0, range.max);
    const minuend = subtrahend + difference;
    return {
      text: `? - ${subtrahend} = ${difference}`,
      answer: minuend,
      operation: safeOperation,
      tableNumber: clampNumber((Math.max(1, subtrahend) % 12) || 12, 1, 12),
    };
  }

  const minuend = randInt(range.min, range.max);
  const difference = randInt(0, minuend);
  const subtrahend = minuend - difference;
  return {
    text: `${minuend} - ? = ${difference}`,
    answer: subtrahend,
    operation: safeOperation,
    tableNumber: clampNumber((Math.max(1, minuend) % 12) || 12, 1, 12),
  };
}

function generateTimesAsQuestion(operation, options = {}) {
  const safeOperation = TIMES_AS_OPERATION_KEYS.includes(operation)
    ? operation
    : "timesAsMissingFactorBlank";
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const maxBase = level === 1 ? 12 : level === 2 ? 30 : 60;
  const timesValue = randInt(2, 12);
  const otherValue = randInt(2, maxBase);
  const product = timesValue * otherValue;
  const timesText = String(timesValue);
  const otherText = String(otherValue);
  const productText = String(product);
  const isEquationMode = TIMES_AS_EQUATION_OPERATION_KEYS.includes(safeOperation);
  let text = "";
  let numericAnswer = 0;
  let equationAnswer = "";
  let acceptedEquations = [];

  if (
    safeOperation === "timesAsMissingFactorBlank" ||
    safeOperation === "timesAsSolveMissingFactorBlank"
  ) {
    text = `${productText} is ${timesText} times as many as ?.`;
    numericAnswer = otherValue;
    equationAnswer = `${productText} = ${timesText} x ?`;
    acceptedEquations = [`${productText}=${timesText}x?`, `${timesText}x?=${productText}`];
  } else if (
    safeOperation === "timesAsMissingProductWhat" ||
    safeOperation === "timesAsSolveMissingProductWhat"
  ) {
    text = `What is ${timesText} times as many as ${otherText}?`;
    numericAnswer = product;
    equationAnswer = `? = ${timesText} x ${otherText}`;
    acceptedEquations = [`?=${timesText}x${otherText}`, `${timesText}x${otherText}=?`];
  } else if (
    safeOperation === "timesAsMissingProductBlank" ||
    safeOperation === "timesAsSolveMissingProductBlank"
  ) {
    text = `? is ${timesText} times as many as ${otherText}.`;
    numericAnswer = product;
    equationAnswer = `? = ${timesText} x ${otherText}`;
    acceptedEquations = [`?=${timesText}x${otherText}`, `${timesText}x${otherText}=?`];
  } else {
    text = `${productText} is ${timesText} times as many as what number?`;
    numericAnswer = otherValue;
    equationAnswer = `${productText} = ${timesText} x ?`;
    acceptedEquations = [`${productText}=${timesText}x?`, `${timesText}x?=${productText}`];
  }

  if (isEquationMode) {
    return {
      text,
      answer: equationAnswer,
      acceptedEquations,
      answerType: "equation",
      operation: safeOperation,
      tableNumber: clampNumber(timesValue, 1, 12),
    };
  }

  return {
    text,
    answer: numericAnswer,
    operation: safeOperation,
    tableNumber: clampNumber(timesValue, 1, 12),
  };
}

function randomNumberWithDigits(digits) {
  const safeDigits = clampNumber(Number(digits) || 1, 1, 3);
  const min = safeDigits === 1 ? 1 : 10 ** (safeDigits - 1);
  const max = 10 ** safeDigits - 1;
  return randInt(min, max);
}

function randomNonZeroDigitNumber(digits) {
  const safeDigits = clampNumber(Number(digits) || 1, 1, 3);
  let value = "";
  for (let index = 0; index < safeDigits; index += 1) {
    value += String(randInt(1, 9));
  }
  return Number(value);
}

function decomposePlaceValues(numberValue) {
  const raw = String(Math.max(0, Math.floor(Math.abs(Number(numberValue) || 0))));
  const parts = [];
  for (let i = 0; i < raw.length; i += 1) {
    const digit = Number(raw[i]);
    const place = 10 ** (raw.length - i - 1);
    parts.push(digit * place);
  }
  return parts;
}

function buildAreaModelChoiceFromType(type, labelOverride = "") {
  const leftDigits = clampNumber(Number(type && type.leftDigits) || 1, 1, 3);
  const rightDigits = clampNumber(Number(type && type.rightDigits) || 1, 1, 3);
  return {
    key: String(type && type.key ? type.key : `${leftDigits}x${rightDigits}`),
    label: labelOverride || `${leftDigits}-digit by ${rightDigits}-digit`,
    cols: leftDigits,
    rows: rightDigits,
  };
}

function buildAreaTrackUnits(segmentCount) {
  const count = clampNumber(Number(segmentCount) || 1, 1, 6);
  if (count === 1) return [1];
  const units = [];
  for (let index = 0; index < count; index += 1) {
    if (index === count - 1) {
      units.push(1);
      continue;
    }
    units.push(2 * (3 ** (count - index - 2)));
  }
  return units;
}

function getAreaTrackTemplate(segmentCount) {
  return buildAreaTrackUnits(segmentCount)
    .map((unit) => `${unit}fr`)
    .join(" ");
}

function generateAreaModelCreateRectangleQuestion(operation) {
  const targetType = pickRandom(AREA_MODEL_TYPES);
  const distractorPool = AREA_MODEL_TYPES.filter((type) => type.key !== targetType.key);
  const distractors = shuffleArray(distractorPool).slice(0, 3);
  const optionTypes = shuffleArray([targetType, ...distractors]);
  const choiceOptions = optionTypes.map((type, index) =>
    buildAreaModelChoiceFromType(type, `Option ${String.fromCharCode(65 + index)}`),
  );
  const correctIndex = optionTypes.findIndex((type) => type.key === targetType.key);
  const leftExample = randomNumberWithDigits(targetType.leftDigits);
  const rightExample = randomNumberWithDigits(targetType.rightDigits);

  return {
    text:
      `Multiple choice: pick the correct rectangle shape for a ${targetType.leftDigits}-digit by ${targetType.rightDigits}-digit multiplication.` +
      ` Example: ${leftExample} x ${rightExample}.`,
    answer: correctIndex,
    answerType: "choice",
    choiceType: "areaModelCreateRectangle",
    choiceOptions,
    correctChoiceLabel: `${targetType.leftDigits}-digit by ${targetType.rightDigits}-digit`,
    operation,
    tableNumber: clampNumber(targetType.leftDigits * 3 + targetType.rightDigits, 1, 12),
  };
}

function generateAreaModelFillValuesQuestion(operation) {
  let leftDigits = randInt(1, 3);
  let rightDigits = randInt(1, 3);
  let leftNumber = 12;
  let rightNumber = 34;
  let topAnswers = [10, 2];
  let sideAnswers = [30, 4];
  let guard = 0;

  while (guard < 80) {
    leftDigits = randInt(1, 3);
    rightDigits = randInt(1, 3);
    leftNumber = randomNonZeroDigitNumber(leftDigits);
    rightNumber = randomNonZeroDigitNumber(rightDigits);
    topAnswers = decomposePlaceValues(leftNumber);
    sideAnswers = decomposePlaceValues(rightNumber);

    const combined = [...topAnswers, ...sideAnswers];
    const unique = new Set(combined);
    if (unique.size === combined.length) break;
    guard += 1;
  }

  const fillChoices = shuffleArray([...topAnswers, ...sideAnswers]).map((value, index) => ({
    id: `choice-${index + 1}`,
    value,
  }));
  const canonicalAnswer = `Top:${topAnswers.join("|")} Side:${sideAnswers.join("|")}`;

  return {
    text: `${leftNumber} x ${rightNumber} · Fill the question marks on the area model.`,
    answer: canonicalAnswer,
    answerType: "areaFill",
    choiceType: "areaModelFillValues",
    fillTopAnswers: topAnswers,
    fillSideAnswers: sideAnswers,
    fillChoices,
    fillTopDraft: topAnswers.map(() => ""),
    fillSideDraft: sideAnswers.map(() => ""),
    fillActiveSlot: topAnswers.length ? "top:0" : "side:0",
    correctChoiceLabel: canonicalAnswer,
    operation,
    tableNumber: clampNumber(topAnswers.length * 3 + sideAnswers.length, 1, 12),
  };
}

function formatAreaSectionAnswer(cellAnswers, columns) {
  const safeColumns = Math.max(1, Number(columns) || 1);
  const values = Array.isArray(cellAnswers) ? cellAnswers.map((value) => Number(value) || 0) : [];
  const rowStrings = [];
  for (let index = 0; index < values.length; index += safeColumns) {
    rowStrings.push(values.slice(index, index + safeColumns).join("|"));
  }
  return rowStrings.join(" / ");
}

function formatAreaExpandedSum(values) {
  const safeValues = Array.isArray(values) ? values.map((value) => Math.max(0, Math.floor(Number(value) || 0))) : [];
  return safeValues.map((value) => formatWholeNumber(value)).join(" + ");
}

function buildAreaTotalChoiceSet(correctValues, topValues, sideValues) {
  const correctTerms = Array.isArray(correctValues) ? correctValues.map((value) => Number(value) || 0) : [];
  const safeTop = Array.isArray(topValues) ? topValues.map((value) => Number(value) || 0) : [];
  const safeSide = Array.isArray(sideValues) ? sideValues.map((value) => Number(value) || 0) : [];
  const correctExpression = formatAreaExpandedSum(correctTerms);
  const correctTotal = correctTerms.reduce((sum, value) => sum + value, 0);
  const options = [{ key: "correct", label: correctExpression }];
  const seen = new Set([correctExpression]);

  const pool = new Set(correctTerms);
  for (const side of safeSide) {
    for (const top of safeTop) {
      pool.add(side * top);
    }
  }
  for (const top of safeTop) pool.add(top);
  for (const side of safeSide) pool.add(side);
  const valuePool = Array.from(pool).filter((value) => value > 0);

  let guard = 0;
  while (options.length < 4 && guard < 220) {
    guard += 1;
    const candidate = [...correctTerms];
    const edits = Math.random() < 0.55 ? 1 : 2;

    for (let edit = 0; edit < edits; edit += 1) {
      const slot = randInt(0, candidate.length - 1);
      const original = candidate[slot];
      const method = randInt(0, 2);
      let replacement = original;
      if (method === 0 && valuePool.length) {
        replacement = pickRandom(valuePool);
      } else if (method === 1) {
        const bump = Math.max(1, randInt(1, 9) * 10);
        replacement = Math.max(1, original + (Math.random() < 0.5 ? bump : -bump));
      } else {
        const factor = pickRandom([2, 3, 4, 5, 10]);
        replacement = Math.max(1, Math.round(original / factor) * factor);
      }
      if (replacement === original) replacement = original + 1;
      candidate[slot] = replacement;
    }

    const expression = formatAreaExpandedSum(candidate);
    if (seen.has(expression) || expression === correctExpression) continue;
    const total = candidate.reduce((sum, value) => sum + value, 0);
    if (total === correctTotal) continue;
    seen.add(expression);
    options.push({ key: `wrong-${options.length}`, label: expression });
  }

  let fallbackBump = 1;
  while (options.length < 4 && fallbackBump < 200) {
    const fallback = correctTerms.map((value, index) => Math.max(1, value + fallbackBump * (index + 1)));
    const expression = formatAreaExpandedSum(fallback);
    if (!seen.has(expression) && expression !== correctExpression) {
      seen.add(expression);
      options.push({ key: `wrong-${options.length}`, label: expression });
    }
    fallbackBump += 1;
  }

  const shuffled = shuffleArray(options).slice(0, 4);
  const correctIndex = shuffled.findIndex((option) => option.key === "correct");
  return { options: shuffled, correctIndex, correctExpression };
}

function generateAreaModelSectionAreasQuestion(operation) {
  const leftDigits = randInt(1, 3);
  const rightDigits = randInt(1, 3);
  const leftNumber = randomNonZeroDigitNumber(leftDigits);
  const rightNumber = randomNonZeroDigitNumber(rightDigits);
  const topValues = decomposePlaceValues(leftNumber);
  const sideValues = decomposePlaceValues(rightNumber);
  const cellAnswers = [];

  for (let rowIndex = 0; rowIndex < sideValues.length; rowIndex += 1) {
    for (let colIndex = 0; colIndex < topValues.length; colIndex += 1) {
      cellAnswers.push(sideValues[rowIndex] * topValues[colIndex]);
    }
  }

  const sectionChoices = shuffleArray(cellAnswers.map((value, index) => ({
    id: `section-choice-${index + 1}`,
    value,
  })));
  const canonicalAnswer = formatAreaSectionAnswer(cellAnswers, topValues.length);

  return {
    text: `${leftNumber} x ${rightNumber} · Fill each section area.`,
    answer: canonicalAnswer,
    answerType: "areaSectionFill",
    choiceType: "areaModelSectionAreas",
    sectionTopValues: topValues,
    sectionSideValues: sideValues,
    sectionCellAnswers: cellAnswers,
    sectionChoices,
    sectionDraft: cellAnswers.map(() => ""),
    sectionActiveIndex: 0,
    correctChoiceLabel: canonicalAnswer,
    operation,
    tableNumber: clampNumber(topValues.length * 3 + sideValues.length, 1, 12),
  };
}

function generateAreaModelTotalAreaQuestion(operation) {
  const leftDigits = randInt(1, 3);
  const rightDigits = randInt(1, 3);
  const leftNumber = randomNonZeroDigitNumber(leftDigits);
  const rightNumber = randomNonZeroDigitNumber(rightDigits);
  const topValues = decomposePlaceValues(leftNumber);
  const sideValues = decomposePlaceValues(rightNumber);
  const cellValues = [];

  for (let rowIndex = 0; rowIndex < sideValues.length; rowIndex += 1) {
    for (let colIndex = 0; colIndex < topValues.length; colIndex += 1) {
      cellValues.push(sideValues[rowIndex] * topValues[colIndex]);
    }
  }

  const choiceSet = buildAreaTotalChoiceSet(cellValues, topValues, sideValues);
  return {
    text: `${leftNumber} x ${rightNumber} · Which expanded sum gives the total area?`,
    answer: choiceSet.correctIndex,
    answerType: "choice",
    choiceType: "areaModelTotalArea",
    choiceOptions: choiceSet.options,
    correctChoiceLabel: choiceSet.correctExpression,
    totalTopValues: topValues,
    totalSideValues: sideValues,
    totalCellValues: cellValues,
    operation,
    tableNumber: clampNumber(topValues.length * 3 + sideValues.length, 1, 12),
  };
}

function generateAreaModelOperationsQuestion(operation, options = {}) {
  const safeOperation = AREA_MODEL_ARITH_OPERATION_KEYS.includes(operation)
    ? operation
    : "areaModelOperationsAdd2Digit";
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const toTable = (value) => {
    const safe = Math.max(1, Math.abs(Math.floor(Number(value) || 1)));
    return clampNumber(((safe - 1) % 12) + 1, 1, 12);
  };

  if (safeOperation === "areaModelOperationsAddNoCarry") {
    let left = 23;
    let right = 34;
    let guard = 0;
    while (guard < 180) {
      const candidateLeft = randInt(10, 99);
      const candidateRight = randInt(10, 99);
      const onesNoCarry = (candidateLeft % 10) + (candidateRight % 10) < 10;
      const tensNoCarry = Math.floor(candidateLeft / 10) + Math.floor(candidateRight / 10) < 10;
      if (onesNoCarry && tensNoCarry) {
        left = candidateLeft;
        right = candidateRight;
        break;
      }
      guard += 1;
    }
    return {
      text: `${left} + ${right}`,
      answer: left + right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsAddUnder100") {
    let left = 32;
    let right = 47;
    let guard = 0;
    while (guard < 180) {
      const candidateLeft = randInt(10, 89);
      const maxRight = 99 - candidateLeft;
      if (maxRight < 10) {
        guard += 1;
        continue;
      }
      const candidateRight = randInt(10, maxRight);
      if (candidateLeft + candidateRight < 100) {
        left = candidateLeft;
        right = candidateRight;
        break;
      }
      guard += 1;
    }
    return {
      text: `${left} + ${right}`,
      answer: left + right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsAdd2Digit") {
    const left = randInt(10, 99);
    const right = randInt(10, 99);
    return {
      text: `${left} + ${right}`,
      answer: left + right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsAdd3AddendsMixed") {
    const oneDigit = randInt(1, 9);
    const firstTwoDigit = randInt(10, 99);
    const secondTwoDigit = randInt(10, 99);
    const parts = shuffleArray([String(oneDigit), String(firstTwoDigit), String(secondTwoDigit)]);
    return {
      text: `${parts[0]} + ${parts[1]} + ${parts[2]}`,
      answer: oneDigit + firstTwoDigit + secondTwoDigit,
      operation: safeOperation,
      tableNumber: toTable(Math.max(oneDigit, firstTwoDigit, secondTwoDigit)),
    };
  }

  if (safeOperation === "areaModelOperationsAddWholeTens") {
    const tenRange = level === 1 ? { min: 1, max: 9 } : level === 2 ? { min: 10, max: 99 } : { min: 20, max: 199 };
    const left = randInt(tenRange.min, tenRange.max) * 10;
    const right = randInt(tenRange.min, tenRange.max) * 10;
    return {
      text: `${formatWholeNumber(left)} + ${formatWholeNumber(right)}`,
      answer: left + right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsAddMultipleWholeTens") {
    const tenRange = level === 1 ? { min: 1, max: 9 } : level === 2 ? { min: 10, max: 99 } : { min: 20, max: 199 };
    const count = Math.random() < 0.5 ? 3 : 4;
    const values = Array.from({ length: count }, () => randInt(tenRange.min, tenRange.max) * 10);
    return {
      text: values.map((value) => formatWholeNumber(value)).join(" + "),
      answer: values.reduce((sum, value) => sum + value, 0),
      operation: safeOperation,
      tableNumber: toTable(Math.max(...values)),
    };
  }

  if (safeOperation === "areaModelOperationsAddWholeHundreds") {
    const hundredRange = level === 1 ? { min: 1, max: 9 } : level === 2 ? { min: 10, max: 99 } : { min: 20, max: 199 };
    const left = randInt(hundredRange.min, hundredRange.max) * 100;
    const right = randInt(hundredRange.min, hundredRange.max) * 100;
    return {
      text: `${formatWholeNumber(left)} + ${formatWholeNumber(right)}`,
      answer: left + right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsAddMultipleWholeHundreds") {
    const hundredRange = level === 1 ? { min: 1, max: 9 } : level === 2 ? { min: 10, max: 99 } : { min: 20, max: 199 };
    const count = Math.random() < 0.5 ? 3 : 4;
    const values = Array.from({ length: count }, () => randInt(hundredRange.min, hundredRange.max) * 100);
    return {
      text: values.map((value) => formatWholeNumber(value)).join(" + "),
      answer: values.reduce((sum, value) => sum + value, 0),
      operation: safeOperation,
      tableNumber: toTable(Math.max(...values)),
    };
  }

  if (safeOperation === "areaModelOperationsAddWholeNumbers3Addends") {
    const range = level === 1 ? { min: 1, max: 99 } : level === 2 ? { min: 10, max: 999 } : { min: 100, max: 9999 };
    const values = [randInt(range.min, range.max), randInt(range.min, range.max), randInt(range.min, range.max)];
    return {
      text: `${formatWholeNumber(values[0])} + ${formatWholeNumber(values[1])} + ${formatWholeNumber(values[2])}`,
      answer: values[0] + values[1] + values[2],
      operation: safeOperation,
      tableNumber: toTable(Math.max(...values)),
    };
  }

  if (safeOperation === "areaModelOperationsSubWithin100") {
    const minuend = randInt(0, 100);
    const subtrahend = randInt(0, minuend);
    return {
      text: `${formatWholeNumber(minuend)} - ${formatWholeNumber(subtrahend)}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(minuend),
    };
  }

  if (safeOperation === "areaModelOperationsSubFromWholeHundreds2Digit") {
    const hundreds = level === 1 ? randInt(1, 9) : level === 2 ? randInt(2, 20) : randInt(10, 90);
    const minuend = hundreds * 100;
    const subtrahend = randInt(10, 99);
    return {
      text: `${formatWholeNumber(minuend)} - ${subtrahend}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(hundreds),
    };
  }

  if (safeOperation === "areaModelOperationsSubWholeTens") {
    const minuend = (level === 1 ? randInt(10, 99) : level === 2 ? randInt(30, 350) : randInt(100, 999)) * 10;
    const subtrahend = randInt(1, Math.max(1, Math.floor(minuend / 10) - 1)) * 10;
    return {
      text: `${formatWholeNumber(minuend)} - ${formatWholeNumber(subtrahend)}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(minuend / 10),
    };
  }

  if (safeOperation === "areaModelOperationsSubWholeTensHarder") {
    const minuend = (level === 1 ? randInt(60, 199) : level === 2 ? randInt(150, 800) : randInt(400, 3000)) * 10;
    const subtrahend = randInt(10, Math.max(10, Math.floor(minuend / 10) - 1)) * 10;
    return {
      text: `${formatWholeNumber(minuend)} - ${formatWholeNumber(subtrahend)}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(minuend / 10),
    };
  }

  if (safeOperation === "areaModelOperationsSubWholeHundreds") {
    const minuend = (level === 1 ? randInt(10, 99) : level === 2 ? randInt(30, 300) : randInt(100, 900)) * 100;
    const subtrahend = randInt(1, Math.max(1, Math.floor(minuend / 100) - 1)) * 100;
    return {
      text: `${formatWholeNumber(minuend)} - ${formatWholeNumber(subtrahend)}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(minuend / 100),
    };
  }

  if (safeOperation === "areaModelOperationsSubWholeHundredsHarder") {
    const minuend = level === 1 ? randInt(1000, 9999) : level === 2 ? randInt(3000, 29999) : randInt(10000, 99999);
    const maxHundreds = Math.max(1, Math.floor((minuend - 1) / 100));
    const subtrahend = randInt(1, maxHundreds) * 100;
    return {
      text: `${formatWholeNumber(minuend)} - ${formatWholeNumber(subtrahend)}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(subtrahend / 100),
    };
  }

  if (safeOperation === "areaModelOperationsSubFrom1000") {
    const subtrahend = randInt(1, 999);
    return {
      text: `1,000 - ${formatWholeNumber(subtrahend)}`,
      answer: 1000 - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(subtrahend),
    };
  }

  if (safeOperation === "areaModelOperationsSubFromWholeThousands") {
    const thousands = level === 1 ? randInt(2, 9) : level === 2 ? randInt(3, 30) : randInt(10, 90);
    const minuend = thousands * 1000;
    const subtrahend = randInt(100, Math.min(999, minuend - 1));
    return {
      text: `${formatWholeNumber(minuend)} - ${formatWholeNumber(subtrahend)}`,
      answer: minuend - subtrahend,
      operation: safeOperation,
      tableNumber: toTable(thousands),
    };
  }

  if (safeOperation === "areaModelOperationsMissingMinuend2Digit") {
    const minuend = randInt(20, 99);
    const result = randInt(0, minuend - 1);
    const missing = minuend - result;
    return {
      text: `${minuend} - ____ = ${result}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: toTable(minuend),
    };
  }

  if (safeOperation === "areaModelOperationsMissingMinuendWholeTens") {
    const minuend = randInt(10, 120) * 10;
    const result = randInt(0, Math.floor((minuend - 10) / 10)) * 10;
    const missing = minuend - result;
    return {
      text: `${formatWholeNumber(minuend)} - ____ = ${formatWholeNumber(result)}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: toTable(minuend / 10),
    };
  }

  if (safeOperation === "areaModelOperationsMissingMinuendGeneral") {
    const minuend = level === 1 ? randInt(100, 999) : level === 2 ? randInt(500, 4999) : randInt(1000, 9999);
    const result = randInt(0, minuend - 1);
    const missing = minuend - result;
    return {
      text: `${formatWholeNumber(minuend)} - ____ = ${formatWholeNumber(result)}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: toTable(minuend),
    };
  }

  if (safeOperation === "areaModelOperationsMulTables2to10") {
    const left = randInt(2, 10);
    const right = randInt(2, 10);
    return {
      text: `${left} x ${right}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsMulTables2to12" || safeOperation === "areaModelOperationsMultiplication") {
    const left = randInt(2, 12);
    const right = randInt(2, 12);
    return {
      text: `${left} x ${right}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsMulTables2to10MissingFactor") {
    const known = randInt(2, 10);
    const missing = randInt(2, 10);
    const product = known * missing;
    return {
      text: `${known} x ____ = ${product}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: toTable(known),
    };
  }

  if (safeOperation === "areaModelOperationsMulTables2to12MissingFactor") {
    const known = randInt(2, 12);
    const missing = randInt(2, 12);
    const product = known * missing;
    return {
      text: `${known} x ____ = ${product}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: toTable(known),
    };
  }

  if (safeOperation === "areaModelOperationsMulCommutativeProperty") {
    const left = randInt(2, 12);
    const right = randInt(2, 12);
    return {
      text: `${left} x ${right} = ${right} x ____`,
      answer: left,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left, right)),
    };
  }

  if (safeOperation === "areaModelOperationsMulAssociativeProperty") {
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const c = randInt(2, 9);
    return {
      text: `${a} x (${b} x ${c}) = (${a} x ____) x ${c}`,
      answer: b,
      operation: safeOperation,
      tableNumber: toTable(Math.max(a, b, c)),
    };
  }

  if (safeOperation === "areaModelOperationsMulDistributiveProperty") {
    const factor = randInt(2, 12);
    const tens = randInt(1, 9) * 10;
    const ones = randInt(1, 9);
    const whole = tens + ones;
    return {
      text: `${factor} x ${whole} = ${factor} x ${tens} + ${factor} x ____`,
      answer: ones,
      operation: safeOperation,
      tableNumber: toTable(factor),
    };
  }

  if (safeOperation === "areaModelOperationsMul1DigitByWholeTens") {
    const oneDigit = randInt(2, 9);
    const tensBase = level === 1 ? randInt(1, 9) : level === 2 ? randInt(2, 30) : randInt(10, 90);
    const value = tensBase * 10;
    return {
      text: `${oneDigit} x ${formatWholeNumber(value)}`,
      answer: oneDigit * value,
      operation: safeOperation,
      tableNumber: toTable(oneDigit),
    };
  }

  if (safeOperation === "areaModelOperationsMul1DigitByWholeHundreds") {
    const oneDigit = randInt(2, 9);
    const hundredsBase = level === 1 ? randInt(1, 9) : level === 2 ? randInt(2, 25) : randInt(10, 90);
    const value = hundredsBase * 100;
    return {
      text: `${oneDigit} x ${formatWholeNumber(value)}`,
      answer: oneDigit * value,
      operation: safeOperation,
      tableNumber: toTable(oneDigit),
    };
  }

  if (safeOperation === "areaModelOperationsMul1DigitByWholeTensOrHundreds") {
    const oneDigit = randInt(2, 9);
    const useHundreds = Math.random() < 0.5;
    const base = level === 1 ? randInt(1, 9) : level === 2 ? randInt(2, 30) : randInt(10, 90);
    const value = base * (useHundreds ? 100 : 10);
    return {
      text: `${oneDigit} x ${formatWholeNumber(value)}`,
      answer: oneDigit * value,
      operation: safeOperation,
      tableNumber: toTable(oneDigit),
    };
  }

  if (safeOperation === "areaModelOperationsMulWholeTensByWholeTens") {
    const left = randInt(level === 1 ? 1 : 3, level === 1 ? 12 : level === 2 ? 40 : 120) * 10;
    const right = randInt(level === 1 ? 1 : 3, level === 1 ? 12 : level === 2 ? 40 : 120) * 10;
    return {
      text: `${formatWholeNumber(left)} x ${formatWholeNumber(right)}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left / 10, right / 10)),
    };
  }

  if (safeOperation === "areaModelOperationsMulByWholeTensMissingFactor") {
    const known = randInt(level === 1 ? 2 : 3, level === 1 ? 20 : level === 2 ? 60 : 140) * 10;
    const missing = randInt(level === 1 ? 1 : 2, level === 1 ? 20 : level === 2 ? 60 : 140) * 10;
    const product = known * missing;
    return {
      text: `${formatWholeNumber(known)} x ____ = ${formatWholeNumber(product)}`,
      answer: missing,
      operation: safeOperation,
      tableNumber: toTable(known / 10),
    };
  }

  if (safeOperation === "areaModelOperationsMulWholeTensHundredsThousands") {
    const left = randInt(level === 1 ? 2 : 3, level === 1 ? 20 : level === 2 ? 60 : 140) * 10;
    const placeScale = pickRandom([10, 100, 1000]);
    const right = randInt(level === 1 ? 1 : 2, level === 1 ? 20 : level === 2 ? 80 : 160) * placeScale;
    return {
      text: `${formatWholeNumber(left)} x ${formatWholeNumber(right)}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(Math.max(left / 10, Math.floor(right / placeScale))),
    };
  }

  if (safeOperation === "areaModelOperationsMulInParts1x2Digits") {
    const left = randInt(2, 9);
    const right = randInt(10, 99);
    return {
      text: `${left} x ${right}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(left),
    };
  }

  if (safeOperation === "areaModelOperationsMulInParts1x3Digits") {
    const left = randInt(2, 9);
    const right = randInt(100, 999);
    return {
      text: `${left} x ${right}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(left),
    };
  }

  if (safeOperation === "areaModelOperationsMulInPartsNear100") {
    const left = randInt(2, 9);
    const right = randInt(96, 104);
    return {
      text: `${left} x ${right}`,
      answer: left * right,
      operation: safeOperation,
      tableNumber: toTable(left),
    };
  }

  if (safeOperation === "areaModelOperationsDivFacts1to10") {
    const divisor = randInt(1, 10);
    const quotient = randInt(1, 10);
    const dividend = divisor * quotient;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${divisor}`,
      answer: quotient,
      operation: safeOperation,
      tableNumber: toTable(divisor),
    };
  }

  if (safeOperation === "areaModelOperationsDivFacts1to12" || safeOperation === "areaModelOperationsDivision") {
    const divisor = randInt(1, 12);
    const quotient = randInt(1, 12);
    const dividend = divisor * quotient;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${divisor}`,
      answer: quotient,
      operation: safeOperation,
      tableNumber: toTable(divisor),
    };
  }

  if (safeOperation === "areaModelOperationsDivFactsMissingDividendOrDivisor") {
    const divisor = randInt(2, 12);
    const quotient = randInt(2, 12);
    const dividend = divisor * quotient;
    const missingDivisor = Math.random() < 0.5;
    return {
      text: missingDivisor
        ? `${formatWholeNumber(dividend)} ÷ ____ = ${quotient}`
        : `____ ÷ ${divisor} = ${quotient}`,
      answer: missingDivisor ? divisor : dividend,
      operation: safeOperation,
      tableNumber: toTable(Math.max(divisor, quotient)),
    };
  }

  if (safeOperation === "areaModelOperationsDivBy10Or100") {
    const divisor = Math.random() < 0.5 ? 10 : 100;
    const quotient = level === 1 ? randInt(1, 99) : level === 2 ? randInt(10, 999) : randInt(100, 9999);
    const dividend = divisor * quotient;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${divisor}`,
      answer: quotient,
      operation: safeOperation,
      tableNumber: toTable(divisor / 10),
    };
  }

  if (safeOperation === "areaModelOperationsDivByWholeTensOrHundreds") {
    const place = Math.random() < 0.5 ? 10 : 100;
    const baseDivisor = level === 1 ? randInt(1, 9) : level === 2 ? randInt(1, 20) : randInt(2, 40);
    const divisor = baseDivisor * place;
    const quotient = level === 1 ? randInt(1, 20) : level === 2 ? randInt(2, 60) : randInt(5, 140);
    const dividend = divisor * quotient;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${formatWholeNumber(divisor)}`,
      answer: quotient,
      operation: safeOperation,
      tableNumber: toTable(baseDivisor),
    };
  }

  if (safeOperation === "areaModelOperationsDivWholeTensOrHundredsBy1Digit") {
    const divisor = randInt(2, 9);
    const scale = Math.random() < 0.5 ? 10 : 100;
    const baseQuotient = level === 1 ? randInt(1, 9) : level === 2 ? randInt(2, 40) : randInt(10, 120);
    const quotient = baseQuotient * scale;
    const dividend = divisor * quotient;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${divisor}`,
      answer: quotient,
      operation: safeOperation,
      tableNumber: toTable(divisor),
    };
  }

  if (safeOperation === "areaModelOperationsDivSingleDigitNoRemainder") {
    const divisor = randInt(2, 9);
    const quotient = level === 1 ? randInt(2, 30) : level === 2 ? randInt(10, 120) : randInt(20, 300);
    const dividend = divisor * quotient;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${divisor}`,
      answer: quotient,
      operation: safeOperation,
      tableNumber: toTable(divisor),
    };
  }

  if (safeOperation === "areaModelOperationsDivWithRemainder1to100") {
    let divisor = 3;
    let quotient = 10;
    let remainder = 1;
    let dividend = 31;
    let guard = 0;
    while (guard < 200) {
      const d = randInt(2, 9);
      const q = randInt(1, Math.max(1, Math.floor(100 / d)));
      const r = randInt(1, d - 1);
      const n = d * q + r;
      if (n >= 1 && n <= 100) {
        divisor = d;
        quotient = q;
        remainder = r;
        dividend = n;
        break;
      }
      guard += 1;
    }
    return {
      text: `${dividend} ÷ ${divisor} has remainder ?`,
      answer: remainder,
      operation: safeOperation,
      tableNumber: toTable(divisor),
      quotient,
    };
  }

  if (safeOperation === "areaModelOperationsDivWithRemainderDivisorWholeTen") {
    const divisor = randInt(1, 9) * 10;
    const quotient = level === 1 ? randInt(1, 12) : level === 2 ? randInt(2, 30) : randInt(5, 60);
    const remainder = randInt(1, divisor - 1);
    const dividend = divisor * quotient + remainder;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${formatWholeNumber(divisor)} has remainder ?`,
      answer: remainder,
      operation: safeOperation,
      tableNumber: toTable(divisor / 10),
      quotient,
    };
  }

  if (safeOperation === "areaModelOperationsDivWithRemainderDivisorWholeHundred") {
    const divisor = randInt(1, 9) * 100;
    const quotient = level === 1 ? randInt(1, 9) : level === 2 ? randInt(2, 20) : randInt(5, 40);
    const remainder = randInt(1, divisor - 1);
    const dividend = divisor * quotient + remainder;
    return {
      text: `${formatWholeNumber(dividend)} ÷ ${formatWholeNumber(divisor)} has remainder ?`,
      answer: remainder,
      operation: safeOperation,
      tableNumber: toTable(divisor / 100),
      quotient,
    };
  }

  const divisor = level === 1 ? randInt(2, 12) : level === 2 ? randInt(3, 15) : randInt(4, 20);
  const quotient = level === 1 ? randInt(2, 12) : level === 2 ? randInt(4, 50) : randInt(10, 120);
  const dividend = divisor * quotient;
  return {
    text: `${formatWholeNumber(dividend)} ÷ ${divisor}`,
    answer: quotient,
    operation: safeOperation,
    tableNumber: toTable(divisor),
  };
}

function generateAreaModelQuestion(operation, options = {}) {
  const safeOperation = AREA_MODEL_OPERATION_KEYS.includes(operation) ? operation : "areaModelCreateRectangle";
  const normalizedOperation = safeOperation === "areaModels" ? "areaModelCreateRectangle" : safeOperation;
  if (AREA_MODEL_ARITH_OPERATION_KEYS.includes(normalizedOperation)) {
    return generateAreaModelOperationsQuestion(normalizedOperation, options);
  }
  if (normalizedOperation === "areaModelTotalArea") {
    return generateAreaModelTotalAreaQuestion(normalizedOperation);
  }
  if (normalizedOperation === "areaModelSectionAreas") {
    return generateAreaModelSectionAreasQuestion(normalizedOperation);
  }
  if (normalizedOperation === "areaModelFillValues") {
    return generateAreaModelFillValuesQuestion(normalizedOperation);
  }
  return generateAreaModelCreateRectangleQuestion(normalizedOperation);
}

function pickFractionForm(availableForms) {
  const list = Array.isArray(availableForms) && availableForms.length
    ? availableForms
    : ["proper", "improper", "mixed"];
  return pickRandom(list);
}

function buildFractionOperand({ level, denominator, form }) {
  const safeLevel = clampNumber(Number(level) || 1, 1, 3);
  const safeDenominator = Math.max(2, Number(denominator) || 2);
  const normalizedForm = FRACTION_FORM_KEYS.includes(form) ? form : "proper";

  if (normalizedForm === "mixed") {
    const whole = randInt(1, safeLevel + 1);
    const remainder = randInt(1, Math.max(1, safeDenominator - 1));
    const numerator = whole * safeDenominator + remainder;
    return {
      numerator,
      denominator: safeDenominator,
      text: `${whole} ${remainder}/${safeDenominator}`,
      form: "mixed",
    };
  }

  if (normalizedForm === "improper") {
    const maxMultiplier = safeLevel === 1 ? 2 : safeLevel === 2 ? 3 : 4;
    const maxNumerator = Math.max(safeDenominator + 1, safeDenominator * maxMultiplier);
    const numerator = randInt(safeDenominator, maxNumerator);
    return {
      numerator,
      denominator: safeDenominator,
      text: `${numerator}/${safeDenominator}`,
      form: "improper",
    };
  }

  const numerator = randInt(1, Math.max(1, safeDenominator - 1));
  return {
    numerator,
    denominator: safeDenominator,
    text: `${numerator}/${safeDenominator}`,
    form: "proper",
  };
}

function pickFractionDenominatorPair(mode, min, max) {
  const left = randInt(min, max);
  if (mode === "common") return [left, left];

  let right = randInt(min, max);
  if (mode === "uncommon") {
    let guard = 0;
    while (right === left && guard < 18) {
      right = randInt(min, max);
      guard += 1;
    }
    if (right === left) right = left === max ? min : left + 1;
  }
  return [left, right];
}

function compareFractionValues(a, b) {
  return a.numerator * b.denominator - b.numerator * a.denominator;
}

function improperToMixedParts(numerator, denominator) {
  const simplified = simplifyFraction(numerator, denominator);
  const safeDenominator = Math.max(1, Math.abs(Number(simplified.denominator) || 1));
  const safeNumerator = Number(simplified.numerator) || 0;
  const sign = safeNumerator < 0 ? -1 : 1;
  const absolute = Math.abs(safeNumerator);
  const whole = Math.floor(absolute / safeDenominator) * sign;
  const remainder = absolute % safeDenominator;
  return {
    whole,
    remainder,
    denominator: safeDenominator,
    numerator: safeNumerator,
  };
}

function mixedPartsToText(parts) {
  if (!parts || typeof parts !== "object") return "0";
  const whole = Number(parts.whole) || 0;
  const remainder = Math.max(0, Math.floor(Number(parts.remainder) || 0));
  const denominator = Math.max(1, Math.floor(Number(parts.denominator) || 1));
  if (remainder === 0) return String(whole);
  if (whole === 0) return `${remainder}/${denominator}`;
  return `${whole} ${remainder}/${denominator}`;
}

function generateFractionQuestion(operation, options = {}) {
  const level = clampNumber(Number(options.forceLevel) || state.level, 1, 3);
  const denominatorRange = {
    1: { min: 2, max: 8 },
    2: { min: 3, max: 12 },
    3: { min: 4, max: 12 },
  }[level];
  const safeMin = denominatorRange.min;
  const safeMax = denominatorRange.max;

  const customizeSettings = getActiveFractionCustomizeSettings(options);
  const enabledForms = FRACTION_FORM_KEYS.filter((key) => customizeSettings.forms[key]);
  const pickOperand = (denominator) =>
    buildFractionOperand({
      level,
      denominator,
      form: pickFractionForm(enabledForms),
    });
  const pickNonMixedOperand = (denominator) => {
    const forms = enabledForms.filter((key) => key !== "mixed");
    const safeForms = forms.length ? forms : ["proper", "improper"];
    return buildFractionOperand({
      level,
      denominator,
      form: pickFractionForm(safeForms),
    });
  };

  if (operation === "fracAdd") return generateFractionQuestion("fracAddLike", options);
  if (operation === "fracSub") return generateFractionQuestion("fracSubLike", options);

  if (operation === "fracEq") return generateFractionQuestion("fracEqTwo", options);

  if (operation === "fracEqTwo") {
    const denominator = randInt(safeMin, safeMax);
    const base = pickOperand(denominator);
    const maxMultiplier = Math.max(2, Math.floor(48 / base.denominator));
    const multiplier = randInt(2, Math.min(6, maxMultiplier));
    const targetDenominator = base.denominator * multiplier;
    const targetNumerator = base.numerator * multiplier;
    return {
      text: `${base.text} = ?/${targetDenominator}`,
      answer: targetNumerator,
      answerType: "number",
      operation,
      tableNumber: clampNumber(base.denominator, 1, 12),
    };
  }

  if (operation === "fracEqThree") {
    const denominator = randInt(safeMin, safeMax);
    const base = pickNonMixedOperand(denominator);
    const maxMultiplier = Math.max(4, Math.floor(60 / Math.max(1, base.denominator)));
    const firstMultiplier = randInt(2, Math.min(6, maxMultiplier));
    let secondMultiplier = randInt(2, Math.min(8, maxMultiplier));
    if (secondMultiplier === firstMultiplier) {
      secondMultiplier = secondMultiplier === 2 ? 3 : secondMultiplier - 1;
    }

    const firstNumerator = base.numerator * firstMultiplier;
    const firstDenominator = base.denominator * firstMultiplier;
    const secondNumerator = base.numerator * secondMultiplier;
    const secondDenominator = base.denominator * secondMultiplier;
    const correctLabel = `${firstNumerator}/${firstDenominator} and ${secondNumerator}/${secondDenominator}`;
    const distractors = [
      `${firstNumerator + 1}/${firstDenominator} and ${secondNumerator}/${secondDenominator}`,
      `${firstNumerator}/${firstDenominator} and ${secondNumerator + 1}/${secondDenominator}`,
      `${firstNumerator}/${firstDenominator + 1} and ${secondNumerator}/${secondDenominator}`,
    ];
    const choice = buildChoiceSet(correctLabel, distractors, () => {
      const noise = randInt(1, 3);
      return `${firstNumerator + noise}/${firstDenominator} and ${secondNumerator}/${Math.max(2, secondDenominator - noise)}`;
    });
    return buildChoiceQuestion({
      text: `${base.text} = ?/${firstDenominator} = ?/${secondDenominator}. Pick the matching pair.`,
      operation,
      tableNumber: clampNumber(base.denominator, 1, 12),
      choiceType: "fractionChoice",
      choice,
      correctLabel,
    });
  }

  if (operation === "fracSimp") return generateFractionQuestion("fracSimpProperImproper", options);

  if (operation === "fracSimpProper" || operation === "fracSimpProperImproper") {
    const properOnly = operation === "fracSimpProper";
    const denominator = randInt(safeMin, safeMax);
    let base = properOnly
      ? buildFractionOperand({ level, denominator, form: "proper" })
      : pickNonMixedOperand(denominator);
    let simplified = simplifyFraction(base.numerator, base.denominator);
    let guard = 0;
    while (simplified.denominator === 1 && guard < 12) {
      const nextDenominator = randInt(safeMin, safeMax);
      base = properOnly
        ? buildFractionOperand({ level, denominator: nextDenominator, form: "proper" })
        : pickNonMixedOperand(nextDenominator);
      simplified = simplifyFraction(base.numerator, base.denominator);
      guard += 1;
    }

    const maxMultiplier = Math.max(2, Math.floor(72 / Math.max(1, Math.abs(simplified.numerator), simplified.denominator)));
    const multiplier = randInt(2, Math.min(8, maxMultiplier));
    const numerator = simplified.numerator * multiplier;
    const denominatorScaled = simplified.denominator * multiplier;
    const reduced = simplifyFraction(numerator, denominatorScaled);
    return {
      text: `Simplify ${numerator}/${denominatorScaled}`,
      answer: fractionToText(reduced.numerator, reduced.denominator),
      answerType: "fraction",
      answerNumerator: reduced.numerator,
      answerDenominator: reduced.denominator,
      requireSimplified: true,
      operation,
      tableNumber: clampNumber(denominatorScaled, 1, 12),
    };
  }

  if (operation === "fracConv") {
    const legacyChoices = [
      "fracConvMixedToFractions",
      "fracConvMixedToFractionsHarder",
      "fracConvFractionsToMixed",
      "fracConvFractionsToMixedHarder",
    ];
    return generateFractionQuestion(pickRandom(legacyChoices), options);
  }

  if (operation === "fracConvMixedToFractions" || operation === "fracConvMixedToFractionsHarder") {
    const harder = operation === "fracConvMixedToFractionsHarder";
    const denominator = harder
      ? randInt(Math.max(6, safeMin + 2), Math.max(12, safeMax + 8))
      : randInt(safeMin, safeMax);
    const whole = harder ? randInt(4, 24) : randInt(1, level + 4);
    let remainder = randInt(1, Math.max(1, denominator - 1));
    let guard = 0;
    while (computeGcd(remainder, denominator) !== 1 && guard < 16) {
      remainder = randInt(1, Math.max(1, denominator - 1));
      guard += 1;
    }
    const improperNumerator = whole * denominator + remainder;
    return {
      text: `Convert to improper fraction: ${whole} ${remainder}/${denominator}`,
      answer: `${improperNumerator}/${denominator}`,
      answerType: "fraction",
      answerNumerator: improperNumerator,
      answerDenominator: denominator,
      requireImproperInput: true,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracConvFractionsToMixed" || operation === "fracConvFractionsToMixedHarder") {
    const harder = operation === "fracConvFractionsToMixedHarder";
    const denominator = harder
      ? randInt(Math.max(6, safeMin + 2), Math.max(12, safeMax + 8))
      : randInt(safeMin, safeMax);
    const whole = harder ? randInt(4, 24) : randInt(1, level + 4);
    let remainder = randInt(1, Math.max(1, denominator - 1));
    let guard = 0;
    while (computeGcd(remainder, denominator) !== 1 && guard < 16) {
      remainder = randInt(1, Math.max(1, denominator - 1));
      guard += 1;
    }
    const improperNumerator = whole * denominator + remainder;
    return {
      text: `Convert to mixed number: ${improperNumerator}/${denominator}`,
      answer: `${whole} ${remainder}/${denominator}`,
      answerType: "fraction",
      answerNumerator: improperNumerator,
      answerDenominator: denominator,
      requireMixedInput: true,
      requireSimplified: true,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracOneMinus") {
    const denominator = randInt(safeMin, safeMax);
    let numerator = randInt(1, Math.max(1, denominator - 1));
    let guard = 0;
    while (computeGcd(numerator, denominator) !== 1 && guard < 18) {
      numerator = randInt(1, Math.max(1, denominator - 1));
      guard += 1;
    }
    const result = simplifyFraction(denominator - numerator, denominator);
    return {
      text: `1 - ${numerator}/${denominator}`,
      answer: fractionToText(result.numerator, result.denominator),
      answerType: "fraction",
      answerNumerator: result.numerator,
      answerDenominator: result.denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracAddLike") {
    const denominator = randInt(safeMin, safeMax);
    const left = pickNonMixedOperand(denominator);
    const right = pickNonMixedOperand(denominator);
    const result = simplifyFraction(left.numerator + right.numerator, denominator);
    return {
      text: `${left.text} + ${right.text}`,
      answer: fractionToText(result.numerator, result.denominator),
      answerType: "fraction",
      answerNumerator: result.numerator,
      answerDenominator: result.denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracAddFractionsAndMixed") {
    const denominator = randInt(safeMin, safeMax);
    const fraction = pickNonMixedOperand(denominator);
    const mixed = buildFractionOperand({ level, denominator, form: "mixed" });
    const result = simplifyFraction(fraction.numerator + mixed.numerator, denominator);
    return {
      text: `${fraction.text} + ${mixed.text}`,
      answer: fractionToText(result.numerator, result.denominator),
      answerType: "fraction",
      answerNumerator: result.numerator,
      answerDenominator: result.denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracAddMixedNumbers") {
    const denominator = randInt(safeMin, safeMax);
    const left = buildFractionOperand({ level, denominator, form: "mixed" });
    const right = buildFractionOperand({ level, denominator, form: "mixed" });
    const result = simplifyFraction(left.numerator + right.numerator, denominator);
    return {
      text: `${left.text} + ${right.text}`,
      answer: fractionToText(result.numerator, result.denominator),
      answerType: "fraction",
      answerNumerator: result.numerator,
      answerDenominator: result.denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracAddCompleteWholeImproper") {
    const denominator = randInt(safeMin, safeMax);
    const targetWhole = randInt(level === 1 ? 4 : 6, level === 1 ? 10 : level === 2 ? 16 : 24);
    let leftNumerator = denominator + 1;
    let missingNumerator = targetWhole * denominator - leftNumerator;
    let guard = 0;
    while (guard < 200) {
      const candidateLeft = randInt(denominator + 1, targetWhole * denominator - denominator);
      const candidateMissing = targetWhole * denominator - candidateLeft;
      if (candidateMissing >= denominator && candidateMissing % denominator !== 0) {
        leftNumerator = candidateLeft;
        missingNumerator = candidateMissing;
        break;
      }
      guard += 1;
    }
    return {
      text: `${leftNumerator}/${denominator} + ____ = ${targetWhole}`,
      answer: `${missingNumerator}/${denominator}`,
      answerType: "fraction",
      answerNumerator: missingNumerator,
      answerDenominator: denominator,
      requireSimplified: false,
      requireImproperInput: true,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracAddCompleteWholeMixed") {
    const denominator = randInt(safeMin, safeMax);
    const leftWhole = randInt(1, level + 5);
    const leftRemainder = randInt(1, denominator - 1);
    const targetWhole = leftWhole + randInt(2, 6);
    const missingWhole = targetWhole - leftWhole - 1;
    const missingRemainder = denominator - leftRemainder;
    const missingNumerator = missingWhole * denominator + missingRemainder;
    const missingParts = improperToMixedParts(missingNumerator, denominator);
    return {
      text: `${leftWhole} ${leftRemainder}/${denominator} + ____ = ${targetWhole}`,
      answer: mixedPartsToText(missingParts),
      answerType: "fraction",
      answerNumerator: missingNumerator,
      answerDenominator: denominator,
      requireSimplified: false,
      requireMixedInput: true,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracSubLike") {
    const denominator = randInt(safeMin, safeMax);
    let leftNumerator = randInt(2, Math.max(3, denominator * (level + 1)));
    let rightNumerator = randInt(1, leftNumerator - 1);
    if (rightNumerator >= leftNumerator) rightNumerator = Math.max(1, leftNumerator - 1);
    const result = simplifyFraction(leftNumerator - rightNumerator, denominator);
    return {
      text: `${leftNumerator}/${denominator} - ${rightNumerator}/${denominator}`,
      answer: fractionToText(result.numerator, result.denominator),
      answerType: "fraction",
      answerNumerator: result.numerator,
      answerDenominator: result.denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracSubFromWholeNumbers") {
    const denominator = randInt(safeMin, safeMax);
    const whole = randInt(2, level === 1 ? 20 : level === 2 ? 60 : 120);
    const numerator = randInt(1, denominator - 1);
    const resultNumerator = whole * denominator - numerator;
    const resultParts = improperToMixedParts(resultNumerator, denominator);
    return {
      text: `${formatWholeNumber(whole)} - ${numerator}/${denominator}`,
      answer: mixedPartsToText(resultParts),
      answerType: "fraction",
      answerNumerator: resultNumerator,
      answerDenominator: denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracSubFromMixedNumbers") {
    const denominator = randInt(safeMin, safeMax);
    const whole = randInt(2, level === 1 ? 9 : level === 2 ? 20 : 40);
    const leftRemainder = randInt(1, denominator - 1);
    const rightNumerator = randInt(1, denominator - 1);
    const leftNumerator = whole * denominator + leftRemainder;
    const result = simplifyFraction(leftNumerator - rightNumerator, denominator);
    return {
      text: `${whole} ${leftRemainder}/${denominator} - ${rightNumerator}/${denominator}`,
      answer: fractionToText(result.numerator, result.denominator),
      answerType: "fraction",
      answerNumerator: result.numerator,
      answerDenominator: result.denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracSubMixedFromWholeNumbers") {
    const denominator = randInt(safeMin, safeMax);
    const resultWhole = randInt(1, level + 4);
    const resultRemainder = randInt(1, denominator - 1);
    const whole = resultWhole + randInt(2, 6);
    const resultNumerator = resultWhole * denominator + resultRemainder;
    const missingNumerator = whole * denominator - resultNumerator;
    const missingParts = improperToMixedParts(missingNumerator, denominator);
    return {
      text: `${whole} - ____ = ${resultWhole} ${resultRemainder}/${denominator}`,
      answer: mixedPartsToText(missingParts),
      answerType: "fraction",
      answerNumerator: missingNumerator,
      answerDenominator: denominator,
      requireSimplified: false,
      requireMixedInput: true,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracSubMixedNumbers") {
    const denominator = randInt(safeMin, safeMax);
    const rightWhole = randInt(1, level + 4);
    const rightRemainder = randInt(1, denominator - 1);
    const deltaWhole = randInt(1, level + 3);
    const deltaRemainder = randInt(1, denominator - 1);
    const rightNumerator = rightWhole * denominator + rightRemainder;
    const deltaNumerator = deltaWhole * denominator + deltaRemainder;
    const leftNumerator = rightNumerator + deltaNumerator;
    const leftParts = improperToMixedParts(leftNumerator, denominator);
    const rightParts = improperToMixedParts(rightNumerator, denominator);
    const deltaParts = improperToMixedParts(deltaNumerator, denominator);
    return {
      text: `${mixedPartsToText(leftParts)} - ${mixedPartsToText(rightParts)}`,
      answer: mixedPartsToText(deltaParts),
      answerType: "fraction",
      answerNumerator: deltaNumerator,
      answerDenominator: denominator,
      requireSimplified: false,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  if (operation === "fracSubMixedMissingNumber") {
    const denominator = randInt(safeMin, safeMax);
    const resultWhole = randInt(1, level + 4);
    const resultRemainder = randInt(1, denominator - 1);
    const missingWhole = randInt(1, level + 3);
    const missingRemainder = randInt(1, denominator - 1);
    const resultNumerator = resultWhole * denominator + resultRemainder;
    const missingNumerator = missingWhole * denominator + missingRemainder;
    const leftNumerator = resultNumerator + missingNumerator;
    const leftParts = improperToMixedParts(leftNumerator, denominator);
    const resultParts = improperToMixedParts(resultNumerator, denominator);
    const missingParts = improperToMixedParts(missingNumerator, denominator);
    return {
      text: `${mixedPartsToText(leftParts)} - ____ = ${mixedPartsToText(resultParts)}`,
      answer: mixedPartsToText(missingParts),
      answerType: "fraction",
      answerNumerator: missingNumerator,
      answerDenominator: denominator,
      requireSimplified: false,
      requireMixedInput: true,
      operation,
      tableNumber: clampNumber(denominator, 1, 12),
    };
  }

  const [leftDenominator, rightDenominator] = pickFractionDenominatorPair(
    customizeSettings.denominatorMode,
    safeMin,
    safeMax,
  );
  let left = pickOperand(leftDenominator);
  let right = pickOperand(rightDenominator);
  let result = { numerator: 0, denominator: 1 };
  let symbol = "+";

  if (operation === "fracMul") {
    result = simplifyFraction(left.numerator * right.numerator, left.denominator * right.denominator);
    symbol = "x";
  } else if (operation === "fracDiv") {
    result = simplifyFraction(left.numerator * right.denominator, left.denominator * right.numerator);
    symbol = "÷";
  }

  return {
    text: `${left.text} ${symbol} ${right.text}`,
    answer: fractionToText(result.numerator, result.denominator),
    answerType: "fraction",
    answerNumerator: result.numerator,
    answerDenominator: result.denominator,
    requireSimplified: false,
    operation,
    tableNumber: clampNumber(left.denominator, 1, 12),
  };
}

function renderProblem() {
  if (!state.session) return;
  const index = state.session.index;
  const total = state.session.questions.length;
  if (index >= total) {
    finishSession();
    return;
  }

  const current = state.session.questions[index];
  const deliveryMode = normalizeDeliveryMode(state.session.deliveryMode || state.deliveryMode);
  const audioMode = deliveryMode === "audio";
  const choiceMode = current.answerType === "choice";
  const createRectangleMode =
    choiceMode &&
    (current.choiceType === "areaModelCreateRectangle" || current.choiceType === "areaModel");
  const genericChoiceMode =
    choiceMode && current.choiceType !== "areaModelCreateRectangle" && current.choiceType !== "areaModelTotalArea";
  const fillValuesMode = current.answerType === "areaFill" && current.choiceType === "areaModelFillValues";
  const sectionAreasMode = current.answerType === "areaSectionFill" && current.choiceType === "areaModelSectionAreas";
  const totalAreaMode = choiceMode && current.choiceType === "areaModelTotalArea";
  const areaInteractiveMode = choiceMode || fillValuesMode || sectionAreasMode;
  const hidePromptForAudio = audioMode && !areaInteractiveMode;
  state.session.questionStartedAt = Date.now();

  el.problemText.textContent = hidePromptForAudio ? "•••" : current.text;
  if (el.problemAudioHint) el.problemAudioHint.classList.toggle("hidden", !audioMode);
  el.problemText.classList.toggle("audio-only", audioMode);
  el.problemText.classList.toggle("choice-prompt", areaInteractiveMode);

  if (areaInteractiveMode) {
    el.answerBar.classList.add("hidden");
    el.keypad.classList.add("hidden");
    el.areaModelChoiceBoard.classList.remove("hidden");
    if (choiceMode) {
      if (createRectangleMode) renderAreaModelChoices(current);
      else if (totalAreaMode) renderAreaModelTotalAreaBoard(current);
      else if (genericChoiceMode) renderGenericChoiceBoard(current);
      else renderAreaModelChoices(current);
    } else if (fillValuesMode) {
      renderAreaModelFillBoard(current);
    } else if (sectionAreasMode) {
      renderAreaModelSectionBoard(current);
    } else {
      el.areaModelChoiceBoard.innerHTML = "";
    }
  } else {
    el.answerBar.classList.remove("hidden");
    el.keypad.classList.remove("hidden");
    el.areaModelChoiceBoard.classList.add("hidden");
    el.areaModelChoiceBoard.innerHTML = "";
    updateAnswerInputMode();
    renderKeypadEntryMode();
    el.answerInput.value = "";
  }

  el.practiceProgress.textContent = `${index + 1} / ${total}`;
  updateTimerText();
  if (audioMode) speakQuestion(current);
}

function renderGenericChoiceBoard(question) {
  if (!el.areaModelChoiceBoard) return;
  const options = Array.isArray(question.choiceOptions) ? question.choiceOptions : [];
  el.areaModelChoiceBoard.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.className = "area-fill-wrap";

  const choices = document.createElement("div");
  choices.className = "area-total-choices";
  for (let index = 0; index < options.length; index += 1) {
    const option = options[index] || {};
    const button = document.createElement("button");
    button.type = "button";
    button.className = "area-total-choice-btn";
    button.dataset.choiceIndex = String(index);
    button.textContent = String(option.label || `Choice ${index + 1}`);
    choices.append(button);
  }

  wrap.append(choices);
  el.areaModelChoiceBoard.append(wrap);
}

function renderAreaModelChoices(question) {
  if (!el.areaModelChoiceBoard) return;
  const options = Array.isArray(question.choiceOptions) ? question.choiceOptions : [];
  el.areaModelChoiceBoard.innerHTML = "";

  for (let index = 0; index < options.length; index += 1) {
    const option = options[index];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "area-choice-btn";
    button.dataset.choiceIndex = String(index);
    button.setAttribute("aria-label", `Area model choice ${index + 1}`);

    const figure = document.createElement("div");
    figure.className = "area-model-figure";
    figure.style.setProperty("--area-cols", String(clampNumber(Number(option && option.cols) || 1, 1, 3)));
    figure.style.setProperty("--area-rows", String(clampNumber(Number(option && option.rows) || 1, 1, 3)));
    const cols = clampNumber(Number(option && option.cols) || 1, 1, 3);
    const rows = clampNumber(Number(option && option.rows) || 1, 1, 3);
    figure.style.gridTemplateColumns = getAreaTrackTemplate(cols);
    figure.style.gridTemplateRows = getAreaTrackTemplate(rows);
    const totalCells = cols * rows;
    for (let cellIndex = 0; cellIndex < totalCells; cellIndex += 1) {
      const cell = document.createElement("span");
      cell.className = "area-model-cell";
      figure.append(cell);
    }

    button.append(figure);
    el.areaModelChoiceBoard.append(button);
  }
}

function parseAreaFillSlotRef(slotRef) {
  const [side, indexText] = String(slotRef || "").split(":");
  if (side !== "top" && side !== "side") return null;
  const index = Number(indexText);
  if (!Number.isInteger(index) || index < 0) return null;
  return { side, index };
}

function ensureAreaFillDraft(question) {
  if (!question || typeof question !== "object") return false;
  const topAnswers = Array.isArray(question.fillTopAnswers) ? question.fillTopAnswers : [];
  const sideAnswers = Array.isArray(question.fillSideAnswers) ? question.fillSideAnswers : [];
  if (!Array.isArray(question.fillTopDraft) || question.fillTopDraft.length !== topAnswers.length) {
    question.fillTopDraft = topAnswers.map(() => "");
  }
  if (!Array.isArray(question.fillSideDraft) || question.fillSideDraft.length !== sideAnswers.length) {
    question.fillSideDraft = sideAnswers.map(() => "");
  }
  const activeSlot = parseAreaFillSlotRef(question.fillActiveSlot);
  if (
    !activeSlot ||
    (activeSlot.side === "top" && activeSlot.index >= question.fillTopDraft.length) ||
    (activeSlot.side === "side" && activeSlot.index >= question.fillSideDraft.length)
  ) {
    question.fillActiveSlot = question.fillTopDraft.length ? "top:0" : "side:0";
  }
  return true;
}

function buildAreaFillChoicesMap(question) {
  const map = {};
  const choices = Array.isArray(question.fillChoices) ? question.fillChoices : [];
  for (const choice of choices) {
    const id = String(choice && choice.id ? choice.id : "");
    if (!id) continue;
    map[id] = Number(choice && choice.value) || 0;
  }
  return map;
}

function getCurrentAreaFillQuestion() {
  if (!state.session || state.session.ended) return null;
  const current = state.session.questions[state.session.index];
  if (!current || current.answerType !== "areaFill") return null;
  return current;
}

function renderAreaModelFillBoard(question) {
  if (!el.areaModelChoiceBoard) return;
  if (!ensureAreaFillDraft(question)) return;
  const topAnswers = Array.isArray(question.fillTopAnswers) ? question.fillTopAnswers : [];
  const sideAnswers = Array.isArray(question.fillSideAnswers) ? question.fillSideAnswers : [];
  const topDraft = Array.isArray(question.fillTopDraft) ? question.fillTopDraft : [];
  const sideDraft = Array.isArray(question.fillSideDraft) ? question.fillSideDraft : [];
  const choicesMap = buildAreaFillChoicesMap(question);
  const cols = clampNumber(topAnswers.length, 1, 3);
  const rows = clampNumber(sideAnswers.length, 1, 3);
  const colTemplate = getAreaTrackTemplate(cols);
  const rowTemplate = getAreaTrackTemplate(rows);
  el.areaModelChoiceBoard.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.className = "area-fill-wrap";

  const layout = document.createElement("div");
  layout.className = "area-fill-layout";

  const corner = document.createElement("div");
  corner.className = "area-fill-corner";

  const topStrip = document.createElement("div");
  topStrip.className = "area-fill-top";
  topStrip.style.setProperty("--area-cols", String(cols));
  topStrip.style.gridTemplateColumns = colTemplate;
  for (let i = 0; i < cols; i += 1) {
    const slotRef = `top:${i}`;
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "area-fill-slot";
    slot.dataset.fillSlot = slotRef;
    slot.textContent = topDraft[i] ? String(choicesMap[topDraft[i]]) : "?";
    if (question.fillActiveSlot === slotRef) slot.classList.add("active");
    topStrip.append(slot);
  }

  const sideStrip = document.createElement("div");
  sideStrip.className = "area-fill-side";
  sideStrip.style.setProperty("--area-rows", String(rows));
  sideStrip.style.gridTemplateRows = rowTemplate;
  for (let i = 0; i < rows; i += 1) {
    const slotRef = `side:${i}`;
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "area-fill-slot";
    slot.dataset.fillSlot = slotRef;
    slot.textContent = sideDraft[i] ? String(choicesMap[sideDraft[i]]) : "?";
    if (question.fillActiveSlot === slotRef) slot.classList.add("active");
    sideStrip.append(slot);
  }

  const figure = document.createElement("div");
  figure.className = "area-model-figure area-fill-figure";
  figure.style.setProperty("--area-cols", String(cols));
  figure.style.setProperty("--area-rows", String(rows));
  figure.style.gridTemplateColumns = colTemplate;
  figure.style.gridTemplateRows = rowTemplate;
  for (let i = 0; i < cols * rows; i += 1) {
    const cell = document.createElement("span");
    cell.className = "area-model-cell";
    figure.append(cell);
  }

  layout.append(corner, topStrip, sideStrip, figure);
  wrap.append(layout);

  const assignedIds = new Set([...topDraft, ...sideDraft].filter(Boolean));
  const bank = document.createElement("div");
  bank.className = "area-fill-bank";
  const choices = Array.isArray(question.fillChoices) ? question.fillChoices : [];
  for (const choice of choices) {
    const choiceId = String(choice && choice.id ? choice.id : "");
    const value = Number(choice && choice.value) || 0;
    const choiceBtn = document.createElement("button");
    choiceBtn.type = "button";
    choiceBtn.className = "area-fill-choice";
    choiceBtn.dataset.fillChoiceId = choiceId;
    choiceBtn.textContent = String(value);
    if (assignedIds.has(choiceId)) choiceBtn.classList.add("used");
    bank.append(choiceBtn);
  }
  wrap.append(bank);

  const actions = document.createElement("div");
  actions.className = "area-fill-actions";
  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "settings-action-btn";
  clearBtn.dataset.fillClear = "1";
  clearBtn.textContent = "Clear";
  const submitBtn = document.createElement("button");
  submitBtn.type = "button";
  submitBtn.className = "settings-action-btn";
  submitBtn.dataset.fillSubmit = "1";
  submitBtn.textContent = "Submit";
  actions.append(clearBtn, submitBtn);
  wrap.append(actions);

  el.areaModelChoiceBoard.append(wrap);
}

function selectAreaFillSlot(slotRef) {
  const question = getCurrentAreaFillQuestion();
  if (!question) return;
  if (!ensureAreaFillDraft(question)) return;
  const parsed = parseAreaFillSlotRef(slotRef);
  if (!parsed) return;
  if (parsed.side === "top" && parsed.index >= question.fillTopDraft.length) return;
  if (parsed.side === "side" && parsed.index >= question.fillSideDraft.length) return;
  question.fillActiveSlot = `${parsed.side}:${parsed.index}`;
  renderAreaModelFillBoard(question);
}

function applyAreaFillChoice(choiceId) {
  const question = getCurrentAreaFillQuestion();
  if (!question) return;
  if (!ensureAreaFillDraft(question)) return;
  const id = String(choiceId || "");
  if (!id) return;
  const active = parseAreaFillSlotRef(question.fillActiveSlot);
  if (!active) return;

  for (let index = 0; index < question.fillTopDraft.length; index += 1) {
    if (question.fillTopDraft[index] === id) question.fillTopDraft[index] = "";
  }
  for (let index = 0; index < question.fillSideDraft.length; index += 1) {
    if (question.fillSideDraft[index] === id) question.fillSideDraft[index] = "";
  }

  if (active.side === "top") question.fillTopDraft[active.index] = id;
  else question.fillSideDraft[active.index] = id;

  renderAreaModelFillBoard(question);
}

function clearAreaFillSelections() {
  const question = getCurrentAreaFillQuestion();
  if (!question) return;
  if (!ensureAreaFillDraft(question)) return;
  question.fillTopDraft = question.fillTopDraft.map(() => "");
  question.fillSideDraft = question.fillSideDraft.map(() => "");
  question.fillActiveSlot = question.fillTopDraft.length ? "top:0" : "side:0";
  renderAreaModelFillBoard(question);
}

function ensureAreaSectionDraft(question) {
  if (!question || typeof question !== "object") return false;
  const topValues = Array.isArray(question.sectionTopValues) ? question.sectionTopValues : [];
  const sideValues = Array.isArray(question.sectionSideValues) ? question.sectionSideValues : [];
  const totalCells = topValues.length * sideValues.length;
  if (!Array.isArray(question.sectionDraft) || question.sectionDraft.length !== totalCells) {
    question.sectionDraft = Array.from({ length: totalCells }, () => "");
  }
  const activeIndex = Number(question.sectionActiveIndex);
  if (!Number.isInteger(activeIndex) || activeIndex < 0 || activeIndex >= totalCells) {
    question.sectionActiveIndex = 0;
  }
  return true;
}

function getCurrentAreaSectionQuestion() {
  if (!state.session || state.session.ended) return null;
  const current = state.session.questions[state.session.index];
  if (!current || current.answerType !== "areaSectionFill") return null;
  return current;
}

function buildAreaSectionChoicesMap(question) {
  const map = {};
  const choices = Array.isArray(question.sectionChoices) ? question.sectionChoices : [];
  for (const choice of choices) {
    const id = String(choice && choice.id ? choice.id : "");
    if (!id) continue;
    map[id] = Number(choice && choice.value) || 0;
  }
  return map;
}

function renderAreaModelSectionBoard(question) {
  if (!el.areaModelChoiceBoard) return;
  if (!ensureAreaSectionDraft(question)) return;
  const topValues = Array.isArray(question.sectionTopValues) ? question.sectionTopValues : [];
  const sideValues = Array.isArray(question.sectionSideValues) ? question.sectionSideValues : [];
  const sectionDraft = Array.isArray(question.sectionDraft) ? question.sectionDraft : [];
  const choicesMap = buildAreaSectionChoicesMap(question);
  const cols = clampNumber(topValues.length, 1, 3);
  const rows = clampNumber(sideValues.length, 1, 3);
  const colTemplate = getAreaTrackTemplate(cols);
  const rowTemplate = getAreaTrackTemplate(rows);
  el.areaModelChoiceBoard.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.className = "area-fill-wrap area-section-wrap";

  const layout = document.createElement("div");
  layout.className = "area-fill-layout";

  const corner = document.createElement("div");
  corner.className = "area-fill-corner";

  const topStrip = document.createElement("div");
  topStrip.className = "area-fill-top area-section-top";
  topStrip.style.gridTemplateColumns = colTemplate;
  for (let index = 0; index < cols; index += 1) {
    const label = document.createElement("div");
    label.className = "area-section-label";
    label.textContent = String(topValues[index]);
    topStrip.append(label);
  }

  const sideStrip = document.createElement("div");
  sideStrip.className = "area-fill-side area-section-side";
  sideStrip.style.gridTemplateRows = rowTemplate;
  for (let index = 0; index < rows; index += 1) {
    const label = document.createElement("div");
    label.className = "area-section-label";
    label.textContent = String(sideValues[index]);
    sideStrip.append(label);
  }

  const figure = document.createElement("div");
  figure.className = "area-model-figure area-fill-figure area-section-figure";
  figure.style.gridTemplateColumns = colTemplate;
  figure.style.gridTemplateRows = rowTemplate;

  for (let index = 0; index < rows * cols; index += 1) {
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "area-section-cell";
    slot.dataset.sectionSlot = String(index);
    const selectedId = sectionDraft[index];
    slot.textContent = selectedId ? String(choicesMap[selectedId]) : "?";
    if (Number(question.sectionActiveIndex) === index) slot.classList.add("active");
    figure.append(slot);
  }

  layout.append(corner, topStrip, sideStrip, figure);
  wrap.append(layout);

  const usedIds = new Set(sectionDraft.filter(Boolean));
  const bank = document.createElement("div");
  bank.className = "area-fill-bank area-section-bank";
  const choices = Array.isArray(question.sectionChoices) ? question.sectionChoices : [];
  for (const choice of choices) {
    const choiceId = String(choice && choice.id ? choice.id : "");
    const value = Number(choice && choice.value) || 0;
    const choiceButton = document.createElement("button");
    choiceButton.type = "button";
    choiceButton.className = "area-fill-choice";
    choiceButton.dataset.sectionChoiceId = choiceId;
    choiceButton.textContent = String(value);
    if (usedIds.has(choiceId)) choiceButton.classList.add("used");
    bank.append(choiceButton);
  }
  wrap.append(bank);

  const actions = document.createElement("div");
  actions.className = "area-fill-actions";
  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "settings-action-btn";
  clearBtn.dataset.sectionClear = "1";
  clearBtn.textContent = "Clear";
  const submitBtn = document.createElement("button");
  submitBtn.type = "button";
  submitBtn.className = "settings-action-btn";
  submitBtn.dataset.sectionSubmit = "1";
  submitBtn.textContent = "Submit";
  actions.append(clearBtn, submitBtn);
  wrap.append(actions);

  el.areaModelChoiceBoard.append(wrap);
}

function renderAreaModelTotalAreaBoard(question) {
  if (!el.areaModelChoiceBoard) return;
  const topValues = Array.isArray(question.totalTopValues) ? question.totalTopValues : [];
  const sideValues = Array.isArray(question.totalSideValues) ? question.totalSideValues : [];
  const cellValues = Array.isArray(question.totalCellValues) ? question.totalCellValues : [];
  const options = Array.isArray(question.choiceOptions) ? question.choiceOptions : [];
  const cols = clampNumber(topValues.length, 1, 3);
  const rows = clampNumber(sideValues.length, 1, 3);
  const colTemplate = getAreaTrackTemplate(cols);
  const rowTemplate = getAreaTrackTemplate(rows);
  el.areaModelChoiceBoard.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.className = "area-fill-wrap area-total-wrap";

  const layout = document.createElement("div");
  layout.className = "area-fill-layout";

  const corner = document.createElement("div");
  corner.className = "area-fill-corner";

  const topStrip = document.createElement("div");
  topStrip.className = "area-fill-top area-section-top";
  topStrip.style.gridTemplateColumns = colTemplate;
  for (let index = 0; index < cols; index += 1) {
    const label = document.createElement("div");
    label.className = "area-section-label";
    label.textContent = formatWholeNumber(topValues[index]);
    topStrip.append(label);
  }

  const sideStrip = document.createElement("div");
  sideStrip.className = "area-fill-side area-section-side";
  sideStrip.style.gridTemplateRows = rowTemplate;
  for (let index = 0; index < rows; index += 1) {
    const label = document.createElement("div");
    label.className = "area-section-label";
    label.textContent = formatWholeNumber(sideValues[index]);
    sideStrip.append(label);
  }

  const figure = document.createElement("div");
  figure.className = "area-model-figure area-fill-figure area-total-figure";
  figure.style.gridTemplateColumns = colTemplate;
  figure.style.gridTemplateRows = rowTemplate;
  for (let index = 0; index < rows * cols; index += 1) {
    const cell = document.createElement("div");
    cell.className = "area-total-cell";
    cell.textContent = formatWholeNumber(cellValues[index]);
    figure.append(cell);
  }

  layout.append(corner, topStrip, sideStrip, figure);
  wrap.append(layout);

  const choicesWrap = document.createElement("div");
  choicesWrap.className = "area-total-choices";
  for (let index = 0; index < options.length; index += 1) {
    const option = options[index];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "area-total-choice-btn";
    button.dataset.choiceIndex = String(index);
    button.textContent = String(option && option.label ? option.label : "");
    choicesWrap.append(button);
  }
  wrap.append(choicesWrap);

  el.areaModelChoiceBoard.append(wrap);
}

function selectAreaSectionSlot(index) {
  const question = getCurrentAreaSectionQuestion();
  if (!question) return;
  if (!ensureAreaSectionDraft(question)) return;
  const safeIndex = Number(index);
  if (!Number.isInteger(safeIndex) || safeIndex < 0 || safeIndex >= question.sectionDraft.length) return;
  question.sectionActiveIndex = safeIndex;
  renderAreaModelSectionBoard(question);
}

function applyAreaSectionChoice(choiceId) {
  const question = getCurrentAreaSectionQuestion();
  if (!question) return;
  if (!ensureAreaSectionDraft(question)) return;
  const id = String(choiceId || "");
  if (!id) return;
  const activeIndex = Number(question.sectionActiveIndex);
  if (!Number.isInteger(activeIndex) || activeIndex < 0 || activeIndex >= question.sectionDraft.length) return;

  for (let index = 0; index < question.sectionDraft.length; index += 1) {
    if (question.sectionDraft[index] === id) question.sectionDraft[index] = "";
  }

  question.sectionDraft[activeIndex] = id;
  renderAreaModelSectionBoard(question);
}

function clearAreaSectionSelections() {
  const question = getCurrentAreaSectionQuestion();
  if (!question) return;
  if (!ensureAreaSectionDraft(question)) return;
  question.sectionDraft = question.sectionDraft.map(() => "");
  question.sectionActiveIndex = 0;
  renderAreaModelSectionBoard(question);
}

function processKey(key) {
  if (!state.session || state.session.ended) return;
  const value = el.answerInput.value;
  const answerType = getActiveAnswerType();
  const isFractionMode = answerType === "fraction";
  const isEquationMode = answerType === "equation";
  const maxLength = isFractionMode ? 12 : isEquationMode ? 32 : 8;
  if (answerType === "choice" || answerType === "areaFill" || answerType === "areaSectionFill") return;

  if (key === "submit") {
    submitAnswer();
    return;
  }
  if (key === "clear") {
    el.answerInput.value = "";
    return;
  }
  if (key === "back") {
    el.answerInput.value = value.slice(0, -1);
    return;
  }
  if (key === "neg") {
    if (isFractionMode || isEquationMode) return;
    if (value.startsWith("-")) {
      el.answerInput.value = value.slice(1);
    } else {
      el.answerInput.value = value ? `-${value}` : "-";
    }
    return;
  }

  if (key === "slash") {
    if (!isFractionMode) return;
    if (value.length >= maxLength) return;
    if (!value || value.includes("/") || value === "-") return;
    el.answerInput.value = `${value}/`;
    return;
  }

  if (isEquationMode) {
    const equationTokenByKey = {
      qmark: "?",
      times: "x",
      equals: "=",
      plus: "+",
      minus: "-",
      divide: "÷",
    };
    if (Object.prototype.hasOwnProperty.call(equationTokenByKey, key)) {
      if (value.length >= maxLength) return;
      const token = equationTokenByKey[key];
      if (token === "=" && value.includes("=")) return;
      el.answerInput.value = `${value}${token}`;
      return;
    }
  }

  if (/^\d$/.test(key) && value.length < maxLength) {
    if (isEquationMode) {
      el.answerInput.value = `${value}${key}`;
    } else {
      el.answerInput.value = value === "0" ? key : `${value}${key}`;
    }
  }
}

function submitAnswer() {
  if (!state.session || state.session.ended) return;
  const current = state.session.questions[state.session.index];
  const raw = el.answerInput.value.trim();
  let answerGiven = raw;
  let isCorrect = false;

  if (current.answerType === "choice") {
    flashFeedback("Tap the correct answer choice", "incorrect", 700);
    return;
  }
  if (current.answerType === "areaFill") {
    flashFeedback("Fill the question marks and tap Submit", "incorrect", 700);
    return;
  }
  if (current.answerType === "areaSectionFill") {
    flashFeedback("Fill each section and tap Submit", "incorrect", 700);
    return;
  }

  if (current.answerType === "fraction") {
    const parsedFraction = parseFractionInput(raw);
    if (!parsedFraction) {
      flashFeedback("Enter a fraction like 3/4 or 1 1/2", "incorrect", 700);
      return;
    }

    const expectedNumerator = Number(current.answerNumerator);
    const expectedDenominator = Number(current.answerDenominator);
    const equivalent =
      parsedFraction.numerator * expectedDenominator === expectedNumerator * parsedFraction.denominator;
    const simplifiedEnough = current.requireSimplified ? parsedFraction.isSimplified : true;
    const mixedInputRequired = current.requireMixedInput ? parsedFraction.inputKind === "mixed" : true;
    const improperInputRequired = current.requireImproperInput
      ? parsedFraction.inputKind === "fraction" && Math.abs(parsedFraction.numerator) >= Math.abs(parsedFraction.denominator)
      : true;
    isCorrect = equivalent && simplifiedEnough && mixedInputRequired && improperInputRequired;
    answerGiven = parsedFraction.normalized;
  } else if (current.answerType === "equation") {
    const normalizedInput = normalizeEquationInput(raw);
    if (!normalizedInput) {
      flashFeedback("Build the equation", "incorrect", 700);
      return;
    }
    if (!normalizedInput.includes("=")) {
      flashFeedback("Include an equals sign", "incorrect", 700);
      return;
    }
    const accepted = Array.isArray(current.acceptedEquations) && current.acceptedEquations.length
      ? current.acceptedEquations.map(normalizeEquationInput)
      : [normalizeEquationInput(current.answer)];
    isCorrect = accepted.includes(normalizedInput);
    answerGiven = normalizedInput;
  } else {
    const parsed = Number(raw);
    if (raw === "" || Number.isNaN(parsed)) {
      flashFeedback("Enter a number", "incorrect", 700);
      return;
    }
    isCorrect = parsed === current.answer;
    answerGiven = parsed;
  }

  recordAttempt(current, answerGiven, isCorrect);

  if (isCorrect) {
    state.session.correct += 1;
    state.session.bonusPoints += CORRECT_ANSWER_BONUS;
    advanceProblem();
    return;
  }

  state.session.incorrect += 1;
  const manualAdvance = state.settings.advanceOnErrors === "manual";
  const feedbackText = manualAdvance
    ? `Correct answer: ${current.answer} (tap to continue)`
    : `Correct answer: ${current.answer}`;
  flashFeedback(feedbackText, "incorrect", 1000, advanceProblem, manualAdvance);
}

function submitChoiceAnswer(choiceIndex) {
  if (!state.session || state.session.ended) return;
  const current = state.session.questions[state.session.index];
  if (current.answerType !== "choice") return;

  const selectedIndex = Number(choiceIndex);
  if (!Number.isFinite(selectedIndex)) return;
  const options = Array.isArray(current.choiceOptions) ? current.choiceOptions : [];
  if (selectedIndex < 0 || selectedIndex >= options.length) return;

  const selectedOption = options[selectedIndex];
  const answerGiven = selectedOption && selectedOption.label ? selectedOption.label : String(selectedIndex);
  const isCorrect = selectedIndex === Number(current.answer);

  recordAttempt(current, answerGiven, isCorrect);

  if (isCorrect) {
    state.session.correct += 1;
    state.session.bonusPoints += CORRECT_ANSWER_BONUS;
    advanceProblem();
    return;
  }

  state.session.incorrect += 1;
  const manualAdvance = state.settings.advanceOnErrors === "manual";
  const correctLabel = current.correctChoiceLabel || "the highlighted model";
  const areaModelChoice =
    current.choiceType === "areaModelCreateRectangle" ||
    current.choiceType === "areaModel" ||
    current.choiceType === "areaModelTotalArea";
  const feedbackPrefix = areaModelChoice ? "Correct model" : "Correct answer";
  const feedbackText = manualAdvance
    ? `${feedbackPrefix}: ${correctLabel} (tap to continue)`
    : `${feedbackPrefix}: ${correctLabel}`;
  flashFeedback(feedbackText, "incorrect", 1000, advanceProblem, manualAdvance);
}

function submitAreaFillAnswer() {
  if (!state.session || state.session.ended) return;
  const current = state.session.questions[state.session.index];
  if (!current || current.answerType !== "areaFill") return;
  if (!ensureAreaFillDraft(current)) return;

  const missingTop = current.fillTopDraft.some((value) => !value);
  const missingSide = current.fillSideDraft.some((value) => !value);
  if (missingTop || missingSide) {
    flashFeedback("Fill all question marks first", "incorrect", 700);
    return;
  }

  const choicesMap = buildAreaFillChoicesMap(current);
  const selectedTop = current.fillTopDraft.map((id) => Number(choicesMap[id]) || 0);
  const selectedSide = current.fillSideDraft.map((id) => Number(choicesMap[id]) || 0);
  const expectedTop = Array.isArray(current.fillTopAnswers) ? current.fillTopAnswers.map((v) => Number(v) || 0) : [];
  const expectedSide = Array.isArray(current.fillSideAnswers) ? current.fillSideAnswers.map((v) => Number(v) || 0) : [];

  const topCorrect = selectedTop.length === expectedTop.length && selectedTop.every((value, index) => value === expectedTop[index]);
  const sideCorrect = selectedSide.length === expectedSide.length && selectedSide.every((value, index) => value === expectedSide[index]);
  const isCorrect = topCorrect && sideCorrect;
  const answerGiven = `Top:${selectedTop.join("|")} Side:${selectedSide.join("|")}`;

  recordAttempt(current, answerGiven, isCorrect);

  if (isCorrect) {
    state.session.correct += 1;
    state.session.bonusPoints += CORRECT_ANSWER_BONUS;
    advanceProblem();
    return;
  }

  state.session.incorrect += 1;
  const manualAdvance = state.settings.advanceOnErrors === "manual";
  const correctTop = expectedTop.join(", ");
  const correctSide = expectedSide.join(", ");
  const feedbackBase = `Correct labels: top ${correctTop} | side ${correctSide}`;
  const feedbackText = manualAdvance ? `${feedbackBase} (tap to continue)` : feedbackBase;
  flashFeedback(feedbackText, "incorrect", 1000, advanceProblem, manualAdvance);
}

function submitAreaSectionAnswer() {
  if (!state.session || state.session.ended) return;
  const current = state.session.questions[state.session.index];
  if (!current || current.answerType !== "areaSectionFill") return;
  if (!ensureAreaSectionDraft(current)) return;

  if (current.sectionDraft.some((value) => !value)) {
    flashFeedback("Fill all section areas first", "incorrect", 700);
    return;
  }

  const cols = Math.max(1, Number(Array.isArray(current.sectionTopValues) ? current.sectionTopValues.length : 1));
  const choicesMap = buildAreaSectionChoicesMap(current);
  const selectedAnswers = current.sectionDraft.map((id) => Number(choicesMap[id]) || 0);
  const expectedAnswers = Array.isArray(current.sectionCellAnswers)
    ? current.sectionCellAnswers.map((value) => Number(value) || 0)
    : [];
  const isCorrect =
    selectedAnswers.length === expectedAnswers.length &&
    selectedAnswers.every((value, index) => value === expectedAnswers[index]);
  const answerGiven = formatAreaSectionAnswer(selectedAnswers, cols);

  recordAttempt(current, answerGiven, isCorrect);

  if (isCorrect) {
    state.session.correct += 1;
    state.session.bonusPoints += CORRECT_ANSWER_BONUS;
    advanceProblem();
    return;
  }

  state.session.incorrect += 1;
  const manualAdvance = state.settings.advanceOnErrors === "manual";
  const correctAnswer = formatAreaSectionAnswer(expectedAnswers, cols);
  const feedbackBase = `Correct section areas: ${correctAnswer}`;
  const feedbackText = manualAdvance ? `${feedbackBase} (tap to continue)` : feedbackBase;
  flashFeedback(feedbackText, "incorrect", 1000, advanceProblem, manualAdvance);
}

function recordAttempt(question, answerGiven, isCorrect) {
  if (!state.session) return;

  const scoreData = computeWeightedAttemptScore(question, isCorrect);
  const attempt = {
    prompt: question.text,
    correctAnswer: question.answer,
    givenAnswer: answerGiven,
    isCorrect,
    operation: question.operation,
    tableNumber: question.tableNumber,
    weightedPoints: scoreData.netPoints,
    weightedBase: scoreData.basePoints,
    weightedFamiliarityFactor: scoreData.familiarityFactor,
    weightedChallengeBoost: scoreData.challengeBoost,
    weightedGameTypeFactor: scoreData.gameTypeFactor,
    weightedGameTypeMastered: scoreData.gameTypeMastered,
    weightedPenaltyMultiplier: scoreData.penaltyMultiplier,
    elapsedMs: Date.now() - state.session.questionStartedAt,
    at: new Date().toISOString(),
  };

  state.session.weightedPoints += scoreData.netPoints;
  if (scoreData.netPoints >= 0) state.session.weightedEarned += scoreData.netPoints;
  else state.session.weightedPenalty += Math.abs(scoreData.netPoints);

  state.session.attempts.push(attempt);
  if (!isCorrect) state.session.mistakes.push(cloneQuestionForRedo(question));
}

function computeWeightedAttemptScore(question, isCorrect) {
  const gameTypeProgress = getGameTypeProgressFactor();
  const operation = question.operation;
  const table = Math.max(1, Math.min(12, Number(question.tableNumber) || 1));
  const tableRow =
    state.stats.tableStats &&
    state.stats.tableStats[operation] &&
    state.stats.tableStats[operation][table]
      ? state.stats.tableStats[operation][table]
      : { attempts: 0, correct: 0, incorrect: 0 };
  const familiarityAttempts = Number(tableRow.attempts) || 0;

  const missKey = `${operation}:${question.text}=${question.answer}`;
  const missEntry = state.stats.misses && state.stats.misses[missKey] ? state.stats.misses[missKey] : null;
  const missCount = missEntry ? Number(missEntry.count) || 0 : 0;

  const isNewFact = familiarityAttempts < 5;
  const familiarityFactor = Math.max(0.35, 1 - familiarityAttempts / 45);
  const challengeBoost = 1 + Math.min(1.1, missCount * 0.12) + (isNewFact ? 0.45 : 0);
  const penaltyMultiplier = 1 + Math.min(2.2, missCount * 0.16) + (isNewFact ? 0.65 : 0);

  if (isCorrect) {
    const weighted = Math.max(
      2,
      Math.round(BASE_CORRECT_WEIGHT * familiarityFactor * challengeBoost * gameTypeProgress.factor),
    );
    return {
      netPoints: weighted,
      basePoints: BASE_CORRECT_WEIGHT,
      familiarityFactor,
      challengeBoost,
      gameTypeFactor: gameTypeProgress.factor,
      gameTypeMastered: gameTypeProgress.mastered,
      penaltyMultiplier,
    };
  }

  const penalty = Math.max(BASE_WRONG_PENALTY, Math.round(BASE_WRONG_PENALTY * penaltyMultiplier));
  return {
    netPoints: -penalty,
    basePoints: BASE_WRONG_PENALTY,
    familiarityFactor,
    challengeBoost,
    gameTypeFactor: gameTypeProgress.factor,
    gameTypeMastered: gameTypeProgress.mastered,
    penaltyMultiplier,
  };
}

function getGameTypeProgressFactor() {
  const activeTimed = getActiveSessionTimed();
  const sessions = state.stats.sessions
    .filter(
      (session) =>
        session.operation === state.currentOperation &&
        Number(session.level) === Number(state.level) &&
        Boolean(session.timed) === Boolean(activeTimed),
    )
    .slice(0, 15);

  const completed = sessions.filter((session) => Number(session.totalAnswered) > 0);
  if (completed.length < 3) {
    return { factor: 1, mastered: false, averageAccuracy: 0, repeats: completed.length };
  }

  const averageAccuracy = Math.round(
    completed.reduce((sum, session) => sum + (Number(session.accuracy) || 0), 0) / completed.length,
  );
  const mastered = averageAccuracy >= 88;
  if (!mastered) {
    return { factor: 1, mastered: false, averageAccuracy, repeats: completed.length };
  }

  // Repeated strong performance in the same game type yields gradually fewer points.
  const repeats = Math.max(0, completed.length - 2);
  const factor = Math.max(0.25, 1 - repeats * 0.08);
  return { factor, mastered: true, averageAccuracy, repeats: completed.length };
}

function advanceProblem() {
  if (!state.session || state.session.ended) return;
  state.session.index += 1;
  renderProblem();
}

function flashFeedback(message, kind, duration = 1000, onDone, waitForTap = false) {
  if (feedbackTimeoutId) {
    window.clearTimeout(feedbackTimeoutId);
    feedbackTimeoutId = null;
  }
  if (feedbackTapHandler) {
    el.overlay.removeEventListener("click", feedbackTapHandler);
    feedbackTapHandler = null;
  }

  el.overlayMessage.className = `feedback-message ${kind}`;
  el.overlayMessage.textContent = message;
  el.overlay.classList.remove("hidden");

  const complete = () => {
    if (feedbackTapHandler) {
      el.overlay.removeEventListener("click", feedbackTapHandler);
      feedbackTapHandler = null;
    }
    el.overlay.classList.add("hidden");
    if (typeof onDone === "function") onDone();
    if (el.screens.practice.classList.contains("active")) el.answerInput.focus();
  };

  if (waitForTap) {
    feedbackTapHandler = () => complete();
    el.overlay.addEventListener("click", feedbackTapHandler, { once: true });
    return;
  }

  feedbackTimeoutId = window.setTimeout(() => {
    feedbackTimeoutId = null;
    complete();
  }, Math.max(0, duration));
}

function finishSession() {
  if (!state.session || state.session.ended) return;
  state.session.ended = true;
  stopSpeech();
  stopTimer();

  const elapsedMs = Date.now() - state.session.startTime;
  const totalAnswered = state.session.correct + state.session.incorrect;
  const accuracy = totalAnswered === 0 ? 0 : Math.round((state.session.correct / totalAnswered) * 100);
  const sessionTimed = getActiveSessionTimed();
  const baseScore = sessionTimed ? state.session.correct * 2 : state.session.correct;
  const sessionScore = baseScore + (state.session.bonusPoints || 0);
  const roundPointModel = computeSessionRoundPoints({
    operation: state.currentOperation,
    level: state.level,
    accuracy,
    totalAnswered,
  });

  state.session.weightedPoints = roundPointModel.points;
  state.session.weightedEarned = Math.max(0, roundPointModel.points);
  state.session.weightedPenalty = Math.max(0, -roundPointModel.points);

  const summary = {
    id: createId(),
    ts: new Date().toISOString(),
    operation: state.currentOperation,
    level: state.level,
    focusNumbers: state.customizeRestrictionActive ? [...state.focusNumbers] : [],
    customizedNumbers: state.customizeRestrictionActive,
    tableDepth: state.tableDepth,
    shuffle: state.shuffle,
    mode: sessionTimed ? "Timed challenge" : "Untimed challenge",
    timed: sessionTimed,
    configuredTimeSeconds: sessionTimed
      ? clampNumber(Number(state.session.configuredTimeSeconds) || state.timeLimitSeconds, 10, 3600)
      : 0,
    configuredQuestions: sessionTimed ? 0 : Math.max(1, Number(state.session.configuredQuestions) || state.totalQuestions),
    deliveryMode: normalizeDeliveryMode(state.session.deliveryMode || state.deliveryMode),
    correct: state.session.correct,
    incorrect: state.session.incorrect,
    totalAnswered,
    durationSeconds: Math.round(elapsedMs / 1000),
    accuracy,
    score: sessionScore,
    bonusPoints: state.session.bonusPoints || 0,
    weightedPoints: state.session.weightedPoints,
    weightedEarned: state.session.weightedEarned,
    weightedPenalty: state.session.weightedPenalty,
    roundPointMin: roundPointModel.min,
    roundPointMax: roundPointModel.max,
    introScoringWindow: roundPointModel.introWindow,
    secondsPerProblem: totalAnswered > 0 ? Number((elapsedMs / 1000 / totalAnswered).toFixed(1)) : 0,
    attempts: state.session.attempts,
  };

  const creditPolicy = isSessionCreditBlockedByTutor(summary);
  if (creditPolicy.blocked) {
    state.session.weightedPoints = 0;
    state.session.weightedEarned = 0;
    state.session.weightedPenalty = 0;
    summary.weightedPoints = 0;
    summary.weightedEarned = 0;
    summary.weightedPenalty = 0;
    summary.noCredit = true;
    summary.noCreditReason = creditPolicy.reason;
  }

  persistSessionSummary(summary);

  el.resultCorrect.textContent = String(state.session.correct);
  el.resultIncorrect.textContent = String(state.session.incorrect);
  el.resultAccuracy.textContent = `${accuracy}%`;
  el.resultTime.textContent = `${Math.round(elapsedMs / 1000)}s`;
  el.resultRoundPoints.textContent = summary.noCredit
    ? `0 (no credit)`
    : formatSignedPoints(state.session.weightedPoints);
  renderRedoIncorrectButton();

  renderInsights();
  renderJourney();
  renderDailyQuestTracker();
  switchScreen("results");
}

function renderRedoIncorrectButton() {
  if (!el.redoIncorrectBtn) return;
  const mistakes = state.session && Array.isArray(state.session.mistakes) ? state.session.mistakes : [];
  const count = mistakes.length;
  el.redoIncorrectBtn.disabled = count === 0;
  el.redoIncorrectBtn.textContent = count > 0 ? `Redo Incorrect (${count})` : "Redo Incorrect";
}

function startRedoIncorrectSession() {
  const mistakes = state.session && Array.isArray(state.session.mistakes) ? state.session.mistakes : [];
  if (!mistakes.length) {
    flashFeedback("No incorrect answers to redo.", "incorrect", 900);
    return;
  }

  const questions = mistakes.map(cloneQuestionForRedo);
  const level = clampNumber(Number(state.level) || 1, 1, 3);
  let totalTimeSeconds = 0;
  for (const question of questions) {
    const avgSeconds = getAverageSecondsForOperationLevel(question.operation, level);
    const withBuffer = Math.max(3, Math.ceil(avgSeconds * 1.25));
    totalTimeSeconds += withBuffer;
  }
  totalTimeSeconds = clampNumber(totalTimeSeconds, 10, 3600);

  startSession({
    questions,
    timed: true,
    timeLimitSeconds: totalTimeSeconds,
    redoIncorrect: true,
  });
}

function getAverageSecondsForOperationLevel(operation, level) {
  const safeOperation = String(operation || "").trim();
  const safeLevel = clampNumber(Number(level) || 1, 1, 3);
  if (!safeOperation) return 6;

  let totalMs = 0;
  let count = 0;
  for (const session of state.stats.sessions) {
    if (Number(session.level) !== safeLevel) continue;
    const attempts = Array.isArray(session.attempts) ? session.attempts : [];
    for (const attempt of attempts) {
      if (String(attempt.operation || "") !== safeOperation) continue;
      const elapsedMs = Number(attempt.elapsedMs) || 0;
      if (elapsedMs <= 0) continue;
      totalMs += elapsedMs;
      count += 1;
    }
  }

  if (count <= 0) return 6;
  return totalMs / 1000 / count;
}

function computeSessionRoundPoints({ operation, level, accuracy, totalAnswered }) {
  const priorGamesAtType = countSessionsForOperationLevel(operation, level);
  const introWindow = priorGamesAtType < 10;

  if ((Number(totalAnswered) || 0) <= 0) {
    return {
      points: 0,
      min: introWindow ? 0 : -2,
      max: introWindow ? 5 : 3,
      introWindow,
    };
  }

  if (introWindow) {
    const rawIntroPoints = Math.round((Math.max(0, Number(accuracy) || 0) / 100) * 5);
    return {
      points: clampNumber(rawIntroPoints, 0, 5),
      min: 0,
      max: 5,
      introWindow: true,
    };
  }

  const rawStandardPoints = Math.round((Math.max(0, Number(accuracy) || 0) - 50) / 17);
  return {
    points: clampNumber(rawStandardPoints, -2, 3),
    min: -2,
    max: 3,
    introWindow: false,
  };
}

function countSessionsForOperationLevel(operation, level) {
  return state.stats.sessions.filter(
    (session) => session.operation === operation && Number(session.level) === Number(level),
  ).length;
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, Number(value) || 0));
}

function persistSessionSummary(summary) {
  state.stats.sessions.unshift(summary);
  state.stats.sessions = state.stats.sessions.slice(0, 300);
  ensureProgressState();

  const weightedEarned = Number(summary.weightedEarned) || 0;
  const weightedPenalty = Number(summary.weightedPenalty) || 0;
  const weightedNet = Number(summary.weightedPoints) || 0;
  state.stats.progress.totalEarned += weightedEarned;
  state.stats.progress.totalPenalty += weightedPenalty;
  state.stats.progress.totalNet += weightedNet;
  state.stats.progress.unlockPoints = Math.max(0, state.stats.progress.unlockPoints + weightedNet);
  state.stats.progress.walletPoints = Math.max(0, state.stats.progress.walletPoints + weightedNet);
  state.stats.progress.unlockLevel = Math.max(1, 1 + Math.floor(state.stats.progress.unlockPoints / UNLOCK_POINTS_PER_LEVEL));

  for (const attempt of summary.attempts) {
    const operation = attempt.operation;
    const table = Math.max(1, Math.min(12, Number(attempt.tableNumber) || 1));

    if (!state.stats.tableStats[operation]) state.stats.tableStats[operation] = {};
    if (!state.stats.tableStats[operation][table]) {
      state.stats.tableStats[operation][table] = { attempts: 0, correct: 0, incorrect: 0 };
    }

    const row = state.stats.tableStats[operation][table];
    row.attempts += 1;
    if (attempt.isCorrect) row.correct += 1;
    else row.incorrect += 1;

    const missKey = `${operation}:${attempt.prompt}=${attempt.correctAnswer}`;
    if (!state.stats.misses[missKey]) {
      state.stats.misses[missKey] = {
        operation,
        prompt: attempt.prompt,
        answer: attempt.correctAnswer,
        count: 0,
        recovered: 0,
        lastMissAt: summary.ts,
      };
    }

    if (attempt.isCorrect) {
      if (state.stats.misses[missKey].count > 0) state.stats.misses[missKey].recovered += 1;
    } else {
      state.stats.misses[missKey].count += 1;
      state.stats.misses[missKey].lastMissAt = summary.ts;
    }
  }

  maybeAutoClearMistakes();
  saveStats();

  const uid = getCurrentUserId();
  if (uid !== GUEST_USER_ID) {
    saveStatsToFirestore(uid, state.stats).catch(() => {});
  }
}

function maybeAutoClearMistakes() {
  if (state.settings.clearMistakeLog !== "auto") return;
  for (const entry of Object.values(state.stats.misses || {})) {
    const count = Number(entry.count) || 0;
    if (count <= 0) continue;
    const recovered = Number(entry.recovered) || 0;
    if (recovered >= count) {
      entry.count = 0;
    }
  }
}

function ensureProgressState() {
  state.stats.progress = normalizeProgressState(state.stats.progress);
}



function renderInsights() {
  const opTitle = OPERATION_LABELS[state.currentOperation] || "Addition";
  el.scoreboardOperationTitle.textContent = opTitle;
  el.progressOperationTitle.textContent = opTitle;
  el.missesOperationTitle.textContent = `${opTitle} Problems`;

  renderInsightsTabs();
  renderScoreboard();
  renderTrends();
  renderProgress();
  renderMisses();
  renderHistory();
}

function renderInsightsTabs() {
  for (const button of el.insightsTabs.querySelectorAll("button[data-insight-tab]")) {
    const isSelected = button.dataset.insightTab === state.insightsTab;
    button.classList.toggle("selected", isSelected);
  }

  const panelMap = {
    scoreboard: el.panelScoreboard,
    trends: el.panelTrends,
    progress: el.panelProgress,
    misses: el.panelMisses,
    history: el.panelHistory,
  };

  for (const tab of INSIGHT_TABS) {
    panelMap[tab].classList.toggle("active", state.insightsTab === tab);
  }
}

function renderScoreboard() {
  const sessions = getOperationSessions();
  const rows = [
    { label: "Custom (Tables)", predicate: () => true },
    { label: "★ (Easy)", predicate: (session) => session.level === 1 },
    { label: "★★ (Medium)", predicate: (session) => session.level === 2 },
    { label: "★★★ (Hard)", predicate: (session) => session.level === 3 },
  ];

  el.scoreboardRows.innerHTML = "";
  for (const row of rows) {
    const highScore = getHighScore(sessions, row.predicate);
    const line = document.createElement("div");
    line.className = "score-row";
    line.innerHTML = `
      <div class="label">${row.label}</div>
      <div class="value">${highScore}</div>
      <div class="value">0</div>
    `;
    el.scoreboardRows.appendChild(line);
  }

  renderScoreboardDifficulty();
}

function renderScoreboardDifficulty() {
  const entries = Object.values(state.stats.misses)
    .filter((entry) => entry.operation === state.currentOperation && entry.count > 0)
    .sort((a, b) => b.count - a.count || b.lastMissAt.localeCompare(a.lastMissAt))
    .slice(0, 5);

  el.scoreboardDifficultyList.innerHTML = "";
  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "difficulty-row";
    empty.textContent = "No repeated misses yet for this operation.";
    el.scoreboardDifficultyList.appendChild(empty);
    return;
  }

  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "difficulty-row";
    row.textContent = `${entry.prompt} = ${entry.answer}  (missed ${entry.count}x)`;
    el.scoreboardDifficultyList.appendChild(row);
  }
}

function renderTrends() {
  const attempts = getTrendAttempts();
  const sessions = getTrendSessions();
  const overall = computeTrendMetrics(attempts);

  el.trendLast10.textContent = formatLastTenRecord(overall.lastTen);
  el.trendOverallPercentile.textContent = `${overall.percentileCorrect}%`;
  el.trendAvgTime.textContent = overall.total > 0 ? `${overall.avgSeconds.toFixed(1)}s` : "--";
  el.trendTotalAttempts.textContent = String(overall.total);

  renderTrendBreakdown(
    el.trendBreakdownOperation,
    attempts,
    buildOperationLevelTrendGroups(),
    sessions,
  );

  renderTrendBreakdown(
    el.trendBreakdownMode,
    attempts,
    [
      {
        label: "Timed",
        predicate: (attempt) => attempt.timed,
        sessionPredicate: (session) => Boolean(session.timed),
      },
      {
        label: "Quantity",
        predicate: (attempt) => !attempt.timed,
        sessionPredicate: (session) => !Boolean(session.timed),
      },
    ],
    sessions,
  );

  renderTrendBreakdown(
    el.trendBreakdownDelivery,
    attempts,
    [
      {
        label: "Visual",
        predicate: (attempt) => attempt.delivery === "visual",
        sessionPredicate: (session) => session.delivery === "visual",
      },
      {
        label: "Audio",
        predicate: (attempt) => attempt.delivery === "audio",
        sessionPredicate: (session) => session.delivery === "audio",
      },
    ],
    sessions,
  );
}

function buildOperationLevelTrendGroups() {
  const operations = [
    "add",
    "sub",
    "mul",
    "div",
    "fracAdd",
    "fracSub",
    "fracAddLike",
    "fracAddFractionsAndMixed",
    "fracAddMixedNumbers",
    "fracAddCompleteWholeImproper",
    "fracAddCompleteWholeMixed",
    "fracSubLike",
    "fracSubFromWholeNumbers",
    "fracSubFromMixedNumbers",
    "fracSubMixedFromWholeNumbers",
    "fracSubMixedNumbers",
    "fracSubMixedMissingNumber",
    "fracMul",
    "fracDiv",
    "fracEq",
    "fracEqTwo",
    "fracEqThree",
    "fracSimp",
    "fracSimpProper",
    "fracSimpProperImproper",
    "fracConv",
    "fracConvMixedToFractions",
    "fracConvMixedToFractionsHarder",
    "fracConvFractionsToMixed",
    "fracConvFractionsToMixedHarder",
    "fracOneMinus",
    "numAdd10",
    "numDouble",
    "numDoublePlus1",
    "numSplit",
    "numFindTens",
    "numSkip10From10",
    "numSkip10From100",
    "numSkip20",
    "numSkip25",
    "numSkip50",
    "numSkip100",
    "numBack2",
    "numBack5",
    "numBack10",
    "numExpandToStandard3",
    "numExpandToStandard4",
    "numExpandToStandard5",
    "numExpandToStandard6",
    "numExpandMissingToStandard3",
    "numExpandMissingToStandard4",
    "numExpandMissingToStandard5",
    "numExpandMissingToStandard6",
    "numExpanded",
    "numExpandedNumeric",
    "numExpandedWords",
    "numExpandedMultiply",
    "placeValueStandard",
    "missingAddend",
    "missingMinuend",
    "missingSubtrahend",
    "timesAsMissingFactorBlank",
    "timesAsMissingProductWhat",
    "timesAsMissingProductBlank",
    "timesAsMissingFactorWhat",
    "timesAsSolveMissingFactorBlank",
    "timesAsSolveMissingProductWhat",
    "timesAsSolveMissingProductBlank",
    "timesAsSolveMissingFactorWhat",
    "areaModelCreateRectangle",
    "areaModelFillValues",
    "areaModelSectionAreas",
    "areaModelTotalArea",
    "areaModelOperationsAddNoCarry",
    "areaModelOperationsAddUnder100",
    "areaModelOperationsAdd2Digit",
    "areaModelOperationsAdd3AddendsMixed",
    "areaModelOperationsAddWholeTens",
    "areaModelOperationsAddMultipleWholeTens",
    "areaModelOperationsAddWholeHundreds",
    "areaModelOperationsAddMultipleWholeHundreds",
    "areaModelOperationsAddWholeNumbers3Addends",
    "areaModelOperationsSubWithin100",
    "areaModelOperationsSubFromWholeHundreds2Digit",
    "areaModelOperationsSubWholeTens",
    "areaModelOperationsSubWholeTensHarder",
    "areaModelOperationsSubWholeHundreds",
    "areaModelOperationsSubWholeHundredsHarder",
    "areaModelOperationsSubFrom1000",
    "areaModelOperationsSubFromWholeThousands",
    "areaModelOperationsMissingMinuend2Digit",
    "areaModelOperationsMissingMinuendWholeTens",
    "areaModelOperationsMissingMinuendGeneral",
    "areaModelOperationsMultiplication",
    "areaModelOperationsMulTables2to10",
    "areaModelOperationsMulTables2to12",
    "areaModelOperationsMulTables2to10MissingFactor",
    "areaModelOperationsMulTables2to12MissingFactor",
    "areaModelOperationsMulCommutativeProperty",
    "areaModelOperationsMulAssociativeProperty",
    "areaModelOperationsMulDistributiveProperty",
    "areaModelOperationsMul1DigitByWholeTens",
    "areaModelOperationsMul1DigitByWholeHundreds",
    "areaModelOperationsMul1DigitByWholeTensOrHundreds",
    "areaModelOperationsMulWholeTensByWholeTens",
    "areaModelOperationsMulByWholeTensMissingFactor",
    "areaModelOperationsMulWholeTensHundredsThousands",
    "areaModelOperationsMulInParts1x2Digits",
    "areaModelOperationsMulInParts1x3Digits",
    "areaModelOperationsMulInPartsNear100",
    "areaModelOperationsDivFacts1to10",
    "areaModelOperationsDivFacts1to12",
    "areaModelOperationsDivFactsMissingDividendOrDivisor",
    "areaModelOperationsDivBy10Or100",
    "areaModelOperationsDivByWholeTensOrHundreds",
    "areaModelOperationsDivWholeTensOrHundredsBy1Digit",
    "areaModelOperationsDivSingleDigitNoRemainder",
    "areaModelOperationsDivWithRemainder1to100",
    "areaModelOperationsDivWithRemainderDivisorWholeTen",
    "areaModelOperationsDivWithRemainderDivisorWholeHundred",
    "areaModelOperationsDivision",
    "trailingMissingQuotient",
    "trailingMissingProduct",
    "trailingMissingDivisor",
    "trailingMissingFactor",
    "trailingMissingDividend",
    "factorFind4to50",
    "factorFind4to100",
    "factorPrimeTrees",
    "factorPrimeFactors",
    "factorDivisibilityRules",
    "factorMultiplesWholeNumbers",
  ];
  const levels = [
    { value: 1, label: "Easy" },
    { value: 2, label: "Medium" },
    { value: 3, label: "Hard" },
  ];
  const groups = [];

  for (const operation of operations) {
    for (const level of levels) {
      groups.push({
        label: `${level.label} ${OPERATION_LABELS[operation] || "Operation"}`,
        predicate: (attempt) => attempt.operation === operation && Number(attempt.level) === level.value,
        sessionPredicate: (session) => session.operation === operation && Number(session.level) === level.value,
      });
    }
  }

  return groups;
}

function getTrendAttempts() {
  const attempts = [];

  for (const session of state.stats.sessions) {
    const sessionAttempts = Array.isArray(session.attempts) ? session.attempts : [];
    const sessionDelivery = normalizeDeliveryMode(session.deliveryMode || session.delivery);

    for (const attempt of sessionAttempts) {
      attempts.push({
        isCorrect: Boolean(attempt.isCorrect),
        elapsedMs: Number(attempt.elapsedMs) || 0,
        operation: attempt.operation || session.operation || "add",
        level: Number(session.level) || 1,
        timed: Boolean(session.timed),
        delivery: sessionDelivery,
        at: attempt.at || session.ts || "",
      });
    }
  }

  attempts.sort((a, b) => parseTimestamp(a.at) - parseTimestamp(b.at));
  return attempts;
}

function getTrendSessions() {
  const sessions = [...state.stats.sessions]
    .map((session) => ({
      ts: session.ts || "",
      operation: String(session.operation || "add"),
      level: clampNumber(Number(session.level) || 1, 1, 3),
      accuracy: clampNumber(Number(session.accuracy) || 0, 0, 100),
      timed: Boolean(session.timed),
      durationSeconds: Number(session.durationSeconds) || 0,
      configuredTimeSeconds: Number(session.configuredTimeSeconds) || 0,
      configuredQuestions: Number(session.configuredQuestions) || 0,
      totalAnswered: Number(session.totalAnswered) || 0,
      delivery: normalizeDeliveryMode(session.deliveryMode || session.delivery),
    }))
    .sort((a, b) => parseTimestamp(a.ts) - parseTimestamp(b.ts));
  return sessions;
}

function isStandardRoundSession(session) {
  if (!session || typeof session !== "object") return false;
  if (session.timed) {
    const configured = Number(session.configuredTimeSeconds) || 0;
    if (configured > 0) return configured === 120;
    const duration = Number(session.durationSeconds) || 0;
    return duration <= 120;
  }

  const configuredQuestions = Number(session.configuredQuestions) || 0;
  if (configuredQuestions > 0) return configuredQuestions === 30;
  return Number(session.totalAnswered) === 30;
}

function computeLastTenRoundRecord(sessions, predicate = () => true) {
  const filtered = sessions.filter((session) => predicate(session) && isStandardRoundSession(session));
  const lastTen = filtered.slice(-10);
  if (!lastTen.length) return "--";
  const wins = lastTen.filter((session) => Number(session.accuracy) >= 80).length;
  const losses = lastTen.length - wins;
  const form = lastTen.map((session) => (Number(session.accuracy) >= 80 ? "W" : "L")).join(" ");
  return `${wins}-${losses} (${form})`;
}

function computeTrendMetrics(attempts) {
  const total = attempts.length;
  if (total === 0) {
    return { total: 0, percentileCorrect: 0, avgSeconds: 0, lastTen: [] };
  }

  let correct = 0;
  let elapsedTotal = 0;
  for (const attempt of attempts) {
    if (attempt.isCorrect) correct += 1;
    elapsedTotal += Math.max(0, attempt.elapsedMs);
  }

  const percentileCorrect = Math.round((correct / total) * 100);
  const avgSeconds = elapsedTotal / 1000 / total;
  const lastTen = attempts.slice(-10);
  return { total, percentileCorrect, avgSeconds, lastTen };
}

function renderTrendBreakdown(container, attempts, groups, sessions = []) {
  if (!container) return;
  container.innerHTML = "";

  const head = document.createElement("div");
  head.className = "trend-breakdown-row head";
  head.innerHTML = `
    <div class="name">Split</div>
    <div class="value">% Correct</div>
    <div class="value">Avg Sec</div>
    <div class="value">Attempts</div>
    <div class="value">Last 10 Games</div>
  `;
  container.appendChild(head);

  for (const group of groups) {
    const subset = attempts.filter(group.predicate);
    const metrics = computeTrendMetrics(subset);
    const roundRecord = computeLastTenRoundRecord(
      sessions,
      typeof group.sessionPredicate === "function" ? group.sessionPredicate : () => false,
    );

    const row = document.createElement("div");
    row.className = "trend-breakdown-row";
    row.innerHTML = `
      <div class="name">${group.label}</div>
      <div class="value">${metrics.total > 0 ? `${metrics.percentileCorrect}%` : "--"}</div>
      <div class="value">${metrics.total > 0 ? `${metrics.avgSeconds.toFixed(1)}s` : "--"}</div>
      <div class="value">${metrics.total}</div>
      <div class="value">${roundRecord}</div>
    `;
    container.appendChild(row);
  }
}

function formatLastTenRecord(lastTen) {
  if (!Array.isArray(lastTen) || lastTen.length === 0) return "--";
  const wins = lastTen.filter((attempt) => attempt.isCorrect).length;
  const losses = lastTen.length - wins;
  const form = lastTen.map((attempt) => (attempt.isCorrect ? "W" : "L")).join(" ");
  return `${wins}-${losses} (${form})`;
}

function normalizeDeliveryMode(value) {
  return String(value || "visual").toLowerCase() === "audio" ? "audio" : "visual";
}

function formatQuestionForSpeech(question) {
  const text = String((question && question.text) || "").trim();
  if (!text) return "";
  return text
    .replace(/↔/g, " switch with ")
    .replace(/÷/g, " divided by ")
    .replace(/x/g, " times ")
    .replace(/\//g, " over ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSelectedSpeechProfile() {
  const profileKey = String(state.settings.speakingVoice || "jane").toLowerCase();
  return SPEECH_VOICE_PROFILES[profileKey] || SPEECH_VOICE_PROFILES.jane;
}

function getPreferredSpeechVoice(profile = getSelectedSpeechProfile()) {
  if (!window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!Array.isArray(voices) || !voices.length) return null;

  const byNameAndLocale = findVoiceByHints(voices, profile.localeHints, profile.preferredNameHints);
  if (byNameAndLocale) return byNameAndLocale;

  const byGenderAndLocale = findVoiceByGenderAndLocale(voices, profile.gender, profile.localeHints);
  if (byGenderAndLocale) return byGenderAndLocale;

  const byGenderOnly = findVoiceByGenderAndLocale(voices, profile.gender, []);
  if (byGenderOnly) return byGenderOnly;

  const byLocaleOnly = findVoiceByHints(voices, profile.localeHints, []);
  if (byLocaleOnly) return byLocaleOnly;

  const englishFallback = voices.find((voice) => String((voice && voice.lang) || "").toLowerCase().startsWith("en"));
  return englishFallback || voices[0] || null;
}

function findVoiceByHints(voices, localeHints = [], nameHints = []) {
  const locales = Array.isArray(localeHints)
    ? localeHints.map((hint) => String(hint || "").toLowerCase()).filter(Boolean)
    : [];
  const names = Array.isArray(nameHints)
    ? nameHints.map((hint) => String(hint || "").toLowerCase()).filter(Boolean)
    : [];

  for (const voice of voices) {
    const lang = String((voice && voice.lang) || "").toLowerCase();
    const name = String((voice && voice.name) || "").toLowerCase();
    const localeMatch = locales.length === 0 || locales.some((hint) => lang.includes(hint));
    const nameMatch = names.length === 0 || names.some((hint) => name.includes(hint));
    if (localeMatch && nameMatch) return voice;
  }
  return null;
}

function inferVoiceGender(voice) {
  const source = String((voice && voice.name) || "").toLowerCase();
  const maleMatch = /\b(male|david|guy|daniel|tom|arthur|george|fred|rocko|matthew|ryan|jason|joey)\b/.test(source);
  if (maleMatch) return "male";
  const femaleMatch = /\b(female|jane|samantha|allison|zira|serena|hazel|fiona|moira|karen|ava|aria)\b/.test(source);
  if (femaleMatch) return "female";
  return "unknown";
}

function findVoiceByGenderAndLocale(voices, wantedGender = "unknown", localeHints = []) {
  const gender = String(wantedGender || "unknown").toLowerCase();
  if (!["male", "female"].includes(gender)) return null;
  const locales = Array.isArray(localeHints)
    ? localeHints.map((hint) => String(hint || "").toLowerCase()).filter(Boolean)
    : [];

  for (const voice of voices) {
    const lang = String((voice && voice.lang) || "").toLowerCase();
    const localeMatch = locales.length === 0 || locales.some((hint) => lang.includes(hint));
    if (!localeMatch) continue;
    if (inferVoiceGender(voice) === gender) return voice;
  }
  return null;
}

function primeSpeechVoices() {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.getVoices();
  if (speechVoicesListenerAttached || typeof window.speechSynthesis.addEventListener !== "function") return;
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
  speechVoicesListenerAttached = true;
}

function stopSpeech() {
  if (!window.speechSynthesis) return;
  speechUtteranceId += 1;
  window.speechSynthesis.cancel();
}

function speakQuestion(question) {
  if (!window.speechSynthesis) return;
  const message = formatQuestionForSpeech(question);
  if (!message) return;
  const profile = getSelectedSpeechProfile();
  const utterance = new SpeechSynthesisUtterance(message);
  const voice = getPreferredSpeechVoice(profile);
  if (voice) utterance.voice = voice;
  if (!voice && Array.isArray(profile.localeHints) && profile.localeHints.length > 0) {
    const localeHint = String(profile.localeHints[0] || "en-us").toLowerCase();
    utterance.lang = localeHint === "en-gb" ? "en-GB" : "en-US";
  }
  utterance.pitch = clampNumber(Number(profile.pitch) || 1, 0.5, 2);
  utterance.rate = clampNumber(Number(profile.rate) || 1, 0.5, 1.5);
  const utteranceToken = speechUtteranceId + 1;
  speechUtteranceId = utteranceToken;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function parseTimestamp(value) {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function renderProgress() {
  const symbol = getOperationSymbol(state.currentOperation);
  const tableStats = state.stats.tableStats[state.currentOperation] || {};
  el.progressGrid.innerHTML = "";

  for (let i = 1; i <= 12; i += 1) {
    const table = tableStats[i] || { attempts: 0, correct: 0, incorrect: 0 };
    const attempts = table.attempts;
    const accuracy = attempts > 0 ? table.correct / attempts : 0;
    const tileStatus = getProgressStatus(attempts, accuracy);
    const left = Math.max(0, 8 - attempts);
    const detail =
      attempts > 0
        ? `${i}${symbol}: ${Math.round(accuracy * 100)}% accuracy in ${attempts} tries`
        : `${i}${symbol}: No attempts yet`;

    const tile = document.createElement("button");
    tile.className = `progress-tile ${tileStatus}`;
    tile.dataset.detail = detail;
    tile.innerHTML = `${i} ${symbol} ... <small>${left > 0 ? `(${left} left)` : `${Math.round(accuracy * 100)}%`}</small>`;
    el.progressGrid.appendChild(tile);
  }
}

function renderMisses() {
  const entries = Object.values(state.stats.misses)
    .filter((entry) => entry.operation === state.currentOperation && entry.count > 0)
    .sort((a, b) => b.count - a.count || b.lastMissAt.localeCompare(a.lastMissAt));

  el.missesList.innerHTML = "";
  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "miss-row";
    empty.innerHTML = `
      <div class="miss-count">0x</div>
      <div class="miss-expression">No misses yet. Nice work.</div>
      <div class="mastery-dots">
        <span class="mastery-dot"></span>
        <span class="mastery-dot"></span>
        <span class="mastery-dot"></span>
      </div>
    `;
    el.missesList.appendChild(empty);
    return;
  }

  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "miss-row";
    row.innerHTML = `
      <div class="miss-count">${entry.count}x</div>
      <div class="miss-expression">${entry.prompt} = ${entry.answer}</div>
      <div class="mastery-dots">${renderMasteryDots(entry.recovered)}</div>
    `;
    el.missesList.appendChild(row);
  }
}

function renderHistory() {
  const operationFilter = state.historyFilterOperation || "all";
  const difficultyFilter = state.historyFilterDifficulty || "all";

  el.historyOperationFilter.value = operationFilter;
  el.historyDifficultyFilter.value = difficultyFilter;

  const sessions = [...state.stats.sessions]
    .sort((a, b) => parseTimestamp(b.ts) - parseTimestamp(a.ts))
    .filter((session) => {
      const operationMatch = operationFilter === "all" || session.operation === operationFilter;
      const difficultyMatch = difficultyFilter === "all" || Number(session.level) === Number(difficultyFilter);
      return operationMatch && difficultyMatch;
    });

  el.historyList.innerHTML = "";

  if (sessions.length === 0) {
    const operationLabel = operationFilter === "all" ? "all operations" : OPERATION_LABELS[operationFilter] || "selected operation";
    const difficultyLabel =
      difficultyFilter === "all"
        ? "all levels"
        : levelLabel(Number(difficultyFilter));
    const empty = document.createElement("div");
    empty.className = "history-row";
    empty.innerHTML = `
      <div class="history-left">
        <div class="history-op">No matching sessions</div>
        <div class="history-mode">No history found for ${operationLabel} at ${difficultyLabel}.</div>
      </div>
      <div class="history-right">
        <div class="history-score">Score: 0</div>
      </div>
    `;
    el.historyList.appendChild(empty);
    return;
  }

  for (const session of sessions) {
    const row = document.createElement("div");
    row.className = "history-row";
    row.innerHTML = `
      <div class="history-left">
        <div class="history-op">${OPERATION_LABELS[session.operation] || "Mixed Ops"}</div>
        <div class="history-mode">${levelLabel(session.level)} - ${session.mode}</div>
        <div class="history-date">${formatHistoryDate(session.ts)}</div>
      </div>
      <div class="history-right">
        <div class="history-score">Score: ${session.score}</div>
        <div class="history-accuracy">${session.accuracy}% (${session.correct} of ${session.totalAnswered})</div>
        <div class="history-speed">${session.secondsPerProblem}s per problem</div>
      </div>
    `;
    el.historyList.appendChild(row);
  }
}

function renderJourney() {
  const sessions = [...state.stats.sessions];
  const todayKey = toLocalDayKey(new Date());
  const dailyGoal = getDailyGoal();
  const dailySessionCounts = buildDailySessionCounts(sessions);
  const streakSkipDays = getStreakSkipDays();
  const completedDayKeys = getCompletedDayKeys(dailySessionCounts, dailyGoal, streakSkipDays);

  const todayCompleted = Number(dailySessionCounts[todayKey]) || 0;
  el.journeyGoalStatus.textContent = "Practice Tests";
  el.journeyRing.style.background = "transparent";

  const streak = getStreakStats(completedDayKeys, todayKey, true);
  el.journeyDayCount.textContent = `Day ${Math.max(1, completedDayKeys.length)}`;
  el.journeyStreak.textContent = `${streak.current} ${streak.current === 1 ? "day" : "days"}`;
  el.journeyRecord.textContent = `${streak.best} ${streak.best === 1 ? "day" : "days"}`;

  renderJourneyShop(todayCompleted, dailyGoal, todayKey, streakSkipDays);
  renderJourneyPracticeList(todayCompleted, dailyGoal);
  renderWeekStrip(completedDayKeys, todayKey, dailySessionCounts, dailyGoal, streakSkipDays);
}

function renderJourneyShop(todayCompleted, dailyGoal, todayKey, streakSkipDays = {}) {
  const wallet = getWalletPoints();
  const savers = getStreakSaverCount();
  const saverActiveToday = Boolean(streakSkipDays[todayKey]) && todayCompleted < dailyGoal;
  const isTutor = getCurrentAccountRole() === "tutor";

  el.journeyWalletPoints.textContent = `${wallet} pts`;
  el.journeySaversCount.textContent = String(savers);
  el.journeyBuySaver.textContent = `Buy Streak Saver (${STREAK_SAVER_COST} pts)`;
  el.journeyUseSaver.textContent = saverActiveToday ? "Saver Used Today" : "Use Saver For Today";
  el.journeyBuySaver.disabled = isTutor || wallet < STREAK_SAVER_COST;
  el.journeyUseSaver.disabled = isTutor || saverActiveToday || savers <= 0 || todayCompleted >= dailyGoal;
  if (!el.journeySaverStatus.textContent.trim()) {
    el.journeySaverStatus.textContent = isTutor
      ? "Tutor accounts do not use streak savers."
      : "Buy a Streak Saver and use it on a missed day to protect your streak.";
  }
}

function renderJourneyPracticeList(todayCompleted, dailyGoal) {
  if (!el.journeyPracticeList) return;
  el.journeyPracticeList.innerHTML = "";

  for (let i = 1; i <= dailyGoal; i += 1) {
    const row = document.createElement("div");
    const done = i <= todayCompleted;
    row.className = `practice-test-row ${done ? "done" : ""}`;
    row.innerHTML = `
      <span class="practice-test-label">Practice Test ${i}</span>
      <span class="practice-test-box" aria-hidden="true">${done ? "✓" : ""}</span>
    `;
    el.journeyPracticeList.appendChild(row);
  }

  if (todayCompleted > dailyGoal) {
    const extra = document.createElement("div");
    extra.className = "practice-test-extra";
    extra.textContent = `+${todayCompleted - dailyGoal} extra completed`;
    el.journeyPracticeList.appendChild(extra);
  }
}

function renderWeekStrip(dayKeys, todayKey, dailySessionCounts = {}, dailyGoal = DAILY_SESSION_GOAL, streakSkipDays = {}) {
  const doneSet = new Set(dayKeys);
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(today.getDate() - today.getDay());

  const labels = ["S", "M", "T", "W", "T", "F", "S"];
  el.journeyWeekStrip.innerHTML = "";

  for (let i = 0; i < 7; i += 1) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    const dayKey = toLocalDayKey(date);
    const completed = doneSet.has(dayKey);
    const saverCovered = Boolean(streakSkipDays[dayKey]) && (Number(dailySessionCounts[dayKey]) || 0) < dailyGoal;
    const count = Number(dailySessionCounts[dayKey]) || 0;
    const partial = !completed && count > 0;

    const day = document.createElement("div");
    day.className = `day-pill ${completed ? "done" : ""} ${partial ? "partial" : ""} ${saverCovered ? "saver" : ""} ${dayKey === todayKey ? "today" : ""}`.trim();
    day.textContent = labels[i];
    day.title = `${dayKey}: ${count}/${dailyGoal} games${saverCovered ? " (Streak Saver)" : ""}`;
    el.journeyWeekStrip.appendChild(day);
  }
}

function renderDailyRequirementStrip(
  container,
  dailySessionCounts = {},
  dailyGoal = DAILY_SESSION_GOAL,
  days = 14,
  streakSkipDays = {},
) {
  if (!container) return;
  container.innerHTML = "";

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const labels = ["S", "M", "T", "W", "T", "F", "S"];
  const todayKey = toLocalDayKey(today);

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const dayKey = toLocalDayKey(date);
    const count = Number(dailySessionCounts[dayKey]) || 0;
    const saverCovered = Boolean(streakSkipDays[dayKey]) && count < dailyGoal;
    const done = count >= dailyGoal || saverCovered;
    const partial = !done && count > 0;

    const pill = document.createElement("div");
    pill.className = `day-pill ${done ? "done" : ""} ${partial ? "partial" : ""} ${saverCovered ? "saver" : ""} ${dayKey === todayKey ? "today" : ""}`.trim();
    pill.textContent = labels[date.getDay()];
    pill.title = `${dayKey}: ${count}/${dailyGoal} games${saverCovered ? " (Streak Saver)" : ""}`;
    container.appendChild(pill);
  }
}

function buildCompletedDaySummary(dailySessionCounts = {}, dailyGoal = DAILY_SESSION_GOAL, days = 14, streakSkipDays = {}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const completedLabels = [];

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const dayKey = toLocalDayKey(date);
    const count = Number(dailySessionCounts[dayKey]) || 0;
    const saverCovered = Boolean(streakSkipDays[dayKey]) && count < dailyGoal;
    if (count < dailyGoal && !saverCovered) continue;
    completedLabels.push(
      `${date.toLocaleDateString(undefined, { weekday: "short", month: "numeric", day: "numeric" })}${saverCovered ? " (Saver)" : ""}`,
    );
  }

  if (!completedLabels.length) return `No days completed in the last ${days} days.`;
  const maxShown = 8;
  const shown = completedLabels.slice(-maxShown);
  const hiddenCount = Math.max(0, completedLabels.length - shown.length);
  const suffix = hiddenCount > 0 ? ` (+${hiddenCount} earlier)` : "";
  return `Completed (${completedLabels.length}/${days}): ${shown.join(" • ")}${suffix}`;
}

function buildDailySessionCounts(sessions) {
  const counts = {};
  for (const session of sessions) {
    const dayKey = toLocalDayKey(session.ts);
    if (!dayKey) continue;
    counts[dayKey] = (Number(counts[dayKey]) || 0) + 1;
  }
  return counts;
}

function getCompletedDayKeys(dailySessionCounts, dailyGoal, streakSkipDays = {}) {
  const completed = {};
  for (const [dayKey, count] of Object.entries(dailySessionCounts || {})) {
    if ((Number(count) || 0) >= dailyGoal) completed[dayKey] = true;
  }
  for (const [dayKey, value] of Object.entries(streakSkipDays || {})) {
    if (value) completed[dayKey] = true;
  }
  return Object.keys(completed).sort();
}

function getOperationSessions() {
  if (state.currentOperation === "mixed") return [...state.stats.sessions];
  return state.stats.sessions.filter((session) => session.operation === state.currentOperation);
}

function getHighScore(sessions, predicate) {
  let top = 0;
  for (const session of sessions) {
    if (!predicate(session)) continue;
    top = Math.max(top, session.score || 0);
  }
  return top;
}

function getProgressStatus(attempts, accuracy) {
  if (attempts < 8) return "pending";
  if (accuracy >= 0.9) return "fast-accurate";
  if (accuracy >= 0.75) return "accurate-work";
  if (accuracy >= 0.6) return "fast-work";
  return "keep-practicing";
}

function levelLabel(level) {
  if (level === 1) return "Easy";
  if (level === 2) return "Medium";
  if (level === 3) return "Hard";
  return "Custom";
}

function renderMasteryDots(recovered) {
  const filled = Math.max(0, Math.min(3, recovered));
  let dots = "";
  for (let i = 0; i < 3; i += 1) {
    dots += `<span class="mastery-dot ${i < filled ? "filled" : ""}"></span>`;
  }
  return dots;
}

function getStreakStats(dayKeys, todayKey, allowOneMiss = false) {
  if (dayKeys.length === 0) return { current: 0, best: 0 };
  let best = 1;
  let running = 1;
  const maxGap = allowOneMiss ? 2 : 1;

  for (let i = 1; i < dayKeys.length; i += 1) {
    if (daysBetween(dayKeys[i - 1], dayKeys[i]) <= maxGap) {
      running += 1;
    } else {
      running = 1;
    }
    best = Math.max(best, running);
  }

  let current = 1;
  for (let i = dayKeys.length - 1; i > 0; i -= 1) {
    if (daysBetween(dayKeys[i - 1], dayKeys[i]) <= maxGap) current += 1;
    else break;
  }

  const latest = dayKeys[dayKeys.length - 1];
  if (daysBetween(latest, todayKey) > maxGap) current = 0;
  return { current, best };
}

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function formatShortDate(ts) {
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return "--";
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function formatHistoryDate(ts) {
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return "--";
  return date.toLocaleString(undefined, {
    month: "numeric",
    day: "numeric",
    year: "2-digit",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatSignedPoints(value) {
  const points = Number(value) || 0;
  if (points > 0) return `+${points}`;
  return String(points);
}

function toLocalDayKey(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function daysBetween(fromDayKey, toDayKey) {
  const [fromY, fromM, fromD] = fromDayKey.split("-").map(Number);
  const [toY, toM, toD] = toDayKey.split("-").map(Number);
  const from = Date.UTC(fromY, fromM - 1, fromD);
  const to = Date.UTC(toY, toM - 1, toD);
  return Math.round((to - from) / 86400000);
}

function isFractionOperation(operation) {
  return FRACTION_OPERATION_KEYS.includes(String(operation || ""));
}

function isNumberOperation(operation) {
  return NUMBER_OPERATION_KEYS.includes(String(operation || ""));
}

function isTrailingZeroOperation(operation) {
  return TRAILING_ZERO_OPERATION_KEYS.includes(String(operation || ""));
}

function isFactorOperation(operation) {
  return FACTOR_OPERATION_KEYS.includes(String(operation || ""));
}

function isPlaceValueOperation(operation) {
  return PLACE_VALUE_OPERATION_KEYS.includes(String(operation || ""));
}

function isMissingPartsOperation(operation) {
  return MISSING_PARTS_OPERATION_KEYS.includes(String(operation || ""));
}

function isTimesAsOperation(operation) {
  return TIMES_AS_OPERATION_KEYS.includes(String(operation || ""));
}

function isTimesAsEquationOperation(operation) {
  return TIMES_AS_EQUATION_OPERATION_KEYS.includes(String(operation || ""));
}

function isAreaModelOperation(operation) {
  return AREA_MODEL_OPERATION_KEYS.includes(String(operation || ""));
}

function isOperationsOperation(operation) {
  return OPERATIONS_OPERATION_KEYS.includes(String(operation || ""));
}

function isAreaModelCreateOperation(operation) {
  return AREA_MODEL_CREATE_OPERATION_KEYS.includes(String(operation || ""));
}

function isAreaModelFillOperation(operation) {
  return AREA_MODEL_FILL_OPERATION_KEYS.includes(String(operation || ""));
}

function isAreaModelSectionOperation(operation) {
  return AREA_MODEL_SECTION_OPERATION_KEYS.includes(String(operation || ""));
}

function isAreaModelTotalOperation(operation) {
  return AREA_MODEL_TOTAL_OPERATION_KEYS.includes(String(operation || ""));
}

function defaultFractionCustomize() {
  return {
    enabled: false,
    denominatorMode: "any",
    forms: {
      proper: true,
      improper: true,
      mixed: false,
    },
  };
}

function normalizeFractionForms(rawForms) {
  const source = rawForms && typeof rawForms === "object" ? rawForms : {};
  const forms = {
    proper: Boolean(source.proper),
    improper: Boolean(source.improper),
    mixed: Boolean(source.mixed),
  };
  if (!forms.proper && !forms.improper && !forms.mixed) forms.proper = true;
  return forms;
}

function normalizeFractionCustomizeSettings(settings) {
  const source = settings && typeof settings === "object" ? settings : defaultFractionCustomize();
  const denominatorMode = FRACTION_DENOMINATOR_MODES.includes(String(source.denominatorMode || ""))
    ? String(source.denominatorMode)
    : "any";
  return {
    enabled: Boolean(source.enabled),
    denominatorMode,
    forms: normalizeFractionForms(source.forms),
  };
}

function getActiveFractionCustomizeSettings(options = {}) {
  const normalized = normalizeFractionCustomizeSettings(state.fractionCustomize);
  if (options.ignoreCustomize || !normalized.enabled) {
    return {
      enabled: false,
      denominatorMode: "any",
      forms: { proper: true, improper: true, mixed: true },
    };
  }
  return normalized;
}

function formatFractionCustomizeSummary(settings) {
  const normalized = normalizeFractionCustomizeSettings(settings);
  const denominatorLabel = normalized.denominatorMode === "common"
    ? "Common Denominators"
    : normalized.denominatorMode === "uncommon"
      ? "Uncommon Denominators"
      : "Any Denominators";
  const selectedForms = FRACTION_FORM_KEYS
    .filter((key) => normalized.forms[key])
    .map((key) =>
      key === "proper" ? "Proper" : key === "improper" ? "Improper" : "Mixed",
    );
  return `${denominatorLabel} | ${selectedForms.join(", ")}`;
}

function updateAnswerInputMode() {
  if (!el.answerInput) return;
  const answerType = getActiveAnswerType();
  const fractionMode = answerType === "fraction";
  const equationMode = answerType === "equation";
  el.answerInput.setAttribute("inputmode", fractionMode || equationMode ? "text" : "numeric");
  el.answerInput.setAttribute("maxlength", fractionMode ? "12" : equationMode ? "32" : "8");
}

function renderKeypadEntryMode() {
  const answerType = getActiveAnswerType();
  const fractionMode = answerType === "fraction";
  const equationMode = answerType === "equation";

  if (el.equationKeys && el.equationKeys.length) {
    for (const button of el.equationKeys) {
      button.classList.toggle("hidden", !equationMode);
    }
  }

  if (!el.keypadSignButton) return;
  el.keypadSignButton.classList.toggle("hidden", equationMode);
  if (equationMode) return;

  if (fractionMode) {
    el.keypadSignButton.dataset.key = "slash";
    el.keypadSignButton.textContent = "/";
    el.keypadSignButton.setAttribute("aria-label", "Slash");
  } else {
    el.keypadSignButton.dataset.key = "neg";
    el.keypadSignButton.textContent = "±";
    el.keypadSignButton.setAttribute("aria-label", "Toggle negative");
  }
}

function getOperationSymbol(operation) {
  const safeOperation = String(operation || "");
  if (operation === "sub" || safeOperation.startsWith("fracSub") || operation === "fracOneMinus" || operation === "missingMinuend" || operation === "missingSubtrahend") return "-";
  if (operation === "missingAddend") return "+";
  if (safeOperation.startsWith("areaModelOperationsSub")) return "-";
  if (operation === "areaModelOperationsDivision" || String(operation || "").startsWith("areaModelOperationsDiv")) return "÷";
  if (operation === "areaModelOperationsMultiplication" || safeOperation.startsWith("areaModelOperationsMul")) return "x";
  if (safeOperation.startsWith("areaModelOperationsAdd")) return "+";
  if (isTimesAsOperation(operation)) return "x";
  if (isAreaModelOperation(operation)) return "x";
  if (isFactorOperation(operation)) return "x";
  if (operation === "placeValueStandard") return "x";
  if (operation === "trailingMissingQuotient" || operation === "trailingMissingDivisor" || operation === "trailingMissingDividend") return "÷";
  if (operation === "mul" || operation === "fracMul") return "x";
  if (operation === "trailingMissingProduct" || operation === "trailingMissingFactor") return "x";
  if (operation === "div" || operation === "fracDiv") return "÷";
  if (operation === "fracConv" || safeOperation.startsWith("fracConv")) return "↔";
  return "+";
}

function computeGcd(a, b) {
  let x = Math.abs(Number(a) || 0);
  let y = Math.abs(Number(b) || 0);
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return Math.max(1, x);
}

function simplifyFraction(numerator, denominator) {
  let n = Number(numerator) || 0;
  let d = Number(denominator) || 1;
  if (d === 0) return { numerator: n, denominator: 1 };
  if (d < 0) {
    n *= -1;
    d *= -1;
  }
  const gcd = computeGcd(n, d);
  return {
    numerator: n / gcd,
    denominator: d / gcd,
  };
}

function fractionToText(numerator, denominator) {
  const simplified = simplifyFraction(numerator, denominator);
  if (simplified.denominator === 1) return String(simplified.numerator);
  return `${simplified.numerator}/${simplified.denominator}`;
}

function parseFractionInput(rawValue) {
  const raw = String(rawValue || "").trim();
  if (!raw) return null;

  const mixedMatch = raw.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedMatch) {
    const whole = Number(mixedMatch[1]);
    const remainder = Number(mixedMatch[2]);
    const denominator = Number(mixedMatch[3]);
    if (!Number.isFinite(whole) || !Number.isFinite(remainder) || !Number.isFinite(denominator) || denominator === 0) {
      return null;
    }
    if (remainder <= 0 || remainder >= Math.abs(denominator)) return null;
    const sign = whole < 0 ? -1 : 1;
    const improperNumerator = sign * (Math.abs(whole) * Math.abs(denominator) + remainder);
    const properDenominator = Math.abs(denominator);
    const gcd = computeGcd(improperNumerator, properDenominator);
    return {
      numerator: improperNumerator,
      denominator: properDenominator,
      isSimplified: gcd === 1,
      inputKind: "mixed",
      normalized:
        properDenominator === 1
          ? String(improperNumerator)
          : `${improperNumerator}/${properDenominator}`,
    };
  }

  if (/^-?\d+$/.test(raw)) {
    const numerator = Number(raw);
    return {
      numerator,
      denominator: 1,
      isSimplified: true,
      inputKind: "integer",
      normalized: String(numerator),
    };
  }

  const match = raw.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (!match) return null;
  const numerator = Number(match[1]);
  const denominator = Number(match[2]);
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) return null;

  const normalizedSign = denominator < 0
    ? { numerator: -numerator, denominator: Math.abs(denominator) }
    : { numerator, denominator };
  const gcd = computeGcd(normalizedSign.numerator, normalizedSign.denominator);
  return {
    numerator: normalizedSign.numerator,
    denominator: normalizedSign.denominator,
    isSimplified: gcd === 1,
    inputKind: "fraction",
    normalized:
      normalizedSign.denominator === 1
        ? String(normalizedSign.numerator)
        : `${normalizedSign.numerator}/${normalizedSign.denominator}`,
  };
}

function defaultStats() {
  return {
    sessions: [],
    misses: {},
    tableStats: {},
    progress: defaultProgressState(),
  };
}

function defaultProgressState() {
  return {
    totalEarned: 0,
    totalPenalty: 0,
    totalNet: 0,
    unlockPoints: 0,
    walletPoints: 0,
    unlockLevel: 1,
    streakSavers: 0,
    streakSkipDays: {},
    dailyGoal: DAILY_SESSION_GOAL,
    medalsUnlocked: {},
  };
}

function normalizeProgressState(progress) {
  const base = progress && typeof progress === "object" ? progress : defaultProgressState();
  const totalEarned = Number(base.totalEarned) || 0;
  const totalPenalty = Number(base.totalPenalty) || 0;
  const hasStoredNet = Object.prototype.hasOwnProperty.call(base, "totalNet");
  const parsedNet = Number(base.totalNet);
  const totalNet = hasStoredNet && Number.isFinite(parsedNet) ? parsedNet : totalEarned - totalPenalty;
  const hasStoredUnlockPoints = Object.prototype.hasOwnProperty.call(base, "unlockPoints");
  const parsedUnlockPoints = Number(base.unlockPoints);
  const unlockPoints =
    hasStoredUnlockPoints && Number.isFinite(parsedUnlockPoints) ? Math.max(0, parsedUnlockPoints) : Math.max(0, totalNet);
  const hasStoredWalletPoints = Object.prototype.hasOwnProperty.call(base, "walletPoints");
  const parsedWalletPoints = Number(base.walletPoints);
  const walletPoints =
    hasStoredWalletPoints && Number.isFinite(parsedWalletPoints) ? Math.max(0, parsedWalletPoints) : Math.max(0, unlockPoints);
  const hasStoredUnlockLevel = Object.prototype.hasOwnProperty.call(base, "unlockLevel");
  const parsedUnlockLevel = Number(base.unlockLevel);
  const unlockLevel =
    hasStoredUnlockLevel && Number.isFinite(parsedUnlockLevel)
      ? Math.max(1, parsedUnlockLevel)
      : Math.max(1, 1 + Math.floor(unlockPoints / UNLOCK_POINTS_PER_LEVEL));
  const parsedStreakSavers = Number(base.streakSavers);
  const streakSavers = Number.isFinite(parsedStreakSavers) ? Math.max(0, Math.floor(parsedStreakSavers)) : 0;
  const streakSkipDays = {};
  if (base.streakSkipDays && typeof base.streakSkipDays === "object") {
    for (const [dayKey, value] of Object.entries(base.streakSkipDays)) {
      if (!value) continue;
      const safeKey = String(dayKey || "").trim();
      if (!safeKey) continue;
      streakSkipDays[safeKey] = true;
    }
  }
  const medalsUnlocked = {};
  if (base.medalsUnlocked && typeof base.medalsUnlocked === "object") {
    for (const [key, value] of Object.entries(base.medalsUnlocked)) {
      if (value) medalsUnlocked[String(key)] = true;
    }
  }
  const parsedDailyGoal = Number(base.dailyGoal);
  const dailyGoal = Number.isFinite(parsedDailyGoal) ? clampNumber(parsedDailyGoal, 1, 20) : DAILY_SESSION_GOAL;

  return {
    totalEarned,
    totalPenalty,
    totalNet,
    unlockPoints,
    walletPoints,
    unlockLevel,
    streakSavers,
    streakSkipDays,
    dailyGoal,
    medalsUnlocked,
  };
}

function deriveProgressFromSessions(sessions) {
  const derived = defaultProgressState();
  const list = Array.isArray(sessions) ? sessions : [];

  for (const session of list) {
    const earnedFallback = Math.max(0, Number(session.score) || 0);
    const earned = Number.isFinite(Number(session.weightedEarned))
      ? Math.max(0, Number(session.weightedEarned))
      : earnedFallback;
    const penalty = Number.isFinite(Number(session.weightedPenalty))
      ? Math.max(0, Number(session.weightedPenalty))
      : 0;
    const net = Number.isFinite(Number(session.weightedPoints))
      ? Number(session.weightedPoints)
      : earned - penalty;

    derived.totalEarned += earned;
    derived.totalPenalty += penalty;
    derived.totalNet += net;
    derived.unlockPoints = Math.max(0, derived.unlockPoints + net);
    derived.walletPoints = Math.max(0, derived.walletPoints + net);
  }

  derived.unlockLevel = Math.max(1, 1 + Math.floor(derived.unlockPoints / UNLOCK_POINTS_PER_LEVEL));
  return derived;
}

function getCurrentUserId() {
  if (!state || !state.auth || !state.auth.user || !state.auth.user.uid) return GUEST_USER_ID;
  return state.auth.user.uid;
}

function getStatsStorageKey(userId = GUEST_USER_ID) {
  return `${STORAGE_KEY_BASE}:${userId}`;
}

function getSettingsStorageKey() {
  return SETTINGS_STORAGE_KEY_BASE;
}

function getProfileIconStorageKey(userId = GUEST_USER_ID) {
  return `${PROFILE_ICON_KEY_BASE}:${userId}`;
}

function defaultAppSettings() {
  return {
    soundEffects: "on",
    haptics: "on",
    keypadStyle: "phone",
    answerEntry: "ltr",
    speakingVoice: "jane",
    advanceOnErrors: "auto",
    clearMistakeLog: "manual",
  };
}

function normalizeAppSettings(settings) {
  const source = settings && typeof settings === "object" ? settings : {};
  const rawVoice = String(source.speakingVoice || "jane").toLowerCase();
  const speakingVoice = ["jane", "robin", "mike", "daniel"].includes(rawVoice) ? rawVoice : "jane";
  return {
    soundEffects: source.soundEffects === "off" ? "off" : "on",
    haptics: source.haptics === "off" ? "off" : "on",
    keypadStyle: source.keypadStyle === "calculator" ? "calculator" : "phone",
    answerEntry: source.answerEntry === "rtl" ? "rtl" : "ltr",
    speakingVoice,
    advanceOnErrors: source.advanceOnErrors === "manual" ? "manual" : "auto",
    clearMistakeLog: source.clearMistakeLog === "auto" ? "auto" : "manual",
  };
}

function loadAppSettings() {
  if (!window.localStorage) return defaultAppSettings();
  try {
    const raw = localStorage.getItem(getSettingsStorageKey());
    if (!raw) return defaultAppSettings();
    return normalizeAppSettings(JSON.parse(raw));
  } catch {
    return defaultAppSettings();
  }
}

function saveAppSettings() {
  if (!window.localStorage) return;
  try {
    localStorage.setItem(getSettingsStorageKey(), JSON.stringify(normalizeAppSettings(state.settings)));
  } catch {
    // Ignore storage write errors in restricted environments.
  }
}

function sanitizeProfileIcon(value) {
  const icon = Array.from(String(value || "").trim())[0];
  return icon || "";
}

function loadProfileIcon(userId = GUEST_USER_ID) {
  const fallback = getDefaultProfileIcon();
  if (!window.localStorage) return fallback;
  try {
    const raw = localStorage.getItem(getProfileIconStorageKey(userId));
    return sanitizeProfileIcon(raw) || fallback;
  } catch {
    return fallback;
  }
}

function saveProfileIcon(userId = GUEST_USER_ID, icon = "") {
  if (!window.localStorage) return;
  const safeIcon = sanitizeProfileIcon(icon);
  if (!safeIcon) return;
  try {
    localStorage.setItem(getProfileIconStorageKey(userId), safeIcon);
  } catch {
    // Ignore storage write errors in restricted environments.
  }
}

function loadStats(userId = GUEST_USER_ID) {
  if (!window.localStorage) return defaultStats();
  let raw = "";

  try {
    raw = localStorage.getItem(getStatsStorageKey(userId)) || "";
    if (!raw && userId === GUEST_USER_ID) {
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY) || "";
      if (legacyRaw) {
        raw = legacyRaw;
        localStorage.setItem(getStatsStorageKey(GUEST_USER_ID), legacyRaw);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      }
    }

    if (!raw) return defaultStats();
    const parsed = JSON.parse(raw);
    const sessions = Array.isArray(parsed.sessions) ? parsed.sessions : [];
    const hasProgressObject = parsed.progress && typeof parsed.progress === "object";
    const progress = hasProgressObject ? normalizeProgressState(parsed.progress) : deriveProgressFromSessions(sessions);

    return {
      sessions,
      misses: parsed.misses && typeof parsed.misses === "object" ? parsed.misses : {},
      tableStats: parsed.tableStats && typeof parsed.tableStats === "object" ? parsed.tableStats : {},
      progress,
    };
  } catch {
    return defaultStats();
  }
}

// ✅ PASTE STEP 3 RIGHT HERE (around line 1483)
function getUserDocRef(uid) {
  if (!state.db) return null;
  return state.db.collection("users").doc(uid);
}

async function saveStatsToFirestore(uid, stats) {
  const ref = getUserDocRef(uid);
  if (!ref) return;

  const safe = {
    sessions: Array.isArray(stats.sessions) ? stats.sessions.slice(0, 300) : [],
    misses: stats.misses && typeof stats.misses === "object" ? stats.misses : {},
    tableStats: stats.tableStats && typeof stats.tableStats === "object" ? stats.tableStats : {},
    progress: normalizeProgressState(stats.progress),
    updatedAt: new Date().toISOString(),
    schema: 1,
  };

  await ref.set(safe, { merge: true });
}

async function loadStatsFromFirestore(uid) {
  const ref = getUserDocRef(uid);
  if (!ref) return null;

  const snap = await ref.get();
  if (!snap.exists) return null;

  const data = snap.data() || {};
  const sessions = Array.isArray(data.sessions) ? data.sessions : [];
  const hasProgressObject = data.progress && typeof data.progress === "object";
  const progress = hasProgressObject ? normalizeProgressState(data.progress) : deriveProgressFromSessions(sessions);
  return {
    sessions,
    misses: data.misses && typeof data.misses === "object" ? data.misses : {},
    tableStats: data.tableStats && typeof data.tableStats === "object" ? data.tableStats : {},
    progress,
  };
}

// (then your existing saveStats below)
function saveStats() {
  // ...
}
function saveStats() {
  if (!window.localStorage) return;
  try {
    localStorage.setItem(getStatsStorageKey(getCurrentUserId()), JSON.stringify(state.stats));
  } catch {
    // Ignore storage write errors in restricted environments.
  }
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const host = window.location && typeof window.location.hostname === "string" ? window.location.hostname : "";
  const isLocalDev = host === "localhost" || host === "127.0.0.1";

  if (isLocalDev) {
    // In local dev, prevent stale UI by clearing old service workers and caches.
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const registration of registrations) {
        registration.unregister();
      }
    });
    if (window.caches && typeof window.caches.keys === "function") {
      window.caches.keys().then((keys) => Promise.all(keys.map((key) => window.caches.delete(key))));
    }
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // Ignore registration errors in local preview environments.
    });
  });
}

init();
