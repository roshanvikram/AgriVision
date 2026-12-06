from datetime import datetime, timezone, timedelta
from app.models.sentinel_entities import (
    SentinelAsset, SentinelIncident, SentinelIntervention, SentinelVerification,
    SentinelAuditLog, SentinelGovernancePolicy, SentinelKnowledgeDoc
)
from app.services.database import SessionLocal

def seed_sentinel_data():
    db = SessionLocal()
    try:
        if db.query(SentinelAsset).count() == 0:
            print("[Bharat Sentinel] Seeding National Infrastructure Grid Assets...")
            now = datetime.now(timezone.utc)
            
            assets = [
                SentinelAsset(
                    id="ASSET-ND-401",
                    name="Yamuna Basin Storm Drainage Culvert #12",
                    asset_type="Water & Storm Drainage",
                    district="East Delhi",
                    state="Delhi NCR",
                    latitude=28.6280,
                    longitude=77.2789,
                    condition_score=52.4,
                    age_years=14.2,
                    criticality="CRITICAL",
                    last_inspected=now - timedelta(days=3),
                    failure_probability_14d=0.78,
                    telemetry={"siltation_level": "82%", "flow_rate_cumecs": 4.1, "sensor_status": "ONLINE"}
                ),
                SentinelAsset(
                    id="ASSET-ND-402",
                    name="NH-48 Corridor Overpass Pier Support Km 38.4",
                    asset_type="Transportation & Roadways",
                    district="Gurugram",
                    state="Haryana",
                    latitude=28.4595,
                    longitude=77.0266,
                    condition_score=68.1,
                    age_years=9.8,
                    criticality="HIGH",
                    last_inspected=now - timedelta(days=7),
                    failure_probability_14d=0.45,
                    telemetry={"vibration_frequency_hz": 12.8, "concrete_spalling_mm": 18, "traffic_pcu_daily": 85000}
                ),
                SentinelAsset(
                    id="ASSET-NS-801",
                    name="Godavari Left Bank Agro-Irrigation Feeder Grid #4",
                    asset_type="Bio-Security & Agro-Grid",
                    district="Nashik Rural",
                    state="Maharashtra",
                    latitude=20.0012,
                    longitude=73.7900,
                    condition_score=61.8,
                    age_years=6.0,
                    criticality="HIGH",
                    last_inspected=now - timedelta(days=2),
                    failure_probability_14d=0.62,
                    telemetry={"foliar_blight_proximity_km": 1.2, "canal_sediment_pct": 48, "monitored_hectares": 3400}
                ),
                SentinelAsset(
                    id="ASSET-BL-203",
                    name="Outer Ring Road IT Corridor Stormwater Siphon",
                    asset_type="Water & Storm Drainage",
                    district="Bengaluru Urban",
                    state="Karnataka",
                    latitude=12.9279,
                    longitude=77.6271,
                    condition_score=48.2,
                    age_years=11.5,
                    criticality="CRITICAL",
                    last_inspected=now - timedelta(days=1),
                    failure_probability_14d=0.84,
                    telemetry={"waterlogging_risk_index": 0.88, "catchment_inflow_m3": 12400, "sensor_status": "ONLINE"}
                ),
                SentinelAsset(
                    id="ASSET-VR-109",
                    name="Ganges Riverfront Sewage Interceptor Trunk Line",
                    asset_type="Municipal & Sanitation",
                    district="Varanasi South",
                    state="Uttar Pradesh",
                    latitude=25.3176,
                    longitude=83.0062,
                    condition_score=71.0,
                    age_years=7.2,
                    criticality="MEDIUM",
                    last_inspected=now - timedelta(days=12),
                    failure_probability_14d=0.29,
                    telemetry={"pipe_pressure_bar": 4.2, "dissolved_oxygen_ppm": 3.8, "overflow_incidents_ytd": 2}
                ),
                SentinelAsset(
                    id="ASSET-PN-512",
                    name="Chakan Industrial Power Substation 220kV Busbar",
                    asset_type="Power & Energy Distribution",
                    district="Pune Rural",
                    state="Maharashtra",
                    latitude=18.7562,
                    longitude=73.8567,
                    condition_score=84.3,
                    age_years=4.1,
                    criticality="HIGH",
                    last_inspected=now - timedelta(days=5),
                    failure_probability_14d=0.18,
                    telemetry={"transformer_temp_c": 64.2, "harmonic_distortion_pct": 2.1, "load_factor_pct": 74}
                ),
                SentinelAsset(
                    id="ASSET-KL-304",
                    name="Kuttanad Below-Sea-Level Polder Dyke & Spillway #7",
                    asset_type="Bio-Security & Agro-Grid",
                    district="Alappuzha",
                    state="Kerala",
                    latitude=9.4981,
                    longitude=76.3388,
                    condition_score=56.0,
                    age_years=16.0,
                    criticality="CRITICAL",
                    last_inspected=now - timedelta(days=4),
                    failure_probability_14d=0.72,
                    telemetry={"salinity_ppt": 4.8, "bund_seepage_rate_lps": 14.2, "protecting_farms_count": 620}
                )
            ]
            db.add_all(assets)
            db.commit()

        if db.query(SentinelIncident).count() == 0:
            print("[Bharat Sentinel] Seeding Operational Incidents...")
            now = datetime.now(timezone.utc)
            incidents = [
                SentinelIncident(
                    id="INC-2026-9101",
                    title="Severe Culvert Siltation & Downstream Flooding Vector",
                    category="Water & Storm Drainage",
                    asset_id="ASSET-ND-401",
                    severity="CRITICAL",
                    status="DETECTED",
                    reported_at=now - timedelta(hours=4),
                    source="ARCHIVE_2_INSPECTION",
                    risk_score=88.5,
                    predicted_escalation_hours=18,
                    location_name="East Delhi Yamuna Floodplain Buffer Zone",
                    latitude=28.6280,
                    longitude=77.2789,
                    description="Automated pre-flight computer vision and flow sensor telemetry identified 82% cross-sectional blockage caused by debris and vegetative obstruction. Heavy monsoon runoff forecast within 24 hours.",
                    evidence_urls=["/api/v1/uploads/samples/sample_tomato_early_blight.jpg", "/api/v1/uploads/samples/TomatoEarlyBlight1.JPG"],
                    affected_exposure_estimate="Potential exposure: 42,000 residents & 2 district arterial links",
                    root_cause_chain=["Monsoon Inflow Surge", "Upstream Debris Ingress", "Culvert Grate Clogging", "Surface Waterlogging", "Subgrade Saturation"],
                    assigned_team="Zone Alpha Rapid Response Taskforce",
                    approved_by=None
                ),
                SentinelIncident(
                    id="INC-2026-9102",
                    title="Foliar Pathological Cluster in Agro-Irrigation Zone",
                    category="Bio-Security & Agro-Grid",
                    asset_id="ASSET-NS-801",
                    severity="HIGH",
                    status="TRIAGED",
                    reported_at=now - timedelta(hours=9),
                    source="ARCHIVE_2_INSPECTION",
                    risk_score=76.2,
                    predicted_escalation_hours=36,
                    location_name="Nashik Agro-Corridor Sector 4",
                    latitude=20.0012,
                    longitude=73.7900,
                    description="Spectral and morphological lesion classifier matched Archive 2 pathogen profile (Alternaria solani / Early Blight, 93.4% calibrated confidence) over 42 contiguous horticultural holdings.",
                    evidence_urls=["/api/v1/uploads/samples/potato_early_blight.jpg", "/api/v1/uploads/samples/PotatoEarlyBlight1.JPG"],
                    affected_exposure_estimate="Potential exposure: 1,450 hectares high-value cash crop buffer",
                    root_cause_chain=["High Relative Humidity (>88%)", "Irrigation Canal Micro-Climate", "Fungal Spore Dispersal", "Lamina Necrosis", "Yield Degradation Risk"],
                    assigned_team="District Horticulture Bio-Security Unit",
                    approved_by="Dr. S. K. Venkataraman"
                ),
                SentinelIncident(
                    id="INC-2026-9103",
                    title="Substructure Concrete Spalling on Highway Flyover Pier",
                    category="Transportation & Roadways",
                    asset_id="ASSET-ND-402",
                    severity="HIGH",
                    status="IN_PROGRESS",
                    reported_at=now - timedelta(hours=28),
                    source="FIELD_INSPECTOR",
                    risk_score=69.8,
                    predicted_escalation_hours=72,
                    location_name="Gurugram NH-48 Km 38 Interchange",
                    latitude=28.4595,
                    longitude=77.0266,
                    description="Field ultrasonic and photogrammetric audit confirmed longitudinal hairline fracture and exposed rebar corrosion at pier junction due to continuous heavy freight dynamic load.",
                    evidence_urls=["/api/v1/uploads/samples/apple_scab.jpg"],
                    affected_exposure_estimate="Potential exposure: 85,000 Passenger Car Units (PCU) daily corridor",
                    root_cause_chain=["Heavy Axle Overload", "Micro-Vibration Cycles", "Chloride Penetration", "Rebar Rust Expansion", "Outer Shell Delamination"],
                    assigned_team="NHAI Technical Asset Maintenance Crew #2",
                    approved_by="Er. Rajiv Mehta"
                ),
                SentinelIncident(
                    id="INC-2026-9104",
                    title="Stormwater Siphon Discharge Failure Near Tech Park",
                    category="Water & Storm Drainage",
                    asset_id="ASSET-BL-203",
                    severity="CRITICAL",
                    status="INTERVENED",
                    reported_at=now - timedelta(hours=52),
                    source="IOT_SENSOR",
                    risk_score=84.0,
                    predicted_escalation_hours=12,
                    location_name="Bengaluru Bellandur-Outer Ring Road Confluence",
                    latitude=12.9279,
                    longitude=77.6271,
                    description="Backpressure sensors indicated hydraulic lockup. Emergency vacuum desilting deployed. Water level retreated by 34cm across primary carriageway.",
                    evidence_urls=["/api/v1/uploads/samples/corn_leaf_blight.jpg"],
                    affected_exposure_estimate="Potential exposure: 60,000 tech corridor commuters & 2 Metro stations",
                    root_cause_chain=["Unregulated Silt Inflow", "Secondary Drain Inundation", "Siphon Flap Valve Lock", "Carriageway Flooding"],
                    assigned_team="BBMP Stormwater Engineering Brigade",
                    approved_by="Zone Commissioner"
                )
            ]
            db.add_all(incidents)
            db.commit()

        if db.query(SentinelIntervention).count() == 0:
            print("[Bharat Sentinel] Seeding Operational Interventions...")
            now = datetime.now(timezone.utc)
            interventions = [
                SentinelIntervention(
                    id="INT-2026-501",
                    incident_id="INC-2026-9101",
                    intervention_type="EMERGENCY_REPAIR",
                    description="Deployment of 2x Heavy-Duty Hydraulic Suction Excavators and amphibious trash rakes to clear 400 metric tonnes of compacted silt from Culvert #12.",
                    status="PENDING_APPROVAL",
                    cost_estimate_inr=185000.0,
                    expected_risk_reduction_pct=78.0,
                    dispatched_crew="Delhi Jal Board Drainage Taskforce",
                    timeline_hours=14,
                    created_at=now - timedelta(hours=3)
                ),
                SentinelIntervention(
                    id="INT-2026-502",
                    incident_id="INC-2026-9102",
                    intervention_type="CROP_BIO_ISOLATION",
                    description="Targeted biological prophylaxis spray (Trichoderma viride + copper oxychloride barrier) across Sector 4 perimeter plots to arrest fungal spore transmission.",
                    status="APPROVED",
                    cost_estimate_inr=92000.0,
                    expected_risk_reduction_pct=84.0,
                    dispatched_crew="Agricultural Extension Bio-Defense Wing",
                    timeline_hours=24,
                    created_at=now - timedelta(hours=6)
                ),
                SentinelIntervention(
                    id="INT-2026-503",
                    incident_id="INC-2026-9104",
                    intervention_type="DRAINAGE_DESILTING",
                    description="Hydro-jetting of siphon chamber 3 and motorized valve recalibration completed successfully.",
                    status="COMPLETED",
                    cost_estimate_inr=145000.0,
                    expected_risk_reduction_pct=91.0,
                    dispatched_crew="Urban Drainage Unit 3",
                    timeline_hours=8,
                    created_at=now - timedelta(hours=48)
                )
            ]
            db.add_all(interventions)
            db.commit()

        if db.query(SentinelVerification).count() == 0:
            print("[Bharat Sentinel] Seeding Verification Benchmarks...")
            now = datetime.now(timezone.utc)
            verifications = [
                SentinelVerification(
                    id="VER-2026-301",
                    incident_id="INC-2026-9104",
                    before_image_url="/api/v1/uploads/samples/sample_corn_leaf_blight.jpg",
                    after_image_url="/api/v1/uploads/samples/corn_healthy.jpg",
                    detected_changes=["Complete removal of vegetative choking", "Hydraulic clearance of inlet mouth", "Water level restored to baseline mark"],
                    confidence_score=0.94,
                    remaining_issues=["Minor surface silt deposits on outer embankment"],
                    verification_status="RESOLUTION_VERIFIED",
                    inspector_notes="Field laser scanner confirmed 100% designed aperture restoration. Flow sensors indicate laminar movement at 1.8 m/s.",
                    verified_at=now - timedelta(hours=2)
                )
            ]
            db.add_all(verifications)
            db.commit()

        if db.query(SentinelAuditLog).count() == 0:
            print("[Bharat Sentinel] Seeding Audit Trail Records...")
            now = datetime.now(timezone.utc)
            logs = [
                SentinelAuditLog(
                    id="AUDIT-LOG-1001",
                    timestamp=now - timedelta(hours=4, minutes=12),
                    user_email="system.orchestrator@sentinel.grid",
                    role="SYSTEM_ADMIN",
                    agent="Sentinel-Vision-Agent-v3",
                    action="VISION_ANOMALY_CLASSIFICATION",
                    model="MobileNetV2-Archive2-Backbone",
                    version="v2.0-calibrated",
                    input_summary="Processed foliar high-res scan #IMG-9102; 224x224 normalized tensor; HSV chromatic analysis.",
                    output_summary="Classified: Alternaria solani with 93.4% confidence; Necrotic area: 24.1%. Grad-CAM localized on lower leaf lamina.",
                    confidence=0.934,
                    approval_status="AUTOMATIC_LOGGED",
                    security_level="PROT_RESTRICTED"
                ),
                SentinelAuditLog(
                    id="AUDIT-LOG-1002",
                    timestamp=now - timedelta(hours=3, minutes=50),
                    user_email="risk.engine@sentinel.grid",
                    role="DISTRICT_OFFICER",
                    agent="Sentinel-Risk-Engine",
                    action="EPIDEMIOLOGICAL_RISK_SCORING",
                    model="Bayesian-Markov-Risk-Simulator",
                    version="v3.1",
                    input_summary="Input incident INC-2026-9101; 7-day rainfall forecast +82mm; upstream siltation 82%.",
                    output_summary="Computed Risk Score: 88.5/100 (CRITICAL); 18-hour spillover escalation window.",
                    confidence=0.91,
                    approval_status="SENTINEL_GUARD_FLAGGED",
                    security_level="PROT_RESTRICTED"
                ),
                SentinelAuditLog(
                    id="AUDIT-LOG-1003",
                    timestamp=now - timedelta(hours=1, minutes=15),
                    user_email="officer.delhi@sentinel.grid",
                    role="DISTRICT_OFFICER",
                    agent="Sentinel-Governance-Guard",
                    action="HUMAN_IN_THE_LOOP_APPROVAL",
                    model="RuleEngine-RBAC-Policy-4.2",
                    version="v4.2",
                    input_summary="Intervention INT-2026-502 review request by District Horticulture Unit.",
                    output_summary="Intervention Approved: Authorized Rs. 92,000 biological mitigation deployment.",
                    confidence=1.0,
                    approval_status="HUMAN_APPROVED",
                    security_level="OFFICIAL_RECORD"
                )
            ]
            db.add_all(logs)
            db.commit()

        if db.query(SentinelGovernancePolicy).count() == 0:
            print("[Bharat Sentinel] Seeding Governance & Guard Policies...")
            policies = [
                SentinelGovernancePolicy(
                    id="GOV-POL-01",
                    agent_name="Vision & Pathology Agent",
                    risk_threshold_review=65.0,
                    risk_threshold_block=85.0,
                    human_approval_required=True,
                    policy_description="Any diagnosis with confidence below 70% or flagged as high-consequence quarantine pathogen must trigger mandatory agronomist sign-off.",
                    status="ACTIVE"
                ),
                SentinelGovernancePolicy(
                    id="GOV-POL-02",
                    agent_name="Risk & Predictive Engine",
                    risk_threshold_review=60.0,
                    risk_threshold_block=80.0,
                    human_approval_required=True,
                    policy_description="Public emergency warnings and evacuation advisories require dual-officer cryptographic sign-off before downstream dispatch.",
                    status="ACTIVE"
                ),
                SentinelGovernancePolicy(
                    id="GOV-POL-03",
                    agent_name="Financial & Resource Dispatch Agent",
                    risk_threshold_review=50.0,
                    risk_threshold_block=90.0,
                    human_approval_required=True,
                    policy_description="Automated machinery dispatch exceeding INR 1,00,000 budget cap requires District Magistrate or Zonal Commissioner clearance.",
                    status="ACTIVE"
                )
            ]
            db.add_all(policies)
            db.commit()

        if db.query(SentinelKnowledgeDoc).count() == 0:
            print("[Bharat Sentinel] Seeding Grounded Engineering & Agronomic RAG Knowledge...")
            docs = [
                SentinelKnowledgeDoc(
                    id="RAG-DOC-001",
                    title="Indian Roads Congress (IRC) SP:42 — Guidelines on Road Drainage & Culvert Maintenance",
                    category="Drainage & Highway Infrastructure",
                    source="Indian Roads Congress Technical Compendium",
                    citation="IRC:SP:42-2014, Section 6.4 'Inspection & Desilting Frequencies of Cross-Drainage Works'",
                    excerpt="Culverts located in urban floodplain channels must maintain at least 85% unobstructed cross-sectional hydraulic area prior to the onset of the Southwest monsoon. Vegetative choking and silt build-up exceeding 40% reduces discharge capacity exponentially, creating backwater surges capable of undermining road sub-base embankments.",
                    guidelines=["Pre-monsoon physical desilting mandatory by May 31st", "Grate clearing interval: 7 days during active precipitation", "Siltation depth measurement using acoustic sounding or graduated staff"]
                ),
                SentinelKnowledgeDoc(
                    id="RAG-DOC-002",
                    title="ICAR Integrated Pest Management Manual — Solanaceous Crop Foliar Pathogens",
                    category="Agro-Ecological Bio-Security",
                    source="Indian Council of Agricultural Research (ICAR)",
                    citation="ICAR-IIVR Technical Bulletin No. 48, Chapter 3 'Epidemiology of Alternaria solani'",
                    excerpt="Early blight develops rapidly when relative humidity exceeds 85% and temperatures hover between 24°C and 29°C. Symptoms appear as concentric dark necrotic rings ('target board' pattern) on older lamina. Preventive application of copper oxychloride at 2.5 g/L or bio-agent Trichoderma viride at 5 g/L arrests spore germination before vascular penetration.",
                    guidelines=["Immediate removal and deep burial of lower necrotic foliage", "Drip irrigation preferred over overhead sprinkler to minimize foliar moisture duration", "Crop rotation with non-solanaceous crops for minimum 2 seasons"]
                ),
                SentinelKnowledgeDoc(
                    id="RAG-DOC-003",
                    title="Central Public Works Department (CPWD) Maintenance Manual — Concrete Flyover Substructures",
                    category="Structural Engineering",
                    source="Ministry of Housing and Urban Affairs, CPWD",
                    citation="CPWD Maintenance Manual 2019, Vol 2 'Bridge Piers, Abutments and Bearings'",
                    excerpt="Surface delamination and spalling exceeding 15mm depth indicates moisture ingress reaching the steel reinforcement cage. Rust expansion exerts tensile bursting forces up to 200 MPa on cover concrete. Structural grouting with non-shrink polymer-modified mortar followed by hydrophobic silane impregnation is mandatory to prevent progressive section loss.",
                    guidelines=["Ultrasonic pulse velocity (UPV) test required across cracked sections", "Rebar exposed length exceeding 300mm requires secondary carbon fiber wrapping", "Annual vibration telemetry audit during peak traffic hours"]
                ),
                SentinelKnowledgeDoc(
                    id="RAG-DOC-004",
                    title="Central Water Commission (CWC) Guidelines on Stormwater Siphon Hydraulic Management",
                    category="Hydraulic Infrastructure",
                    source="Central Water Commission, Ministry of Jal Shakti",
                    citation="CWC Guidelines 2021, Annexure B 'Inverted Siphon De-clogging & Silt Traps'",
                    excerpt="Inverted stormwater siphons under arterial roads are prone to rapid bedload sedimentation. A pressure differential drop below 0.3 bar across the siphon barrel indicates impending sediment blockage. Automated trash screens must be fitted with reverse-wash capabilities to avert urban roadway inundation.",
                    guidelines=["Bi-weekly hydraulic head loss checks", "Mandatory suction tanker deployment when differential exceeds 0.5m", "Flap valve grease lubrication schedule"]
                )
            ]
            db.add_all(docs)
            db.commit()
            print("[Bharat Sentinel] Seed complete.")
    except Exception as e:
        print(f"[Bharat Sentinel] Seed error: {e}")
        db.rollback()
    finally:
        db.close()
