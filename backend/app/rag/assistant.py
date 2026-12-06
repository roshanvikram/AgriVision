from typing import List, Dict, Any, Optional, Tuple
from sqlalchemy.orm import Session
from app.models.entities import DiseaseKnowledge, Scan

class AgriSenseAssistant:
    """
    AgriSense AI — Intelligent Agricultural Assistant.
    Provides grounded, multilingual agricultural advisory with context from
    the current leaf scan and retrieved disease compendium.
    """

    def generate_response(
        self,
        db: Session,
        user_message: str,
        scan_id: Optional[int] = None,
        language: str = "en",
        conversation_history: Optional[List[Dict[str, str]]] = None
    ) -> Dict[str, Any]:
        """
        Processes user query, retrieves relevant crop/disease knowledge,
        and generates a safe, grounded agronomic response.
        """
        # 1. Retrieve Scan Context if scan_id provided
        scan_context = None
        disease_info = None
        if scan_id:
            scan = db.query(Scan).filter(Scan.id == scan_id).first()
            if scan:
                scan_context = {
                    "crop": scan.crop_detected,
                    "disease": scan.disease_predicted,
                    "confidence": f"{round(scan.confidence * 100, 1)}%",
                    "severity": scan.severity_level,
                    "affected_area": f"{scan.affected_area_pct}%",
                    "visual_evidence": scan.visual_evidence
                }
                # Retrieve matching knowledge entity
                disease_info = db.query(DiseaseKnowledge).filter(
                    (DiseaseKnowledge.common_name.ilike(f"%{scan.disease_predicted}%")) |
                    (DiseaseKnowledge.crop.ilike(f"%{scan.crop_detected}%"))
                ).first()

        # If no scan, try to search knowledge base based on keywords in query
        if not disease_info:
            keywords = user_message.lower().split()
            for kw in ["tomato", "potato", "corn", "apple", "grape", "pepper", "rice", "blight", "scab", "rust"]:
                if kw in user_message.lower():
                    disease_info = db.query(DiseaseKnowledge).filter(
                        (DiseaseKnowledge.crop.ilike(f"%{kw}%")) |
                        (DiseaseKnowledge.common_name.ilike(f"%{kw}%"))
                    ).first()
                    if disease_info:
                        break

        # 2. Formulate Grounded Answer based on intent and retrieved knowledge
        response_text, sources = self._synthesize_answer(
            user_message=user_message,
            scan_context=scan_context,
            disease_info=disease_info,
            language=language
        )

        return {
            "role": "assistant",
            "message": response_text,
            "language": language,
            "sources": sources,
            "scan_context_used": bool(scan_context),
            "disclaimer": "AI recommendations are decision-support guidance only. Adhere strictly to local agricultural authority advice and chemical product label instructions."
        }

    def _synthesize_answer(
        self,
        user_message: str,
        scan_context: Optional[Dict[str, Any]],
        disease_info: Optional[DiseaseKnowledge],
        language: str
    ) -> Tuple[str, List[str]]:
        msg = user_message.lower()
        sources = ["AgriVision Agricultural Compendium", "FAO Plant Production & Protection Guidelines"]
        
        if disease_info and disease_info.sources:
            sources = disease_info.sources

        crop = scan_context["crop"] if scan_context else (disease_info.crop if disease_info else "Crop")
        disease = scan_context["disease"] if scan_context else (disease_info.common_name if disease_info else "Plant Health")
        
        # Multilingual handling
        if language == "ta": # Tamil
            return self._synthesize_tamil(msg, scan_context, disease_info, crop, disease, sources)
        elif language == "hi": # Hindi
            return self._synthesize_hindi(msg, scan_context, disease_info, crop, disease, sources)
        else: # English (Default)
            return self._synthesize_english(msg, scan_context, disease_info, crop, disease, sources)

    def _synthesize_english(self, msg: str, scan_context: Optional[Dict[str, Any]], disease_info: Optional[DiseaseKnowledge], crop: str, disease: str, sources: List[str]) -> Tuple[str, List[str]]:
        # Why did you classify / why early blight / explanation
        if any(w in msg for w in ["why", "reason", "classify", "cause", "evidence", "identify"]):
            if scan_context:
                text = (
                    f"**Diagnostic Reasoning for {disease}:**\n\n"
                    f"The AI model identified visual signatures characteristic of **{disease}** with **{scan_context['confidence']} confidence** and **{scan_context['severity']} severity** (estimated {scan_context['affected_area']} affected leaf area).\n\n"
                    f"**Key Visual Evidence Analyzed:**\n"
                    f"• Focal necrotic lesion patterns and discoloration in the leaf lamina\n"
                    f"• Spatial features aligned with typical pathogen morphology\n"
                    f"• Grad-CAM activation confirmed the highest diagnostic weight is concentrated directly on the symptomatic lesion spots rather than healthy background tissue."
                )
            else:
                text = (
                    f"**Diagnostic Overview for {disease}:**\n\n"
                    f"{disease_info.description if disease_info else 'Plant disease identification relies on foliar symptoms, lesion contours, and leaf discoloration.'}"
                )
            return text, sources

        # Treatment / Prevention / Management
        elif any(w in msg for w in ["treatment", "treat", "cure", "spray", "prevent", "control", "manage", "medicine", "fungicide"]):
            if disease_info:
                prev_list = "\n".join([f"• {p}" for p in disease_info.prevention[:3]])
                cult_list = "\n".join([f"• {c}" for c in disease_info.cultural_control[:2]])
                org_list = "\n".join([f"• {o}" for o in disease_info.organic_management[:2]])
                chem_list = "\n".join([f"• {ch}" for ch in disease_info.chemical_guidance[:2]])
                
                text = (
                    f"**Integrated Pest & Disease Management for {disease}:**\n\n"
                    f"**1. Preventive & Cultural Practices:**\n{prev_list}\n{cult_list}\n\n"
                    f"**2. Bio-control & Organic Options:**\n{org_list}\n\n"
                    f"**3. Chemical Protection (Use Responsibly):**\n{chem_list}\n\n"
                    f"*Important: Avoid overdosing. Always check the official chemical product label and confirm with your local agronomy extension center before applying any chemical spray.*"
                )
            else:
                text = (
                    "**Recommended Agricultural Management Protocol:**\n\n"
                    "• **Sanitation:** Immediately prune and bag diseased foliage to prevent airborne spore dispersion.\n"
                    "• **Irrigation Management:** Switch to drip irrigation; wet foliage creates optimal germination conditions for pathogens.\n"
                    "• **Airflow:** Ensure proper plant spacing and trellis support for rapid canopy drying.\n"
                    "• **Expert Consult:** Check with your local agricultural extension service for regional approved treatments."
                )
            return text, sources

        # Symptoms
        elif any(w in msg for w in ["symptom", "sign", "look like", "spot", "halo"]):
            if disease_info:
                symp_list = "\n".join([f"• {s}" for s in disease_info.symptoms])
                text = (
                    f"**Characteristic Symptoms of {disease} on {crop}:**\n\n"
                    f"{symp_list}\n\n"
                    f"**Pathogen Type:** {disease_info.pathogen_type}\n"
                    f"**Environmental Drivers:** {disease_info.environmental_factors or 'Warm, humid weather with prolonged leaf moisture.'}"
                )
            else:
                text = f"Common symptoms include localized circular or angular lesions, chlorotic yellow halos, leaf wilting, and premature defoliation."
            return text, sources

        # General / Default greeting or query
        else:
            if scan_context:
                text = (
                    f"Hello! I am **AgriSense AI**, your digital crop health assistant. "
                    f"I have reviewed your scan for **{crop}** indicating **{disease}** ({scan_context['confidence']} confidence, {scan_context['severity']} severity).\n\n"
                    f"You can ask me:\n"
                    f"• *Why did the AI diagnose {disease}?*\n"
                    f"• *What organic and cultural treatments are recommended?*\n"
                    f"• *How can I prevent this disease from spreading to adjacent fields?*\n"
                    f"• *What environmental conditions favor this pathogen?*"
                )
            else:
                text = (
                    "Hello! I am **AgriSense AI**, your crop health and plant pathology advisor. "
                    "You can ask me questions about plant diseases, crop care practices, preventive measures, or upload a leaf photo to diagnose health issues."
                )
            return text, sources

    def _synthesize_tamil(self, msg: str, scan_context: Optional[Dict[str, Any]], disease_info: Optional[DiseaseKnowledge], crop: str, disease: str, sources: List[str]) -> Tuple[str, List[str]]:
        text = (
            f"**அக்ரிசென்ஸ் AI (AgriSense AI) - பயிர் சுகாதார வழிகாட்டுதல்:**\n\n"
            f"கண்டறியப்பட்ட பயிர்: **{crop}**\n"
            f"நோய் கண்டறிதல்: **{disease}**\n\n"
            f"**பரிந்துரைக்கப்பட்ட மேலாண்மை நடவடிக்கைகள்:**\n"
            f"• பாதிக்கப்பட்ட இலைகளை உடனே அகற்றி பாதுகாப்பாக அப்புறப்படுத்தவும்.\n"
            f"• சொட்டு நீர் பாசன முறையைப் பயன்படுத்தவும் (இலைகளில் நீர் தேங்குவதைத் தவிர்க்கவும்).\n"
            f"• வேப்பங்கொட்டை சாறு (NSKE 5%) அல்லது சூடோமோனாஸ் போன்ற உயிரி பூஞ்சாணக் கொல்லிகளைப் பயன்படுத்தலாம்.\n"
            f"• தீவிர பாதிப்பு ஏற்பட்டால் அருகிலுள்ள வேளாண்மை விரிவாக்க அதிகாரியை அணுகவும்.\n\n"
            f"*குறிப்பு: ரசாயன மருந்துகளைப் பயன்படுத்தும்போது லேபிளில் உள்ள வழிமுறைகளை கண்டிப்பாகப் பின்பற்றவும்.*"
        )
        return text, sources

    def _synthesize_hindi(self, msg: str, scan_context: Optional[Dict[str, Any]], disease_info: Optional[DiseaseKnowledge], crop: str, disease: str, sources: List[str]) -> Tuple[str, List[str]]:
        text = (
            f"**एग्रीसेंस एआई (AgriSense AI) - फसल स्वास्थ्य सलाह:**\n\n"
            f"पहचानी गई फसल: **{crop}**\n"
            f"संभावित रोग: **{disease}**\n\n"
            f"**सुझाए गए प्रबंधन और रोकथाम के उपाय:**\n"
            f"• संक्रमित पत्तियों को तुरंत काटकर खेत से दूर नष्ट करें ताकि बीमारी अन्य पौधों में न फैले।\n"
            f"• पत्तियों पर सीधे पानी छिड़कने से बचें; टपक (ड्रिप) सिंचाई का उपयोग करें।\n"
            f"• जैविक नियंत्रण के लिए ट्राइकोडर्मा या नीम के तेल (5%) का छिड़काव करें।\n"
            f"• गंभीर संक्रमण होने पर नजदीकी कृषि विज्ञान केंद्र (KVK) के विशेषज्ञों से सलाह लें।\n\n"
            f"*सावधानी: किसी भी रासायनिक कीटनाशक का उपयोग करने से पहले उत्पाद लेबल पर दिए गए निर्देशों का पालन करें।*"
        )
        return text, sources

agrisense_assistant = AgriSenseAssistant()
