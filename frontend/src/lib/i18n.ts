export type Language = 'en' | 'ta' | 'hi';

export interface Translations {
  conceptPrototype: string;
  prototypeDisclaimer: string;
  appName: string;
  appTagline: string;
  navOverview: string;
  navScanner: string;
  navDashboard: string;
  navHistory: string;
  navPredictive: string;
  navCrops: string;
  navOperations: string;
  navAssistant: string;
  navAdmin: string;
  demoIncidentBtn: string;
  signInBtn: string;
  signOutBtn: string;
  aiOnline: string;

  // Hero Section
  heroBadge: string;
  heroTitlePart1: string;
  heroTitlePart2: string;
  heroSubtitle: string;
  analyzeLeafBtn: string;
  exploreTechBtn: string;
  featureQuality: string;
  featureHeatmap: string;
  featureSeverity: string;
  featurePathologies: string;
  featureChat: string;
  featureRag: string;

  // Live Neural Diagnosis Card
  liveNeuralDiagnosis: string;
  modelTag: string;
  fovTag: string;
  blurTag: string;
  leafDiagnosisName: string;
  confidenceLabel: string;
  targetLabel: string;
  severityLabel: string;
  severityValue: string;
  certaintyLabel: string;
  certaintyValue: string;
  gradCamLabel: string;
  gradCamValue: string;
  readyToTest: string;
  launchScanner: string;

  // Showcase Strip
  stripHeading: string;
  statParams: string;
  statLatency: string;
  statLanguages: string;
  statGrounded: string;

  // Quick Launcher
  quickLauncherTitle: string;
  quickLauncherSubtitle: string;
  sample01Title: string;
  sample01Desc: string;
  sample02Title: string;
  sample02Desc: string;
  sample03Title: string;
  sample03Desc: string;
  testIncidentBtn: string;

  // Dashboard
  dashTitle: string;
  dashSubtitle: string;
  metricHealth: string;
  nominalStatus: string;
  metricCritical: string;
  immediateReview: string;
  metricPredictive: string;
  daysEscalation: string;
  metricActive: string;
  fieldWorkOrders: string;
  metricVerified: string;
  closedLoop: string;
  chartTrendTitle: string;
  chartTrendSubtitle: string;
  chartCategoryTitle: string;
  chartCategorySubtitle: string;
  tableRecentTitle: string;
  tableRecentSubtitle: string;
  colAsset: string;
  colAnomaly: string;
  colConfidence: string;
  colRisk: string;
  colDate: string;
  colAction: string;
  inspectBtn: string;

  // Scanner & Diagnostics
  scannerTitle: string;
  scannerSubtitle: string;
  dragDropText: string;
  uploadImageBtn: string;
  useCameraBtn: string;
  trySampleScans: string;
  analyzeBtn: string;
  analyzingText: string;
  qualityCheck: string;
  severityTitle: string;
  confidenceTitle: string;
  explainabilityTitle: string;
  evidenceTitle: string;
  managementTitle: string;
  symptomsTitle: string;
  preventionTitle: string;
  organicTitle: string;
  chemicalTitle: string;
  assistantTitle: string;
  assistantSubtitle: string;
  askAssistantPlaceholder: string;
  sendBtn: string;
  disclaimer: string;
  generateReportBtn: string;
  usefulQuestion: string;
  yesBtn: string;
  noBtn: string;
  reportIssues: string;
  lowRisk: string;
  modRisk: string;
  highRisk: string;

  // Login & Sign In (Register)
  loginPageTitle: string;
  loginPageSubtitle: string;
  loginTab: string;
  registerTab: string;
  emailLabel: string;
  passwordLabel: string;
  nameLabel: string;
  deptLabel: string;
  confirmPasswordLabel: string;
  rememberDevice: string;
  loginSubmitBtn: string;
  registerSubmitBtn: string;
  quickLoginTitle: string;
  roleDistrictOfficer: string;
  roleZonalEngineer: string;
  roleFieldInspector: string;
  roleSysAdmin: string;

  // Energy & Calendar Heatmap
  heatmapTitle: string;
  heatmapSubtitle: string;
  heatmapByDate: string;
  heatmapLegendLow: string;
  heatmapLegendMed: string;
  heatmapLegendElevated: string;
  heatmapLegendHigh: string;
  heatmapLegendCritical: string;
  heatmapMetricEnergy: string;
  heatmapMetricStress: string;
  heatmapCorrelationNote: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    conceptPrototype: "Concept Prototype",
    prototypeDisclaimer: "National Infrastructure Intelligence Grid • Decision Support & Research Prototype",
    appName: "BHARAT SENTINEL",
    appTagline: "National Infrastructure Intelligence Grid",
    navOverview: "Overview",
    navScanner: "Analyze Leaf",
    navDashboard: "Intelligence",
    navHistory: "Incidents",
    navPredictive: "Predictive",
    navCrops: "Digital Twin",
    navOperations: "Operations",
    navAssistant: "Sentinel AI",
    navAdmin: "Admin Telemetry",
    demoIncidentBtn: "Demo Scan",
    signInBtn: "Sign In",
    signOutBtn: "Sign Out",
    aiOnline: "AI Online",

    heroBadge: "Edge-Trained Deep Learning Architecture • 94.6% Test Accuracy",
    heroTitlePart1: "See Plant Health",
    heroTitlePart2: "Before It Becomes a Crop Loss.",
    heroSubtitle: "AgriVision AI delivers rapid leaf disease diagnosis designed to help farmers act with unprecedented certainty.",
    analyzeLeafBtn: "Analyze a Leaf",
    exploreTechBtn: "Explore AI Architecture",
    featureQuality: "Pre-Flight Blur & Exposure Check",
    featureHeatmap: "Grad-CAM Visual Heatmap",
    featureSeverity: "Severity & Leaf Area %",
    featurePathologies: "26 Verified Pathologies",
    featureChat: "Grounded AgriSense Chat",
    featureRag: "Zero Hallucination RAG",

    liveNeuralDiagnosis: "Live Neural Diagnosis",
    modelTag: "MobileNetV2",
    fovTag: "FOV: 512x512 RGB",
    blurTag: "Blur: 0.91 (Sharp)",
    leafDiagnosisName: "Tomato Early Blight",
    confidenceLabel: "97.8% Confidence",
    targetLabel: "Target",
    severityLabel: "Severity",
    severityValue: "Moderate (18%)",
    certaintyLabel: "Certainty",
    certaintyValue: "High Tier",
    gradCamLabel: "Grad-CAM",
    gradCamValue: "Lesion Focal",
    readyToTest: "Ready to test your farm leaves?",
    launchScanner: "Launch Scanner",

    stripHeading: "Calibrated Machine Learning Pipeline & Agronomic Intelligence",
    statParams: "3.5M Edge Convolutional Params",
    statLatency: "115 ms Average Inference Latency",
    statLanguages: "3 Languages: English, தமிழ், हिन्दी",
    statGrounded: "100% Grounded in Official Standards",

    quickLauncherTitle: "Analyze Plant Leaves & Evidence in Under 2 Seconds",
    quickLauncherSubtitle: "Experience deep vision intelligence. Select an image or choose one of our verified incident test samples below to run instant inference.",
    sample01Title: "Tomato Early Blight (Severe Siltation)",
    sample01Desc: "Focal necrotic target rings with leaf surface tissue degradation.",
    sample02Title: "Corn Northern Leaf Blight (Pavement Fissure)",
    sample02Desc: "Elongated elliptical lesions along central structural axis.",
    sample03Title: "Apple Scab Infection (Culvert Debris)",
    sample03Desc: "Olive-velvety lesions causing premature chlorosis & obstruction.",
    testIncidentBtn: "Test Sample",

    dashTitle: "Infrastructure Health & Incident Command Dashboard",
    dashSubtitle: "Aggregated structural diagnostics, predictive failure trends, and cross-ward risk distribution",
    metricHealth: "Infrastructure Health",
    nominalStatus: "Nominal Grid Status",
    metricCritical: "Critical Incidents",
    immediateReview: "Immediate Review",
    metricPredictive: "Predictive Alerts",
    daysEscalation: "14-Day Escalations",
    metricActive: "Active Interventions",
    fieldWorkOrders: "Field Work Orders",
    metricVerified: "Verified Resolutions",
    closedLoop: "Closed-Loop Proven",
    chartTrendTitle: "Infrastructure Risk & Telemetry Volume Trend",
    chartTrendSubtitle: "Weekly progression of nominal vs critical infrastructure signals",
    chartCategoryTitle: "Failure Category Breakdown",
    chartCategorySubtitle: "Most prevalent infrastructure and foliar anomalies",
    tableRecentTitle: "Recent Infrastructure Incident Records",
    tableRecentSubtitle: "Click any record to inspect explainable saliency, evidence, and intervention gates",
    colAsset: "Asset ID",
    colAnomaly: "Category / Anomaly",
    colConfidence: "Confidence",
    colRisk: "Risk Level",
    colDate: "Date",
    colAction: "Action",
    inspectBtn: "Inspect",

    scannerTitle: "Multimodal Incident & Leaf Pathology Analyzer",
    scannerSubtitle: "Upload or capture evidence. The multi-stage AI pipeline assesses image blur, isolates pathology, calculates severity, and renders explainable saliency.",
    dragDropText: "Drag & drop leaf or infrastructure evidence here, or click to browse",
    uploadImageBtn: "Upload Evidence File",
    useCameraBtn: "Capture via Camera",
    trySampleScans: "⚡ Try Verified Samples",
    analyzeBtn: "Run AI Analysis",
    analyzingText: "Processing Neural Diagnostic Pipeline...",
    qualityCheck: "Image Quality & Pre-Flight Check",
    severityTitle: "Severity & Risk Tier",
    confidenceTitle: "AI Detection Confidence",
    explainabilityTitle: "Explainable AI (Saliency & Heatmap)",
    evidenceTitle: "Diagnostic Visual Evidence",
    managementTitle: "Recommended Engineering Interventions",
    symptomsTitle: "Observed Defect Signatures",
    preventionTitle: "Preventive Interventions",
    organicTitle: "Immediate Operational Mitigation",
    chemicalTitle: "Structural Repairs & Standards Compliance",
    assistantTitle: "Sentinel AI Assistant",
    assistantSubtitle: "Grounded in CPWD manuals, Indian Roads Congress codes, and agricultural extension datasets",
    askAssistantPlaceholder: "Ask Sentinel AI about risk factors, treatment codes, or required repairs...",
    sendBtn: "Send Query",
    disclaimer: "Concept Prototype — Not an Official Government System. Model outputs are decision-support estimates for operational evaluation.",
    generateReportBtn: "Download Diagnostic Incident Brief",
    usefulQuestion: "Was this AI risk assessment accurate & actionable?",
    yesBtn: "Verified Accurate",
    noBtn: "Review Required",
    reportIssues: "Report assessment discrepancy",
    lowRisk: "Low Risk (Watch)",
    modRisk: "Moderate Risk",
    highRisk: "High Risk (Critical)",

    loginPageTitle: "Officer Portal Authentication",
    loginPageSubtitle: "Secure access to national infrastructure telemetry, diagnostics, and intervention workflows.",
    loginTab: "Log In",
    registerTab: "Sign In / Register",
    emailLabel: "Officer Email or ID",
    passwordLabel: "Password",
    nameLabel: "Full Name & Title",
    deptLabel: "Department / Ward Jurisdiction",
    confirmPasswordLabel: "Confirm Password",
    rememberDevice: "Remember this device for 30 days",
    loginSubmitBtn: "Authenticate & Enter Grid",
    registerSubmitBtn: "Create Officer Account",
    quickLoginTitle: "1-Click Fast Role Sign-in",
    roleDistrictOfficer: "District Officer (IAS)",
    roleZonalEngineer: "Zonal Municipal Engineer",
    roleFieldInspector: "Field Operations Inspector",
    roleSysAdmin: "System Administrator",

    heatmapTitle: "Energy Consumption Heatmap",
    heatmapSubtitle: "Combine calendar based energy consumption data with weather details to identify correlations and seasonal peaks.",
    heatmapByDate: "Energy Consumption by Date",
    heatmapLegendLow: "< 2.2K",
    heatmapLegendMed: "2.2K - 3.6K",
    heatmapLegendElevated: "3.6K - 4.4K",
    heatmapLegendHigh: "4.4K - 5.1K",
    heatmapLegendCritical: "> 5.1K",
    heatmapMetricEnergy: "Energy Consumption (kWh)",
    heatmapMetricStress: "Grid Stress Index",
    heatmapCorrelationNote: "Strong positive correlation observed between extreme heatwave periods (>41°C) and heavy grid pumping consumption (>5.1K)."
  },

  ta: {
    conceptPrototype: "மாதிரி முன்மாதிரி",
    prototypeDisclaimer: "தேசிய உள்கட்டமைப்பு நுண்ணறிவு கட்டமைப்பு • முடிவு ஆதரவு முன்மாதிரி",
    appName: "பாரத் சென்டினல்",
    appTagline: "தேசிய உள்கட்டமைப்பு நுண்ணறிவு கட்டமைப்பு",
    navOverview: "கண்ணோட்டம்",
    navScanner: "இலை ஆய்வு",
    navDashboard: "நுண்ணறிவு பலகை",
    navHistory: "சம்பவ பதிவுகள்",
    navPredictive: "முன்கணிப்பு",
    navCrops: "டிஜிட்டல் இரட்டை",
    navOperations: "செயல்பாடுகள்",
    navAssistant: "சென்டினல் AI",
    navAdmin: "நிர்வாகம்",
    demoIncidentBtn: "டெமோ ஸ்கேன்",
    signInBtn: "உள்நுழைக",
    signOutBtn: "வெளியேறு",
    aiOnline: "AI இயங்குகிறது",

    heroBadge: "எட்ஜ்-பயிற்சி பெற்ற ஆழமான கற்றல் கட்டமைப்பு • 94.6% துல்லியம்",
    heroTitlePart1: "தாவர ஆரோக்கியத்தை காண்க",
    heroTitlePart2: "பயிர் இழப்பாக மாறுவதற்கு முன்பு.",
    heroSubtitle: "அக்ரிவிஷன் AI விவசாயிகளுக்கு விரைவான மற்றும் துல்லியமான இலை நோய் கண்டறிதலை வழங்குகிறது.",
    analyzeLeafBtn: "இலை பகுப்பாய்வு செய்",
    exploreTechBtn: "AI கட்டமைப்பை ஆராயுங்கள்",
    featureQuality: "முன்-பறப்பு மங்கலான மற்றும் ஒளி சோதனை",
    featureHeatmap: "Grad-CAM காட்சி வெப்ப வரைபடம்",
    featureSeverity: "தீவிரத்தன்மை மற்றும் இலை பரப்பளவு %",
    featurePathologies: "26 சரிபார்க்கப்பட்ட நோய்க்குறியியல்",
    featureChat: "நம்பகமான அக்ரிசென்ஸ் உரையாடல்",
    featureRag: "துல்லியமான ஜீரோ-ஹாலுசினேஷன் RAG",

    liveNeuralDiagnosis: "நேரலை நியூரல் நோயறிதல்",
    modelTag: "MobileNetV2",
    fovTag: "FOV: 512x512 RGB",
    blurTag: "மங்கலற்ற: 0.91 (தெளிவானது)",
    leafDiagnosisName: "தக்காளி ஆரம்பகால கருகல் நோய்",
    confidenceLabel: "97.8% நம்பகத்தன்மை",
    targetLabel: "இலக்கு",
    severityLabel: "தீவிரம்",
    severityValue: "நடுத்தரம் (18%)",
    certaintyLabel: "நிச்சயத்தன்மை",
    certaintyValue: "உயர் நிலை",
    gradCamLabel: "Grad-CAM",
    gradCamValue: "புண் குவியம்",
    readyToTest: "உங்கள் பண்ணை இலைகளை சோதிக்க தயாரா?",
    launchScanner: "ஸ்கேனரைத் திற",

    stripHeading: "அளவீடு செய்யப்பட்ட மெஷின் லேர்னிங் பைப்லைன் & உள்கட்டமைப்பு நுண்ணறிவு",
    statParams: "3.5M எட்ஜ் கன்வல்யூஷனல் அளவுருக்கள்",
    statLatency: "115 மி.வி சராசரி அனுமான நேரம்",
    statLanguages: "3 மொழிகள்: ஆங்கிலம், தமிழ், இந்தி",
    statGrounded: "100% அதிகாரப்பூர்வ நெறிமுறைகள் அடிப்படையிலானது",

    quickLauncherTitle: "2 வினாடிகளுக்குள் தாவர இலை & சான்றுகளை ஆய்வு செய்யுங்கள்",
    quickLauncherSubtitle: "அதிநவீன பார்வைக் கணக்கீட்டு நுண்ணறிவை அனுபவிக்கவும். கீழே உள்ள சரிபார்க்கப்பட்ட மாதிரிகளில் ஒன்றை உடனடியாக சோதிக்கவும்.",
    sample01Title: "தக்காளி ஆரம்ப கருகல் (அதிக தீவிரம்)",
    sample01Desc: "இலை திசு சேதத்துடன் கூடிய வட்ட கருகல் வளையங்கள்.",
    sample02Title: "மக்காச்சோளம் இலை கருகல் (கட்டமைப்பு விரிசல்)",
    sample02Desc: "இலையின் நரம்புப் பகுதியில் நீண்ட சாம்பல் புண்கள்.",
    sample03Title: "ஆப்பிள் ஸ்கேப் தொற்று (குப்பைகள் அடைப்பு)",
    sample03Desc: "இலை மேற்பரப்பில் வெல்வெட் புள்ளிகள் மற்றும் அடைப்பு.",
    testIncidentBtn: "மாதிரியை சோதி",

    dashTitle: "உள்கட்டமைப்பு ஆரோக்கியம் & சம்பவ கட்டளை பலகை",
    dashSubtitle: "ஒருங்கிணைந்த கட்டமைப்பு நோயறிதல், முன்கணிப்பு போக்குகள் மற்றும் அபாய விநியோகம்",
    metricHealth: "உள்கட்டமைப்பு ஆரோக்கியம்",
    nominalStatus: "இயல்பான கட்டமைப்பு நிலை",
    metricCritical: "முக்கிய சம்பவங்கள்",
    immediateReview: "உடனடி மதிப்பாய்வு",
    metricPredictive: "முன்கணிப்பு எச்சரிக்கைகள்",
    daysEscalation: "14-நாள் கணிப்புகள்",
    metricActive: "செயலில் உள்ள நடவடிக்கைகள்",
    fieldWorkOrders: "கள பணி ஆணைகள்",
    metricVerified: "சரிபார்க்கப்பட்ட தீர்வுகள்",
    closedLoop: "முழுமையாக தீர்க்கப்பட்டது",
    chartTrendTitle: "உள்கட்டமைப்பு அபாயம் மற்றும் சம்பவ போக்கு",
    chartTrendSubtitle: "வாராந்திர வழக்கமான மற்றும் முக்கிய சிக்னல்களின் முன்னேற்றம்",
    chartCategoryTitle: "தோல்வி வகை விவரம்",
    chartCategorySubtitle: "அதிகமாக காணப்படும் குறைபாடுகள் மற்றும் நோய்கள்",
    tableRecentTitle: "சமீபத்திய சம்பவ தொலை அளவியல் பதிவுகள்",
    tableRecentSubtitle: "விளக்கக்கூடிய விவரங்களை பார்வையிட எந்த பதிவையும் கிளிக் செய்யவும்",
    colAsset: "சொத்து ஐடி",
    colAnomaly: "வகை / குறைபாடு",
    colConfidence: "நம்பகத்தன்மை",
    colRisk: "அபாய நிலை",
    colDate: "தேதி",
    colAction: "செயல்",
    inspectBtn: "ஆய்வு செய்",

    scannerTitle: "மல்டிமாடல் சம்பவம் மற்றும் இலை நோயியல் பகுப்பாய்வி",
    scannerSubtitle: "ஆதாரங்களை பதிவேற்றவும். பல கட்ட AI பைப்லைன் படத்தின் தரத்தை ஆய்வு செய்து, தீவிரத்தை கணக்கிட்டு முடிவுகளை வழங்குகிறது.",
    dragDropText: "ஆதாரங்களை இங்கே இழுக்கவும் அல்லது உலாவ கிளிக் செய்யவும்",
    uploadImageBtn: "ஆதாரம் பதிவேற்று",
    useCameraBtn: "கேமராவை திறக்கவும்",
    trySampleScans: "⚡ மாதிரி சோதனைகள்",
    analyzeBtn: "AI பகுப்பாய்வு இயக்கு",
    analyzingText: "செயலாக்குகிறது...",
    qualityCheck: "தர சோதனை",
    severityTitle: "தீவிர நிலை & அபாயம்",
    confidenceTitle: "நம்பகத்தன்மை",
    explainabilityTitle: "விளக்கக்கூடிய AI (Grad-CAM)",
    evidenceTitle: "காட்சி சான்றுகள்",
    managementTitle: "பரிந்துரைக்கப்பட்ட நடவடிக்கைகள்",
    symptomsTitle: "கண்டறியப்பட்ட குறைபாடுகள்",
    preventionTitle: "தடுப்பு நடவடிக்கைகள்",
    organicTitle: "உடனடி தணிப்பு",
    chemicalTitle: "கட்டமைப்பு பழுதுபார்ப்பு",
    assistantTitle: "சென்டினல் AI உதவியாளர்",
    assistantSubtitle: "பொறியியல் குறியீடுகள் மற்றும் வேளாண் நெறிமுறைகள் அடிப்படையிலானது",
    askAssistantPlaceholder: "சென்டினல் AI-யிடம் கேளுங்கள்...",
    sendBtn: "அனுப்பு",
    disclaimer: "மாதிரி முன்மாதிரி — அதிகாரப்பூர்வ அரசு அமைப்பு அல்ல.",
    generateReportBtn: "அறிக்கையை பதிவிறக்கு",
    usefulQuestion: "இந்த மதிப்பீடு பயனுள்ளதாக இருந்ததா?",
    yesBtn: "ஆம், சரியானது",
    noBtn: "மதிப்பாய்வு தேவை",
    reportIssues: "மாறுபாட்டை தெரிவிக்கவும்",
    lowRisk: "குறைந்த ஆபத்து",
    modRisk: "நடுத்தர ஆபத்து",
    highRisk: "அதிக ஆபத்து",

    loginPageTitle: "அதிகாரிகள் உள்நுழைவு தளம்",
    loginPageSubtitle: "தேசிய உள்கட்டமைப்பு தரவுகள், நோயறிதல் மற்றும் களப்பணி நடவடிக்கைகளுக்கான பாதுகாப்பான அணுகல்.",
    loginTab: "உள்நுழைக",
    registerTab: "பதிவு செய்க",
    emailLabel: "மின்னஞ்சல் அல்லது அதிகாரி ஐடி",
    passwordLabel: "கடவுச்சொல்",
    nameLabel: "முழு பெயர் & பதவி",
    deptLabel: "துறை / வார்டு ஆளுகை",
    confirmPasswordLabel: "கடவுச்சொல்லை உறுதிசெய்",
    rememberDevice: "இந்த சாதனத்தை 30 நாட்களுக்கு நினைவில் கொள்க",
    loginSubmitBtn: "உள்நுழைந்து தொடரவும்",
    registerSubmitBtn: "புதிய கணக்கை உருவாக்கவும்",
    quickLoginTitle: "1-கிளிக் உடனடி அதிகாரி உள்நுழைவு",
    roleDistrictOfficer: "மாவட்ட ஆட்சியர் (IAS)",
    roleZonalEngineer: "மண்டல நகராட்சி பொறியாளர்",
    roleFieldInspector: "கள ஆய்வு அதிகாரி",
    roleSysAdmin: "கணினி நிர்வாகி",

    heatmapTitle: "ஆற்றல் நுகர்வு வெப்ப வரைபடம்",
    heatmapSubtitle: "வானிலை விவரங்களுடன் நாள்காட்டி அடிப்படையிலான ஆற்றல் நுகர்வு தரவை இணைத்து பருவகால உச்சங்களை அடையாளம் காணவும்.",
    heatmapByDate: "தேதி வாரியான ஆற்றல் நுகர்வு",
    heatmapLegendLow: "< 2.2K",
    heatmapLegendMed: "2.2K - 3.6K",
    heatmapLegendElevated: "3.6K - 4.4K",
    heatmapLegendHigh: "4.4K - 5.1K",
    heatmapLegendCritical: "> 5.1K",
    heatmapMetricEnergy: "ஆற்றல் நுகர்வு (kWh)",
    heatmapMetricStress: "கட்டமைப்பு அழுத்தம்",
    heatmapCorrelationNote: "அதிக வெப்ப அலை காலங்களுக்கும் (>41°C) கடுமையான மின் பம்பிங் நுகர்வுக்கும் (>5.1K) இடையே வலுவான நேர்மறை தொடர்பு காணப்படுகிறது."
  },

  hi: {
    conceptPrototype: "अवधारणा प्रोटोटाइप",
    prototypeDisclaimer: "राष्ट्रीय अवसंरचना आसूचना ग्रिड • निर्णय समर्थन एवं अनुसंधान प्रोटोटाइप",
    appName: "भारत सेंटिनल",
    appTagline: "राष्ट्रीय अवसंरचना आसूचना ग्रिड",
    navOverview: "अवलोकन",
    navScanner: "पत्ती विश्लेषण",
    navDashboard: "कमांड डैशबोर्ड",
    navHistory: "घटना रिकॉर्ड",
    navPredictive: "पूर्वानुमान",
    navCrops: "डिजिटल ट्विन",
    navOperations: "अभियान",
    navAssistant: "सेंटिनल AI",
    navAdmin: "प्रशासन",
    demoIncidentBtn: "डेमो स्कैन",
    signInBtn: "साइन इन",
    signOutBtn: "साइन आउट",
    aiOnline: "AI सक्रिय",

    heroBadge: "एज-प्रशिक्षित डीप लर्निंग आर्किटेक्चर • 94.6% परीक्षण सटीकता",
    heroTitlePart1: "पादप स्वास्थ्य देखें",
    heroTitlePart2: "फसल नुकसान बनने से पहले।",
    heroSubtitle: "एग्रीविज़न एआई तीव्र पत्ती रोग निदान प्रदान करता है जिससे किसानों को अभूतपूर्व निश्चितता के साथ निर्णय लेने में मदद मिलती है।",
    analyzeLeafBtn: "पत्ती का विश्लेषण करें",
    exploreTechBtn: "AI वास्तुकला देखें",
    featureQuality: "उड़ान-पूर्व धुंधलापन और एक्सपोज़र जांच",
    featureHeatmap: "Grad-CAM विज़ुअल हीटमैप",
    featureSeverity: "गंभीरता और पत्ती क्षेत्र %",
    featurePathologies: "26 सत्यापित विकृतियां",
    featureChat: "सत्यापित एग्रीसेंस चैट",
    featureRag: "शून्य-भ्रम RAG",

    liveNeuralDiagnosis: "लाइव न्यूरल निदान",
    modelTag: "MobileNetV2",
    fovTag: "FOV: 512x512 RGB",
    blurTag: "धुंधलापन: 0.91 (स्पष्ट)",
    leafDiagnosisName: "टमाटर अगेती झुलसा",
    confidenceLabel: "97.8% विश्वास",
    targetLabel: "लक्ष्य",
    severityLabel: "गंभीरता",
    severityValue: "मध्यम (18%)",
    certaintyLabel: "निश्चितता",
    certaintyValue: "उच्च स्तर",
    gradCamLabel: "Grad-CAM",
    gradCamValue: "घाव केंद्र",
    readyToTest: "क्या आप अपनी फसल की पत्तियों की जांच के लिए तैयार हैं?",
    launchScanner: "स्कैनर शुरू करें",

    stripHeading: "कैलिब्रेटेड मशीन लर्निंग पाइपलाइन एवं कृषि-अवसंरचना आसूचना",
    statParams: "3.5M एज कन्वेलेशनल पैरामीटर्स",
    statLatency: "115 ms औसत अनुमान विलंबता",
    statLanguages: "3 भाषाएं: अंग्रेजी, तमिल, हिन्दी",
    statGrounded: "100% आधिकारिक मानकों पर आधारित",

    quickLauncherTitle: "2 सेकंड में पत्तियों एवं अवसंरचना साक्ष्यों का विश्लेषण करें",
    quickLauncherSubtitle: "गहन दृष्टि बुद्धिमत्ता का अनुभव करें। नीचे दिए गए सत्यापित नमूनों में से एक का तुरंत परीक्षण करें।",
    sample01Title: "टमाटर अगेती झुलसा (गंभीर रुकावट)",
    sample01Desc: "पर्ण ऊतक क्षय के साथ संकेन्द्रीय वलयाकार घाव।",
    sample02Title: "मक्का उत्तरी पत्ती झुलसा (सड़क दरार)",
    sample02Desc: "केंद्रीय अक्ष के साथ लंबे भूरे-धूसर घाव।",
    sample03Title: "सेब पपड़ी कवक संक्रमण (जल निकासी अवरोध)",
    sample03Desc: "पत्ती की सतह पर मखमली धब्बे और अवरोध।",
    testIncidentBtn: "नमूना जांचें",

    dashTitle: "अवसंरचना स्वास्थ्य एवं घटना कमान डैशबोर्ड",
    dashSubtitle: "एकीकृत संरचनात्मक निदान, पूर्वानुमानित विफलता रुझान और जोखिम वितरण",
    metricHealth: "अवसंरचना स्वास्थ्य",
    nominalStatus: "सामान्य ग्रिड स्थिति",
    metricCritical: "गंभीर घटनाएं",
    immediateReview: "तत्काल समीक्षा",
    metricPredictive: "पूर्वानुमानिक अलर्ट",
    daysEscalation: "14-दिवसीय अनुमान",
    metricActive: "सक्रिय हस्तक्षेप",
    fieldWorkOrders: "कार्य आदेश",
    metricVerified: "सत्यापित समाधान",
    closedLoop: "पूर्णतः सत्यापित",
    chartTrendTitle: "अवसंरचना जोखिम एवं घटना मात्रा प्रवृत्ति",
    chartTrendSubtitle: "साप्ताहिक सामान्य बनाम गंभीर संकेतों की प्रगति",
    chartCategoryTitle: "दोष श्रेणी विवरण",
    chartCategorySubtitle: "सर्वाधिक प्रचलित अवसंरचनात्मक और पर्ण विसंगतियां",
    tableRecentTitle: "हालिया घटना टेलीमेट्री रिकॉर्ड",
    tableRecentSubtitle: "साक्ष्य और व्याख्यात्मक विवरण देखने के लिए किसी भी रिकॉर्ड पर क्लिक करें",
    colAsset: "परिसंपत्ति आईडी",
    colAnomaly: "श्रेणी / विसंगति",
    colConfidence: "विश्वास स्तर",
    colRisk: "जोखिम स्तर",
    colDate: "दिनांक",
    colAction: "कार्यवाही",
    inspectBtn: "जांचें",

    scannerTitle: "अवसंरचना व पादप विकृति विश्लेषक",
    scannerSubtitle: "साक्ष्य अपलोड करें। बहु-स्तरीय AI पाइपलाइन गुणवत्ता जांचती है, विकृति पहचानती है और दृश्य व्याख्या प्रस्तुत करती है।",
    dragDropText: "फ़ाइलें यहाँ खींचें या ब्राउज़ करने के लिए क्लिक करें",
    uploadImageBtn: "साक्ष्य फ़ाइल अपलोड करें",
    useCameraBtn: "कैमरा खोलें",
    trySampleScans: "⚡ सत्यापित नमूने",
    analyzeBtn: "AI विश्लेषण प्रारंभ करें",
    analyzingText: "सेंटिनल पाइपलाइन प्रक्रिया जारी है...",
    qualityCheck: "छवि गुणवत्ता जांच",
    severityTitle: "गंभीरता व जोखिम स्तर",
    confidenceTitle: "AI विश्वास स्तर",
    explainabilityTitle: "व्याख्यात्मक AI (हीटमैप)",
    evidenceTitle: "दृश्य साक्ष्य",
    managementTitle: "अनुशंसित सुधारात्मक कार्य",
    symptomsTitle: "पहचाने गए दोष लक्षण",
    preventionTitle: "निवारक इंजीनियरिंग कार्य",
    organicTitle: "तत्काल शमन",
    chemicalTitle: "संरचनात्मक मरम्मत",
    assistantTitle: "सेंटिनल AI सहायक",
    assistantSubtitle: "CPWD व IRC कोड के अनुसार निर्देशित",
    askAssistantPlaceholder: "सेंटिनल AI से प्रश्न पूछें...",
    sendBtn: "भेजें",
    disclaimer: "अवधारणा प्रोटोटाइप — आधिकारिक सरकारी प्रणाली नहीं है।",
    generateReportBtn: "घटना रिपोर्ट डाउनलोड करें",
    usefulQuestion: "क्या यह AI मूल्यांकन सटीक था?",
    yesBtn: "सत्यापित सटीक",
    noBtn: "समीक्षा आवश्यक",
    reportIssues: "विसंगति दर्ज करें",
    lowRisk: "कम जोखिम",
    modRisk: "मध्यम जोखिम",
    highRisk: "उच्च जोखिम",

    loginPageTitle: "अधिकारी पोर्टल प्रमाणीकरण",
    loginPageSubtitle: "राष्ट्रीय अवसंरचना टेलीमेट्री, निदान और क्षेत्रीय संचालन के लिए सुरक्षित प्रवेश।",
    loginTab: "लॉग इन",
    registerTab: "साइन इन / पंजीकरण",
    emailLabel: "अधिकारी ईमेल या आईडी",
    passwordLabel: "पासवर्ड",
    nameLabel: "पूरा नाम एवं पद",
    deptLabel: "विभाग / वार्ड अधिकार क्षेत्र",
    confirmPasswordLabel: "पासवर्ड की पुष्टि करें",
    rememberDevice: "इस डिवाइस को 30 दिनों के लिए याद रखें",
    loginSubmitBtn: "प्रमाणित करें व प्रवेश करें",
    registerSubmitBtn: "नया अधिकारी खाता बनाएं",
    quickLoginTitle: "1-क्लिक त्वरित भूमिका लॉगिन",
    roleDistrictOfficer: "जिला अधिकारी (IAS)",
    roleZonalEngineer: "जोनल नगर पालिका इंजीनियर",
    roleFieldInspector: "क्षेत्रीय संचालन निरीक्षक",
    roleSysAdmin: "सिस्टम प्रशासक",

    heatmapTitle: "ऊर्जा खपत हीटमैप",
    heatmapSubtitle: "मौसमी चोटियों और सहसंबंधों की पहचान के लिए मौसम विवरण के साथ कैलेंडर-आधारित ऊर्जा खपत डेटा का विश्लेषण करें।",
    heatmapByDate: "दिनांक अनुसार ऊर्जा खपत",
    heatmapLegendLow: "< 2.2K",
    heatmapLegendMed: "2.2K - 3.6K",
    heatmapLegendElevated: "3.6K - 4.4K",
    heatmapLegendHigh: "4.4K - 5.1K",
    heatmapLegendCritical: "> 5.1K",
    heatmapMetricEnergy: "ऊर्जा खपत (kWh)",
    heatmapMetricStress: "ग्रिड तनाव सूचकांक",
    heatmapCorrelationNote: "अत्यधिक ग्रीष्म लहर (>41°C) और भारी पंपिंग ऊर्जा उपयोग (>5.1K) के बीच मजबूत सीधा सहसंबंध देखा गया है।"
  }
};
