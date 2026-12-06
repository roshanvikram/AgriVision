"""
AgriVision AI — Comprehensive 38-Class Agronomic Knowledge Generator
Generates rich scientific, biological, cultural, organic, and chemical guidance
for all 38 classes in the New Plant Diseases Dataset (Archive 2).
Populates seed_data.py and syncs with backend/agrivision.db.
"""

import os
import sys
import json
import sqlite3

if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

KNOWLEDGE_DATA = [
    # 1. Apple Scab
    {
        "disease_code": "apple_scab",
        "crop": "Apple",
        "common_name": "Apple Scab",
        "scientific_name": "Venturia inaequalis",
        "pathogen_type": "Fungus",
        "description": "Apple scab is a major fungal disease of apples causing olive-green to black velvety spots on leaves, puckering foliar tissue, and causing corky dark lesions on fruit that reduce commercial grade.",
        "symptoms": [
            "Olive-green, velvety, circular spots with feathered margins on upper and lower leaf surfaces",
            "Puckering, curling, and distortion of young foliage",
            "Premature summer leaf drop (defoliation) weakening tree vigor",
            "Dark brown, corky, cracked scabs on fruit skin"
        ],
        "prevention": [
            "Select resistant cultivars such as Liberty, Enterprise, or Prima where feasible",
            "Shred fallen autumn leaves with a flail mower or apply 5% urea spray to accelerate decomposition",
            "Prune canopy annually during dormancy to maximize sunlight penetration and airflow"
        ],
        "cultural_control": [
            "Rake and compost or destroy all fallen orchard floor foliage",
            "Maintain wide row spacing and prune inner vertical water sprouts"
        ],
        "organic_management": [
            "Apply liquid lime sulfur or sulfur wettable powder proactively from green tip through petal fall",
            "Use Bacillus amyloliquefaciens or potassium bicarbonate as gentle protective contacts"
        ],
        "chemical_guidance": [
            "Protectants: Mancozeb or Captan applied ahead of forecasted spring rain infection periods",
            "Systemic kickbacks: Difenoconazole, Myclobutanil, or Cyprodinil (FRAC 3 & 9)",
            "Strictly adhere to pre-harvest intervals (PHI) and rotate FRAC modes to prevent resistance"
        ],
        "environmental_factors": "Prolonged leaf wetness for 6-9 hours at temperatures between 13°C and 24°C.",
        "monitoring_suggestions": [
            "Scout weekly from bud burst through petal fall using the Mills Infection Period Table",
            "Check lower spur leaves and shoot tips first"
        ],
        "sources": ["Cornell Tree Fruit IPM", "UC Davis IPM Apple", "EPPO Global Database"]
    },

    # 2. Apple Black Rot
    {
        "disease_code": "apple_black_rot",
        "crop": "Apple",
        "common_name": "Apple Black Rot (Frogeye Leaf Spot)",
        "scientific_name": "Botryosphaeria obtusa",
        "pathogen_type": "Fungus",
        "description": "Black rot attacks apple foliage as frogeye leaf spot, causes sunken limb cankers, and produces firm, rotting fruit with concentric dark rings, often leading to mummified fruit.",
        "symptoms": [
            "Small purple foliar flecks expanding into circular tan lesions with purple borders (frogeye)",
            "Sunken, dark reddish-brown cankers on scaffold limbs with cracked bark",
            "Fruit rot beginning as brown decay at calyx, turning black with concentric rings",
            "Persistent shriveled black mummified apples hanging in the winter canopy"
        ],
        "prevention": [
            "Systematically cut out and burn all dead wood, fire blight strikes, and cankered branches",
            "Remove all mummified apples during winter pruning",
            "Avoid wounding bark with orchard equipment"
        ],
        "cultural_control": [
            "Sanitize pruning tools in 70% ethanol or 10% bleach between trees",
            "Keep trees vigorous with balanced fertilization to minimize winter injury stress"
        ],
        "organic_management": [
            "Copper hydroxide applied at dormant or delayed dormant stage",
            "Sulfur or biofungicide sprays during early petal fall"
        ],
        "chemical_guidance": [
            "Fungicides: Captan, Mancozeb, Pyraclostrobin, or Thiophanate-methyl",
            "Apply starting at pink bud stage through late cover sprays"
        ],
        "environmental_factors": "Warm temperatures (20°C - 27°C) accompanied by 8-12 hours of rainfall or heavy fog.",
        "monitoring_suggestions": [
            "Inspect scaffold limbs for sunken cankers during dormancy",
            "Scout canopy for frogeye leaf spots 2-3 weeks post-bloom"
        ],
        "sources": ["Penn State Fruit Research Extension", "CABI Crop Protection Compendium"]
    },

    # 3. Apple Cedar Rust
    {
        "disease_code": "apple_cedar_rust",
        "crop": "Apple",
        "common_name": "Apple Cedar Rust",
        "scientific_name": "Gymnosporangium juniperi-virginianae",
        "pathogen_type": "Fungus",
        "description": "A heteroecious rust requiring two alternate hosts (apples and eastern red cedar / junipers). Produces vivid yellow-orange leaf lesions with tube-like spore structures on leaf undersides.",
        "symptoms": [
            "Bright orange-yellow circular spots on upper apple leaf surfaces with red halos",
            "Minute black raised specks (pycnia) appearing in spot centers",
            "Tube-like cylindrical structures (aecia) on leaf undersides protruding outward",
            "Premature leaf yellowing and dropping under heavy infection"
        ],
        "prevention": [
            "Remove alternate host red cedar (Juniperus virginiana) within 1-2 miles of orchard if possible",
            "Plant resistant apple varieties like Redfree, Liberty, or William's Pride"
        ],
        "cultural_control": [
            "Prune and destroy gelatinous orange galls (cedar apples) on nearby ornamental junipers before spring rains",
            "Maintain open tree architecture for rapid foliage drying"
        ],
        "organic_management": [
            "Sulfur or sulfur-potassium sprays applied as leaves emerge",
            "Bio-rational fungicides containing Bacillus subtilis"
        ],
        "chemical_guidance": [
            "Triazole fungicides: Myclobutanil, Fenbuconazole, or Difenoconazole (FRAC 3)",
            "Strobilurin fungicides: Trifloxystrobin or Kresoxim-methyl applied from tight cluster through first cover"
        ],
        "environmental_factors": "Temperatures between 12°C and 24°C with moist foliage for 4-6 hours following spring cedar gall gelatinization.",
        "monitoring_suggestions": [
            "Check nearby junipers for orange horn-like spore tendrils after early spring rains",
            "Scout upper apple leaves 10-14 days post-bloom"
        ],
        "sources": ["Virginia Tech Tree Fruit Guide", "Ohio State Extension Apple Pathology"]
    },

    # 4. Apple Healthy
    {
        "disease_code": "apple_healthy",
        "crop": "Apple",
        "common_name": "Healthy Apple Foliage",
        "scientific_name": "Malus domestica",
        "pathogen_type": "None",
        "description": "Robust, disease-free apple foliage displaying deep green chlorophyll saturation, intact leaf serrations, strong petiole turgor, and no biotic lesions.",
        "symptoms": [
            "Uniform dark green leaf color with crisp, clean margins",
            "Supple foliage without necrotic spots, velvety fungal patches, or orange pustules",
            "Smooth bark and healthy terminal extension shoots"
        ],
        "prevention": [
            "Maintain soil pH 6.0 - 6.8 with balanced nitrogen, calcium, and boron",
            "Follow integrated pest and disease management (IPM) scouting"
        ],
        "cultural_control": [
            "Regular winter pruning and orchard floor weed management",
            "Targeted irrigation avoiding wetting upper tree canopy"
        ],
        "organic_management": ["Proactive foliar seaweed extracts and micronutrient supplementation"],
        "chemical_guidance": ["No chemical fungicides required for healthy baseline trees"],
        "environmental_factors": "Optimal temperate growing conditions (18°C - 26°C with 6-8 hours direct sunlight).",
        "monitoring_suggestions": ["Routine bi-weekly scouting across orchard blocks"],
        "sources": ["FAO Apple Production Guidelines", "Tree Fruit IPM Compendium"]
    },

    # 5. Blueberry Healthy
    {
        "disease_code": "blueberry_healthy",
        "crop": "Blueberry",
        "common_name": "Healthy Blueberry Foliage",
        "scientific_name": "Vaccinium corymbosum",
        "pathogen_type": "None",
        "description": "Vigorous highbush/rabbiteye blueberry foliage with smooth waxy cuticles, rich emerald coloration, and no signs of anthracnose, mummy berry, or stem blight.",
        "symptoms": [
            "Vibrant green, ovate foliage with smooth waxy sheen",
            "Firm upright stems with active terminal growth",
            "No rust pustules, mummy berry blights, or marginal scorch"
        ],
        "prevention": [
            "Maintain acidic soil pH (4.5 - 5.2) using elemental sulfur or peat moss",
            "Use pine bark or sawdust mulch to protect shallow feeder roots"
        ],
        "cultural_control": [
            "Drip irrigation to keep water off delicate blossoms and foliage",
            "Annual renewal pruning to remove stems older than 5-6 years"
        ],
        "organic_management": ["Mulching with pine needles and organic fish hydrolysate"],
        "chemical_guidance": ["No intervention required for healthy bushes"],
        "environmental_factors": "Well-drained acidic soils with moderate sunshine and adequate winter chilling hours.",
        "monitoring_suggestions": ["Monitor soil pH and shoot vigor monthly"],
        "sources": ["Michigan State University Blueberry Guide", "USDA-ARS Small Fruit Research"]
    },

    # 6. Cherry Powdery Mildew
    {
        "disease_code": "cherry_powdery_mildew",
        "crop": "Cherry",
        "common_name": "Cherry Powdery Mildew",
        "scientific_name": "Podosphaera clandestina",
        "pathogen_type": "Fungus",
        "description": "A prevalent fungal foliar disease in sweet and tart cherries causing white, powdery mycelial patches on leaves and fruit, causing upward leaf curling and stunted shoot growth.",
        "symptoms": [
            "Circular patches of talcum-like white powdery fungal growth on lower leaf surfaces",
            "Upward curling, crinkling, and distortion of young terminal leaves",
            "Yellowing, browning, and premature dropping of infected leaves",
            "Web-like fungal growth on fruit causing sunken unmarketable depressions"
        ],
        "prevention": [
            "Prune dense interior shoots to facilitate air movement and reduce ambient canopy humidity",
            "Avoid excessive early-season nitrogen fertilization which spurs susceptible succulent tissue"
        ],
        "cultural_control": [
            "Prune out flag shoots (early infected overwintered terminals) in early spring",
            "Keep orchard ground cover mowed low"
        ],
        "organic_management": [
            "Potassium bicarbonate (Armicarb) or dilute horticultural stylet oils",
            "Neem oil or sulfur sprays before air temperatures exceed 30°C"
        ],
        "chemical_guidance": [
            "Sterol inhibitors (FRAC 3): Tebuconazole or Myclobutanil",
            "Quinone outside inhibitors (FRAC 11): Trifloxystrobin or Pyraclostrobin",
            "Apply at shuck fall and repeat at 10-14 day intervals until harvest"
        ],
        "environmental_factors": "Warm days (18°C - 28°C) with dry leaf surfaces but high microclimate relative humidity (>70%).",
        "monitoring_suggestions": [
            "Inspect current-season terminal shoot leaves weekly starting at petal fall",
            "Pay close attention to suckers and shaded interior limbs"
        ],
        "sources": ["Washington State University Tree Fruit", "Oregon State Plant Disease Clinic"]
    },

    # 7. Cherry Healthy
    {
        "disease_code": "cherry_healthy",
        "crop": "Cherry",
        "common_name": "Healthy Cherry Foliage",
        "scientific_name": "Prunus cerasus",
        "pathogen_type": "None",
        "description": "Intact, healthy cherry tree leaves showing balanced chlorophyll pigmentation, smooth margins with typical glandular petioles, and robust photosynthetic capacity.",
        "symptoms": [
            "Lush dark green leaves with symmetrical serrations",
            "Supple foliage free from powdery white mildew, brown shot-holes, or leaf spot yellowing",
            "Healthy fruit clusters without skin blemishes or mold"
        ],
        "prevention": ["Prune during dry summer weather to avoid bacterial canker infection"],
        "cultural_control": ["Drip irrigate at soil level and maintain well-drained orchard loam"],
        "organic_management": ["Compost tea and balanced bio-fertilizers"],
        "chemical_guidance": ["No chemical treatment needed"],
        "environmental_factors": "Temperate climate with adequate chilling hours and moderate spring warmth.",
        "monitoring_suggestions": ["Bi-weekly checks through bloom and harvest phases"],
        "sources": ["CABI Prunus Compendium", "UC Davis Stone Fruit Guidelines"]
    },

    # 8. Corn Gray Leaf Spot
    {
        "disease_code": "corn_gray_leaf_spot",
        "crop": "Corn",
        "common_name": "Corn Gray Leaf Spot",
        "scientific_name": "Cercospora zeae-maydis",
        "pathogen_type": "Fungus",
        "description": "One of the most destructive foliar diseases of maize worldwide. Characterized by rectangular, blocky necrotic lesions restricted by parallel leaf veins, leading to severe blighting.",
        "symptoms": [
            "Small tan pinpoint lesions with yellow halos expanding into blocky rectangular stripes",
            "Lesion boundaries strictly delimited by major parallel leaf veins",
            "Lesions turning gray during periods of active sporulation in humid mornings",
            "Extensive coalescence of lesions causing entire leaf death and premature stalk lodging"
        ],
        "prevention": [
            "Plant resistant or moderately resistant corn hybrids",
            "Rotate out of corn for 1-2 seasons to allow infested residue to decompose",
            "Conventional tillage where acceptable to bury infested corn stover"
        ],
        "cultural_control": [
            "Manage plant population density to ensure canopy air circulation",
            "Balance soil potassium and nitrogen to promote stalk strength"
        ],
        "organic_management": [
            "Copper formulations applied preventatively before tasseling",
            "Trichoderma-based biofungicides applied at early whorl stage"
        ],
        "chemical_guidance": [
            "Dual-action triazole + strobilurin mixtures: Azoxystrobin + Propiconazole (FRAC 11 + 3)",
            "Pyraclostrobin + Fluxapyroxad applied at VT-R1 (tasseling to early silking) growth stage"
        ],
        "environmental_factors": "Temperatures of 24°C - 32°C combined with persistent high relative humidity (>90%) for over 12 hours.",
        "monitoring_suggestions": [
            "Scout lower leaves beginning 2-3 weeks prior to tasseling",
            "Evaluate hybrid response if lesions reach ear leaf before pollination"
        ],
        "sources": ["Purdue Extension Field Crop Pathology", "Iowa State IPM Corn Guide"]
    },

    # 9. Corn Common Rust
    {
        "disease_code": "corn_common_rust",
        "crop": "Corn",
        "common_name": "Corn Common Rust",
        "scientific_name": "Puccinia sorghi",
        "pathogen_type": "Fungus",
        "description": "Fungal rust producing powdery cinnamon-brown to golden-brown pustules on both upper and lower corn leaf surfaces, reducing active photosynthetic area.",
        "symptoms": [
            "Oval to elongated cinnamon-brown pustules scattered across both upper and lower leaf surfaces",
            "Pustules rupture epidermal leaf tissue revealing powdery reddish-brown urediniospores",
            "Pustules turning brownish-black (teliospores) late in the season",
            "Foliar chlorosis and leaf tip burn under severe pressure"
        ],
        "prevention": [
            "Plant corn hybrids with Rp gene-mediated rust resistance",
            "Plant early in the season to evade southern spore storm winds"
        ],
        "cultural_control": [
            "Maintain optimal crop nutrition with balanced N-P-K",
            "Avoid excessive late-season irrigation"
        ],
        "organic_management": [
            "Sulfur-based fungicides applied at earliest detection of pustules",
            "Foliar bio-stimulants to strengthen leaf cuticle thickness"
        ],
        "chemical_guidance": [
            "Triazoles: Tebuconazole, Propiconazole, or Tetraconazole (FRAC 3)",
            "Strobilurins: Azoxystrobin or Pyraclostrobin (FRAC 11)",
            "Economic threshold: Apply if rust covers >5% of leaves above ear leaf prior to dough stage"
        ],
        "environmental_factors": "Cool to moderate temperatures (16°C - 24°C) with high relative humidity and 6+ hours of dew.",
        "monitoring_suggestions": [
            "Inspect middle and upper leaves from V8 stage through R2 (blister stage)",
            "Rub suspect spots with a white cloth to verify reddish spore powder"
        ],
        "sources": ["University of Illinois Corn Pathology", "FAO Maize Crop Guide"]
    },

    # 10. Corn Northern Leaf Blight
    {
        "disease_code": "corn_leaf_blight",
        "crop": "Corn",
        "common_name": "Corn Northern Leaf Blight",
        "scientific_name": "Exserohilum turcicum",
        "pathogen_type": "Fungus",
        "description": "Destructive foliar disease causing large, elongated cigar-shaped grayish-green to tan lesions that can quickly devastate corn canopy during grain filling.",
        "symptoms": [
            "Long, elliptical, cigar-shaped necrotic lesions (2.5 to 15 cm long) on foliage",
            "Lesions start grayish-green, turning tan with dark olive sporulation in damp weather",
            "Lesions cross leaf veins freely unlike gray leaf spot",
            "Rapid leaf wilting and canopy blighting leading to poor grain fill"
        ],
        "prevention": [
            "Select hybrids with single-gene (Ht) or polygenic resistance",
            "Practice minimum 1-year non-host crop rotation (soybeans, alfalfa)"
        ],
        "cultural_control": [
            "Incorporate residue post-harvest in high-tillage operations",
            "Avoid overhead sprinkler irrigation late in the evening"
        ],
        "organic_management": [
            "Prophylactic copper hydroxide sprays",
            "Bacillus-based biofungicides applied at early vegetative stages"
        ],
        "chemical_guidance": [
            "Fungicides: Azoxystrobin, Pyraclostrobin, Propiconazole, or Benzovindiflupyr",
            "Apply at VT/R1 stage when lesions appear on 3rd leaf below ear or higher"
        ],
        "environmental_factors": "Moderate temperatures (18°C - 27°C) with 6-12 hours of leaf wetness from rain or persistent dew.",
        "monitoring_suggestions": [
            "Scout weekly from V10 through blister stage",
            "Focus on lower leaves first in river bottoms and shaded valleys"
        ],
        "sources": ["CIMMYT Maize Pathology", "Purdue Extension NLB Guide"]
    },

    # 11. Corn Healthy
    {
        "disease_code": "corn_healthy",
        "crop": "Corn",
        "common_name": "Healthy Corn Foliage",
        "scientific_name": "Zea mays",
        "pathogen_type": "None",
        "description": "Sturdy, healthy maize plant exhibiting broad, arched emerald leaves, clear parallel veining, thick stalks, and uninhibited photosynthetic capacity.",
        "symptoms": [
            "Broad, deep green leaves with crisp margins and parallel veins",
            "No cigar-shaped blights, rust pustules, or rectangular necrotic lesions",
            "Vigorous brace roots, thick stalks, and healthy tassel/silk development"
        ],
        "prevention": ["Soil testing and side-dressing nitrogen based on yield potential"],
        "cultural_control": ["Proper seed spacing (30-inch rows) and weed control"],
        "organic_management": ["Legume green manure cover crops"],
        "chemical_guidance": ["No chemical treatment needed"],
        "environmental_factors": "Warm days (25°C - 32°C), fertile loam soil, and adequate rainfall (20-25 inches/season).",
        "monitoring_suggestions": ["Standard growth stage assessments (V4, V8, VT, R1, R3)"],
        "sources": ["FAO Maize Agronomy", "USDA Agricultural Research Service"]
    },

    # 12. Grape Black Rot
    {
        "disease_code": "grape_black_rot",
        "crop": "Grape",
        "common_name": "Grape Black Rot",
        "scientific_name": "Guignardia bidwellii",
        "pathogen_type": "Fungus",
        "description": "Highly destructive vineyard fungal disease causing circular reddish-brown leaf spots with black fruiting bodies (pycnidia) and turning juicy grape berries into hard, shriveled black mummies.",
        "symptoms": [
            "Circular reddish-brown leaf spots with dark margins and ring of tiny black dots (pycnidia)",
            "Black elliptical sunken cankers on green shoots and petioles",
            "Grape berries turn brown, soften, and shrivel into hard, wrinkled black mummies within days",
            "Mummified berries remain stubbornly attached to grape clusters"
        ],
        "prevention": [
            "Prune out and destroy all mummified berries and infected canes during winter pruning",
            "Canopy management: Trellis training and leaf pulling around fruit zones to promote fast drying"
        ],
        "cultural_control": [
            "Mow vineyard rows and disk fallen debris into the soil before bud break",
            "Orient vineyard rows parallel to prevailing winds for air flow"
        ],
        "organic_management": [
            "Fixed copper sprays applied early from 1-inch shoot growth",
            "Liquid lime sulfur applied before bud break"
        ],
        "chemical_guidance": [
            "Protectants: Mancozeb or Captan applied from bud break through 4 weeks post-bloom",
            "Systemics: Myclobutanil, Tebuconazole, or Kresoxim-methyl (FRAC 3 & 11)"
        ],
        "environmental_factors": "Warm temperatures (21°C - 27°C) accompanied by 6-9 hours of continuous leaf wetness.",
        "monitoring_suggestions": [
            "Inspect lower canopy leaves 2-3 weeks post-bloom",
            "Check clusters every 5-7 days from bloom through bunch closure"
        ],
        "sources": ["Cornell Viticulture & Enology", "UC Davis IPM Grape", "OIV Guidelines"]
    },

    # 13. Grape Esca (Black Measles)
    {
        "disease_code": "grape_esca_measles",
        "crop": "Grape",
        "common_name": "Grape Esca (Black Measles)",
        "scientific_name": "Phaeomoniella chlamydospora & Fomitiporia mediterranea",
        "pathogen_type": "Fungus",
        "description": "A complex fungal trunk disease causing distinctive 'tiger-stripe' foliar chlorosis and necrosis, berry spotting ('measles'), and wood vascular necrosis leading to apoplexy (sudden vine collapse).",
        "symptoms": [
            "'Tiger-stripe' foliar pattern: interveinal yellow to reddish necrotic stripes bounded by green veins",
            "Small dark purple to black spots ('measles') sprinkled across berry skin",
            "Dark brown wood streaking and white spongy rot inside trunk cross-sections",
            "Apoplexy: Sudden, catastrophic wilting and drying of whole vines in mid-summer heat"
        ],
        "prevention": [
            "Delay winter pruning until late winter / early spring when wounds heal faster",
            "Paint all large pruning cuts (>2 cm) with wound sealant or paste containing Trichoderma",
            "Use certified disease-free rootstocks and nursery bench grafts"
        ],
        "cultural_control": [
            "Double-pruning or remedial surgery: Cut back trunk below necrotic wood into healthy white tissue",
            "Sanitize pruning shears with 70% alcohol between vines"
        ],
        "organic_management": [
            "Trichoderma atroviride bio-protective vine pruning wound sprays",
            "Foliar applications of marine extracts to support vine stress recovery"
        ],
        "chemical_guidance": [
            "No curative systemic chemical exists for vascular trunk fungi",
            "Pruning wound protectants: Thiophanate-methyl paste or pyraclostrobin sealants"
        ],
        "environmental_factors": "Water stress and hot summer spells (above 30°C) triggering systemic toxins from wood fungi.",
        "monitoring_suggestions": [
            "Map symptomatic vines in mid to late summer during berry verasion",
            "Flag vines for corrective winter surgery or trunk renewal"
        ],
        "sources": ["EPPO Esca Monograph", "UC IPM Grape Black Measles", "INRAE Viticulture"]
    },

    # 14. Grape Leaf Blight
    {
        "disease_code": "grape_leaf_blight",
        "crop": "Grape",
        "common_name": "Grape Leaf Blight (Isariopsis)",
        "scientific_name": "Pseudocercospora cladosporioides",
        "pathogen_type": "Fungus",
        "description": "Foliar fungal disease characterized by irregular reddish-brown necrotic leaf patches with olivaceous velvety mold on undersides, leading to premature vineyard defoliation.",
        "symptoms": [
            "Irregular, angular reddish-brown to dark brown blotches on leaf lamina",
            "Dark olive velvety spore mats on the lower leaf surface under humid conditions",
            "Marginal leaf curling, scorching, and progressive defoliation from base upward",
            "Weakened cane maturation and poor berry sugar accumulation"
        ],
        "prevention": [
            "Canopy management: Shoot thinning, hedging, and lateral removal to optimize sunlight",
            "Destroy fallen leaves after autumn leaf fall"
        ],
        "cultural_control": [
            "Avoid overhead irrigation in vineyard",
            "Balanced potassium and zinc foliar nutrition"
        ],
        "organic_management": ["Bordeaux mixture or copper oxychloride applied post-harvest"],
        "chemical_guidance": [
            "Broad spectrum fungicides: Mancozeb, Chlorothalonil, or Azoxystrobin",
            "Apply when warm humid weather persists during late summer"
        ],
        "environmental_factors": "High humidity (>85%) and warm temperatures (24°C - 30°C) with dense vine canopies.",
        "monitoring_suggestions": ["Inspect interior shaded leaves starting 4 weeks post-veraison"],
        "sources": ["CABI Crop Protection Compendium", "Indian Council of Agricultural Research Viticulture"]
    },

    # 15. Grape Healthy
    {
        "disease_code": "grape_healthy",
        "crop": "Grape",
        "common_name": "Healthy Grape Foliage",
        "scientific_name": "Vitis vinifera",
        "pathogen_type": "None",
        "description": "Thriving grapevine leaves exhibiting deep emerald lobed blades, prominent palmate venation, robust canes, and flawless cluster development.",
        "symptoms": [
            "Uniform vibrant green lobed leaves with intact margins",
            "No black rot spots, tiger striping, or downy/powdery white mildew",
            "Smooth canes with healthy lignification (browning) going into dormancy"
        ],
        "prevention": ["Maintain balanced shoot density (12-15 shoots per meter of cordon)"],
        "cultural_control": ["Careful deficit irrigation and leaf pulling around fruit zones"],
        "organic_management": ["Compost mulching and cover cropping (clover/vetch)"],
        "chemical_guidance": ["No fungicide intervention needed"],
        "environmental_factors": "Sunny Mediterranean or warm temperate climate with well-aerated gravelly soils.",
        "monitoring_suggestions": ["Weekly visual inspections across vine rows"],
        "sources": ["OIV Best Viticultural Practices", "UC Davis Viticulture Extension"]
    },

    # 16. Orange Citrus Greening
    {
        "disease_code": "orange_citrus_greening",
        "crop": "Orange",
        "common_name": "Citrus Greening (Huanglongbing / HLB)",
        "scientific_name": "Candidatus Liberibacter asiaticus",
        "pathogen_type": "Bacteria",
        "description": "The most catastrophic citrus disease globally. Vector-transmitted by Asian citrus psyllids, it causes asymmetric foliar blotchy mottle, yellow veins, small lopsided bitter fruit, and eventual tree death.",
        "symptoms": [
            "Asymmetric yellow blotchy mottle on leaves crossing veins irregularly (not mirrored across midrib)",
            "Thickened, corky, raised veins (vein yellowing and corking)",
            "Small, misshapen, lopsided fruit that stays green at the stylar end (inverted coloration)",
            "Extremely bitter, salty juice with aborted, blackened seeds",
            "Severe twig dieback and progressive tree decline"
        ],
        "prevention": [
            "Plant only certified disease-free nursery stock grown in insect-proof screened structures",
            "Strict regional quarantine enforcement against unregulated citrus and plant transfers",
            "Area-wide vector control of Asian citrus psyllid (Diaphorina citri)"
        ],
        "cultural_control": [
            "Prompt scouting and immediate removal/destruction of PCR-confirmed infected trees",
            "Intensive nutritional support (foliar zinc, manganese, iron, boron) to prolong productive life"
        ],
        "organic_management": [
            "Release of parasitic wasps (Tamarixia radiata) for biological psyllid suppression",
            "Horticultural mineral oils and kaolin clay barrier sprays to deter psyllid feeding"
        ],
        "chemical_guidance": [
            "Vector control: Systemic neonicotinoids (Imidacloprid) on young trees",
            "Foliar sprays: Pyrethroids, spinosad, or organophosphates timed to new flush flushes",
            "Trunk injection: Oxytetracycline (where legally approved by regulatory agencies)"
        ],
        "environmental_factors": "Flourishes in tropical and subtropical citrus belts; optimal psyllid reproduction at 25°C - 30°C.",
        "monitoring_suggestions": [
            "Scout new growth flushes monthly for psyllid nymphs at 45-degree angle feeding posture",
            "Conduct seasonal leaf tissue PCR diagnostics on blotchy mottle leaves"
        ],
        "sources": ["USDA-APHIS HLB Action Plan", "University of Florida IFAS Citrus REC", "FAO Citrus Health"]
    },

    # 17. Peach Bacterial Spot
    {
        "disease_code": "peach_bacterial_spot",
        "crop": "Peach",
        "common_name": "Peach Bacterial Spot",
        "scientific_name": "Xanthomonas arboricola pv. pruni",
        "pathogen_type": "Bacteria",
        "description": "Bacterial disease causing angular purple-black foliar spots that drop out creating a shot-hole appearance, twig cankers, and deep cracked pitting on peach fruit.",
        "symptoms": [
            "Small angular, water-soaked foliar spots turning purple-brown to black",
            "Dead center tissue drops out, leaving classic 'shot-hole' perforations in leaf lamina",
            "Severe leaf yellowing at leaf tips and premature defoliation",
            "Deep, sunken, cracked, gum-oozing black craters on peach fruit surfaces"
        ],
        "prevention": [
            "Plant resistant or tolerant peach cultivars (e.g., Clayton, Candor, Biscoe)",
            "Avoid planting in sandy soils without windbreaks where windblown sand abrades tissue"
        ],
        "cultural_control": [
            "Avoid excessive spring nitrogen which triggers susceptible vigorous succulent shoots",
            "Prune out infected twig cankers during winter"
        ],
        "organic_management": [
            "Fixed copper sprays applied at leaf fall and dormant bud stages",
            "Bacteriophage preparations targeting Xanthomonas pruni"
        ],
        "chemical_guidance": [
            "Oxytetracycline (Mycoshield) applied weekly from shuck split to petal fall",
            "Low-dose copper hydroxide rotated with antibiotic treatments to minimize foliar phytotoxicity"
        ],
        "environmental_factors": "Frequent driving rains with wind and warm temperatures (21°C - 29°C).",
        "monitoring_suggestions": [
            "Inspect terminal leaves starting at shuck split, especially on windward orchard borders"
        ],
        "sources": ["Clemson Peach Guide", "North Carolina State Extension Fruit Pathology"]
    },

    # 18. Peach Healthy
    {
        "disease_code": "peach_healthy",
        "crop": "Peach",
        "common_name": "Healthy Peach Foliage",
        "scientific_name": "Prunus persica",
        "pathogen_type": "None",
        "description": "Vibrant, lanceolate peach leaves with rich green coloration, crisp serrated margins, smooth reddish bark, and no leaf curl or shot-hole lesions.",
        "symptoms": [
            "Long, lanceolate emerald leaves with glossy surface and intact margins",
            "Absence of reddened distorted leaf curls (Taphrina) or angular shot holes",
            "Vigorous 1-year-old fruiting red wood with firm flower and fruit buds"
        ],
        "prevention": ["Annual open-center (vase) pruning to optimize light interception"],
        "cultural_control": ["Drip irrigation and organic orchard floor mulching"],
        "organic_management": ["Balanced compost and foliar kelp extract"],
        "chemical_guidance": ["No bactericide or fungicide sprays needed for healthy canopy"],
        "environmental_factors": "Warm temperate climate with adequate winter chilling hours and low summer humidity.",
        "monitoring_suggestions": ["Bi-weekly checks through peach fruit development"],
        "sources": ["UC Davis Fruit & Nut Research", "FAO Peach Production"]
    },

    # 19. Pepper Bell Bacterial Spot
    {
        "disease_code": "pepper_bacterial_spot",
        "crop": "Pepper",
        "common_name": "Bell Pepper Bacterial Spot",
        "scientific_name": "Xanthomonas euvesicatoria",
        "pathogen_type": "Bacteria",
        "description": "Severe seed- and rain-borne bacterial disease of bell peppers producing water-soaked angular spots that turn brown with yellow halos, causing extensive defoliation and sunscald.",
        "symptoms": [
            "Small, water-soaked, angular blisters on lower leaf surface",
            "Lesions turn brown, slightly raised on undersides with chlorotic yellow borders",
            "Extensive lower leaf drop exposing developing fruit to sunscald",
            "Rough, raised warty scab lesions on bell pepper fruit"
        ],
        "prevention": [
            "Use certified disease-free seed tested for Xanthomonas or hot-water treated seed (50°C for 25 min)",
            "Plant resistant bell pepper hybrids with multiple race resistance (X1-X10)"
        ],
        "cultural_control": [
            "Maintain 2-3 year crop rotation away from solanaceous crops (tomatoes, eggplants)",
            "Never work or cultivate fields when pepper foliage is wet from dew or rain"
        ],
        "organic_management": [
            "Copper bactericides combined with systemic acquired resistance (SAR) inducers like Regalia",
            "Bacillus subtilis or Bacillus amyloliquefaciens foliar sprays"
        ],
        "chemical_guidance": [
            "Fixed copper (copper hydroxide) tank-mixed with Mancozeb to enhance bacterial kill",
            "Acibenzolar-S-methyl (Actigard) to stimulate natural plant defense mechanisms"
        ],
        "environmental_factors": "Warm temperatures (24°C - 30°C) with driving rain storms and high humidity (>85%).",
        "monitoring_suggestions": [
            "Scout transplant trays prior to field planting",
            "Check lower canopy weekly during rainy periods"
        ],
        "sources": ["University of Florida Pepper Pathology", "Cornell Vegetable MD", "CABI Xanthomonas"]
    },

    # 20. Pepper Bell Healthy
    {
        "disease_code": "pepper_healthy",
        "crop": "Pepper",
        "common_name": "Healthy Bell Pepper Foliage",
        "scientific_name": "Capsicum annuum",
        "pathogen_type": "None",
        "description": "Vibrant bell pepper foliage showing broad, shiny dark-green leaves, crisp leaf veins, sturdy upright stems, and abundant blossom and fruit sets.",
        "symptoms": [
            "Smooth, lustrous, dark-green leaves without water-soaked spots or chlorosis",
            "Stout central stem with strong branching framework",
            "Uniform fruit development without warty scabs or blossom end rot"
        ],
        "prevention": ["Maintain consistent soil moisture and calcium balance to prevent physiological disorders"],
        "cultural_control": ["Plastic mulch with drip irrigation for clean soil barriers"],
        "organic_management": ["Humic acid soil drenches and foliar calcium sprays"],
        "chemical_guidance": ["No chemical treatment required"],
        "environmental_factors": "Warm growing season (21°C - 29°C) with fertile, well-draining sandy loam.",
        "monitoring_suggestions": ["Weekly visual crop scouting during vegetative and fruit-fill phases"],
        "sources": ["FAO Vegetable Production", "UC Davis Postharvest & Production Pepper"]
    },

    # 21. Potato Early Blight
    {
        "disease_code": "potato_early_blight",
        "crop": "Potato",
        "common_name": "Potato Early Blight",
        "scientific_name": "Alternaria solani",
        "pathogen_type": "Fungus",
        "description": "Common foliar fungal disease of potatoes characterized by dark brown concentric 'target-board' lesions on older leaves, accelerating senescence and reducing tuber yield.",
        "symptoms": [
            "Dark brown to black circular lesions exhibiting concentric ring patterns (target-board appearance)",
            "Prominent yellow chlorotic halo surrounding expanding lesions",
            "Premature drying and dropping of lower canopy foliage progressing upward",
            "Sunken, dark, dry corky rot lesions on potato tubers"
        ],
        "prevention": [
            "Maintain 3-year crop rotation with non-solanaceous crops (cereals, legumes)",
            "Ensure balanced nitrogen fertilization; avoid nutrient stress during tuber bulking"
        ],
        "cultural_control": [
            "Avoid overhead irrigation especially late in the day",
            "Destroy potato cull piles and destroy volunteer potato plants around field edges"
        ],
        "organic_management": [
            "Copper octanoate or copper hydroxide applied protectively",
            "Bio-rational fungicides based on Bacillus amyloliquefaciens"
        ],
        "chemical_guidance": [
            "Protectants: Chlorothalonil or Mancozeb applied every 7-10 days",
            "Systemics: Azoxystrobin, Boscalid, or Difenoconazole rotated by FRAC groups"
        ],
        "environmental_factors": "Warm temperatures (24°C - 29°C) alternating between wet leaf periods and dry sunny intervals.",
        "monitoring_suggestions": [
            "Scout lower leaves beginning at canopy closure",
            "Monitor during cloudy periods with extended morning dew"
        ],
        "sources": ["University of Idaho Potato Pathology", "CIP International Potato Center"]
    },

    # 22. Potato Late Blight
    {
        "disease_code": "potato_late_blight",
        "crop": "Potato",
        "common_name": "Potato Late Blight",
        "scientific_name": "Phytophthora infestans",
        "pathogen_type": "Oomycete",
        "description": "The catastrophic disease responsible for the Irish Potato Famine. A fast-moving water mold that causes water-soaked blackening of leaves, white sporulation on undersides, and tuber rot.",
        "symptoms": [
            "Water-soaked, irregular pale-green lesions rapidly turning purplish-black",
            "Delicate white cottony sporulation visible on leaf undersides in high humidity",
            "Rapid stem lesions leading to complete canopy collapse in 7-10 days",
            "Granular, coppery-brown dry rot extending into potato tuber flesh"
        ],
        "prevention": [
            "Plant only certified disease-free seed potatoes",
            "Eliminate all cull potato piles and volunteer potatoes before spring emergence",
            "Use late blight forecasting models (e.g., BlightCast, Simphyt)"
        ],
        "cultural_control": [
            "Hilling soil generously over potato rows to create an 8-inch barrier against spore wash",
            "Kill potato vines completely (desiccation) 2-3 weeks before harvest to prevent tuber infection"
        ],
        "organic_management": [
            "Bordeaux mixture or copper hydroxide applied immediately prior to cool rainy spells",
            "Prophylactic bio-fungicides applied at canopy closure"
        ],
        "chemical_guidance": [
            "Oomycete specifics: Dimethomorph, Cyazofamid, Fluopicolide, or Mandipropamid",
            "Apply at 5-7 day intervals when local blight warnings are triggered"
        ],
        "environmental_factors": "Cool, wet weather (12°C - 20°C) with relative humidity >90% or persistent rain and fog.",
        "monitoring_suggestions": [
            "Scout low-lying field areas, field edges, and dense canopy pockets twice weekly",
            "Act immediately upon local agricultural extension blight alerts"
        ],
        "sources": ["EuroBlight Network", "Cornell Late Blight Decision Support", "CIP Potato Pathology"]
    },

    # 23. Potato Healthy
    {
        "disease_code": "potato_healthy",
        "crop": "Potato",
        "common_name": "Healthy Potato Foliage",
        "scientific_name": "Solanum tuberosum",
        "pathogen_type": "None",
        "description": "Robust potato haulms with dense, compound green leaves, strong petioles, healthy blossoming, and vigorous subterranean tuber bulking.",
        "symptoms": [
            "Rich green, pinnately compound leaflets with crisp margins",
            "Absence of target spots, water-soaked blights, or mosaic mottling",
            "Sturdy upright haulms supporting active tuber formation"
        ],
        "prevention": ["Soil testing and balanced N-P-K-S fertility with adequate potassium"],
        "cultural_control": ["Uniform soil hilling and drip/furrow moisture management"],
        "organic_management": ["Compost teas and seaweed foliar sprays"],
        "chemical_guidance": ["No fungicide intervention required"],
        "environmental_factors": "Cool temperate climate (15°C - 22°C) with loose, well-draining sandy loam soil.",
        "monitoring_suggestions": ["Weekly visual inspection from emergence through flowering"],
        "sources": ["FAO Potato Field Guide", "USDA Agricultural Research Service"]
    },

    # 24. Raspberry Healthy
    {
        "disease_code": "raspberry_healthy",
        "crop": "Raspberry",
        "common_name": "Healthy Raspberry Foliage",
        "scientific_name": "Rubus idaeus",
        "pathogen_type": "None",
        "description": "Vibrant raspberry canes displaying trifoliate/pinnate serrated green leaves with silver-white undersides, firm primocanes, and disease-free floricane fruit sets.",
        "symptoms": [
            "Vigorous bright green leaves with distinct white-pubescent undersides",
            "Erect, supple primocanes with healthy bark and thorn structure",
            "No spur blight lesions, yellow rust pustules, or powdery mildew"
        ],
        "prevention": ["Trellising and cane spacing to maximize airflow and sunlight"],
        "cultural_control": ["Prune out spent floricanes immediately after summer harvest"],
        "organic_management": ["Wood chip mulching and organic compost"],
        "chemical_guidance": ["No chemical treatment required"],
        "environmental_factors": "Cool temperate climate with rich, moist, well-draining loam (pH 5.8 - 6.5).",
        "monitoring_suggestions": ["Monitor primocane emergence and floricane flowering weekly"],
        "sources": ["Penn State Bramble Production", "CABI Rubus Compendium"]
    },

    # 25. Soybean Healthy
    {
        "disease_code": "soybean_healthy",
        "crop": "Soybean",
        "common_name": "Healthy Soybean Foliage",
        "scientific_name": "Glycine max",
        "pathogen_type": "None",
        "description": "Vigorous trifoliate soybean leaves with intense emerald color, clean veins, active Rhizobium nitrogen-fixing root nodules, and abundant pod set.",
        "symptoms": [
            "Uniform trifoliate green leaves free from chlorosis or necrotic spotting",
            "Supple foliage without frogeye spots, Asian rust pustules, or mosaic mottling",
            "Erect bushy canopy with well-developed flowers and developing pods"
        ],
        "prevention": ["Seed inoculation with Bradyrhizobium japonicum at planting"],
        "cultural_control": ["Standard row spacing (15-30 inches) and weed management"],
        "organic_management": ["Crop rotation with corn and cover crops (cereal rye)"],
        "chemical_guidance": ["No chemical intervention needed"],
        "environmental_factors": "Warm temperate to subtropical conditions (20°C - 30°C) with balanced rainfall.",
        "monitoring_suggestions": ["Scout at V3, R1 (flowering), and R3 (pod set) stages"],
        "sources": ["Iowa State Soybean Pathology", "USDA-ARS Soybean Research"]
    },

    # 26. Squash Powdery Mildew
    {
        "disease_code": "squash_powdery_mildew",
        "crop": "Squash",
        "common_name": "Squash Powdery Mildew",
        "scientific_name": "Podosphaera xanthii",
        "pathogen_type": "Fungus",
        "description": "Ubiquitous cucurbit disease causing conspicuous talcum powder-like white fungal colonies on both surfaces of squash leaves, leading to premature leaf yellowing and fruit sunscald.",
        "symptoms": [
            "White circular powdery fungal talc spots on upper and lower leaf surfaces and petioles",
            "Spots expand and coalesce into a continuous white mycelial coating across entire leaf",
            "Infected leaves turn yellow, then brown, brittle, and desiccated ('crisp')",
            "Loss of canopy causes sunscald and premature ripening of squash fruit"
        ],
        "prevention": [
            "Plant powdery mildew-resistant squash varieties (e.g., PMR cultivars)",
            "Plant with generous spacing (4-6 feet between rows) for airflow"
        ],
        "cultural_control": [
            "Avoid overhead irrigation; use drip tape beneath mulch",
            "Promptly incorporate or remove crop residues after final harvest"
        ],
        "organic_management": [
            "Potassium bicarbonate (MilStop) applied at first sign of white spots",
            "Horticultural mineral oils, neem oil, or dilute sulfur sprays (do not apply sulfur above 30°C)",
            "Dilute milk/water spray (20-40% milk) has proven efficacy via photo-sensitizing compounds"
        ],
        "chemical_guidance": [
            "Systemic fungicides: Triflumizole, Myclobutanil, or Cyflufenamid (FRAC 3 & U6)",
            "Rotate chemical modes of action every application to prevent rapid resistance buildup"
        ],
        "environmental_factors": "Warm days (20°C - 27°C) with dense shade and high relative humidity (50-90%), does NOT require free water.",
        "monitoring_suggestions": [
            "Inspect underside of oldest, shaded crown leaves weekly starting at fruit set"
        ],
        "sources": ["Cornell Cucurbit IPM", "UC Davis Vegetable Research & Information Center"]
    },

    # 27. Strawberry Leaf Scorch
    {
        "disease_code": "strawberry_leaf_scorch",
        "crop": "Strawberry",
        "common_name": "Strawberry Leaf Scorch",
        "scientific_name": "Diplocarpon earlianum",
        "pathogen_type": "Fungus",
        "description": "Foliar disease producing numerous small, irregular dark-purple spots that coalesce and cause strawberry leaves to turn reddish-purple and brown, appearing scorched by fire.",
        "symptoms": [
            "Numerous small, irregular purple to dark-brown spots on upper leaf surfaces without white centers",
            "Spots coalesce, turning the entire leaf purplish, then brown and dry ('scorched' look)",
            "Leaf margins curl upward and die prematurely",
            "Dark streaking on fruit stalks leading to small, seedy, unmarketable berries"
        ],
        "prevention": [
            "Plant certified disease-free strawberry plugs or bare-root plants",
            "Select scorch-tolerant cultivars (e.g., Allstar, Earliglow)"
        ],
        "cultural_control": [
            "Mow and renovate matted row plantings immediately after harvest",
            "Use straw mulch to prevent soil-splashing rain droplets onto foliage",
            "Avoid overhead sprinkler irrigation"
        ],
        "organic_management": [
            "Fixed copper sprays applied in early spring prior to blossom opening",
            "Bacillus subtilis bio-fungicide sprays"
        ],
        "chemical_guidance": [
            "Protectants: Captan or Thiram applied from emergence through bloom",
            "Systemics: Pyraclostrobin, Boscalid, or Azoxystrobin (FRAC 11 & 7)"
        ],
        "environmental_factors": "Prolonged leaf wetness (6-12 hours) and warm temperatures (20°C - 26°C).",
        "monitoring_suggestions": [
            "Check older foliage in early spring and again in late summer post-renovation"
        ],
        "sources": ["North Carolina State Strawberry Guide", "University of Florida Strawberry Pathology"]
    },

    # 28. Strawberry Healthy
    {
        "disease_code": "strawberry_healthy",
        "crop": "Strawberry",
        "common_name": "Healthy Strawberry Foliage",
        "scientific_name": "Fragaria ananassa",
        "pathogen_type": "None",
        "description": "Vibrant, trifoliate strawberry foliage with rich green coloration, clean serrated leaflets, strong petioles, and healthy crown development.",
        "symptoms": [
            "Glossy, dark-green trifoliate leaves with clean, crisp margins",
            "Absence of purple scorch spots, powdery mildew, or angular leaf spots",
            "Robust crown with healthy white feeder roots and vigorous runner production"
        ],
        "prevention": ["Maintain slightly acidic soil (pH 6.0 - 6.5) with excellent drainage"],
        "cultural_control": ["Raised plastic-mulched beds with drip irrigation fertigation"],
        "organic_management": ["Pine straw mulching and foliar fish hydrolysate"],
        "chemical_guidance": ["No chemical treatment required"],
        "environmental_factors": "Temperate climate with ample sunshine and well-draining sandy loam.",
        "monitoring_suggestions": ["Scout crowns and runners weekly throughout harvest season"],
        "sources": ["FAO Small Fruits Guide", "UC Davis Strawberry IPM"]
    },

    # 29. Tomato Bacterial Spot
    {
        "disease_code": "tomato_bacterial_spot",
        "crop": "Tomato",
        "common_name": "Tomato Bacterial Spot",
        "scientific_name": "Xanthomonas vesicatoria",
        "pathogen_type": "Bacteria",
        "description": "Major bacterial disease affecting tomato foliage and fruit. Causes small, dark, water-soaked spots with yellow halos, leading to severe defoliation, sunburn, and scabby fruit lesions.",
        "symptoms": [
            "Small (less than 3 mm), dark brown to black water-soaked spots on foliage",
            "Spots surrounded by yellow chlorotic halos, often clustered near leaf edges",
            "Leaflets turn yellow, brown, and drop prematurely (extensive canopy thinning)",
            "Small, raised, blister-like brown scabs with sunken margins on tomato fruit"
        ],
        "prevention": [
            "Use certified pathogen-free seed or hot-water seed treatment (50°C for 25 min)",
            "Plant resistant tomato varieties where available"
        ],
        "cultural_control": [
            "Never work or cultivate fields while tomato foliage is wet",
            "Maintain 2-3 year crop rotation away from solanaceous plants"
        ],
        "organic_management": [
            "Copper hydroxide combined with Bacillus amyloliquefaciens or bacteriophage products",
            "Plant defense activators like Reynoutria sachalinensis extract (Regalia)"
        ],
        "chemical_guidance": [
            "Fixed copper + Mancozeb tank mixes for synergistic bacterial efficacy",
            "Acibenzolar-S-methyl (Actigard) to activate plant systemic defenses"
        ],
        "environmental_factors": "Warm temperatures (24°C - 30°C) with persistent heavy rain showers and high humidity.",
        "monitoring_suggestions": [
            "Inspect transplants thoroughly prior to planting in field",
            "Scout lower leaves weekly during warm rainy spells"
        ],
        "sources": ["University of Florida Tomato IPM", "Purdue Vegetable Diseases", "CABI Xanthomonas"]
    },

    # 30. Tomato Early Blight
    {
        "disease_code": "tomato_early_blight",
        "crop": "Tomato",
        "common_name": "Tomato Early Blight",
        "scientific_name": "Alternaria solani",
        "pathogen_type": "Fungus",
        "description": "A widespread fungal disease affecting tomato foliage, stems, and fruits. Characterized by dark brown concentric rings ('target-board' patterns) on older lower leaves.",
        "symptoms": [
            "Concentric rings or 'target-board' patterns inside brown to black lesions",
            "Yellow halo (chlorosis) encircling older lesions on lower foliage",
            "Premature dropping of lower leaves progressing upward",
            "Dark, sunken, leathery cankers on stems near soil line"
        ],
        "prevention": [
            "Maintain a 3-4 year crop rotation away from solanaceous species (potatoes, eggplants, peppers)",
            "Adopt drip or furrow irrigation to minimize leaf wetness duration",
            "Ensure wide plant spacing (60-90 cm) for optimal airflow and canopy drying",
            "Apply clean organic straw or reflective plastic mulch to prevent soil splashing"
        ],
        "cultural_control": [
            "Prune bottom suckers and foliage up to 30 cm from the ground",
            "Sanitize trellising stakes and pruning shears with 10% bleach solution between rows",
            "Immediately destroy or bury heavily infected crop residue off-site"
        ],
        "organic_management": [
            "Apply Bacillus subtilis or Trichoderma harzianum bio-fungicides proactively at flowering",
            "Use copper octanoate or fixed copper soap sprays as preventive leaf barriers",
            "Neem seed kernel extract (NSKE 5%) helps deter secondary fungal spore adhesion"
        ],
        "chemical_guidance": [
            "Broad-spectrum protectants: Chlorothalonil or Mancozeb applied prior to rainfall",
            "Systemic options: Azoxystrobin, Difenoconazole, or Boscalid rotated by FRAC groups",
            "Always follow statutory label rates, pre-harvest intervals (PHI), and wear personal protective gear"
        ],
        "environmental_factors": "Temperatures between 24°C and 29°C with relative humidity above 85% or frequent leaf-wetting dew.",
        "monitoring_suggestions": [
            "Inspect lower leaves weekly starting 3 weeks post-transplantation",
            "Monitor during cloudy periods with extended dew periods exceeding 8 hours"
        ],
        "sources": ["FAO Plant Production and Protection Papers", "CABI Crop Protection Compendium", "UC Davis IPM Tomato Guide"]
    },

    # 31. Tomato Late Blight
    {
        "disease_code": "tomato_late_blight",
        "crop": "Tomato",
        "common_name": "Tomato Late Blight",
        "scientific_name": "Phytophthora infestans",
        "pathogen_type": "Oomycete",
        "description": "Late blight is a destructive oomycete disease capable of completely destroying tomato foliage and fruit in a matter of days under cool, wet weather.",
        "symptoms": [
            "Water-soaked, irregular pale green lesions turning rapidly dark brown to purplish-black",
            "Delicate white fungal-like sporulation on the underside of leaves during high humidity",
            "Greasy, firm brown decay patches on green and ripening fruit",
            "Rapid stem collapse leading to vine dieback"
        ],
        "prevention": [
            "Plant certified disease-free transplants and certified seed potatoes",
            "Eliminate volunteer potato and tomato plants around field perimeters",
            "Avoid overhead sprinkler irrigation especially during morning and evening hours"
        ],
        "cultural_control": [
            "Bag and deeply bury infected foliage immediately upon first detection",
            "Provide ample ventilation in greenhouse tunnels to suppress condensation"
        ],
        "organic_management": [
            "Bordeaux mixture (copper sulfate + slaked lime) applied preventatively",
            "Copper hydroxide sprays before rainy spells"
        ],
        "chemical_guidance": [
            "Fungicides with oomycete specificity: Dimethomorph, Cymoxanil, or Metalaxyl-M",
            "Rotate chemical modes of action to prevent resistant strain selection",
            "Consult local agricultural extension advisories for regional blight alerts"
        ],
        "environmental_factors": "Temperatures between 15°C and 22°C combined with relative humidity >90% or persistent mist and rain.",
        "monitoring_suggestions": [
            "Scout field twice weekly during cool, rainy weather fronts",
            "Check dense parts of the canopy and depressions where moisture lingers"
        ],
        "sources": ["EPPO Global Database", "Cornell Plant Pathology Extension", "ICAR-CPRI Technical Bulletins"]
    },

    # 32. Tomato Leaf Mold
    {
        "disease_code": "tomato_leaf_mold",
        "crop": "Tomato",
        "common_name": "Tomato Leaf Mold",
        "scientific_name": "Passalora fulva (Cladosporium fulvum)",
        "pathogen_type": "Fungus",
        "description": "Common foliar fungal problem in greenhouses and high tunnels. Causes pale green to yellow chlorotic spots on upper leaf surfaces and velvety olive-brown mold patches beneath.",
        "symptoms": [
            "Pale yellow, chlorotic spots with indefinite margins on upper surface of older leaves",
            "Plush, velvety olive-green to grayish-purple fungal mold on leaf undersides",
            "Infected leaves turn completely yellow, wither, and drop prematurely",
            "Blossoms may blight and drop, resulting in reduced fruit set"
        ],
        "prevention": [
            "Plant resistant greenhouse cultivars containing Cf resistance genes",
            "Optimize tunnel ventilation: Maintain relative humidity below 85%"
        ],
        "cultural_control": [
            "Circulate greenhouse air continuously with horizontal airflow fans",
            "Prune lower foliage and suckers to open canopy to moving air",
            "Use drip irrigation exclusively"
        ],
        "organic_management": [
            "Copper hydroxide or copper soap applied at earliest symptom discovery",
            "Bacillus subtilis or potassium bicarbonate"
        ],
        "chemical_guidance": [
            "Fungicides: Chlorothalonil, Azoxystrobin, Cyazofamid, or Boscalid",
            "Ensure thorough coverage of lower leaf surfaces where spores sporulate"
        ],
        "environmental_factors": "High relative humidity (>85%) and warm temperatures (21°C - 24°C) inside greenhouse structures.",
        "monitoring_suggestions": [
            "Check lower leaves of high-tunnel tomatoes weekly, examining leaf undersides"
        ],
        "sources": ["UMass Amherst Greenhouse Crops Guide", "Cornell Vegetable Pathology"]
    },

    # 33. Tomato Septoria Leaf Spot
    {
        "disease_code": "tomato_septoria_leaf_spot",
        "crop": "Tomato",
        "common_name": "Tomato Septoria Leaf Spot",
        "scientific_name": "Septoria lycopersici",
        "pathogen_type": "Fungus",
        "description": "Severe defoliating fungal disease characterized by hundreds of small circular spots with gray-white centers and dark brown margins, speckled with tiny black dots (pycnidia).",
        "symptoms": [
            "Small circular spots (2-3 mm) with dark brown margins and sunken grayish-white centers",
            "Tiny black pepper-like specks (pycnidia) clearly visible in center of spots",
            "Severe yellowing of tissue surrounding multiple spots",
            "Progressive defoliation from ground level upward, exposing green fruit to sunscald"
        ],
        "prevention": [
            "Crop rotation away from solanaceous plants for at least 2 seasons",
            "Mulch heavily beneath tomato plants with straw or plastic to block soil splashing"
        ],
        "cultural_control": [
            "Stake, cage, or trellis tomatoes to keep leaves elevated above damp soil",
            "Strip off lowest 12 inches of leaves once plants are established"
        ],
        "organic_management": [
            "Copper-based fungicides applied preventatively from transplanting",
            "Biofungicide sprays (Bacillus amyloliquefaciens)"
        ],
        "chemical_guidance": [
            "Chlorothalonil, Mancozeb, or Pyraclostrobin applied at 7-14 day intervals",
            "Begin applications before disease becomes established on lower foliage"
        ],
        "environmental_factors": "Extended periods of wet, humid weather with temperatures between 20°C and 25°C.",
        "monitoring_suggestions": [
            "Scout lower leaves beginning after first fruit set"
        ],
        "sources": ["Ohio State Extension Vegetable Pathology", "Penn State Extension"]
    },

    # 34. Tomato Spider Mites
    {
        "disease_code": "tomato_spider_mites",
        "crop": "Tomato",
        "common_name": "Tomato Two-Spotted Spider Mite",
        "scientific_name": "Tetranychus urticae",
        "pathogen_type": "Pest",
        "description": "Microscopic arachnid pests that pierce plant cell walls and suck out sap, causing pale stippling, bronzing of foliage, fine webbing across leaves and stems, and severe defoliation.",
        "symptoms": [
            "Fine yellow or white speckling/stippling across upper leaf surfaces",
            "Foliage takes on a bronzed, dusty, sandblasted appearance",
            "Delicate silken webbing enveloping leaf undersides, growing tips, and flower clusters",
            "Leaves dry out, turn brown, and drop prematurely"
        ],
        "prevention": [
            "Avoid dusty orchard/field roads by wetting or paving perimeters",
            "Avoid broad-spectrum synthetic pyrethroids that wipe out predatory mite populations"
        ],
        "cultural_control": [
            "Maintain adequate plant hydration; water stress dramatically accelerates mite reproduction",
            "Hose down plants with forceful water spray to dislodge webbing and mites"
        ],
        "organic_management": [
            "Release predatory mites: Phytoseiulus persimilis or Neoseiulus californicus",
            "Insecticidal soap, horticultural rosemary oil, or neem oil sprays applied to leaf undersides"
        ],
        "chemical_guidance": [
            "Specific miticides: Bifenazate, Abamectin, or Spiromesifen",
            "Rotate IRAC modes of action to prevent rapid miticide resistance"
        ],
        "environmental_factors": "Hot, dry, dusty conditions (temperatures above 27°C with low humidity).",
        "monitoring_suggestions": [
            "Hold a white sheet of paper beneath suspect leaves and tap sharply to inspect dislodged walking specks"
        ],
        "sources": ["UC Davis IPM Tetranychidae", "University of Florida Entomology"]
    },

    # 35. Tomato Target Spot
    {
        "disease_code": "tomato_target_spot",
        "crop": "Tomato",
        "common_name": "Tomato Target Spot",
        "scientific_name": "Corynespora cassiicola",
        "pathogen_type": "Fungus",
        "description": "Foliar and fruit fungal disease in warm, humid climates causing pinpoint brown flecks that expand into circular lesions with light brown centers and faint concentric rings.",
        "symptoms": [
            "Pinpoint brown spots expanding into circular necrotic lesions with light brown centers",
            "Faint concentric rings and yellow chlorotic halos around lesions",
            "Large necrotic patches developing on leaves causing extensive canopy blight",
            "Sunken, dark circular lesions on green and ripe tomato fruit with pale centers"
        ],
        "prevention": [
            "Ensure wide plant spacing and pruning to facilitate canopy drying",
            "Rotate crops away from tomatoes, peppers, and cucumbers for 2 years"
        ],
        "cultural_control": [
            "Drip irrigation to keep foliage completely dry",
            "Prompt removal of crop residue post-harvest"
        ],
        "organic_management": [
            "Copper fungicides combined with biological fungicides",
            "Equisetum (horsetail) extract sprays rich in bio-silicon"
        ],
        "chemical_guidance": [
            "Fungicides: Azoxystrobin + Difenoconazole, Boscalid, or Fluxapyroxad",
            "Initiate sprays proactively when weather is humid and warm"
        ],
        "environmental_factors": "Warm temperatures (22°C - 32°C) with prolonged high humidity and free moisture.",
        "monitoring_suggestions": [
            "Scout middle and lower canopy leaves during early flowering"
        ],
        "sources": ["University of Florida Target Spot Guide", "CABI Corynespora"]
    },

    # 36. Tomato Yellow Leaf Curl Virus
    {
        "disease_code": "tomato_yellow_leaf_curl_virus",
        "crop": "Tomato",
        "common_name": "Tomato Yellow Leaf Curl Virus (TYLCV)",
        "scientific_name": "Begomovirus TYLCV",
        "pathogen_type": "Virus",
        "description": "Devastating viral disease transmitted by the silverleaf whitefly (Bemisia tabaci). Causes severe plant stunting, erect upward cupping of leaves, yellow leaf margins, and blossom drop.",
        "symptoms": [
            "Severe upward curling and cupping of leaflets into small boat-like shapes",
            "Pronounced marginal and interveinal yellowing (chlorosis)",
            "Marked plant stunting and bunched 'bushy' terminal growth",
            "Blossoms drop prematurely, causing near-total fruit set failure"
        ],
        "prevention": [
            "Plant resistant/tolerant tomato cultivars (e.g., Ty-1, Ty-3 gene lines)",
            "Use fine insect-proof exclusion netting (50 mesh) in nursery seedbeds",
            "Maintain a 2-month tomato-free period to break whitefly virus transmission cycle"
        ],
        "cultural_control": [
            "Rogue out and destroy infected symptomatic plants immediately in plastic bags",
            "Use UV-reflective silver plastic mulches to deter landing whiteflies"
        ],
        "organic_management": [
            "Yellow sticky traps deployed throughout fields to monitor and mass-trap whiteflies",
            "Beauveria bassiana entomopathogenic fungal bio-insecticide sprays"
        ],
        "chemical_guidance": [
            "No chemical cure exists for viral infections; control whitefly vector",
            "Insecticides for vector: Spiromesifen, Cyantraniliprole, or Pyriproxyfen"
        ],
        "environmental_factors": "Warm tropical and subtropical climates favoring high whitefly populations (temperatures 26°C - 35°C).",
        "monitoring_suggestions": [
            "Inspect underside of young terminal leaves for tiny whitefly adults and scale nymphs",
            "Check yellow sticky cards twice weekly"
        ],
        "sources": ["UC Davis TYLCV Management", "FAO Tomato Virus Guidelines", "CABI Begomovirus"]
    },

    # 37. Tomato Mosaic Virus
    {
        "disease_code": "tomato_mosaic_virus",
        "crop": "Tomato",
        "common_name": "Tomato Mosaic Virus (ToMV)",
        "scientific_name": "Tobamovirus ToMV",
        "pathogen_type": "Virus",
        "description": "Extremely stable and contagious mechanically transmitted virus causing light and dark green mosaic mottling, leaf distortion ('shoestringing'), and internal brown fruit browning.",
        "symptoms": [
            "Alternating patches of light green, dark green, and yellow foliar mosaic mottling",
            "Distorted, blistered, crinkled leaves with strap-like or 'shoestring' appearance",
            "Stunted plant growth and uneven ripening of fruit",
            "Internal brown necrotic rings inside fruit flesh (brown wall / vascular browning)"
        ],
        "prevention": [
            "Plant resistant tomato varieties carrying Tm-2 or Tm-2^2 resistance genes",
            "Use certified virus-free seed treated with 10% trisodium phosphate (TSP) or dry heat",
            "Strict sanitation: Wash hands with soap and water or skim milk before handling plants"
        ],
        "cultural_control": [
            "Prohibit tobacco use near tomatoes (tobacco products can harbor tobamoviruses)",
            "Disinfect pruning tools in 20% nonfat dry milk solution or 10% bleach between plants",
            "Rogue out and destroy infected plants immediately"
        ],
        "organic_management": [
            "Soak seedling trays with 10% reconstituted skim milk before transplanting to reduce mechanical transmission"
        ],
        "chemical_guidance": [
            "No chemical viricides exist. Prevention and sanitation are the only controls."
        ],
        "environmental_factors": "Mechanically transmitted by hands, tools, stakes, and touching foliage; virus remains viable on surfaces for years.",
        "monitoring_suggestions": [
            "Scout young transplants before planting; inspect growing tips weekly"
        ],
        "sources": ["Cornell Vegetable MD ToMV", "World Vegetable Center (AVRDC) Guide"]
    },

    # 38. Tomato Healthy
    {
        "disease_code": "tomato_healthy",
        "crop": "Tomato",
        "common_name": "Healthy Tomato Foliage",
        "scientific_name": "Solanum lycopersicum",
        "pathogen_type": "None",
        "description": "Vibrant, robust tomato leaf exhibiting optimal chlorophyll levels, intact cellular structure, clean glandular hairs, and strong blossom and fruit development.",
        "symptoms": [
            "Uniform deep-green leaf pigmentation without chlorosis or necrosis",
            "Firm, supple leaflets with crisp margin integrity and healthy glandular hairs",
            "Absence of fungal mycelia, bacterial exudates, virus curling, or spider mite stippling"
        ],
        "prevention": [
            "Maintain balanced N-P-K fertilization with adequate calcium to prevent blossom end rot",
            "Provide steady soil moisture (1-2 inches per week) via drip irrigation"
        ],
        "cultural_control": [
            "Mulch beds and train plants onto sturdy trellises or cages",
            "Weed systematically to prevent alternate solanaceous weed hosts"
        ],
        "organic_management": ["Compost tea soil drenches and foliar seaweed extracts"],
        "chemical_guidance": ["No chemical fungicide intervention required"],
        "environmental_factors": "Sunny conditions (20°C - 28°C) with well-aerated, organic-rich soil (pH 6.2 - 6.8).",
        "monitoring_suggestions": ["Routine weekly scouting across plant canopies"],
        "sources": ["FAO Tomato Production", "UC Davis Vegetable Research Guide"]
    }
]

def generate_knowledge_base():
    print(f"Generating rich agronomic knowledge base for all {len(KNOWLEDGE_DATA)} classes...")
    
    # 1. Update backend/app/rag/seed_data.py
    seed_file_path = "backend/app/rag/seed_data.py"
    with open(seed_file_path, "w", encoding="utf-8") as f:
        f.write("# AgriVision AI — Comprehensive 38-Class Production Seed Knowledge Base\n")
        f.write("# Aligned with New Plant Diseases Dataset (Archive 2)\n\n")
        f.write("SEED_DISEASES = ")
        json.dump(KNOWLEDGE_DATA, f, indent=4)
        f.write("\n")
    print(f"✓ Successfully wrote {seed_file_path}")
    
    # 2. Sync to active SQLite database backend/agrivision.db
    db_paths = ["backend/agrivision.db", "agrivision.db"]
    for dbp in db_paths:
        if os.path.exists(dbp):
            try:
                conn = sqlite3.connect(dbp)
                cursor = conn.cursor()
                
                # Check if table exists
                cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='disease_knowledge'")
                if cursor.fetchone():
                    # Upsert all 38 diseases
                    for d in KNOWLEDGE_DATA:
                        cursor.execute("SELECT id FROM disease_knowledge WHERE disease_code = ?", (d["disease_code"],))
                        row = cursor.fetchone()
                        
                        syms = json.dumps(d.get("symptoms", []))
                        prev = json.dumps(d.get("prevention", []))
                        cult = json.dumps(d.get("cultural_control", []))
                        org = json.dumps(d.get("organic_management", []))
                        chem = json.dumps(d.get("chemical_guidance", []))
                        mon = json.dumps(d.get("monitoring_suggestions", []))
                        srcs = json.dumps(d.get("sources", []))
                        
                        if row:
                            cursor.execute("""
                                UPDATE disease_knowledge SET
                                    crop = ?, common_name = ?, scientific_name = ?,
                                    pathogen_type = ?, description = ?, symptoms = ?,
                                    prevention = ?, cultural_control = ?, organic_management = ?,
                                    chemical_guidance = ?, environmental_factors = ?,
                                    monitoring_suggestions = ?, sources = ?
                                WHERE disease_code = ?
                            """, (
                                d["crop"], d["common_name"], d.get("scientific_name", ""),
                                d.get("pathogen_type", "Fungus"), d["description"],
                                syms, prev, cult, org, chem, d.get("environmental_factors", ""),
                                mon, srcs, d["disease_code"]
                            ))
                        else:
                            cursor.execute("""
                                INSERT INTO disease_knowledge (
                                    disease_code, crop, common_name, scientific_name,
                                    pathogen_type, description, symptoms, prevention,
                                    cultural_control, organic_management, chemical_guidance,
                                    environmental_factors, monitoring_suggestions, sources
                                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                            """, (
                                d["disease_code"], d["crop"], d["common_name"], d.get("scientific_name", ""),
                                d.get("pathogen_type", "Fungus"), d["description"],
                                syms, prev, cult, org, chem, d.get("environmental_factors", ""),
                                mon, srcs
                            ))
                    conn.commit()
                    cursor.execute("SELECT COUNT(*) FROM disease_knowledge")
                    cnt = cursor.fetchone()[0]
                    print(f"✓ Synchronized {dbp}: Total {cnt} disease knowledge records in SQLite database!")
                conn.close()
            except Exception as e:
                print(f"Notice syncing {dbp}: {e}")

if __name__ == "__main__":
    generate_knowledge_base()
