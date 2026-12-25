/* Emergency Dental Arkansas — Interactive Behavior & EN/ES I18N */
(() => {
  "use strict";

  const I18N = {
    en: {
      page_title: "Emergency Dental Arkansas | After-Hours Dentist, Extractions, Implants & Crowns — Little Rock, AR",
      skip_link: "Skip to main content",
      status_default: "Open Evenings & Weekends",
      status_clinic_open: "Clinic Open Now",
      status_call_open: "Call Line Open Now",
      status_closed: "Leave Request · Open 8 AM",
      topbar_clinic_hrs: "Clinic Hours: Mon–Fri 6 PM – 9 PM · Sat–Sun 8 AM – 7 PM",
      topbar_call_hrs: "Call / Text 8 AM – 8 PM Daily · 501-313-1616",
      brand_sub: "Little Rock, AR · After-Hours & Weekend Care",
      nav_reviews: "Reviews",
      nav_implants: "Implants & Crowns",
      nav_services: "Services",
      nav_clinic: "Our Clinic",
      nav_why: "Why Choose Us",
      nav_faq: "FAQ",
      nav_book: "Book Same-Day",
      hero_h1: 'Dental Emergencies<br><span class="accent">Don’t Wait for Monday</span>',
      hero_lead: "After-hours and weekend dental care in Little Rock. When severe tooth pain or a broken tooth cannot wait for Monday, we deliver gentle same-day relief and extractions—with a clear path to lasting dental implants and custom crowns.",
      hero_call_btn: "Call 501-313-1616",
      hero_book_btn: "Request Appointment",
      hero_note_addr: "9107 N Rodney Parham Rd Unit 5",
      hero_note_hrs: "Treatment: <strong>Mon–Fri 6–9 PM</strong> · <strong>Sat–Sun 8 AM–7 PM</strong>",
      pair_pain_title: "Tooth Pain",
      pair_pain_sub: "Same-day urgent exam & relief",
      pair_smile_title: "Restored Smile",
      pair_smile_sub: "Dental implants & crowns",
      wf_tag_emerg: "Emergency",
      wf_tag_urgent: "Urgent",
      wf_tag_restore: "Restoration",
      wf_1_title: "Toothaches & Infections",
      wf_1_desc: "Immediate relief for severe decay, swelling, and painful abscesses.",
      wf_2_title: "Gentle Extractions",
      wf_2_desc: "Careful tooth removal planned with your long-term replacement in mind.",
      wf_3_title: "Dental Implants",
      wf_3_desc: "Permanent tooth replacement built for strength, bone health, and comfort.",
      wf_4_title: "Crowns & Repairs",
      wf_4_desc: "Natural-looking custom crowns and fast repair for broken or lost crowns.",
      rev_h2: "5.0 stars across 39 real Google reviews",
      rev_lead: "Open just a couple of months in Little Rock, we have already relieved the pain of hundreds of suffering patients—earning 39 five-star reviews on Google with zero four-, three-, two-, or one-star ratings.",
      rev_plaque_meta: "39 Google Reviews · All 5-Star",
      rev_all_btn: "Read All 39 on Google Maps →",
      rev_swipe_hint: "Swipe or scroll to read verified patient reviews",
      rev_src_edited: "Google Review · Edited 2 months ago",
      rev_orig_note: "Verified Google Maps review",
      rev_date_jacque: "Google Review · 2 weeks ago",
      rev_date_kloey: "Google Review · 1 week ago",
      rev_date_ogg: "Google Review · 1 month ago",
      rev_date_kay: "Google Review · 1 month ago",
      path_h2: "From emergency extraction to a permanent tooth",
      path_lead: "An urgent extraction solves the pain today—it does not have to leave a permanent gap. Every removal is evaluated with your future dental implant or crown in mind.",
      step_1_label: "Step 1 · Same Day",
      step_1_title: "Urgent Relief & Gentle Extraction",
      step_1_desc: "When a tooth is severely infected, fractured below the gumline, or beyond saving, we numb the area thoroughly and perform a careful extraction to stop pain fast.",
      step_1_b1: "Focused emergency exam & clear explanation first",
      step_1_b2: "Simple, surgical, and wisdom tooth extractions",
      step_1_b3: "Technique designed to protect surrounding jawbone",
      step_2_label: "Step 2 · Recovery",
      step_2_title: "Healing & Replacement Plan",
      step_2_desc: "You leave with written aftercare and a straightforward conversation about what comes next—whether your site heals first for an implant or a neighboring tooth needs a crown.",
      step_2_b1: "Written recovery guide & direct phone/text check-ins",
      step_2_b2: "Clear timeline before bone shifts or teeth drift",
      step_2_b3: "Transparent options tailored to uninsured & insured visits",
      step_3_label: "Step 3 · Lasting",
      step_3_title: "Dental Implants & Custom Crowns",
      step_3_desc: "Restore natural chewing strength and a confident smile with a long-term dental implant or custom-matched crown fitted right here on evenings and weekends.",
      step_3_b1: "Single-tooth implants that protect neighboring teeth",
      step_3_b2: "Durable crowns for cracked, worn, or restored teeth",
      step_3_b3: "Scheduled around work with evening & weekend visits",
      edu_imp_t: "Dental Implant & Crown Structure",
      edu_imp_d: "Replaces both the missing root and visible tooth so surrounding teeth stay aligned and healthy.",
      edu_mod_t: "Clear Treatment Planning",
      edu_mod_d: "We walk through your exact options and timeline before any procedure—never rushed or confusing.",
      ub_title: "In severe pain right now? Don’t wait for Monday.",
      ub_sub: "Call or text daily 8 AM – 8 PM · Clinic open Mon–Fri 6–9 PM & Sat–Sun 8 AM–7 PM",
      cmp_title: "After an Extraction: Compare Your Next Step",
      cmp_tab_implant: "Dental Implant",
      cmp_tab_crown: "Dental Crown",
      cmp_tab_wait: "What If I Wait?",
      cmp_lbl_best: "Best For",
      cmp_lbl_feel: "Feel & Bite",
      cmp_lbl_bone: "Bone Health",
      cmp_imp_h: "Single Dental Implant + Crown",
      cmp_imp_p: "Replaces both the missing root and visible tooth. Unlike removable dentures or bridges, an implant helps preserve jawbone density and stands independently without grinding down healthy neighboring teeth.",
      cmp_imp_best: "Missing or extracted tooth",
      cmp_imp_feel: "Closest to a natural tooth",
      cmp_imp_bone: "Helps prevent jawbone loss",
      cmp_imp_cta_note: "Already had a tooth pulled—or planning one soon? Request a no-pressure implant consultation.",
      cmp_imp_btn: "Ask About Implants",
      cmp_crn_h: "Custom Dental Crown",
      cmp_crn_p: "Protects and rebuilds a natural tooth that is cracked, heavily decayed, broken, or missing an old crown. Also forms the visible, shade-matched tooth placed on top of a healed dental implant.",
      cmp_crn_best: "Cracked tooth or implant top",
      cmp_crn_feel: "Matched to surrounding teeth",
      cmp_crn_bone: "Full-coverage bite protection",
      cmp_crn_cta_note: "Lost a crown or fractured a molar? Bring the piece with you if you have it—we can advise fast.",
      cmp_crn_btn: "Request Crown Visit",
      cmp_wait_h: "Leaving an Empty Space Over Time",
      cmp_wait_p: "You never have to rush the same evening you have an extraction. Still, waiting too long after healing can allow nearby teeth to tilt into the space and the jawbone underneath to gradually shrink.",
      cmp_wait_short: "Healthy healing comes first",
      cmp_wait_months: "Adjacent teeth may shift",
      cmp_wait_app: "Clear timeline, zero pressure",
      cmp_wait_cta_note: "Not sure which option fits best right now? Come in for an honest evaluation and phased plan.",
      cmp_wait_btn: "Plan Your Care",
      srv_h2: "Emergency & restorative services",
      srv_lead: "Select any service below to request an evening or weekend appointment in Little Rock.",
      srv_grp_urgent: "Urgent & Emergency Care",
      srv_badge_sameday: "Same-Day",
      srv_grp_restore: "Implants, Crowns & Ongoing Care",
      srv_badge_longterm: "Long-Term",
      srv_book_link: "Book",
      srv_1_t: "Emergency Toothache",
      srv_1_d: "Immediate pain relief for severe toothaches caused by infection, deep decay, or nerve damage.",
      srv_2_t: "Broken & Chipped Teeth",
      srv_2_d: "Fast repair of cracked, broken, or chipped teeth to stop sensitivity and prevent further fracture.",
      srv_3_t: "Dental Abscess & Infection",
      srv_3_d: "Urgent evaluation and treatment for painful dental abscesses, gum swelling, and infections.",
      srv_4_t: "Lost Fillings & Crowns",
      srv_4_d: "Quick re-cementing or replacement of lost fillings and crowns to protect exposed tooth structure.",
      srv_5_t: "Tooth Extractions (Incl. Wisdom Teeth)",
      srv_5_d: "Gentle urgent tooth extractions performed with care to minimize discomfort and prepare for future replacement.",
      srv_imp_t: "Dental Implants",
      srv_imp_d: "Long-term replacement for extracted or missing teeth designed to restore natural chewing strength and protect bone.",
      srv_crn_t: "Custom Dental Crowns",
      srv_crn_d: "Durable, tooth-colored crowns to strengthen fractured teeth or complete your dental implant restoration.",
      srv_post_t: "Post-Extraction Consultations",
      srv_post_d: "Follow-up evaluations to check healing after an emergency extraction and map out your best replacement timeline.",
      srv_6_t: "Cleanings & Exams",
      srv_6_d: "Routine dental cleanings, exams, and preventive checkups scheduled around your busy life—including weekends.",
      srv_disclaimer: "Same-day appointments are subject to availability. Treatment is provided when clinically appropriate. Some complex cases may require referral or additional visits.",
      care_h2: "Real care by attentive hands",
      care_lead: "When you walk in with throbbing tooth pain, you want honest answers and gentle treatment—not a rushed sales pitch.",
      care_body: "Every emergency visit is handled calmly and thoroughly, with magnifying surgical loupes for precision during delicate extractions, repairs, and restorative crown or implant follow-ups.",
      care_h1: "Clear options explained before any procedure begins",
      care_h2_pt: "Gentle numbing and patient-paced emergency care",
      care_h3: "Bilingual support available in English and Spanish",
      cap_work1: "Precision Chairside Care",
      cap_work2: "Unhurried Emergency Exams",
      office_h3: "Inside our Little Rock clinic",
      office_sub: "Real photos of our Rodney Parham Rd location—tap any photo to enlarge.",
      cap_wait: "Waiting Room & Reception",
      cap_room: "Treatment Suite",
      cap_front: "Our Entrance",
      why_fig: "Calm, clean treatment environment built for evening and weekend visits.",
      why_h2: "Dental care that fits real life",
      why_lead: "Dental emergencies and busy workweeks rarely line up with 9-to-5 office hours. Emergency Dental Arkansas is open when you actually need help.",
      why_1_t: "Evening & Weekend Hours",
      why_1_d: "Open Monday–Friday from 6 PM to 9 PM and all weekend from 8 AM to 7 PM so you never have to wait until Monday in pain.",
      why_2_t: "Transparent, Affordable Pricing",
      why_2_d: "No hidden fees. Competitive rates and flexible payment options designed for uninsured patients.",
      why_3_t: "Same-Day Emergency Access",
      why_3_d: "Call or text 501-313-1616 between 8 AM and 8 PM any day and we will work to see you as quickly as possible.",
      why_4_t: "Continuity From Relief to Implants",
      why_4_d: "From your emergency extraction to your follow-up dental implant or custom crown, continue care in one familiar Little Rock clinic.",
      faq_h2: "Common questions",
      faq_lead: "Straightforward answers about emergency visits, tooth extractions, dental implants, crowns, and scheduling in Little Rock.",
      faq_1_q: "Do I need an appointment for a dental emergency in Little Rock?",
      faq_1_a: "Calling or texting 501-313-1616 during our scheduling hours (Monday–Sunday, 8:00 AM–8:00 PM) is the fastest way to secure a same-day slot and help us prepare for your situation. Same-day visits depend on daily availability.",
      faq_2_q: "What happens if I need a tooth extracted—can I get a dental implant later?",
      faq_2_a: "Yes. Every emergency extraction is evaluated with long-term tooth replacement in mind. After stopping your pain and ensuring proper healing, we walk you through dental implant or crown options tailored to your needs and schedule.",
      faq_3_q: "What is the difference between Call Hours and Clinic Treatment Hours?",
      faq_3_a: "Our phone and text scheduling line is open Monday through Sunday from 8:00 AM to 8:00 PM so you can book before evening or weekend clinic hours begin. In-office treatment hours are Monday–Friday from 6:00 PM to 9:00 PM, and Saturday–Sunday from 8:00 AM to 7:00 PM. Please call for holiday hours.",
      faq_4_q: "How much does an emergency extraction, implant, or crown cost without insurance?",
      faq_4_a: "Exact fees depend on the tooth, X-ray findings, and procedure complexity. We review transparent upfront pricing and payment options with you after your exam and before any treatment starts—never surprise bills.",
      faq_5_q: "Do you speak Spanish? / ¿Hablan español?",
      faq_5_a: "Yes! Use the EN / ES switch at the top of the page to view everything in Spanish, and call or text 501-313-1616 to coordinate your visit.",
      faq_6_q: "When should I go to the hospital emergency room instead?",
      faq_6_a: "If you have severe facial or neck swelling affecting breathing or swallowing, heavy uncontrollable bleeding, chest pain, or a high fever, call 911 or go immediately to the nearest emergency room.",
      book_h2: "Need relief tonight? Call or book now.",
      book_lead: "Fill out the appointment request form and we will contact you promptly to confirm your time. For immediate pain or same-day emergencies, calling or texting is fastest.",
      lbl_location: "Our Location",
      lbl_directions: "Open in Google Maps →",
      lbl_email: "Email",
      lbl_call_hrs: "Call & Scheduling Hours",
      lbl_clinic_hrs: "Clinic Treatment Hours",
      hrs_mon_sun: "Monday – Sunday",
      hrs_mon_fri: "Monday – Friday",
      hrs_sat_sun: "Saturday – Sunday",
      hrs_holidays: "Holidays",
      hrs_call: "Call for Hours",
      form_h3: "Request Your Visit",
      f_name: "Full Name",
      f_phone: "Phone Number",
      f_email: "Email Address (optional)",
      f_service: "Type of Service",
      opt_select: "Select a service…",
      opt_toothache: "Emergency Toothache",
      opt_extraction: "Tooth Extraction",
      opt_implant: "Dental Implant Consultation",
      opt_crown: "Dental Crown",
      opt_broken: "Broken / Chipped Tooth",
      opt_abscess: "Dental Abscess / Infection",
      opt_lost: "Lost Filling or Crown",
      opt_cleaning: "Cleaning & Exam",
      opt_other: "Other / Not Sure",
      f_date: "Preferred Date",
      f_time: "Preferred Time",
      opt_time_select: "Select a time…",
      opt_time_asap: "ASAP / Same-Day",
      opt_time_eve: "Weekday Evening (6pm–9pm)",
      opt_time_wkm: "Sat/Sun Morning (8am–12pm)",
      opt_time_wka: "Sat/Sun Afternoon (12pm–4pm)",
      opt_time_wke: "Sat/Sun Evening (4pm–7pm)",
      f_notes: "Additional Notes",
      f_notes_ph: "Briefly describe your pain, broken tooth, or implant question.",
      f_submit: "Request Appointment",
      f_privacy: "Your information is private and never shared.",
      msg_ok_title: "Appointment Request Ready",
      msg_ok_body: "Send the pre-filled email below or call/text 501-313-1616 so our team can confirm your time promptly.",
      msg_email_btn: "Send via Email App",
      msg_call_btn: "Call 501-313-1616",
      msg_err_title: "Please Check Required Fields",
      msg_err_body: "Fix the highlighted fields above or call us directly at 501-313-1616.",
      err_name: "Please enter your full name.",
      err_phone: "Please enter a valid 10-digit phone number.",
      err_email: "Please enter a valid email address.",
      err_service: "Please select the type of service.",
      ft_desc: "Affordable after-hours and emergency dental care for Little Rock, AR—offering gentle extractions, dental implants, and custom crowns when you need us most.",
      ft_links: "Quick Links",
      ft_book: "Book Appointment",
      ft_contact: "Contact & Hours",
      ft_hr_1: "Call/Text: Mon–Sun 8:00 AM – 8:00 PM",
      ft_hr_2: "Clinic: Mon–Fri 6:00 PM – 9:00 PM",
      ft_hr_3: "Clinic: Sat–Sun 8:00 AM – 7:00 PM",
      ft_copy: "© Emergency Dental Arkansas. All rights reserved.",
      ft_disclaimer: "This website is for informational purposes only. Same-day appointments are subject to availability. Treatment is provided when clinically appropriate; some cases may require referral or additional visits. For severe swelling affecting breathing or swallowing, uncontrolled bleeding, or life-threatening emergencies, call 911 or go to the nearest emergency room immediately.",
      dock_book: "Book Visit"
    },
    es: {
      page_title: "Emergency Dental Arkansas | Dentista de Emergencia, Extracciones, Implantes y Coronas — Little Rock, AR",
      skip_link: "Saltar al contenido principal",
      status_default: "Abierto Tardes y Fines de Semana",
      status_clinic_open: "Clínica Abierta Ahora",
      status_call_open: "Línea Telefónica Abierta",
      status_closed: "Deje Solicitud · Abre 8 AM",
      topbar_clinic_hrs: "Clínica: Lun–Vie 6 PM – 9 PM · Sáb–Dom 8 AM – 7 PM",
      topbar_call_hrs: "Llame / Texto 8 AM – 8 PM Diario · 501-313-1616",
      brand_sub: "Little Rock, AR · Tardes y Fines de Semana",
      nav_reviews: "Reseñas",
      nav_implants: "Implantes y Coronas",
      nav_services: "Servicios",
      nav_clinic: "Nuestra Clínica",
      nav_why: "Por Qué Elegirnos",
      nav_faq: "Preguntas",
      nav_book: "Agendar Hoy",
      hero_h1: 'Emergencias Dentales<br><span class="accent">No Espere Hasta el Lunes</span>',
      hero_lead: "Atención dental fuera de horario y fines de semana en Little Rock. Cuando un dolor fuerte o un diente roto no puede esperar al lunes, ofrecemos alivio y extracciones suaves el mismo día, con un plan claro hacia implantes dentales y coronas.",
      hero_call_btn: "Llamar 501-313-1616",
      hero_book_btn: "Solicitar Cita",
      hero_note_addr: "9107 N Rodney Parham Rd Unit 5",
      hero_note_hrs: "Clínica: <strong>Lun–Vie 6–9 PM</strong> · <strong>Sáb–Dom 8 AM–7 PM</strong>",
      pair_pain_title: "Dolor Dental",
      pair_pain_sub: "Examen urgente y alivio hoy",
      pair_smile_title: "Sonrisa Restaurada",
      pair_smile_sub: "Implantes dentales y coronas",
      wf_tag_emerg: "Emergencia",
      wf_tag_urgent: "Urgente",
      wf_tag_restore: "Restauración",
      wf_1_title: "Dolores e Infecciones",
      wf_1_desc: "Alivio inmediato para caries severa, inflamación y abscesos dolorosos.",
      wf_2_title: "Extracciones Suaves",
      wf_2_desc: "Extracción cuidadosa planificada pensando en su futuro reemplazo dental.",
      wf_3_title: "Implantes Dentales",
      wf_3_desc: "Reemplazo permanente hecho para brindar fuerza, salud ósea y comodidad.",
      wf_4_title: "Coronas y Reparaciones",
      wf_4_desc: "Coronas de aspecto natural y reparación rápida de piezas rotas o caídas.",
      rev_h2: "5.0 estrellas en 39 reseñas reales de Google",
      rev_lead: "Con solo un par de meses abiertos en Little Rock, ya hemos aliviado el dolor de cientos de pacientes que sufrían—logrando 39 reseñas de cinco estrellas en Google y cero calificaciones bajas.",
      rev_plaque_meta: "39 Reseñas en Google · Todas de 5",
      rev_all_btn: "Ver las 39 en Google Maps →",
      rev_swipe_hint: "Deslice o desplace para leer reseñas verificadas",
      rev_src_edited: "Reseña de Google · Editada hace 2 meses",
      rev_orig_note: "Reseña original verificada en inglés",
      rev_date_jacque: "Reseña de Google · Hace 2 semanas",
      rev_date_kloey: "Reseña de Google · Hace 1 semana",
      rev_date_ogg: "Reseña de Google · Hace 1 mes",
      rev_date_kay: "Reseña de Google · Hace 1 mes",
      path_h2: "De la extracción de emergencia a un diente permanente",
      path_lead: "Una extracción urgente detiene el dolor hoy, pero no tiene que dejar un espacio para siempre. Cada extracción se evalúa pensando en su futuro implante o corona.",
      step_1_label: "Paso 1 · Mismo Día",
      step_1_title: "Alivio Urgente y Extracción Suave",
      step_1_desc: "Cuando un diente está muy infectado o fracturado, anestesiamos cuidadosamente el área y realizamos una extracción precisa para detener el dolor rápido.",
      step_1_b1: "Examen de emergencia y explicación clara antes de empezar",
      step_1_b2: "Extracciones simples, quirúrgicas y de muelas del juicio",
      step_1_b3: "Técnica enfocada en proteger el hueso circundante",
      step_2_label: "Paso 2 · Recuperación",
      step_2_title: "Cicatrización y Plan de Reemplazo",
      step_2_desc: "Se va con instrucciones escritas y una conversación honesta sobre los próximos pasos: ya sea preparar el área para un implante o proteger un diente con corona.",
      step_2_b1: "Guía escrita y seguimiento directo por teléfono o texto",
      step_2_b2: "Cronograma claro antes de que los dientes se muevan",
      step_2_b3: "Opciones transparentes con o sin seguro dental",
      step_3_label: "Paso 3 · Duradero",
      step_3_title: "Implantes Dentales y Coronas",
      step_3_desc: "Recupere la fuerza para masticar y su confianza con un implante dental duradero o una corona hecha a medida, aquí mismo en tardes y fines de semana.",
      step_3_b1: "Implantes individuales que protegen los dientes vecinos",
      step_3_b2: "Coronas resistentes para dientes fracturados o implantes",
      step_3_b3: "Citas que se adaptan a su horario laboral",
      edu_imp_t: "Estructura de Implante y Corona",
      edu_imp_d: "Reemplaza tanto la raíz como el diente visible para mantener alineados los dientes vecinos.",
      edu_mod_t: "Planificación Clara del Tratamiento",
      edu_mod_d: "Le explicamos cada opción y su cronograma antes de cualquier procedimiento, sin prisas.",
      ub_title: "¿Con dolor fuerte ahora? No espere hasta el lunes.",
      ub_sub: "Llame o texto diario 8 AM – 8 PM · Clínica Lun–Vie 6–9 PM y Sáb–Dom 8 AM–7 PM",
      cmp_title: "Después de una Extracción: Compare Su Siguiente Paso",
      cmp_tab_implant: "Implante Dental",
      cmp_tab_crown: "Corona Dental",
      cmp_tab_wait: "¿Y Si Espero?",
      cmp_lbl_best: "Ideal Para",
      cmp_lbl_feel: "Sensación",
      cmp_lbl_bone: "Salud Ósea",
      cmp_imp_h: "Implante Dental Individual + Corona",
      cmp_imp_p: "Reemplaza tanto la raíz perdida como el diente visible. A diferencia de prótesis removibles o puentes, un implante ayuda a conservar el hueso sin desgastar dientes vecinos sanos.",
      cmp_imp_best: "Diente extraído o faltante",
      cmp_imp_feel: "Lo más cercano a un diente natural",
      cmp_imp_bone: "Ayuda a evitar pérdida de hueso",
      cmp_imp_cta_note: "¿Ya le extrajeron un diente o lo necesita pronto? Solicite una consulta sin presión.",
      cmp_imp_btn: "Consultar Implantes",
      cmp_crn_h: "Corona Dental a Medida",
      cmp_crn_p: "Protege y reconstruye un diente natural agrietado, con caries profunda o sin corona. También forma la pieza visible sobre un implante dental ya cicatrizado.",
      cmp_crn_best: "Diente roto o sobre implante",
      cmp_crn_feel: "Igualada al color de sus dientes",
      cmp_crn_bone: "Protección completa al masticar",
      cmp_crn_cta_note: "¿Perdió una corona o se rompió una muela? Traiga la pieza si la tiene.",
      cmp_crn_btn: "Solicitar Corona",
      cmp_wait_h: "Dejar un Espacio Vacío Con el Tiempo",
      cmp_wait_p: "Nunca tiene que apurarse la misma noche de su extracción. Sin embargo, esperar demasiado puede hacer que los dientes vecinos se inclinen y el hueso disminuya gradualmente.",
      cmp_wait_short: "Primero sanar bien",
      cmp_wait_months: "Los dientes vecinos se mueven",
      cmp_wait_app: "Plan claro, sin presiones",
      cmp_wait_cta_note: "¿No está seguro qué opción le conviene? Venga a una evaluación honesta.",
      cmp_wait_btn: "Planear Mi Cuidado",
      srv_h2: "Servicios de emergencia y restauración",
      srv_lead: "Seleccione cualquier servicio para solicitar una cita en la tarde o fin de semana en Little Rock.",
      srv_grp_urgent: "Atención Urgente y Emergencias",
      srv_badge_sameday: "Mismo Día",
      srv_grp_restore: "Implantes, Coronas y Cuidado",
      srv_badge_longterm: "Largo Plazo",
      srv_book_link: "Pedir",
      srv_1_t: "Dolor de Muela de Emergencia",
      srv_1_d: "Alivio rápido para dolor intenso por infección, caries profunda o daño nervioso.",
      srv_2_t: "Dientes Rotos o Astillados",
      srv_2_d: "Reparación rápida de dientes fracturados para detener la sensibilidad y evitar más daño.",
      srv_3_t: "Absceso e Infección Dental",
      srv_3_d: "Evaluación y tratamiento urgente para abscesos dolorosos e inflamación de encías.",
      srv_4_t: "Empastes y Coronas Caídas",
      srv_4_d: "Re-cementado o reemplazo rápido para proteger el diente expuesto.",
      srv_5_t: "Extracciones (Incl. Muelas del Juicio)",
      srv_5_d: "Extracciones cuidadosas para aliviar el dolor y preparar el área para un futuro implante.",
      srv_imp_t: "Implantes Dentales",
      srv_imp_d: "Reemplazo duradero para dientes extraídos o faltantes que protege el hueso y la mordida.",
      srv_crn_t: "Coronas Dentales a Medida",
      srv_crn_d: "Coronas resistentes del color del diente para piezas fracturadas o sobre implantes.",
      srv_post_t: "Consultas Post-Extracción",
      srv_post_d: "Seguimiento de cicatrización después de una extracción y plan claro de reemplazo.",
      srv_6_t: "Limpiezas y Exámenes",
      srv_6_d: "Limpiezas de rutina y revisiones preventivas en tardes y fines de semana.",
      srv_disclaimer: "Las citas el mismo día están sujetas a disponibilidad. El tratamiento se brinda cuando es clínicamente apropiado. Algunos casos complejos pueden requerir referencia o visitas adicionales.",
      care_h2: "Atención real con manos cuidadosas",
      care_lead: "Cuando llega con un dolor fuerte, busca respuestas honestas y un trato amable, no ventas apresuradas.",
      care_body: "Cada emergencia se atiende con calma y lupas quirúrgicas de precisión para extracciones delicadas, reparaciones y seguimiento de coronas o implantes.",
      care_h1: "Opciones claras explicadas antes de iniciar cualquier procedimiento",
      care_h2_pt: "Anestesia cuidadosa y atención a su propio ritmo",
      care_h3: "Atención bilingüe en inglés y español",
      cap_work1: "Precisión en Cada Procedimiento",
      cap_work2: "Exámenes Sin Prisa",
      office_h3: "Dentro de nuestra clínica en Little Rock",
      office_sub: "Fotos reales de nuestra oficina en Rodney Parham Rd; toque cualquier foto para ampliar.",
      cap_wait: "Sala de Espera y Recepción",
      cap_room: "Sala de Tratamiento",
      cap_front: "Nuestra Entrada",
      why_fig: "Ambiente limpio y tranquilo diseñado para citas de tarde y fin de semana.",
      why_h2: "Cuidado dental que se adapta a su vida",
      why_lead: "Las emergencias dentales casi nunca ocurren en horario de oficina. Estamos abiertos cuando realmente nos necesita.",
      why_1_t: "Horarios de Tarde y Fin de Semana",
      why_1_d: "Abierto lunes a viernes de 6 PM a 9 PM y sábados y domingos de 8 AM a 7 PM.",
      why_2_t: "Precios Claros y Accesibles",
      why_2_d: "Sin cargos ocultos. Tarifas competitivas y opciones de pago para pacientes sin seguro.",
      why_3_t: "Acceso el Mismo Día",
      why_3_d: "Llame o envíe texto al 501-313-1616 de 8 AM a 8 PM cualquier día para agendar rápido.",
      why_4_t: "Del Alivio al Implante",
      why_4_d: "Desde su extracción urgente hasta su implante o corona, continúe en la misma clínica.",
      faq_h2: "Preguntas frecuentes",
      faq_lead: "Respuestas claras sobre emergencias, extracciones, implantes dentales, coronas y horarios en Little Rock.",
      faq_1_q: "¿Necesito cita para una emergencia dental en Little Rock?",
      faq_1_a: "Llamar o enviar texto al 501-313-1616 en horario de programación (lunes a domingo, 8:00 AM–8:00 PM) es la forma más rápida de apartar un espacio el mismo día según disponibilidad.",
      faq_2_q: "Si necesito una extracción, ¿puedo ponerme un implante dental después?",
      faq_2_a: "Sí. Evaluamos cada extracción pensando en el reemplazo futuro. Después de aliviar el dolor y sanar correctamente, revisamos opciones de implantes o coronas adaptadas a usted.",
      faq_3_q: "¿Cuál es la diferencia entre el horario de llamadas y el de clínica?",
      faq_3_a: "Nuestra línea de llamadas y textos abre todos los días de 8:00 AM a 8:00 PM para programar citas. La clínica atiende lunes a viernes de 6:00 PM a 9:00 PM, y sábados y domingos de 8:00 AM a 7:00 PM.",
      faq_4_q: "¿Cuánto cuesta una extracción, implante o corona sin seguro?",
      faq_4_a: "El costo depende del diente y la complejidad del caso. Siempre explicamos precios claros y opciones de pago antes de empezar cualquier tratamiento.",
      faq_5_q: "¿Hablan español? / Do you speak Spanish?",
      faq_5_a: "¡Sí! Use el botón EN / ES arriba para ver todo el sitio en español y llame o mande texto al 501-313-1616.",
      faq_6_q: "¿Cuándo debo ir a la sala de emergencias de un hospital?",
      faq_6_a: "Si tiene inflamación severa en cara o cuello que dificulta respirar o tragar, sangrado incontrolable o fiebre alta, llame al 911 o acuda de inmediato al hospital.",
      book_h2: "¿Necesita alivio hoy? Llame o agende ahora.",
      book_lead: "Complete el formulario y nos comunicaremos pronto para confirmar su hora. Para emergencias inmediatas, llamar o enviar texto es lo más rápido.",
      lbl_location: "Nuestra Ubicación",
      lbl_directions: "Abrir en Google Maps →",
      lbl_email: "Correo Electrónico",
      lbl_call_hrs: "Horario de Llamadas y Citas",
      lbl_clinic_hrs: "Horario de Clínica",
      hrs_mon_sun: "Lunes – Domingo",
      hrs_mon_fri: "Lunes – Viernes",
      hrs_sat_sun: "Sábado – Domingo",
      hrs_holidays: "Días Festivos",
      hrs_call: "Llame para Horarios",
      form_h3: "Solicite Su Visita",
      f_name: "Nombre Completo",
      f_phone: "Número de Teléfono",
      f_email: "Correo Electrónico (opcional)",
      f_service: "Tipo de Servicio",
      opt_select: "Seleccione un servicio…",
      opt_toothache: "Dolor de Muela de Emergencia",
      opt_extraction: "Extracción Dental",
      opt_implant: "Consulta de Implante Dental",
      opt_crown: "Corona Dental",
      opt_broken: "Diente Roto / Astillado",
      opt_abscess: "Absceso / Infección Dental",
      opt_lost: "Empaste o Corona Caída",
      opt_cleaning: "Limpieza y Examen",
      opt_other: "Otro / No Estoy Seguro",
      f_date: "Fecha Preferida",
      f_time: "Horario Preferido",
      opt_time_select: "Seleccione un horario…",
      opt_time_asap: "Lo Antes Posible / Hoy",
      opt_time_eve: "Tarde entre Semana (6pm–9pm)",
      opt_time_wkm: "Sáb/Dom Mañana (8am–12pm)",
      opt_time_wka: "Sáb/Dom Tarde (12pm–4pm)",
      opt_time_wke: "Sáb/Dom Noche (4pm–7pm)",
      f_notes: "Notas Adicionales",
      f_notes_ph: "Describa brevemente su dolor, diente roto o pregunta sobre implantes.",
      f_submit: "Solicitar Cita",
      f_privacy: "Su información es privada y nunca se comparte.",
      msg_ok_title: "Solicitud de Cita Lista",
      msg_ok_body: "Envíe el correo prellenado abajo o llame/envíe texto al 501-313-1616 para confirmar su hora rápido.",
      msg_email_btn: "Enviar por Correo",
      msg_call_btn: "Llamar 501-313-1616",
      msg_err_title: "Revise los Campos Requeridos",
      msg_err_body: "Corrija los campos marcados arriba o llámenos directamente al 501-313-1616.",
      err_name: "Por favor ingrese su nombre completo.",
      err_phone: "Ingrese un número de teléfono válido de 10 dígitos.",
      err_email: "Ingrese un correo electrónico válido.",
      err_service: "Por favor seleccione un servicio.",
      ft_desc: "Atención dental accesible fuera de horario en Little Rock, AR—extracciones suaves, implantes dentales y coronas cuando más lo necesita.",
      ft_links: "Enlaces Rápidos",
      ft_book: "Agendar Cita",
      ft_contact: "Contacto y Horarios",
      ft_hr_1: "Llamadas/Texto: Lun–Dom 8:00 AM – 8:00 PM",
      ft_hr_2: "Clínica: Lun–Vie 6:00 PM – 9:00 PM",
      ft_hr_3: "Clínica: Sáb–Dom 8:00 AM – 7:00 PM",
      ft_copy: "© Emergency Dental Arkansas. Todos los derechos reservados.",
      ft_disclaimer: "Este sitio es solo informativo. Las citas el mismo día dependen de disponibilidad. El tratamiento se brinda cuando es clínicamente apropiado; algunos casos requieren referencia. Si presenta inflamación severa que afecta la respiración, sangrado incontrolable o emergencia grave, llame al 911 o vaya a urgencias.",
      dock_book: "Agendar"
    }
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("eda_lang");
    if (saved === "es" || saved === "en") currentLang = saved;
  } catch { /* ignore storage errors */ }

  function updateLiveStatus() {
    const pill = document.getElementById("liveStatusPill");
    const label = document.getElementById("liveStatusText");
    if (!pill || !label) return;
    const dict = I18N[currentLang];
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        weekday: "short",
        hour: "numeric",
        hour12: false
      }).formatToParts(new Date());
      const wd = parts.find(p => p.type === "weekday")?.value || "Mon";
      const hr = parseInt(parts.find(p => p.type === "hour")?.value || "12", 10) % 24;
      const isWeekend = wd === "Sat" || wd === "Sun";
      const clinicOpen = isWeekend ? (hr >= 8 && hr < 19) : (hr >= 18 && hr < 21);
      const callOpen = hr >= 8 && hr < 20;

      pill.classList.toggle("is-open", clinicOpen || callOpen);
      if (clinicOpen) {
        label.textContent = dict.status_clinic_open;
      } else if (callOpen) {
        label.textContent = dict.status_call_open;
      } else {
        label.textContent = dict.status_closed;
      }
    } catch {
      label.textContent = dict.status_default;
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    const notesEl = document.getElementById("notes");
    if (notesEl) notesEl.placeholder = dict.f_notes_ph;

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    updateLiveStatus();
    try { localStorage.setItem("eda_lang", lang); } catch { /* ignore */ }
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  /* Mobile Drawer */
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("menuOpenBtn");
  const closeBtn = document.getElementById("menuCloseBtn");

  function setDrawer(open) {
    if (!drawer || !openBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) closeBtn?.focus();
    else openBtn.focus();
  }

  openBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  drawer?.addEventListener("click", e => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => setDrawer(false));
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawer(false);
    }
  });

  /* Reviews Horizontal Slider */
  const revTrack = document.getElementById("reviewsTrack");
  const revPrev = document.getElementById("revPrev");
  const revNext = document.getElementById("revNext");
  const revDotsWrap = document.getElementById("reviewsDots");

  if (revTrack) {
    const slides = Array.from(revTrack.querySelectorAll(".review-slide"));
    const dots = slides.map((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rev-dot";
      btn.setAttribute("aria-label", `Go to review ${idx + 1}`);
      btn.setAttribute("aria-current", String(idx === 0));
      btn.addEventListener("click", () => {
        slides[idx].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      });
      revDotsWrap?.appendChild(btn);
      return btn;
    });

    function syncReviewsNav() {
      const maxScroll = revTrack.scrollWidth - revTrack.clientWidth;
      if (revPrev) revPrev.disabled = revTrack.scrollLeft <= 6;
      if (revNext) revNext.disabled = revTrack.scrollLeft >= maxScroll - 6;

      let activeIdx = 0;
      let bestDist = Infinity;
      const trackLeft = revTrack.getBoundingClientRect().left;
      slides.forEach((s, i) => {
        const d = Math.abs(s.getBoundingClientRect().left - trackLeft);
        if (d < bestDist) { bestDist = d; activeIdx = i; }
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === activeIdx)));
    }

    function stepSlide(dir) {
      const step = (slides[0]?.offsetWidth || 380) + 20;
      revTrack.scrollBy({ left: dir * step, behavior: "smooth" });
    }

    revPrev?.addEventListener("click", () => stepSlide(-1));
    revNext?.addEventListener("click", () => stepSlide(1));
    revTrack.addEventListener("scroll", syncReviewsNav, { passive: true });
    window.addEventListener("resize", syncReviewsNav, { passive: true });
    syncReviewsNav();
  }

  /* Post-Extraction Comparison Tabs */
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !active;
      });
    });
  });

  /* Pre-select Service when clicking wayfinding/service rows */
  const serviceSelect = document.getElementById("service");
  document.querySelectorAll("[data-select-service]").forEach(link => {
    link.addEventListener("click", () => {
      if (!serviceSelect) return;
      const target = link.dataset.selectService;
      if (target) {
        serviceSelect.value = target;
        serviceSelect.setAttribute("aria-invalid", "false");
        const err = document.getElementById("err-service");
        if (err) err.textContent = "";
      }
    });
  });

  /* Gallery Native <dialog> Lightbox */
  const lightbox = document.getElementById("photoLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCap) return;
      const full = btn.dataset.full;
      const cap = currentLang === "es" ? btn.dataset.captionEs : btn.dataset.captionEn;
      lightboxImg.src = full;
      lightboxImg.alt = cap || "";
      lightboxCap.textContent = cap || "";
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    });
  });
  lightboxClose?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", e => {
    if (e.target === lightbox) lightbox.close();
  });

  /* Appointment Form Validation & Email Draft Fallback */
  const form = document.getElementById("appointmentForm");
  const okBox = document.getElementById("formSuccess");
  const errBox = document.getElementById("formError");
  const mailLink = document.getElementById("mailtoFallbackLink");
  const dateInput = document.getElementById("prefDate");

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  function setFieldError(id, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById(`err-${id}`);
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg || "";
  }

  form?.addEventListener("submit", e => {
    e.preventDefault();
    const dict = I18N[currentLang];
    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value.trim();
    const prefDate = document.getElementById("prefDate").value;
    const prefTime = document.getElementById("prefTime").value;
    const notes = document.getElementById("notes").value.trim();

    let valid = true;
    const digits = phone.replace(/\D/g, "");

    if (!name) { setFieldError("fullName", dict.err_name); valid = false; }
    else setFieldError("fullName", "");

    if (digits.length < 10) { setFieldError("phone", dict.err_phone); valid = false; }
    else setFieldError("phone", "");

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("email", dict.err_email);
      valid = false;
    } else setFieldError("email", "");

    if (!service) { setFieldError("service", dict.err_service); valid = false; }
    else setFieldError("service", "");

    if (!valid) {
      okBox.hidden = true;
      errBox.hidden = false;
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    errBox.hidden = true;
    const subject = encodeURIComponent(`Appointment Request: ${service} — ${name}`);
    const bodyLines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Service: ${service}`,
      prefDate ? `Preferred Date: ${prefDate}` : null,
      prefTime ? `Preferred Time: ${prefTime}` : null,
      notes ? `Notes: ${notes}` : null
    ].filter(Boolean).join("\n");
    if (mailLink) {
      mailLink.href = `mailto:Help@EmergencyDentalArkansas.com?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
    }
    okBox.hidden = false;
    okBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  applyLang(currentLang);
})();
