/* PQ System framework — public. No personal or program data in this file. */
window.PQ_FRAMEWORK = {
"version": "2.0",
"builtOn": "2026-12-29",
"workstreams": [
{
"id": 0,
"name": "تأسيس النظام",
"short": "تأسيس",
"goal": "تبني الأساس مرة واحدة: ملفات، قرارات، إيقاع.",
"color": "#7A7A7A"
},
{
"id": 1,
"name": "تجهيز المعايير والأدوات",
"short": "تجهيز",
"goal": "كل حاجة هتقيسي بيها متفق عليها قبل الراوند.",
"color": "#A8383A"
},
{
"id": 2,
"name": "جاهزية المحتوى",
"short": "محتوى",
"goal": "كل محتوى هيتقدم قابل للقياس ومتراجع.",
"color": "#7E2629"
},
{
"id": 3,
"name": "خطة الراوند",
"short": "خطة",
"goal": "تعرفي الـ denominators وتضمني التغطية.",
"color": "#C4585B"
},
{
"id": 4,
"name": "الملاحظة والـ feedback",
"short": "Observation",
"goal": "دليل جودة لكل جلسة مختارة، وfeedback بيغير حاجة.",
"color": "#A8383A"
},
{
"id": 5,
"name": "قياس التعلم والآراء",
"short": "قياس",
"goal": "تفرقي بين اتبسطوا / اتعلموا / طبقوا.",
"color": "#7E2629"
},
{
"id": 6,
"name": "المشاكل والـ actions",
"short": "Actions",
"goal": "كل مشكلة حقيقية تتحل وتتقفل بدليل.",
"color": "#C4585B"
},
{
"id": 7,
"name": "التحليل والتوصيات",
"short": "تحليل",
"goal": "تحولي البيانات لقرارات.",
"color": "#A8383A"
},
{
"id": 8,
"name": "تطوير المحتوى والتحقق",
"short": "تطوير",
"goal": "التوصية المعتمدة تتنفذ ونثبت إنها فرقت.",
"color": "#7E2629"
},
{
"id": 9,
"name": "مراجعة الراوند",
"short": "Review",
"goal": "مستند واحد يثبت شغل الراوند ويبدأ اللي بعده.",
"color": "#C4585B"
}
],
"phases": [
{
"id": "0",
"name": "تأسيس",
"when": "مرة واحدة",
"offset": null
},
{
"id": "A",
"name": "أ",
"when": "قبل الراوند بـ 4 أسابيع",
"offset": -28
},
{
"id": "B",
"name": "ب",
"when": "قبل الراوند بـ 1–2 أسبوع",
"offset": -14
},
{
"id": "C",
"name": "ج",
"when": "بعد كل جلسة",
"offset": null
},
{
"id": "D",
"name": "د",
"when": "كل أسبوع / شهر",
"offset": null
},
{
"id": "E",
"name": "هـ",
"when": "آخر الراوند / الراوند الجاي",
"offset": 14
},
{
"id": "X",
"name": "∞",
"when": "قاعدة دايمة",
"offset": null
}
],
"objectives": {
"1": "Objective 1 — Ensure consistently high-quality program delivery",
"2": "Objective 2 — Demonstrate measurable learning outcomes",
"3": "Objective 3 — Improve the quality of mentoring",
"4": "Objective 4 — Turn feedback into program improvement",
"5": "Objective 5 — Strengthen content through evidence, not ownership"
},
"krs": [
{
"id": "1.1",
"obj": 1,
"objective": "Objective 1 — Ensure consistently high-quality program delivery",
"kr": "Achieve Training Quality Score ≥ 90%",
"target": "≥ 90%",
"plain": "متوسط جودة جلسات التدريب اللي اتعملها observation لازم يكون 90% أو أكتر.",
"resp": "تصميم المعايير والـ form؛ عمل observations؛ feedback للـ trainers؛ متابعة 2–3 تحسينات لكل trainer.",
"collab": "Trainers (تنفيذ التحسين)؛ Delivery team (الـ schedule)؛ مديرك (اعتماد المعايير)؛ PDL (لو السبب في المحتوى).",
"actions": "Create Training Quality Standards • Design a Session Observation Form • Define 8 criteria • Observe selected sessions • Provide structured feedback • Identify 2–3 priority improvements and follow up.",
"pre": "Training Quality Standards v1.0؛ Observation Form مجربة؛ تدريب أي observer تاني على الـ form.",
"during": "Observations + feedback note للـ trainer خلال 48 ساعة؛ متابعة التحسينات.",
"post": "تحليل الدرجات حسب trainer/topic في الـ Cycle Review.",
"tools": "Observation Form؛ الـ Observations؛ Training Quality Standards.",
"evidence": "Form مملوءة لكل جلسة + feedback note مبعوتة + Issue IDs لو في مشاكل.",
"formula": "[Proposal] درجة الجلسة = متوسط الـ 8 criteria (1–5) ÷ 5 × 100 — نفس الـ Form الحالي؛ ≥90% = متوسط ≥4.5؛ الـ KR = متوسط درجات الجلسات.",
"freq": "أسبوعي + آخر الـ cycle",
"deps": "D4 (الـ scale)؛ الـ schedule.",
"approval": "اعتماد المعايير والـ scale (مديرك).",
"priority": "P1",
"next": "تحويل الـ 8 criteria لـ rubric (وصف لكل درجة 1–4) واعتماد D4."
},
{
"id": "1.2",
"obj": 1,
"objective": "Objective 1 — Ensure consistently high-quality program delivery",
"kr": "Assess ≥80% of training sessions",
"target": "≥ 80% of training sessions",
"plain": "لازم 80% على الأقل من جلسات التدريب في الـ cycle يتعملها تقييم جودة.",
"resp": "Observation Plan لكل cycle؛ اختيار الجلسات؛ تنفيذ/تنسيق الـ observations؛ تسجيلها وتحليلها.",
"collab": "Delivery team (الـ schedule والتسجيلات)؛ co-observers لو اتوافق عليهم؛ مديرك.",
"actions": "Prepare a Quality Observation Plan for each cycle • Select sessions • Conduct observations and record in the Quality Tracker • Analyze by session, trainer, topic.",
"pre": "Observation Plan معتمدة؛ Session Register فيه كل الجلسات المخططة.",
"during": "تحديث الـ register + نسبة التغطية أسبوعيًا.",
"post": "تحليل حسب session/trainer/topic.",
"tools": "الجلسات؛ الـ Observations؛ Observation Plan.",
"evidence": "Observation Plan + سجل لكل جلسة اتقيمت مربوط بالـ SES ID.",
"formula": "[Proposal] عدد الجلسات اللي اتقيمت ÷ عدد الجلسات اللي اتنفذت (Delivered) × 100.",
"freq": "أسبوعي",
"deps": "D5 (تعريف assessed ومين بيعمل observation)؛ D3؛ عدد الجلسات.",
"approval": "اعتماد الـ Observation Plan وتعريف assessed.",
"priority": "P1",
"next": "طلب الـ schedule الكامل للراوند وعدد الجلسات."
},
{
"id": "1.3",
"obj": 1,
"objective": "Objective 1 — Ensure consistently high-quality program delivery",
"kr": "90%+ of quality issues have corrective actions",
"target": "90%+",
"plain": "أي مشكلة جودة تتسجل لازم يتحدد لها action + owner + deadline.",
"resp": "تسجيل وتصنيف المشاكل؛ root cause؛ تحديد الـ action مع الـ owner؛ متابعة وقفل بالدليل.",
"collab": "Owners (trainers/delivery/PDL)؛ مديرك للتصعيد.",
"actions": "Log quality issues and classify them • Identify root causes • Define corrective action, owner and deadline • Follow up and close only when evidence exists.",
"pre": "Issues & Actions Log جاهز بالـ categories.",
"during": "تسجيل كل issue خلال 48 ساعة من ظهورها.",
"post": "تحليل المشاكل المتكررة في الـ Cycle Review.",
"tools": "المشاكل والـ Actions.",
"evidence": "Issue record فيه action+owner+deadline؛ evidence link عند القفل.",
"formula": "[Proposal] issues فيها action+owner+deadline ÷ كل الـ issues المسجلة.",
"freq": "أسبوعي",
"deps": "D11 (مين بيعمل validate ويقفل).",
"approval": "—",
"priority": "P1",
"next": "تشغيل تاب المشاكل والـ Actions واعتماد الـ categories."
},
{
"id": "1.4",
"obj": 1,
"objective": "Objective 1 — Ensure consistently high-quality program delivery",
"kr": "90%+ compliance with quality standards",
"target": "90%+",
"plain": "كل نوع نشاط (تدريب، mentoring، event) له حد أدنى من المعايير، ولازم 90% من البنود تكون متحققة.",
"resp": "كتابة الـ minimum standards لكل activity type؛ check قبل/أثناء/بعد؛ تسجيل الانحرافات؛ مشاركة المتكرر مع الـ PDL.",
"collab": "Delivery team (التطبيق)؛ PDL (الانحرافات المتكررة)؛ مديرك (اعتماد).",
"actions": "Define minimum quality standards for each activity type • Check compliance before, during and after delivery • Record deviations and recurring issues • Share recurring deviations with the PDL.",
"pre": "Minimum Standards Checklist لكل activity type.",
"during": "Checklist لكل نشاط؛ الانحرافات تتسجل كـ issues (Source = Compliance).",
"post": "ملخص الانحرافات المتكررة للـ PDL.",
"tools": "Minimum Standards Checklist (Google Form أو جزء من الـ Observation Form)؛ المشاكل والـ Actions.",
"evidence": "Checklists مملوءة + issues مسجلة + رسالة للـ PDL بالمتكرر.",
"formula": "[Proposal] البنود المتحققة ÷ البنود المنطبقة (N/A مستبعدة)، مجمعة على الـ cycle.",
"freq": "أسبوعي",
"deps": "تحديد الـ activity types ومعاييرها.",
"approval": "اعتماد الـ minimum standards.",
"priority": "P2",
"next": "حصر أنواع الأنشطة في الراوند وكتابة مسودة 8–10 بنود لكل نوع."
},
{
"id": "2.1",
"obj": 2,
"objective": "Objective 2 — Demonstrate measurable learning outcomes",
"kr": "Pre/Post Assessment for 100% of applicable interventions",
"target": "100% of applicable interventions",
"plain": "كل تدريب ينطبق عليه القياس لازم يتعمله اختبار قبل وبعد.",
"resp": "تحديد الـ objectives والـ competencies؛ تصميم pre/post؛ متابعة التطبيق؛ تسجيل النتائج.",
"collab": "Trainers/Delivery (تطبيق الاختبار)؛ PDL (اعتماد الأسئلة لو جزء من المحتوى).",
"actions": "Define learning objectives and expected competencies • Design pre- and post-assessments • Apply pre before and post after • Record results in the Learning Tracker.",
"pre": "Interventions list + pre/post جاهز لكل intervention قبل أول جلسة.",
"during": "Pre في أول الجلسة، Post في آخرها/آخر الـ module.",
"post": "إدخال النتائج خلال 3 أيام.",
"tools": "Pre/Post forms أو ورق؛ التعلم (Pre/Post) + الـ Interventions.",
"evidence": "Responses لكل intervention مربوطة بالـ INT ID.",
"formula": "[Proposal] interventions فيها pre و post ÷ applicable interventions.",
"freq": "بعد كل intervention",
"deps": "D6 (تعريف applicable)؛ قائمة الـ interventions.",
"approval": "تعريف applicable.",
"priority": "P1",
"next": "حصر الـ interventions في الراوند وتحديد الـ applicable منها."
},
{
"id": "2.2",
"obj": 2,
"objective": "Objective 2 — Demonstrate measurable learning outcomes",
"kr": "Achieve agreed average learning gain",
"target": "Agreed average learning gain — الرقم غير محدد في الملف",
"plain": "متوسط الفرق بين درجات قبل وبعد لازم يوصل لرقم متفق عليه (الرقم لسه مش متحدد).",
"resp": "baseline؛ حساب الـ gain؛ تحليل حسب topic/cohort/trainer/participant type؛ توصيات للمواضيع الضعيفة.",
"collab": "مديرك (اعتماد الـ target)؛ PDL (التوصيات الخاصة بالمحتوى).",
"actions": "Establish baseline scores • Calculate post-intervention scores and learning gain • Analyze by topic, cohort, trainer and participant type • Identify low-performing topics and provide recommendations.",
"pre": "اعتماد الـ formula والـ target المؤقت.",
"during": "حساب الـ gain بعد كل intervention.",
"post": "Learning Outcomes Report + توصيات للمواضيع الضعيفة (REC).",
"tools": "التعلم (Pre/Post)؛ التوصيات.",
"evidence": "Matched pre/post scores + report.",
"formula": "[Proposal] متوسط (post% − pre%) للمشاركين اللي عندهم الاتنين؛ ويتعرض معاه normalized gain.",
"freq": "بعد كل intervention + آخر الـ cycle",
"deps": "D7 (الـ target)؛ 2.1 لازم يشتغل الأول.",
"approval": "اعتماد الـ target (مديرك).",
"priority": "P1",
"next": "اقتراح: الراوند ده baseline + target مؤقت +20 نقطة، للاعتماد."
},
{
"id": "2.3",
"obj": 2,
"objective": "Objective 2 — Demonstrate measurable learning outcomes",
"kr": "90%+ interventions have measurable learning outcomes",
"target": "90%+ of interventions",
"plain": "90% من الـ session plans لازم يكون فيها objectives وcompetencies وطريقة تقييم واضحة.",
"resp": "مراجعة الـ session plans؛ التأكد من وجود العناصر؛ رجوعها للتعديل لو مش قابلة للقياس.",
"collab": "PDL / content developer (التعديل)؛ Trainers.",
"actions": "Review session plans • Check objectives, expected competencies and assessment methods are defined • Return interventions for revision when outcomes cannot be measured.",
"pre": "مراجعة كل الـ session plans قبل الراوند بأسبوعين على الأقل.",
"during": "مراجعة أي plan جديدة أو متعدلة.",
"post": "—",
"tools": "Content Review Checklist؛ مراجعات المحتوى.",
"evidence": "Checklist مملوءة لكل session plan + سجل الرجوع للتعديل.",
"formula": "[Proposal] plans فيها الـ 3 عناصر ÷ plans اتراجعت.",
"freq": "قبل الـ cycle",
"deps": "وجود الـ session plans؛ D1 (لو إنتِ اللي بتكتبيها، مين يراجع).",
"approval": "—",
"priority": "P1",
"next": "جمع كل الـ session plans الحالية في فولدر واحد."
},
{
"id": "2.4",
"obj": 2,
"objective": "Objective 2 — Demonstrate measurable learning outcomes",
"kr": "Evidence of learning application",
"target": "لا يوجد رقم في الملف",
"plain": "دليل إن المشاركين طبقوا اللي اتعلموه في البيزنس بتاعهم.",
"resp": "تحديد application indicator لكل intervention؛ جمع الدليل؛ مقارنته بنتائج التعلم.",
"collab": "Mentors/coaches (ملاحظات ومتابعة)؛ المشاركين.",
"actions": "Define an application indicator for each relevant intervention • Use follow-up surveys, mentor observations, assignments, before/after evidence or business data • Document application evidence and compare with learning results.",
"pre": "Indicator لكل intervention ضمن الـ objectives matrix.",
"during": "Worksheets/assignments بتتجمع.",
"post": "Follow-up بعد 4–6 أسابيع [Proposal]؛ Application Report.",
"tools": "Application Follow-up form؛ التعلم (Pre/Post).",
"evidence": "ردود الـ follow-up + ملاحظات الـ mentors + business data.",
"formula": "[Proposal] % interventions ليها indicator + % مشاركين عندهم دليل تطبيق.",
"freq": "شهري / آخر الـ cycle",
"deps": "D8 (الـ indicator والتوقيت والـ target).",
"approval": "اعتماد الـ indicator والـ target.",
"priority": "P2",
"next": "كتابة indicator واحد مقترح لكل intervention رئيسي."
},
{
"id": "3.1",
"obj": 3,
"objective": "Objective 3 — Improve the quality of mentoring",
"kr": "Mentoring Quality Score ≥90%",
"target": "≥ 90%",
"plain": "متوسط جودة جلسات الـ mentoring اللي اتقيمت لازم يكون 90% أو أكتر.",
"resp": "Mentoring Quality Standards؛ observation/record review؛ feedback ومتابعة التحسن.",
"collab": "Mentors؛ منسق الـ mentoring؛ مديرك.",
"actions": "Create Mentoring Quality Standards • Assess clarity of objectives, business diagnosis, relevance, practical recommendations, action points, follow-up, engagement and documentation • Observe mentoring sessions • Provide feedback and track improvement.",
"pre": "Mentoring Quality Standards v1.0.",
"during": "Observations/record reviews + feedback.",
"post": "تحليل حسب mentor/topic.",
"tools": "Observation Form (mentoring section)؛ الـ Observations.",
"evidence": "Form مملوءة + feedback مبعوت.",
"formula": "[Proposal] نفس منطق 1.1 على الـ 8 criteria الرسمية للـ mentoring.",
"freq": "أسبوعي + آخر الـ cycle",
"deps": "D2 (هل الـ mentoring ضمن أولويات الراوند)؛ D4.",
"approval": "اعتماد المعايير.",
"priority": "P3",
"next": "انتظار قرار D2؛ بعده rubric للـ 8 criteria."
},
{
"id": "3.2",
"obj": 3,
"objective": "Objective 3 — Improve the quality of mentoring",
"kr": "Assess ≥80% of mentoring sessions/mentors",
"target": "≥ 80% of mentoring sessions/mentors",
"plain": "80% من جلسات الـ mentoring أو من الـ mentors يتعملهم تقييم (لازم نحدد أنهي واحد).",
"resp": "منهجية الـ sampling؛ اختيار الجلسات/الـ mentors؛ مراجعة السجلات؛ تحديد اللي محتاج دعم.",
"collab": "منسق الـ mentoring؛ Mentors.",
"actions": "Define sampling methodology • Select sessions/mentors for assessment • Review mentoring records and observation results • Identify mentors or topics requiring support.",
"pre": "Sampling Plan معتمدة.",
"during": "تنفيذ الـ sample.",
"post": "قائمة mentors/topics محتاجين دعم.",
"tools": "Sampling Plan؛ الجلسات (Type=Mentoring)؛ الـ Observations.",
"evidence": "Sampling Plan + records مقيمة.",
"formula": "[Proposal] mentors اتقيموا مرة على الأقل ÷ mentors نشطين.",
"freq": "أسبوعي",
"deps": "D9؛ عدد الـ mentors؛ وجود mentoring records.",
"approval": "اعتماد الـ sampling methodology.",
"priority": "P3",
"next": "طلب عدد الـ mentors الحاليين وشكل سجلات الجلسات."
},
{
"id": "3.3",
"obj": 3,
"objective": "Objective 3 — Improve the quality of mentoring",
"kr": "Participant satisfaction ≥90%",
"target": "≥ 90%",
"plain": "90% من المشاركين راضيين عن الـ mentoring.",
"resp": "feedback قصير بعد الـ mentoring؛ تحليل الدرجات المنخفضة؛ corrective actions.",
"collab": "Mentors؛ منسق الـ mentoring.",
"actions": "Collect short feedback after mentoring • Measure relevance, usefulness, mentor expertise, clarity and actionability • Analyze low scores and implement corrective actions.",
"pre": "Mentoring Feedback Form (5 أبعاد).",
"during": "توزيع الـ form بعد الجلسات.",
"post": "تحليل + issues للدرجات المنخفضة.",
"tools": "Mentoring Feedback Form؛ الـ Feedback.",
"evidence": "Responses + تحليل.",
"formula": "[Proposal] % الردود 4 أو 5 من 5 (top-2-box) على متوسط الـ 5 أبعاد.",
"freq": "شهري",
"deps": "D10.",
"approval": "—",
"priority": "P2",
"next": "مسودة form من 5 أسئلة + سؤال مفتوح."
},
{
"id": "3.4",
"obj": 3,
"objective": "Objective 3 — Improve the quality of mentoring",
"kr": "Address recurring mentoring issues",
"target": "لا يوجد رقم في الملف",
"plain": "المشاكل اللي بتتكرر في الـ mentoring لازم يتعرف سببها ويتعمل لها تدخل ويتقيم.",
"resp": "Mentoring Issue Log؛ تحليل التكرار والسبب؛ تحديد هل السبب mentor/matching/methodology/readiness/session design؛ تدخل وتقييمه.",
"collab": "منسق الـ mentoring؛ PDL (لو methodology/design)؛ مديرك.",
"actions": "Maintain a Mentoring Issue Log • Analyze recurring issues and root causes • Determine whether the cause is mentor, matching, methodology, participant readiness or session design • Implement and evaluate interventions.",
"pre": "Root-cause categories في الـ Lists.",
"during": "تسجيل الـ issues (Source = Mentoring).",
"post": "تحليل المتكرر + تقييم التدخلات.",
"tools": "المشاكل والـ Actions (Source=Mentoring, Recurring=Y).",
"evidence": "Issue records + تقييم أثر التدخل.",
"formula": "[Proposal] % recurring issues ليها root cause + intervention اتقيم.",
"freq": "شهري",
"deps": "تعريف recurring (مثلًا: تكرر 3 مرات أو مع 2+ mentors)؛ الـ target.",
"approval": "اعتماد التعريف والـ target.",
"priority": "P3",
"next": "إضافة تعريف recurring للـ Decisions."
},
{
"id": "4.1",
"obj": 4,
"objective": "Objective 4 — Turn feedback into program improvement",
"kr": "Collect feedback from ≥80% of relevant participants",
"target": "≥ 80% of relevant participants",
"plain": "80% من المشاركين المعنيين بيردوا على الـ feedback.",
"resp": "تحديد نقاط الـ feedback في رحلة المشارك؛ surveys قصيرة؛ متابعة الـ response rate؛ تحليل كمي ونوعي.",
"collab": "Delivery team (التوزيع)؛ Trainers/mentors.",
"actions": "Define feedback points across the participant journey • Use short surveys after training, mentoring, major events and milestones • Monitor response rate • Analyze quantitative and qualitative feedback.",
"pre": "Feedback map (touchpoints) + forms جاهزة + نسخة ورق/QR.",
"during": "متابعة الـ response rate يوميًا في أيام التدريب.",
"post": "تحليل + issues.",
"tools": "Training/Mentoring Feedback Forms؛ الجلسات (attended, responses).",
"evidence": "Responses + attendance.",
"formula": "[Proposal] الردود ÷ الحاضرين لكل touchpoint، والمجمع على الـ cycle.",
"freq": "أسبوعي",
"deps": "قائمة الـ touchpoints؛ attendance.",
"approval": "اعتماد الـ feedback points.",
"priority": "P1",
"next": "رسم الـ participant journey وتحديد 4–6 touchpoints."
},
{
"id": "4.2",
"obj": 4,
"objective": "Objective 4 — Turn feedback into program improvement",
"kr": "Quality & Learning Review after every major cycle",
"target": "After every major cycle",
"plain": "بعد كل cycle كبير لازم يطلع review شامل.",
"resp": "إعداد الـ review: جودة التدريب، التعلم، الـ mentoring، الـ feedback، مشاكل التنفيذ، التوصيات.",
"collab": "مديرك (الجمهور)؛ PDL؛ Delivery.",
"actions": "Produce a cycle review covering training quality, learning, mentoring, participant feedback, delivery issues and recommendations • Identify what worked, what did not, what changed and what should change next.",
"pre": "Cycle Review template معتمد.",
"during": "تجميع البيانات أسبوعيًا (عشان الـ review مايتعملش من الصفر).",
"post": "Cycle Review خلال أسبوعين من نهاية الـ cycle.",
"tools": "Cycle Review template؛ الـ KRs في السيستم.",
"evidence": "Review document + evidence links.",
"formula": "[Proposal] reviews اتعملت ÷ major cycles خلصت.",
"freq": "آخر كل cycle",
"deps": "D3 (تعريف major cycle).",
"approval": "—",
"priority": "P2",
"next": "تحديد تاريخ نهاية الـ cycle الحالي."
},
{
"id": "4.3",
"obj": 4,
"objective": "Objective 4 — Turn feedback into program improvement",
"kr": "90% of validated issues converted into actions",
"target": "90%",
"plain": "90% من المشاكل اللي اتأكدنا إنها حقيقية لازم تتحول لـ actions.",
"resp": "فصل الـ comments عن الـ issues عن الـ recommendations؛ validate؛ actions/owners/deadlines؛ متابعة.",
"collab": "Owners؛ مديرك.",
"actions": "Separate comments, issues and recommendations • Validate genuine quality issues • Define corrective actions, owners and deadlines • Track implementation.",
"pre": "قواعد الـ validation مكتوبة.",
"during": "Validation أسبوعي للـ feedback.",
"post": "—",
"tools": "المشاكل والـ Actions (Validated = Y).",
"evidence": "Issue records فيها Validated=Y + action.",
"formula": "[Proposal] validated issues فيها action ÷ validated issues.",
"freq": "أسبوعي",
"deps": "D11.",
"approval": "—",
"priority": "P1",
"next": "نفس أداة 1.3 — مفيش أداة إضافية."
},
{
"id": "4.4",
"obj": 4,
"objective": "Objective 4 — Turn feedback into program improvement",
"kr": "Close 90% of corrective actions on time",
"target": "90%",
"plain": "90% من الـ corrective actions تتقفل قبل الـ deadline وبدليل.",
"resp": "Corrective Action Tracker؛ مراجعة أسبوعية؛ تصعيد المتأخر.",
"collab": "Owners؛ مديرك (التصعيد).",
"actions": "Maintain a Corrective Action Tracker • Track problem, action, owner, deadline, status and evidence • Review weekly and escalate overdue actions.",
"pre": "قاعدة التصعيد معتمدة.",
"during": "مراجعة أسبوعية + reminders.",
"post": "—",
"tools": "المشاكل والـ Actions.",
"evidence": "Closure evidence link لكل action.",
"formula": "[Proposal] actions اتقفلت بدليل في أو قبل الـ deadline ÷ actions موعدها جه.",
"freq": "أسبوعي",
"deps": "D11.",
"approval": "اعتماد مسار التصعيد.",
"priority": "P1",
"next": "نفس أداة 1.3."
},
{
"id": "4.5",
"obj": 4,
"objective": "Objective 4 — Turn feedback into program improvement",
"kr": "Implement 80%+ of approved recommendations",
"target": "80%+",
"plain": "80% من التوصيات اللي اتوافق عليها تتنفذ فعلًا.",
"resp": "رفع التوصيات للـ PDL؛ تصنيف approved/rejected/deferred؛ متابعة التنفيذ؛ التحقق في الـ cycle الجاي.",
"collab": "PDL (القرار)؛ owners التنفيذ.",
"actions": "Submit recommendations to the PDL • Classify each as approved, rejected or deferred • Track approved recommendations through implementation • Verify the change in the next program cycle.",
"pre": "—",
"during": "تسجيل التوصيات والقرارات.",
"post": "التحقق في الـ cycle الجاي.",
"tools": "التوصيات (Type = Operational/Content).",
"evidence": "Decision record + دليل التنفيذ.",
"formula": "[Proposal] approved recs اتنفذت ÷ approved recs موعدها جه.",
"freq": "شهري",
"deps": "وجود توصيات معتمدة (بعد أول بيانات).",
"approval": "—",
"priority": "P2",
"next": "يتشغل مع أول توصية."
},
{
"id": "5.1",
"obj": 5,
"objective": "Objective 5 — Strengthen content through evidence, not ownership",
"kr": "Review 100% of major content updates",
"target": "100%",
"plain": "أي تحديث كبير في المحتوى لازم يتراجع.",
"resp": "مراجعة التحديثات: objectives، relevance، sequence، practicality، assessment، evidence من cycles فاتت؛ feedback موثق.",
"collab": "Program Development / PDL.",
"actions": "Review major curriculum/content updates developed by Program Development • Assess learning objectives, relevance, sequence, practicality, assessment and evidence from previous cycles • Provide structured feedback and document comments.",
"pre": "Content Review Checklist + قائمة التحديثات المتوقعة.",
"during": "مراجعة أي تحديث خلال 5 أيام عمل [Proposal].",
"post": "—",
"tools": "Content Review Checklist؛ مراجعات المحتوى.",
"evidence": "Checklist + comments موثقة.",
"formula": "[Proposal] major updates اتراجعت ÷ major updates اتعملت.",
"freq": "لكل تحديث",
"deps": "D12 (تعريف major)؛ D1 (لو إنتِ الـ developer مين يراجع).",
"approval": "—",
"priority": "P1",
"next": "طلب قائمة التحديثات المخططة قبل الراوند."
},
{
"id": "5.2",
"obj": 5,
"objective": "Objective 5 — Strengthen content through evidence, not ownership",
"kr": "Provide documented feedback on all major content components",
"target": "All major content components",
"plain": "كل مكون محتوى أساسي لازم يكون عليه feedback مكتوب، والتعديل النهائي بموافقة الـ PDL.",
"resp": "تطبيق مسار: Content → Quality Review → Comments → Recommendations → PDL Decision → Final Version.",
"collab": "PDL.",
"actions": "Use a defined review process: Content → Quality Review → Comments → Recommendations → Program Development Decision → Final Version • Do not directly change final content without agreement from the PDL.",
"pre": "Review process SOP معتمد.",
"during": "—",
"post": "—",
"tools": "مراجعات المحتوى؛ 04_Content_Reviews folder.",
"evidence": "Comments + PDL decision + final version.",
"formula": "[Proposal] major components عليها feedback موثق ÷ major components.",
"freq": "لكل تحديث",
"deps": "D1؛ D12.",
"approval": "—",
"priority": "P2",
"next": "كتابة SOP المراجعة (صفحة واحدة)."
},
{
"id": "5.3",
"obj": 5,
"objective": "Objective 5 — Strengthen content through evidence, not ownership",
"kr": "Generate evidence-based recommendations",
"target": "لا يوجد رقم في الملف",
"plain": "التوصيات لازم تكون مبنية على دليل وموثق ومرتبة بالأثر.",
"resp": "بناء التوصيات على feedback/assessment/observation/mentor feedback/business performance/delivery evidence؛ توثيق الدليل؛ ترتيب الأولوية.",
"collab": "PDL؛ مديرك.",
"actions": "Base recommendations on participant feedback, learning assessment, trainer observation, mentor feedback, business performance or delivery evidence • Document the evidence behind each recommendation • Prioritize by expected impact.",
"pre": "—",
"during": "—",
"post": "توصيات بعد كل تحليل شهري/cycle.",
"tools": "التوصيات.",
"evidence": "Evidence link لكل REC.",
"formula": "[Proposal] 100% من الـ RECs ليها evidence link + priority.",
"freq": "شهري",
"deps": "الـ target.",
"approval": "اعتماد الـ target.",
"priority": "P2",
"next": "يتشغل مع أول بيانات."
},
{
"id": "5.4",
"obj": 5,
"objective": "Objective 5 — Strengthen content through evidence, not ownership",
"kr": "80%+ of approved recommendations incorporated",
"target": "80%+",
"plain": "80% من توصيات المحتوى المعتمدة تدخل فعلًا في الـ version الجديدة، ونتأكد إنها حسنت.",
"resp": "تسجيل التوصية والقرار؛ متابعة التنفيذ؛ مراجعة الـ version الجديدة؛ التأكد من أثر التغيير.",
"collab": "PDL.",
"actions": "Record each recommendation and decision • Follow up on implementation • Review the updated content version • Check whether the change produced the intended improvement.",
"pre": "—",
"during": "—",
"post": "مراجعة الـ version + قياس الأثر في الـ cycle الجاي.",
"tools": "التوصيات (Type=Content)؛ مراجعات المحتوى.",
"evidence": "Version log + نتيجة المقارنة.",
"formula": "[Proposal] approved content recs اتضمنت ÷ approved content recs.",
"freq": "لكل version",
"deps": "وجود توصيات معتمدة.",
"approval": "—",
"priority": "P2",
"next": "يتشغل مع أول توصية محتوى."
}
],
"tasks": [
{
"id": "S01",
"group": "Setup",
"kr": "—",
"title": "افتحي السيستم، واعملي هيكل فولدرات الدرايف للأدلة (Evidence)",
"ws": 0,
"phase": "0",
"why": "عشان كل دليل يبقى ليه مكان ثابت ولينك",
"how": "الإعدادات ← اكتبي بيانات الراوند، وفي الدرايف اعملي فولدر PQ_Athar وجواه 00_Admin، 01_Standards، 02_Tools، 03_Cycles، 04_Content_Reviews",
"tool": "الأدوات + Drive",
"modules": [
"settings"
],
"output": "فولدر PQ_Athar مترتب",
"defaultStatus": "Not started"
},
{
"id": "S02",
"group": "Setup",
"kr": "—",
"title": "سجلي الأدوات الموجودة (Observation Form، Toolkit، Content Review) في الـ Inventory وقرري reuse/adapt/merge",
"ws": 0,
"phase": "0",
"why": "عشان ماتبنيش حاجة موجودة",
"how": "راجعي كل ملف في الدرايف واكتبي حالته ومرحلته",
"tool": "الأدوات",
"modules": [
"tools"
],
"output": "Inventory مكتمل",
"defaultStatus": "Not started"
},
{
"id": "S03",
"group": "Setup",
"kr": "—",
"title": "املي بيانات الراوند في الإعدادات ← بيانات الراوند (تاريخ البداية والنهاية والأعداد)",
"ws": 0,
"phase": "0",
"why": "التواريخ دي بتحسب deadline كل مهمة أوتوماتيك",
"how": "اطلبي الـ schedule من الـ Delivery واكتبي الأرقام",
"tool": "الإعدادات ← بيانات الراوند",
"modules": [
"settings"
],
"output": "بيانات الراوند مكتوبة",
"defaultStatus": "Not started"
},
{
"id": "S04",
"group": "Setup",
"kr": "—",
"title": "ابعتي الـ Decisions Pack لمديرك (الـ PDL) واحجزي اجتماع 30 دقيقة",
"ws": 0,
"phase": "0",
"why": "13 تعريف لازم يتعتمدوا قبل ما أي رقم يبقى رسمي",
"how": "استخدمي الرسالة الجاهزة في المكتبة ← الدليل فصل 3",
"tool": "القرارات",
"modules": [
"decisions"
],
"output": "رسالة متبعتة + معاد اجتماع",
"defaultStatus": "Not started"
},
{
"id": "S05",
"group": "Setup",
"kr": "—",
"title": "سجلي القرارات بعد الاجتماع وابعتي ملخص مكتوب",
"ws": 0,
"phase": "0",
"why": "القرار المكتوب هو اللي بيحميكي لما الأرقام تطلع",
"how": "املي Status و Final decision لكل قرار",
"tool": "القرارات",
"modules": [
"decisions"
],
"output": "13 قرار ليهم status",
"defaultStatus": "Not started"
},
{
"id": "S06",
"group": "Setup",
"kr": "—",
"title": "حمّلي بياناتك الخاصة (Round 8) في السيستم واتأكدي منها",
"ws": 0,
"phase": "0",
"why": "دي أول بيانات حقيقية عندك — ماتضيعهاش",
"how": "الإعدادات ← استيراد Backup ← اختاري ملف البيانات الخاصة اللي اتبعتلك في الشات، وراجعي الـ 2 observations",
"tool": "الـ Observations",
"modules": [
"settings",
"observations"
],
"output": "2 observations ظاهرين في السيستم",
"defaultStatus": "Not started"
},
{
"id": "S07",
"group": "Setup",
"kr": "—",
"title": "اعملي أول Weekly Update لمديرك",
"ws": 0,
"phase": "0",
"why": "يشوف شغلك بانتظام من أول أسبوع",
"how": "استخدمي template الـ Weekly في الـ Templates Pack",
"tool": "المراجعة الأسبوعية",
"modules": [
"weekly"
],
"output": "أول update متبعت",
"defaultStatus": "Not started"
},
{
"id": "S08",
"group": "Setup",
"kr": "—",
"title": "حددي معاد ثابت أسبوعي للمراجعة ومعاد شهري مع الـ PDL",
"ws": 0,
"phase": "0",
"why": "الإيقاع الثابت هو اللي بيخليكي تتعودي على الشغل",
"how": "حطيهم في Google Calendar كـ recurring",
"tool": "Calendar",
"modules": [
"library"
],
"output": "معادين متكررين",
"defaultStatus": "Not started"
},
{
"id": "S09",
"group": "Setup",
"kr": "—",
"title": "حدّثي PQ System وخدي Backup كل أسبوع",
"ws": 0,
"phase": "X",
"why": "السيستم هو مكان شغلك الأساسي؛ لو البيانات ضاعت أو السيستم قدم، الأرقام تقع",
"how": "كل خميس: الإعدادات ← Backup واحفظيه في فولدر Restricted. أي تعديل في السيستم يترفع على GitHub (Claude بيرفعه).",
"tool": "الإعدادات والـ Backup",
"modules": [
"settings"
],
"output": "Backup أسبوعي + سيستم محدّث",
"defaultStatus": "Not started",
"src": "list",
"ongoing": true
},
{
"id": "T01",
"group": "Official",
"kr": "1.1",
"title": "Create Training Quality Standards",
"ws": 1,
"phase": "A",
"why": "من غير معايير مكتوبة، الـ observation بتبقى رأي شخصي",
"how": "حدثي الـ Standards_Rubric الموجود في الـ Toolkit (1/3/5) وحطيه في المكتبة قسم 1 واعتمديه",
"tool": "المكتبة قسم 1",
"modules": [
"library"
],
"output": "Standards v1.0 معتمدة",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "T02",
"group": "Official",
"kr": "1.1",
"title": "Design a Session Observation Form",
"ws": 1,
"phase": "A",
"why": "الأداة اللي بتطلع منها الدرجة والدليل",
"how": "الـ Form موجود وشغال — راجعيه بس واعتمديه (scale 1–5، 8 معايير، دليل لكل درجة)",
"tool": "Google Form الموجود → الـ Observations",
"modules": [
"observations"
],
"output": "Form معتمدة",
"defaultStatus": "Not started"
},
{
"id": "T03",
"group": "Official",
"kr": "1.1",
"title": "Define criteria: clarity of objectives, content relevance, facilitation, engagement, practical application, time management, use of activities/tools, achievement of objectives",
"ws": 1,
"phase": "A",
"why": "الـ 8 معايير دول هما الرسميين — مايتغيروش",
"how": "اتأكدي إن كل معيار ليه وصف لدرجة 1 و3 و5",
"tool": "المكتبة قسم 1",
"modules": [
"library"
],
"output": "Rubric كامل",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "T04",
"group": "Official",
"kr": "1.1",
"title": "Observe selected sessions",
"ws": 4,
"phase": "C",
"why": "ده مصدر الـ Training Quality Score",
"how": "احضري الجلسة المختارة، اكتبي دليل لكل معيار، املي الـ Form في نفس اليوم",
"tool": "Observation Form → الـ Observations",
"modules": [
"observations"
],
"output": "OBS record",
"defaultStatus": "Recurring – active"
},
{
"id": "T05",
"group": "Official",
"kr": "1.1",
"title": "Provide structured feedback to trainers",
"ws": 4,
"phase": "C",
"why": "الـ observation من غير feedback مش هتحسن حاجة",
"how": "خلال 48 ساعة: ملاحظة ← دليل ← أثر ← اقتراح ← اتفاق (المكتبة قسم 9)",
"tool": "الـ Observations (Feedback date)",
"modules": [
"observations"
],
"output": "Feedback date متسجل",
"defaultStatus": "Recurring – active"
},
{
"id": "T06",
"group": "Official",
"kr": "1.1",
"title": "Identify 2–3 priority improvements and follow up on implementation",
"ws": 4,
"phase": "C",
"why": "تحسينات قليلة واضحة أسهل في التنفيذ والمتابعة",
"how": "اكتبي 2–3 بس في الـ Form، وكل واحدة تبقى action في 09 لو محتاجة متابعة",
"tool": "الـ Observations + المشاكل والـ Actions",
"modules": [
"observations",
"issues"
],
"output": "تحسينات + متابعة",
"defaultStatus": "Recurring – active"
},
{
"id": "T07",
"group": "Official",
"kr": "1.2",
"title": "Prepare a Quality Observation Plan for each cycle",
"ws": 3,
"phase": "B",
"why": "تضمني تغطية ≥80% من غير ما تتفاجئي",
"how": "املي template الـ Observation Plan (المكتبة قسم 5) من الـ schedule",
"tool": "المكتبة قسم 5 + الجلسات",
"modules": [
"sessions",
"library"
],
"output": "Plan معتمدة",
"defaultStatus": "Not started"
},
{
"id": "T08",
"group": "Official",
"kr": "1.2",
"title": "Select sessions for observation",
"ws": 3,
"phase": "B",
"why": "الـ denominator لازم يكون معروف",
"how": "علّمي Selected=Yes في 06 لكل جلسة هتتشاف",
"tool": "الجلسات",
"modules": [
"sessions"
],
"output": "جلسات مختارة",
"defaultStatus": "Not started"
},
{
"id": "T09",
"group": "Official",
"kr": "1.2",
"title": "Conduct observations and record results in the Quality Tracker",
"ws": 4,
"phase": "C",
"why": "التغطية بتتحسب من السجلات دي بس",
"how": "كل observation لازم يكون فيها SES ID عشان تتحسب",
"tool": "الـ Observations",
"modules": [
"observations"
],
"output": "Observed? = Yes",
"defaultStatus": "Recurring – active"
},
{
"id": "T10",
"group": "Official",
"kr": "1.2",
"title": "Analyze results by session, trainer, and topic",
"ws": 7,
"phase": "D",
"why": "عشان تعرفي المشكلة في trainer ولا في موضوع ولا في المحتوى",
"how": "Pivot table على 07 (Trainer × Topic × Score) شهريًا",
"tool": "الـ Observations + الـ KRs",
"modules": [
"observations",
"krs"
],
"output": "تحليل شهري",
"defaultStatus": "Recurring – active"
},
{
"id": "T11",
"group": "Official",
"kr": "1.3",
"title": "Log quality issues and classify them",
"ws": 6,
"phase": "C",
"why": "المشكلة اللي ماتتسجلش ماتتحلش",
"how": "سجلي كل مشكلة خلال 48 ساعة بـ Source و Category",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "ISS record",
"defaultStatus": "Recurring – active"
},
{
"id": "T12",
"group": "Official",
"kr": "1.3",
"title": "Identify root causes",
"ws": 6,
"phase": "D",
"why": "لو عالجتي العرض بس المشكلة هترجع",
"how": "اسألي ليه 5 مرات (5 Whys) واختاري Root cause من القائمة",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Root cause مكتوب",
"defaultStatus": "Recurring – active"
},
{
"id": "T13",
"group": "Official",
"kr": "1.3",
"title": "Define corrective action, owner and deadline",
"ws": 6,
"phase": "C",
"why": "الـ KR 1.3 بيتحسب من الـ 3 دول مع بعض",
"how": "اكتبي action محددة + اسم شخص + تاريخ",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Action defined = 1",
"defaultStatus": "Recurring – active"
},
{
"id": "T14",
"group": "Official",
"kr": "1.3",
"title": "Follow up and close the issue only when evidence of action exists",
"ws": 6,
"phase": "D",
"why": "القفل من غير دليل مايتحسبش",
"how": "ماتغيريش Status لـ Closed إلا لما تحطي Closure evidence link",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Closed + evidence",
"defaultStatus": "Recurring – active"
},
{
"id": "T15",
"group": "Official",
"kr": "1.4",
"title": "Define minimum quality standards for each activity type",
"ws": 1,
"phase": "A",
"why": "الـ compliance محتاج قائمة واضحة يتقاس عليها",
"how": "استخدمي Minimum Standards Checklist (المكتبة قسم 3) لكل نوع نشاط",
"tool": "المكتبة قسم 3",
"modules": [
"library"
],
"output": "Checklist معتمدة",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "T16",
"group": "Official",
"kr": "1.4",
"title": "Check compliance before, during and after delivery",
"ws": 4,
"phase": "B",
"why": "مشاكل كتير لوجستية بتتمنع قبل ما تحصل",
"how": "قبل الجلسة بيوم + أثناءها + بعدها: علّمي البنود في 08",
"tool": "الـ Compliance",
"modules": [
"checks"
],
"output": "Compliance %",
"defaultStatus": "Not started"
},
{
"id": "T17",
"group": "Official",
"kr": "1.4",
"title": "Record deviations and recurring issues",
"ws": 6,
"phase": "C",
"why": "الانحراف المتكرر محتاج حل في النظام مش في الجلسة",
"how": "أي بند No يتسجل issue بـ Source = Compliance check",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Issues من compliance",
"defaultStatus": "Recurring – active"
},
{
"id": "T18",
"group": "Official",
"kr": "1.4",
"title": "Share recurring deviations with the Program Development Lead",
"ws": 7,
"phase": "D",
"why": "هو صاحب قرار التعديل",
"how": "في الاجتماع الشهري اعرضي الانحرافات المتكررة (Recurring = Yes)",
"tool": "09 filter + اجتماع PDL",
"modules": [
"library"
],
"output": "ملخص متبعت",
"defaultStatus": "Recurring – active"
},
{
"id": "T19",
"group": "Official",
"kr": "2.1",
"title": "Define learning objectives and expected competencies",
"ws": 2,
"phase": "A",
"why": "من غير objective يتقاس مافيش pre/post",
"how": "لكل intervention: المشارك هيقدر يعمل إيه؟ (فعل + منتج)",
"tool": "الـ Interventions + Content Review C1–C2",
"modules": [
"interventions",
"reviews"
],
"output": "Objectives مكتوبة",
"defaultStatus": "Not started"
},
{
"id": "T20",
"group": "Official",
"kr": "2.1",
"title": "Design pre- and post-assessments",
"ws": 2,
"phase": "A",
"why": "نفس الأسئلة قبل وبعد = قياس عادل",
"how": "5–8 أسئلة مربوطة بالـ objectives (المكتبة قسم 6)",
"tool": "المكتبة قسم 6 + Google Form",
"modules": [
"library"
],
"output": "Pre/Post جاهز",
"defaultStatus": "Not started"
},
{
"id": "T21",
"group": "Official",
"kr": "2.1",
"title": "Apply pre-assessment before intervention and post-assessment after it",
"ws": 5,
"phase": "C",
"why": "الـ KR 2.1 = 100% من الـ applicable",
"how": "Pre أول 10 دقايق، Post آخر 10 دقايق — نفس الـ Form",
"tool": "Google Form → التعلم (Pre/Post)",
"modules": [
"learning"
],
"output": "Responses",
"defaultStatus": "Recurring – active"
},
{
"id": "T22",
"group": "Official",
"kr": "2.1",
"title": "Record results in the Learning Tracker",
"ws": 5,
"phase": "C",
"why": "لازم البيانات تتجمع في مكان واحد",
"how": "انسخي الدرجات لـ Pre_Post في الملف الـ Restricted، وعلّمي Pre/Post done في 12",
"tool": "التعلم (Pre/Post) + الـ Interventions",
"modules": [
"interventions",
"learning"
],
"output": "Pre & Post = Yes",
"defaultStatus": "Recurring – active"
},
{
"id": "T23",
"group": "Official",
"kr": "2.2",
"title": "Establish baseline scores",
"ws": 5,
"phase": "C",
"why": "الـ baseline هو نقطة المقارنة",
"how": "متوسط الـ pre لكل intervention بيتحسب أوتوماتيك",
"tool": "التعلم (Pre/Post)",
"modules": [
"learning"
],
"output": "Baseline محسوب",
"defaultStatus": "Recurring – active",
"pri": 1
},
{
"id": "T24",
"group": "Official",
"kr": "2.2",
"title": "Calculate post-intervention scores and learning gain",
"ws": 5,
"phase": "D",
"why": "ده رقم الـ KR 2.2",
"how": "الـ gain = post − pre للي عندهم الاتنين بس (matched) — بيتحسب أوتوماتيك",
"tool": "التعلم (Pre/Post) → الـ Interventions",
"modules": [
"interventions",
"learning"
],
"output": "Gain لكل intervention",
"defaultStatus": "Recurring – active"
},
{
"id": "T25",
"group": "Official",
"kr": "2.2",
"title": "Analyze results by topic, cohort, trainer and participant type",
"ws": 7,
"phase": "D",
"why": "عشان تلاقي فين التعلم ضعيف",
"how": "Pivot على Pre_Post (Topic × Trainer × Participant type)",
"tool": "التعلم (Pre/Post)",
"modules": [
"learning"
],
"output": "تحليل",
"defaultStatus": "Recurring – active"
},
{
"id": "T26",
"group": "Official",
"kr": "2.2",
"title": "Identify low-performing topics and provide recommendations",
"ws": 7,
"phase": "D",
"why": "الموضوع الضعيف = فرصة تطوير محتوى",
"how": "أي topic gain بتاعه أقل من المتوسط بفرق واضح → REC",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "REC",
"defaultStatus": "Recurring – active"
},
{
"id": "T27",
"group": "Official",
"kr": "2.3",
"title": "Review session plans",
"ws": 2,
"phase": "A",
"why": "المراجعة قبل الجلسة أرخص من التصليح بعدها",
"how": "استخدمي Content Review (C1–C9) الموجود عندك لكل session plan",
"tool": "Content Review sheet → مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Review record",
"defaultStatus": "Not started",
"pri": 1,
"ongoing": true
},
{
"id": "T28",
"group": "Official",
"kr": "2.3",
"title": "Check that objectives, expected competencies and assessment methods are defined",
"ws": 2,
"phase": "A",
"why": "الـ 3 دول هما تعريف measurable outcome في 2.3",
"how": "C1 و C2 و C7 لازم Meets",
"tool": "مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Measurable = 1",
"defaultStatus": "Not started",
"pri": 1,
"ongoing": true
},
{
"id": "T29",
"group": "Official",
"kr": "2.3",
"title": "Return interventions for revision when outcomes cannot be measured",
"ws": 2,
"phase": "A",
"why": "ده مش رفض — ده حماية للقياس",
"how": "ابعتي التعليق للـ PDL/صاحب المحتوى وسجلي Returned",
"tool": "مراجعات المحتوى + 10",
"modules": [
"reviews"
],
"output": "Returned + REC",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "T30",
"group": "Official",
"kr": "2.4",
"title": "Define an application indicator for each relevant intervention",
"ws": 1,
"phase": "B",
"why": "التطبيق لازم يكون حاجة تتشاف في البيزنس",
"how": "سؤال واحد: إيه اللي هيتغير في البيزنس لو طبق؟ (مثلًا سجل مبيعات)",
"tool": "الـ Interventions",
"modules": [
"interventions"
],
"output": "Indicator مكتوب",
"defaultStatus": "Not started"
},
{
"id": "T31",
"group": "Official",
"kr": "2.4",
"title": "Use follow-up surveys, mentor observations, assignments, before/after evidence or business data",
"ws": 5,
"phase": "D",
"why": "ده الدليل الوحيد على التغيير الفعلي",
"how": "بعد 4–6 أسابيع: Follow-up form أو سؤال للـ mentor (المكتبة قسم 7)",
"tool": "التعلم ← متابعة التطبيق",
"modules": [
"learning"
],
"output": "Evidence",
"defaultStatus": "Recurring – active"
},
{
"id": "T32",
"group": "Official",
"kr": "2.4",
"title": "Document application evidence and compare it with learning results",
"ws": 7,
"phase": "D",
"why": "تعلم عالي + تطبيق ضعيف = مشكلة transfer",
"how": "قارني % application مع الـ gain في 12",
"tool": "الـ Interventions",
"modules": [
"interventions"
],
"output": "مقارنة",
"defaultStatus": "Recurring – active"
},
{
"id": "T33",
"group": "Official",
"kr": "3.1",
"title": "Create Mentoring Quality Standards",
"ws": 1,
"phase": "A",
"why": "نفس منطق التدريب بس للـ mentoring",
"how": "المكتبة قسم 2 — 8 معايير رسمية × 1/3/5",
"tool": "المكتبة قسم 2",
"modules": [
"library"
],
"output": "Standards معتمدة",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "T34",
"group": "Official",
"kr": "3.1",
"title": "Assess clarity of objectives, business diagnosis, relevance, practical recommendations, action points, follow-up, engagement and documentation",
"ws": 1,
"phase": "A",
"why": "دول الـ 8 معايير الرسمية للـ mentoring",
"how": "اعملي نسخة Mentoring من الـ Observation Form بنفس الشكل",
"tool": "Google Form (Mentoring) → 07",
"modules": [
"library"
],
"output": "Form mentoring",
"defaultStatus": "Not started"
},
{
"id": "T35",
"group": "Official",
"kr": "3.1",
"title": "Observe mentoring sessions",
"ws": 4,
"phase": "C",
"why": "مصدر Mentoring Quality Score",
"how": "احضري أو راجعي سجل الجلسة واملي الـ Form",
"tool": "الـ Observations (Type=Mentoring)",
"modules": [
"observations"
],
"output": "OBS mentoring",
"defaultStatus": "Recurring – active"
},
{
"id": "T36",
"group": "Official",
"kr": "3.1",
"title": "Provide feedback and track improvement",
"ws": 4,
"phase": "C",
"why": "الـ mentor محتاج يعرف يتحسن في إيه",
"how": "نفس خطوات الـ feedback؛ تابعي في الـ observation الجاية",
"tool": "07 + 09",
"modules": [
"library"
],
"output": "Feedback date",
"defaultStatus": "Recurring – active"
},
{
"id": "T37",
"group": "Official",
"kr": "3.2",
"title": "Define sampling methodology",
"ws": 1,
"phase": "A",
"why": "مش هتقدري تحضري كل جلسات الـ mentoring",
"how": "اقتراح: كل mentor مرة على الأقل في الراوند (المكتبة قسم 5)",
"tool": "المكتبة قسم 5 + القرارات D9",
"modules": [
"decisions",
"library"
],
"output": "Sampling معتمد",
"defaultStatus": "Not started"
},
{
"id": "T38",
"group": "Official",
"kr": "3.2",
"title": "Select sessions/mentors for assessment",
"ws": 3,
"phase": "B",
"why": "الـ denominator للـ 3.2",
"how": "علّمي Selected=Yes للجلسات المختارة (Type=Mentoring)",
"tool": "الجلسات",
"modules": [
"sessions"
],
"output": "Sample",
"defaultStatus": "Not started"
},
{
"id": "T39",
"group": "Official",
"kr": "3.2",
"title": "Review mentoring records and observation results",
"ws": 4,
"phase": "C",
"why": "السجلات بتكمل الـ observation",
"how": "راجعي تقرير الـ mentor (أهداف، action points، متابعة)",
"tool": "07 (Mode=Record review)",
"modules": [
"library"
],
"output": "Record review",
"defaultStatus": "Recurring – active"
},
{
"id": "T40",
"group": "Official",
"kr": "3.2",
"title": "Identify mentors or topics requiring support",
"ws": 7,
"phase": "D",
"why": "الدعم الموجه أنفع من تدريب عام للكل",
"how": "أي mentor متوسطه أقل من 4/5 أو مشكلة متكررة → support plan",
"tool": "07 pivot + 09",
"modules": [
"library"
],
"output": "قائمة دعم",
"defaultStatus": "Recurring – active"
},
{
"id": "T41",
"group": "Official",
"kr": "3.3",
"title": "Collect short feedback after mentoring",
"ws": 5,
"phase": "C",
"why": "رأي المشارك جزء من الجودة",
"how": "Form قصيرة 5 أسئلة + سؤال مفتوح (المكتبة قسم 7)",
"tool": "Mentoring Feedback Form → 13",
"modules": [
"library"
],
"output": "Responses",
"defaultStatus": "Recurring – active"
},
{
"id": "T42",
"group": "Official",
"kr": "3.3",
"title": "Measure relevance, usefulness, mentor expertise, clarity and actionability",
"ws": 5,
"phase": "C",
"why": "دول الـ 5 أبعاد الرسمية",
"how": "كل بعد سؤال 1–5؛ الـ satisfaction = top-2-box",
"tool": "الـ Feedback",
"modules": [
"feedback"
],
"output": "% satisfied",
"defaultStatus": "Recurring – active"
},
{
"id": "T43",
"group": "Official",
"kr": "3.3",
"title": "Analyze low scores and implement corrective actions",
"ws": 6,
"phase": "D",
"why": "الدرجة الواطية علامة لمشكلة",
"how": "أي جلسة/mentor أقل من 70% راضيين → issue",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Issues",
"defaultStatus": "Recurring – active"
},
{
"id": "T44",
"group": "Official",
"kr": "3.4",
"title": "Maintain a Mentoring Issue Log",
"ws": 6,
"phase": "C",
"why": "مش log منفصل — نفس الـ log بـ Source = Mentoring",
"how": "سجلي مشاكل الـ mentoring في 09",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Mentoring issues",
"defaultStatus": "Recurring – active"
},
{
"id": "T45",
"group": "Official",
"kr": "3.4",
"title": "Analyze recurring issues and root causes",
"ws": 6,
"phase": "D",
"why": "المتكرر ليه سبب في النظام",
"how": "Filter Source=Mentoring + Recurring=Yes شهريًا",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "تحليل",
"defaultStatus": "Recurring – active"
},
{
"id": "T46",
"group": "Official",
"kr": "3.4",
"title": "Determine whether the cause is mentor, matching, methodology, participant readiness or session design",
"ws": 6,
"phase": "D",
"why": "كل سبب ليه حل مختلف",
"how": "اختاري Root cause من القائمة (فيها الخمسة)",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Root cause",
"defaultStatus": "Recurring – active"
},
{
"id": "T47",
"group": "Official",
"kr": "3.4",
"title": "Implement and evaluate interventions",
"ws": 8,
"phase": "E",
"why": "لازم نعرف الحل نجح ولا لأ",
"how": "اعملي action وقيسي الراوند الجاي بنفس المؤشر",
"tool": "09 + 10",
"modules": [
"library"
],
"output": "Intervention evaluated",
"defaultStatus": "Not started"
},
{
"id": "T48",
"group": "Official",
"kr": "4.1",
"title": "Define feedback points across the participant journey",
"ws": 1,
"phase": "A",
"why": "تعرفي هتسألي الناس إمتى ومن غير ما تزهقيهم",
"how": "4–6 touchpoints (بعد كل يوم تدريب، بعد mentoring، milestone) — المكتبة قسم 7",
"tool": "الـ Feedback + المكتبة قسم 7",
"modules": [
"feedback",
"library"
],
"output": "Feedback map",
"defaultStatus": "Not started"
},
{
"id": "T49",
"group": "Official",
"kr": "4.1",
"title": "Use short surveys after training, mentoring, major events and milestones",
"ws": 5,
"phase": "C",
"why": "القصير بيتملى؛ الطويل لأ",
"how": "Form 5–6 أسئلة + QR + نسخة ورق للي مش عندهم موبايل",
"tool": "Feedback Forms",
"modules": [
"library"
],
"output": "Responses",
"defaultStatus": "Recurring – active"
},
{
"id": "T50",
"group": "Official",
"kr": "4.1",
"title": "Monitor response rate",
"ws": 5,
"phase": "C",
"why": "الـ target ≥80%",
"how": "اكتبي Attended و Responses لكل touchpoint؛ لو أقل من 80% ابعتي reminder",
"tool": "الـ Feedback",
"modules": [
"feedback"
],
"output": "Response rate",
"defaultStatus": "Recurring – active"
},
{
"id": "T51",
"group": "Official",
"kr": "4.1",
"title": "Analyze quantitative and qualitative feedback",
"ws": 7,
"phase": "D",
"why": "التعليقات المكتوبة فيها الأسباب",
"how": "صنفي التعليقات (comment / issue / recommendation) — راجعي T54",
"tool": "13 + 09",
"modules": [
"library"
],
"output": "تحليل",
"defaultStatus": "Recurring – active"
},
{
"id": "T52",
"group": "Official",
"kr": "4.2",
"title": "Produce a cycle review covering training quality, learning, mentoring, participant feedback, delivery issues and recommendations",
"ws": 9,
"phase": "E",
"why": "ده المستند اللي بيثبت شغل الراوند كله",
"how": "Template الـ Cycle Review (المكتبة قسم 11) + الأرقام من الـ KRs",
"tool": "المكتبة قسم 11",
"modules": [
"library"
],
"output": "Cycle Review",
"defaultStatus": "Not started"
},
{
"id": "T53",
"group": "Official",
"kr": "4.2",
"title": "Identify what worked, what did not, what changed and what should change next",
"ws": 9,
"phase": "E",
"why": "ده اللي بيبدأ بيه الراوند الجاي",
"how": "4 أسئلة ثابتة في آخر الـ Review",
"tool": "المكتبة قسم 11",
"modules": [
"library"
],
"output": "Lessons learned",
"defaultStatus": "Not started"
},
{
"id": "T54",
"group": "Official",
"kr": "4.3",
"title": "Separate comments, issues and recommendations",
"ws": 6,
"phase": "D",
"why": "مش كل تعليق مشكلة",
"how": "كل تعليق: هل فيه خطأ في التنفيذ؟ (issue) / اقتراح؟ (REC) / رأي؟ (comment)",
"tool": "13 → 09 / 10",
"modules": [
"library"
],
"output": "تصنيف",
"defaultStatus": "Recurring – active"
},
{
"id": "T55",
"group": "Official",
"kr": "4.3",
"title": "Validate genuine quality issues",
"ws": 6,
"phase": "D",
"why": "الـ KR 4.3 بيتحسب على الـ validated بس",
"how": "Validated=Yes لو اتكرر من 2+ مصادر أو اتشاف بدليل",
"tool": "09 (Validated?)",
"modules": [
"library"
],
"output": "Validated",
"defaultStatus": "Recurring – active"
},
{
"id": "T56",
"group": "Official",
"kr": "4.3",
"title": "Define corrective actions, owners and deadlines",
"ws": 6,
"phase": "D",
"why": "نفس منطق T13",
"how": "action + owner + deadline",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Action defined",
"defaultStatus": "Recurring – active"
},
{
"id": "T57",
"group": "Official",
"kr": "4.3",
"title": "Track implementation",
"ws": 6,
"phase": "D",
"why": "المتابعة هي اللي بتقفل الدايرة",
"how": "Status أسبوعيًا",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Status محدث",
"defaultStatus": "Recurring – active"
},
{
"id": "T58",
"group": "Official",
"kr": "4.4",
"title": "Maintain a Corrective Action Tracker",
"ws": 1,
"phase": "A",
"why": "هي نفسها صفحة المشاكل والـ Actions — مش ملف جديد",
"how": "اتأكدي إن التاب جاهز والقوائم شغالة",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "Tracker جاهز",
"defaultStatus": "Not started"
},
{
"id": "T59",
"group": "Official",
"kr": "4.4",
"title": "Track problem, action, owner, deadline, status and evidence",
"ws": 6,
"phase": "D",
"why": "دول أعمدة الـ tracker",
"how": "كل الأعمدة متملية لكل action",
"tool": "المشاكل والـ Actions",
"modules": [
"issues"
],
"output": "سجلات كاملة",
"defaultStatus": "Recurring – active"
},
{
"id": "T60",
"group": "Official",
"kr": "4.4",
"title": "Review weekly and escalate overdue actions",
"ws": 6,
"phase": "D",
"why": "التأخير اللي مايتصعدش بيبقى عادة",
"how": "كل أسبوع: Filter Overdue=1 → reminder؛ متأخر >5 أيام → المدير",
"tool": "09 + المراجعة الأسبوعية",
"modules": [
"weekly"
],
"output": "Escalations",
"defaultStatus": "Recurring – active"
},
{
"id": "T61",
"group": "Official",
"kr": "4.5",
"title": "Submit recommendations to the Program Development Lead",
"ws": 7,
"phase": "D",
"why": "هو صاحب القرار",
"how": "اجتماع شهري أو إيميل بالـ RECs الجديدة بدليلها",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Submitted",
"defaultStatus": "Recurring – active"
},
{
"id": "T62",
"group": "Official",
"kr": "4.5",
"title": "Classify each as approved, rejected or deferred",
"ws": 7,
"phase": "D",
"why": "الـ KR 4.5 بيتحسب على الـ approved",
"how": "سجلي Decision + التاريخ + السبب",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Decision",
"defaultStatus": "Recurring – active"
},
{
"id": "T63",
"group": "Official",
"kr": "4.5",
"title": "Track approved recommendations through implementation",
"ws": 8,
"phase": "E",
"why": "approved من غير تنفيذ = ولا حاجة",
"how": "Implementation owner + due + Implemented?",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Implemented",
"defaultStatus": "Not started"
},
{
"id": "T64",
"group": "Official",
"kr": "4.5",
"title": "Verify the change in the next program cycle",
"ws": 8,
"phase": "E",
"why": "الإثبات إن التغيير فرق",
"how": "نفس المؤشر الراوند الجاي → Verified + Result note",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Verified",
"defaultStatus": "Not started"
},
{
"id": "T65",
"group": "Official",
"kr": "5.1",
"title": "Review major curriculum/content updates developed by Program Development",
"ws": 2,
"phase": "A",
"why": "أي تحديث كبير لازم يتراجع (100%)",
"how": "Content Review C1–C9 لكل تحديث",
"tool": "مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Review",
"defaultStatus": "Not started",
"pri": 1,
"ongoing": true
},
{
"id": "T66",
"group": "Official",
"kr": "5.1",
"title": "Assess learning objectives, relevance, sequence, practicality, assessment and evidence from previous cycles",
"ws": 2,
"phase": "A",
"why": "دي نفس معايير C1–C9 عندك",
"how": "املي Result لكل معيار + دليل",
"tool": "مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Results",
"defaultStatus": "Not started",
"pri": 1,
"ongoing": true
},
{
"id": "T67",
"group": "Official",
"kr": "5.1",
"title": "Provide structured feedback and document comments",
"ws": 2,
"phase": "A",
"why": "الـ feedback المكتوب هو الدليل لـ 5.2",
"how": "Comments link + Required revision",
"tool": "مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Comments",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "T68",
"group": "Official",
"kr": "5.2",
"title": "Use a defined review process: Content → Quality Review → Comments → Recommendations → Program Development Decision → Final Version",
"ws": 1,
"phase": "A",
"why": "المسار ده رسمي ولازم يتمشي عليه",
"how": "المكتبة قسم 8 (SOP المراجعة)",
"tool": "المكتبة قسم 8",
"modules": [
"library"
],
"output": "SOP معتمد",
"defaultStatus": "Not started"
},
{
"id": "T69",
"group": "Official",
"kr": "5.2",
"title": "Do not directly change final content without agreement from the Program Development Lead",
"ws": 2,
"phase": "X",
"why": "ده حد رسمي في الملف",
"how": "أي تعديل منك = v0.x لحد ما الـ PDL يوافق → v1.x",
"tool": "11 + Version log",
"modules": [
"library"
],
"output": "PDL decision",
"defaultStatus": "Recurring – active"
},
{
"id": "T70",
"group": "Official",
"kr": "5.3",
"title": "Base recommendations on participant feedback, learning assessment, trainer observation, mentor feedback, business performance or delivery evidence",
"ws": 7,
"phase": "D",
"why": "التوصية من غير دليل = رأي",
"how": "Evidence sources + Evidence link إجباريين",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Evidence",
"defaultStatus": "Recurring – active"
},
{
"id": "T71",
"group": "Official",
"kr": "5.3",
"title": "Document the evidence behind each recommendation",
"ws": 7,
"phase": "D",
"why": "عشان أي حد يراجع يلاقي الأساس",
"how": "لينك للـ OBS/ISS/التحليل",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Evidence link",
"defaultStatus": "Recurring – active"
},
{
"id": "T72",
"group": "Official",
"kr": "5.3",
"title": "Prioritize recommendations by expected impact",
"ws": 7,
"phase": "D",
"why": "الـ PDL وقته محدود",
"how": "Expected impact High/Medium/Low + رتبي",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Priority",
"defaultStatus": "Recurring – active"
},
{
"id": "T73",
"group": "Official",
"kr": "5.4",
"title": "Record each recommendation and decision",
"ws": 7,
"phase": "D",
"why": "نفس سجل 4.5 (Type=Content)",
"how": "التوصيات",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Decision",
"defaultStatus": "Recurring – active"
},
{
"id": "T74",
"group": "Official",
"kr": "5.4",
"title": "Follow up on implementation",
"ws": 8,
"phase": "E",
"why": "approved لازم يدخل في الـ version",
"how": "تابعي مع صاحب التنفيذ لحد Implemented=Yes",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "Implemented",
"defaultStatus": "Not started"
},
{
"id": "T75",
"group": "Official",
"kr": "5.4",
"title": "Review the updated content version",
"ws": 8,
"phase": "E",
"why": "تتأكدي إن التعديل اتعمل صح",
"how": "Content Review على الـ version الجديدة",
"tool": "مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Review v1.x",
"defaultStatus": "Not started"
},
{
"id": "T76",
"group": "Official",
"kr": "5.4",
"title": "Check whether the change produced the intended improvement",
"ws": 8,
"phase": "E",
"why": "ده قلب الـ continuous improvement",
"how": "قارني نفس المؤشر قبل/بعد التعديل",
"tool": "10 (Verified) + 12",
"modules": [
"library"
],
"output": "Result",
"defaultStatus": "Not started"
},
{
"id": "ID1",
"group": "ID role",
"kr": "—",
"title": "حددي المحتوى اللي محتاج تطوير بناءً على الدليل (gain ضعيف، observation، feedback)",
"ws": 7,
"phase": "D",
"why": "التطوير يبدأ من مشكلة حقيقية مش من ذوق",
"how": "راجعي 10 و12 و07 شهريًا واختاري أهم 1–2 موضوع",
"tool": "التوصيات",
"modules": [
"recs"
],
"output": "قائمة أولويات",
"defaultStatus": "Recurring – active",
"pri": 1
},
{
"id": "ID2",
"group": "ID role",
"kr": "—",
"title": "طوري المحتوى الموجود: الـ objectives، الأنشطة، الـ worksheets، الـ trainer guide",
"ws": 8,
"phase": "E",
"why": "ده دورك الجديد المؤكد",
"how": "المكتبة قسم 10 (Session Plan template) — شغلي على نسخة v0.x",
"tool": "Drive 04_Content_Reviews + 11",
"modules": [
"library"
],
"output": "Draft v0.x",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "ID3",
"group": "ID role",
"kr": "—",
"title": "طوري الـ pre/post والـ rubrics المرتبطة بالمحتوى المعدل",
"ws": 2,
"phase": "A",
"why": "المحتوى الجديد محتاج قياس جديد مطابق",
"how": "المكتبة قسم 6",
"tool": "Pre/Post Form",
"modules": [
"library"
],
"output": "Assessment جديد",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "ID4",
"group": "ID role",
"kr": "—",
"title": "اعرضي التعديلات على الـ PDL واعتمديها قبل التنفيذ",
"ws": 8,
"phase": "E",
"why": "الـ PDL صاحب الاعتماد (قرار 9 نوفمبر)",
"how": "ابعتي v0.x + change note + الدليل",
"tool": "10 + 11",
"modules": [
"library"
],
"output": "Approved",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "ID5",
"group": "ID role",
"kr": "—",
"title": "سجلي الـ version الجديدة والـ change note (اتغير إيه وليه)",
"ws": 8,
"phase": "E",
"why": "عشان تقدري تقيسي أثر التغيير",
"how": "Version log في 11 + اسم الملف بـ vX.Y",
"tool": "مراجعات المحتوى",
"modules": [
"reviews"
],
"output": "Version log",
"defaultStatus": "Not started",
"pri": 1
},
{
"id": "N01",
"group": "Marwa list",
"kr": "1.1",
"title": "حددي الـ Baseline للجودة: نقطة البداية لكل KR من بيانات الراوند الحالي",
"ws": 7,
"phase": "A",
"why": "من غير baseline مش هتعرفي تقولي «اتحسن» ولا لأ (M2، M16)",
"how": "من بيانات Round 8 والراوند الجاي: Training Quality، Compliance، Mentoring، Feedback، Pre/Post. سجلي القيمة وn والتاريخ لكل KR في كارت الـ KR.",
"tool": "الـ KRs + المراجعة الأسبوعية",
"modules": [
"krs"
],
"output": "جدول Baseline لكل KR (القيمة + n + التاريخ)",
"defaultStatus": "Not started",
"src": "list",
"pri": 1
},
{
"id": "N02",
"group": "Marwa list",
"kr": "4.2",
"title": "التقارير الدورية: Weekly Update كل خميس، وMonthly Report أول كل شهر",
"ws": 7,
"phase": "D",
"why": "المدير يشوف الشغل والأرقام بانتظام، ومن غير التقارير الشغل مش ظاهر",
"how": "Weekly: المراجعة الأسبوعية ← «ولّدي الـ Weekly Update». Monthly: قسم 12 في المكتبة، بالأرقام وجنب كل رقم n.",
"tool": "المراجعة الأسبوعية + المكتبة قسم 12",
"modules": [
"weekly",
"library"
],
"output": "Weekly Update + Monthly Report",
"defaultStatus": "Not started",
"src": "list",
"ongoing": true
},
{
"id": "N03",
"group": "Marwa list",
"kr": "4.2",
"title": "اعملي جلسة Lessons Learned مع الفريق بعد كل module وآخر كل راوند",
"ws": 9,
"phase": "E",
"why": "عشان الدروس المستفادة تتحول لقرارات قبل ما تتنسي، مش تفضل كلام",
"how": "30–45 دقيقة: إيه اللي نجح؟ إيه اللي مانجحش؟ ليه؟ هنغير إيه؟ سجلي النتيجة كـ Observation بنوع Learning Session، والتوصيات في التوصيات.",
"tool": "الـ Observations + التوصيات + قسم 11",
"modules": [
"observations",
"recs"
],
"output": "ملخص Lessons Learned + RECs",
"defaultStatus": "Not started",
"src": "list"
},
{
"id": "N04",
"group": "Marwa list",
"kr": "4.1",
"title": "فعّلي فورم Company Feedback: راجعي أسئلتها، شغليها في كل touchpoint، وحللي الردود",
"ws": 5,
"phase": "C",
"why": "رأي الشركات/المشاريع في البرنامج جزء رسمي من KR 4.1، والفورم موجودة ومش مستخدمة",
"how": "راجعي الأسئلة على قسم 7أ (قصيرة، سؤال لكل فكرة). QR + ورق. سجلي Attended وResponses و# satisfied في الـ Feedback، وحللي التعليقات شهريًا.",
"tool": "فورم Company Feedback + الـ Feedback",
"modules": [
"feedback",
"tools"
],
"output": "فورم معتمدة + نتايج كل touchpoint",
"defaultStatus": "Not started",
"src": "list",
"pri": 1
},
{
"id": "N05",
"group": "Marwa list",
"kr": "2.3",
"title": "حددي معايير المحتوى للسنة ولكل مرحلة مشروع (إيه اللي لازم يبقى في أي محتوى)",
"ws": 1,
"phase": "A",
"why": "المعايير الثابتة بتخلي المراجعة عادلة وبتوحد شكل المحتوى طول السنة",
"how": "ابدئي من C1–C9، وضيفي اللي يخص كل مرحلة مشروع (فكرة / ناشئ / نمو). اعتمديها مع الـ PDL واستخدميها في كل مراجعة.",
"tool": "مراجعات المحتوى + المكتبة قسم 8 + F4",
"modules": [
"reviews",
"library"
],
"output": "Content Standards للسنة (معتمدة)",
"defaultStatus": "Not started",
"src": "list",
"pri": 1
},
{
"id": "N06",
"group": "Marwa list",
"kr": "2.4",
"title": "قيّمي مخرجات المشاركين (Learner Artefacts) كمقياس للتطبيق جوه التدريب",
"ws": 5,
"phase": "C",
"why": "المخرج اللي المشارك عمله بإيده (sheet، سعر، خطة) دليل أقوى من الاستبيان على إنه اتعلم وطبق",
"how": "لكل نشاط تطبيقي: rubric بسيط (مكتمل / صح / مطبق على مشروعه). اختاري عينة مخرجات، قيّميها، وصوري أمثلة للأدلة.",
"tool": "التعلم (Pre/Post) + متابعة التطبيق",
"modules": [
"followups",
"interventions"
],
"output": "تقييم عينة مخرجات + أمثلة دليل",
"defaultStatus": "Not started",
"src": "list"
},
{
"id": "N07",
"group": "Marwa list",
"kr": "1.1",
"title": "Onboarding للـ trainer الجديد + سجل Debrief بعد كل جلسة",
"ws": 4,
"phase": "B",
"why": "الـ trainer اللي يعرف المعايير من الأول أداؤه أحسن، والـ debrief المكتوب بيثبت إن الـ feedback اتدى",
"how": "قبل أول جلسة: ابعتي المعايير والـ rubric وطريقة الـ observation. بعد كل جلسة: debrief قصير واكتبي ملخصه في خانة «ملخص الـ Debrief» في الـ Observation.",
"tool": "الـ Observations + قسم 1 + F5",
"modules": [
"observations"
],
"output": "Onboarding اتعمل + سجل Debrief لكل جلسة",
"defaultStatus": "Not started",
"src": "list"
},
{
"id": "ID6",
"group": "ID role",
"kr": "4.1",
"title": "طوري رحلة المشروع (Participant Journey): المراحل، والتدريب، والـ mentoring، ونقط الـ feedback",
"ws": 8,
"phase": "X",
"why": "الرحلة الواضحة بتخلي كل محتوى وكل قياس في مكانه، ومش بيحصل تكرار أو فجوات",
"how": "ارسمي الرحلة من القبول للتخرج: كل مرحلة فيها إيه (تدريب / mentoring / تقييم / feedback). راجعيها كل راوند بناءً على الدليل، واعتمدي التعديلات مع الـ PDL.",
"tool": "الفلو + قسم 7 + الـ PDL",
"modules": [
"flow"
],
"output": "خريطة رحلة المشروع (version محدثة كل راوند)",
"defaultStatus": "Not started",
"src": "list",
"ongoing": true
},
{
"id": "ID7",
"group": "ID role",
"kr": "3.1",
"title": "طوري أدوات المشاريع في الـ Mentoring System (templates للـ mentor والمشروع)",
"ws": 8,
"phase": "A",
"why": "الـ mentoring من غير أدوات موحدة بيبقى كلام عام، وصعب يتقاس",
"how": "ابدئي بـ: تقرير جلسة الـ mentor (GROW — M17)، خطة action points، ومتابعة الجلسة اللي فاتت. جربيها مع 2 mentors واعتمديها.",
"tool": "قسم 2 + F2 + الـ PDL",
"modules": [
"library",
"tools"
],
"output": "Mentoring toolkit v1.0",
"defaultStatus": "Not started",
"src": "list"
},
{
"id": "ID8",
"group": "ID role",
"kr": "2.3",
"title": "اعملي بنك أنشطة للتدريب: نشاط تطبيقي لكل هدف في كل module",
"ws": 8,
"phase": "A",
"why": "الأنشطة أثناء التدريب هي اللي بتحول الشرح لتعلم (C5 وC7)، وده أكتر حاجة ضعفت في الـ observations",
"how": "لكل هدف: نشاط على مشروع المشارك + الوقت + المخرج + سؤال فهم (M5، M6، F7). ابدئي بالـ modules اللي درجتها أضعف.",
"tool": "قسم 10 + F7 + مراجعات المحتوى",
"modules": [
"library",
"reviews"
],
"output": "بنك أنشطة لكل module",
"defaultStatus": "Not started",
"src": "list",
"pri": 1
}
],
"decisions": [
{
"id": "D1",
"q": "Content ownership: مين الـ PDL؟ مين بيعتمد المحتوى اللي بتكتبيه؟ ومين بيراجعه؟",
"proposal": "Option A: Marwa = Content Developer؛ PDL بيعتمد؛ المراجعة بـ checklist موحدة من شخص تاني",
"krs": "5.1–5.4 + ID role"
},
{
"id": "D2",
"q": "أولويات الراوند: أنهي KRs شغالة من أول راوند؟",
"proposal": "Obj 1 و2 كاملين + 4.1/4.2/4.4؛ الـ mentoring وObj 5 بشكل مخفف",
"krs": "All"
},
{
"id": "D3",
"q": "تعريف cycle و major cycle",
"proposal": "cycle = راوند كامل؛ major cycle = نهاية الراوند أو مرحلة تدريب رئيسية",
"krs": "1.2, 4.2"
},
{
"id": "D4",
"q": "طريقة حساب الـ Quality Score",
"proposal": "scale 1–5 (زي الـ Observation Form الحالي)؛ الدرجة = متوسط الـ 8 ÷ 5 × 100 ولازم الـ 8 يتقيموا؛ ≥90% = متوسط ≥4.5؛ الـ KR = متوسط درجات الجلسات",
"krs": "1.1, 3.1"
},
{
"id": "D5",
"q": "إيه اللي يتحسب assessed؟ ومين بيعمل observation؟",
"proposal": "live أو recorded أو co-observer متدرب بنفس الـ form كاملة",
"krs": "1.2, 3.2"
},
{
"id": "D6",
"q": "تعريف applicable intervention",
"proposal": "أي تدريب ليه knowledge/skill objectives ومدته ≥ ساعتين",
"krs": "2.1"
},
{
"id": "D7",
"q": "Learning gain target",
"proposal": "الراوند ده baseline؛ target مؤقت +20 نقطة مئوية في المتوسط",
"krs": "2.2"
},
{
"id": "D8",
"q": "Application indicator والتوقيت",
"proposal": "indicator لكل intervention؛ follow-up بعد 4–6 أسابيع عن طريق الـ mentor أو form",
"krs": "2.4"
},
{
"id": "D9",
"q": "تقييم الـ mentoring: بالجلسات ولا بالـ mentors؟",
"proposal": "بالـ mentors: كل mentor يتقيم مرة على الأقل في الراوند",
"krs": "3.1, 3.2"
},
{
"id": "D10",
"q": "طريقة حساب الـ satisfaction",
"proposal": "top-2-box (4 أو 5 من 5)",
"krs": "3.3"
},
{
"id": "D11",
"q": "تعريف on time + مين بيعمل validate ويقفل + التصعيد",
"proposal": "قبل الـ deadline بدليل؛ Marwa تعمل validate؛ الـ owner يقفل؛ التأخير > 5 أيام يتصعد للمدير",
"krs": "1.3, 4.3, 4.4"
},
{
"id": "D12",
"q": "تعريف major content update",
"proposal": "module جديد، أو تغيير في الـ objectives/assessment، أو تغيير > 30% من الأنشطة",
"krs": "5.1, 5.2"
},
{
"id": "D13",
"q": "التقارير والصلاحيات",
"proposal": "Weekly سطور؛ Monthly صفحة؛ Cycle Review؛ بيانات المشاركين restricted",
"krs": "4.2 + all"
}
],
"criteria": {
"Training": [
{
"code": "C1",
"name": "وضوح الأهداف",
"def": "الجلسة بتقول المشارك هيقدر يعمل إيه في الآخر، مش اسم الموضوع بس. الهدف على slide ثابتة في الأول.",
"s1": "مفيش أهداف أو مش واضحة؛ المشاركين مش عارفين المطلوب.",
"s3": "الأهداف اتقالت بس عامة أو اتربطت بيها جزئيًا.",
"s5": "أهداف محددة؛ الـ trainer بيربط الأنشطة والختام بيها."
},
{
"code": "C2",
"name": "ملاءمة المحتوى",
"def": "الأمثلة واللغة والمادة مناسبة لمرحلة المشاريع واحتياجها الحقيقي.",
"s1": "محتوى مشتت أو بعيد عن الهدف.",
"s3": "مناسب غالبًا بس فيه فجوات أو زحمة.",
"s5": "مناسب، حجمه مظبوط، ومربوط بالهدف."
},
{
"code": "C3",
"name": "الشرح والتيسير",
"def": "شرح واضح بأمثلة من قطاعات مختلفة (تصنيع، تجارة، خدمات)، والتولز بتتعرض على الشاشة.",
"s1": "شرح غير واضح أو من غير أمثلة.",
"s3": "واضح جزئيًا؛ الأمثلة قليلة أو عامة.",
"s5": "واضح، بأمثلة متنوعة، والتولز متشرحة قبل التطبيق."
},
{
"code": "C4",
"name": "تفاعل المشاركين",
"def": "المشاركين بيسألوا ويناقشوا ويشتغلوا. فيه أسئلة موجهة ونشاط تشبيك.",
"s1": "أغلبهم سلبيين أو مشغولين.",
"s3": "تفاعل من جزء؛ نسبة واضحة مش مركزة.",
"s5": "أغلبهم مشاركين؛ الـ trainer بيسأل بالاسم ويشغّل الكل."
},
{
"code": "C5",
"name": "التطبيق العملي",
"def": "فيه tool المشارك بيطبقها على مشروعه هو، بتعليمات ووقت ومخرج واضح.",
"s1": "مفيش تطبيق على المشروع.",
"s3": "فيه تطبيق بس التعليمات أو المخرج مش واضحين.",
"s5": "تطبيق على المشروع بمخرج واضح ومراجعة."
},
{
"code": "C6",
"name": "إدارة الوقت",
"def": "وقت كل جزء محدد ومتبع، وفيه تايمر ظاهر وبريك.",
"s1": "الوقت عشوائي؛ أجزاء اتلغت أو طولت جدًا.",
"s3": "تأخير محدود أو جزء اتضغط.",
"s5": "الخطة اتنفذت في وقتها بتايمر ظاهر."
},
{
"code": "C7",
"name": "الأنشطة والأدوات",
"def": "كل نشاط أو tool بيخدم الهدف، وجاهزة على الترابيزات قبل البداية.",
"s1": "أدوات ناقصة أو مش مستخدمة.",
"s3": "أدوات موجودة بس واحدة ضعيفة أو مش مجهزة.",
"s5": "كل الأدوات جاهزة ومستخدمة وبتخدم الهدف."
},
{
"code": "C8",
"name": "تحقق الهدف",
"def": "فيه دليل في الجلسة إن الهدف اتحقق: مخرج، سؤال، tool متملية.",
"s1": "مفيش أي دليل.",
"s3": "دليل جزئي من بعض المشاركين.",
"s5": "دليل واضح من أغلب المشاركين (مخرجات متراجعة)."
}
],
"Mentoring": [
{
"code": "C1",
"name": "وضوح هدف الجلسة",
"def": "",
"s1": "مفيش هدف؛ كلام عام.",
"s3": "هدف عام مش متفق عليه مع المشروع.",
"s5": "هدف محدد متفق عليه في الأول ومربوط بخطة المشروع."
},
{
"code": "C2",
"name": "تشخيص البيزنس",
"def": "",
"s1": "الـ mentor بيدي نصايح من غير ما يسأل.",
"s3": "أسئلة تشخيص سطحية.",
"s5": "أسئلة عميقة وأرقام؛ المشكلة الحقيقية اتحددت."
},
{
"code": "C3",
"name": "الملاءمة",
"def": "",
"s1": "كلام مش مناسب لمرحلة المشروع.",
"s3": "مناسب جزئيًا.",
"s5": "مناسب لمرحلة المشروع ومجاله."
},
{
"code": "C4",
"name": "توصيات عملية",
"def": "",
"s1": "توصيات نظرية.",
"s3": "توصيات عملية بس كتير أو مش مرتبة.",
"s5": "2–3 توصيات عملية قابلة للتنفيذ بموارد المشروع."
},
{
"code": "C5",
"name": "Action points",
"def": "",
"s1": "مفيش.",
"s3": "فيه بس من غير مسؤول أو موعد.",
"s5": "action points مكتوبة بمسؤول وموعد."
},
{
"code": "C6",
"name": "المتابعة",
"def": "",
"s1": "مفيش متابعة لجلسة فاتت.",
"s3": "متابعة شفهية سريعة.",
"s5": "مراجعة الـ action points اللي فاتت بدليل."
},
{
"code": "C7",
"name": "التفاعل",
"def": "",
"s1": "الـ mentor بيتكلم أغلب الوقت.",
"s3": "تفاعل متوسط.",
"s5": "صاحب المشروع بيتكلم ويفكر أكتر من الـ mentor."
},
{
"code": "C8",
"name": "التوثيق",
"def": "",
"s1": "مفيش تقرير.",
"s3": "تقرير ناقص أو متأخر.",
"s5": "تقرير كامل في نفس اليوم: هدف، تشخيص، توصيات، actions."
}
]
},
"minStandards": [
{
"code": "B1",
"item": "الـ Session plan v1.0 معتمدة ومتشيرة قبل الجلسة بيومين",
"who": "إنتي + الـ PDL",
"stage": "Before"
},
{
"code": "B2",
"item": "الأهداف والمخرجات على slide ثابتة في أول البرزنتيشن",
"who": "الـ trainer",
"stage": "Before"
},
{
"code": "B3",
"item": "التولز والورق والأقلام مطبوعة وعلى الترابيزات",
"who": "Delivery",
"stage": "Before"
},
{
"code": "B4",
"item": "Pre/Post والـ feedback forms جاهزة (QR + ورق)",
"who": "إنتي",
"stage": "Before"
},
{
"code": "B5",
"item": "كشف الحضور جاهز",
"who": "Delivery",
"stage": "Before"
},
{
"code": "B6",
"item": "تجهيز القاعة (ترابيزات للكتابة، فصل أماكن الـ mentoring)",
"who": "Delivery",
"stage": "Before"
},
{
"code": "D1",
"item": "الأهداف اتعرضت في أول الجلسة",
"who": "الـ trainer",
"stage": "During"
},
{
"code": "D2",
"item": "تايمر ظاهر على الشاشة لكل نشاط",
"who": "الـ trainer / Delivery",
"stage": "During"
},
{
"code": "D3",
"item": "الـ Pre-assessment اتطبق",
"who": "إنتي / الـ trainer",
"stage": "During"
},
{
"code": "D4",
"item": "كل tool اتشرحت على الشاشة بمثال",
"who": "الـ trainer",
"stage": "During"
},
{
"code": "D5",
"item": "وقت أسئلة/نقاش بعد كل tool",
"who": "الـ trainer",
"stage": "During"
},
{
"code": "A1",
"item": "الـ Post-assessment اتطبق",
"who": "إنتي / الـ trainer",
"stage": "After"
},
{
"code": "A2",
"item": "الـ feedback form اتجمعت",
"who": "Delivery",
"stage": "After"
},
{
"code": "A3",
"item": "الحضور اتسجل",
"who": "Delivery",
"stage": "After"
},
{
"code": "A4",
"item": "المواد اتشيرت مع المشاركين",
"who": "Delivery",
"stage": "After"
},
{
"code": "A5",
"item": "تقارير/ملاحظات الـ mentors اتسلمت",
"who": "منسق الـ mentoring",
"stage": "After"
}
],
"contentCriteria": [
{
"code": "C1",
"name": "Learning objective is clear and measurable",
"q": "What should participants know/do/produce, and how will success be observed?"
},
{
"code": "C2",
"name": "Expected competency / output is defined",
"q": "What is the concrete output or competency by the end?"
},
{
"code": "C3",
"name": "Content is relevant to target projects",
"q": "Does the content fit the objective, target cohort, and project realities?"
},
{
"code": "C4",
"name": "Content sequence is logical",
"q": "Do concepts and steps build in a logical order?"
},
{
"code": "C5",
"name": "Practical application is designed",
"q": "What will participants do on their own project? Is the task, time, and output clear?"
},
{
"code": "C6",
"name": "Activities and tools align with objective",
"q": "Do each key activity, worksheet and example help achieve the objective?"
},
{
"code": "C7",
"name": "Assessment matches objective",
"q": "What evidence will show the objective has been achieved, and what counts as success?"
},
{
"code": "C8",
"name": "Previous-cycle evidence considered",
"q": "What prior observations, feedback, assessment or application evidence informed this plan?"
},
{
"code": "C9",
"name": "Implementation details ready (operational)",
"q": "Are timing, materials, instructions and setup clear enough to deliver?"
}
],
"feedbackSteps": [
{
"step": "1. الملاحظة",
"do": "وصف اللي حصل من غير حكم على الشخص",
"example": "\"لاحظت إن أهداف الجلسة ماكانتش على الشاشة في الأول.\""
},
{
"step": "2. الدليل",
"do": "موقف أو رقم محدد",
"example": "\"الأهداف اتفقنا عليها الصبح، والمشاركين ماشافوهاش.\""
},
{
"step": "3. الأثر",
"do": "إيه اللي حصل بسببه",
"example": "\"ده خلّى جزء من الناس مش عارف المخرج المطلوب، والـ C8 جه 3 من 5.\""
},
{
"step": "4. الاقتراح",
"do": "1–3 تحسينات بالكتير",
"example": "\"إيه رأيك نحط slide ثابتة للأهداف ونتفق عليها قبلها بيومين؟\""
},
{
"step": "5. الاتفاق",
"do": "action + موعد، واتسجلها",
"example": "\"هنجربها في الجلسة الجاية وأقيسها.\" → ISS/action في 09"
}
],
"foundation": [
{
"day": 1,
"title": "افتحي السيستم",
"goal": "السيستم شغال وفيه بياناتك الحقيقية.",
"steps": [
[
"15 د",
"اقري «ابدئي هنا» في المكتبة ← الدليل فصل 1.",
null
],
[
"15 د",
"الإعدادات ← استوردي ملف البيانات الخاصة (Round 8) واتأكدي إن الـ 2 observations ظاهرين.",
"S06"
],
[
"15 د",
"الإعدادات ← اكتبي بيانات الراوند اللي تعرفيها، وابعتي للـ Delivery تطلبي الباقي (التواريخ والأعداد).",
"S03"
],
[
"20 د",
"اعملي فولدر PQ_Athar في الدرايف للأدلة (هتحطي لينكاته في Evidence link).",
"S01"
]
]
},
{
"day": 2,
"title": "اعرفي اللي عندك",
"goal": "كل أداة موجودة متسجلة بحالتها، من غير تكرار.",
"steps": [
[
"30 د",
"الأدوات: راجعي E01–E05 وقرري لكل واحدة Reuse / Adapt / Check.",
"S02"
],
[
"15 د",
"افتحي فورم «Company Feedback» وقرري هتبقى Training Feedback Form ولا لأ.",
"S02"
],
[
"15 د",
"في الـ Observation Form الأصلية ضيفي سؤال «Session ID» في الأول.",
"T02"
]
]
},
{
"day": 3,
"title": "اطلبي القرارات وابدئي الإيقاع",
"goal": "القرارات مطلوبة رسميًا، والإيقاع الأسبوعي متحدد.",
"steps": [
[
"30 د",
"القرارات: راجعي الـ 13 قرار وعدلي أي مقترح مش واقعي.",
"S04"
],
[
"10 د",
"المكتبة ← قسم 14: ابعتي رسالة طلب الاجتماع لمديرك.",
"S04"
],
[
"15 د",
"Google Calendar: Morning review يومي، Weekly review كل خميس، Monthly مع الـ PDL.",
"S08"
],
[
"20 د",
"المراجعة الأسبوعية ← «ولّدي الـ Weekly Update» وابعتيه.",
"S07"
]
]
},
{
"day": 4,
"title": "اقفلي الدايرة على Round 8",
"goal": "أول دورة كاملة: Observation ← Feedback ← Issue ← Action.",
"steps": [
[
"30 د",
"المشاكل والـ Actions: راجعي ISS-R8-001 لـ 004 — Validated، Root cause، Action، Owner، Deadline.",
"T11"
],
[
"30 د",
"المكتبة ← قسم 9: جهزي محادثة الـ feedback مع الـ trainer على الجلستين.",
"T05"
],
[
"20 د",
"بعد المحادثة: في الـ Observations غيري Feedback status لـ Shared واكتبي التاريخ.",
"T05"
]
]
},
{
"day": 5,
"title": "المعايير",
"goal": "Standards v0.9 متبعتة للاعتماد.",
"steps": [
[
"45 د",
"المكتبة ← قسم 1: قارني الـ rubric بالـ Toolkit بتاعك وادمجيهم في نسخة واحدة.",
"T01"
],
[
"30 د",
"المكتبة ← قسم 3: راجعي الـ Minimum Standards (16 بند).",
"T15"
],
[
"15 د",
"ابعتي الاتنين لمديرك للاعتماد (قسم 14).",
"T01"
]
]
},
{
"day": 6,
"title": "اجتماع القرارات",
"goal": "القرارات مسجلة بتاريخ وملخص مكتوب.",
"steps": [
[
"30 د",
"الاجتماع: ابدئي بـ D2، D4، D5، D7، D1.",
"S05"
],
[
"20 د",
"القرارات: سجلي Status وFinal decision والتاريخ لكل قرار.",
"S05"
],
[
"15 د",
"الـ KRs: حدثي حالة كل KR اتعتمد تعريفه.",
"S05"
]
]
},
{
"day": 7,
"title": "المحتوى",
"goal": "مراجعة محتوى واحدة كاملة متسجلة.",
"steps": [
[
"30 د",
"اجمعي الـ session plans الحالية في فولدر 04_Content_Reviews.",
"T27"
],
[
"60 د",
"مراجعات المحتوى ← مراجعة جديدة لـ module واحد (ابدئي بـ Market Study) على C1–C9.",
"T27"
],
[
"15 د",
"لو C1 أو C2 أو C7 مش Meets ← Returned for revision + توصية.",
"T29"
]
]
},
{
"day": 8,
"title": "القياس",
"goal": "أول intervention جاهز للـ pre/post.",
"steps": [
[
"30 د",
"الـ Interventions: اكتبي الـ interventions الجاية بـ objective يتقاس.",
"T19"
],
[
"45 د",
"المكتبة ← قسم 6: صممي pre/post لـ intervention واحد (Google Form + QR).",
"T20"
],
[
"45 د",
"المراجعة الأسبوعية + Weekly Update #2.",
"S07"
]
]
},
{
"day": 9,
"title": "الـ Feedback والـ Mentoring",
"goal": "الـ forms جاهزة.",
"steps": [
[
"30 د",
"الـ Feedback: حددي 4–6 touchpoints.",
"T48"
],
[
"30 د",
"المكتبة ← قسم 7أ: Training Feedback Form + QR + نسخة ورق.",
"T49"
],
[
"30 د",
"اعملي Mentoring Observation Form (Duplicate + معايير قسم 2).",
"T34"
],
[
"20 د",
"Mentoring Feedback Form (قسم 7ب).",
"T41"
]
]
},
{
"day": 10,
"title": "الخطة وإقفال التأسيس",
"goal": "التأسيس خلص وتقرير متبعت للمدير.",
"steps": [
[
"45 د",
"لو الـ schedule وصل: الجلسات + علّمي Selected + Observation Plan (قسم 5). لو ماوصلش: صعّدي.",
"T07"
],
[
"30 د",
"المهام: فلتري «تأسيس» واتأكدي إن S01–S08 Done ومعاها Evidence.",
"S08"
],
[
"30 د",
"المراجعة الأسبوعية ← «ولّدي Status update» وابعتيه لمديرك كتقرير التأسيس.",
"S07"
]
]
}
],
"messages": [
{
"id": "decisions",
"title": "طلب اجتماع القرارات",
"text": "أستاذ [الاسم]، صباح الخير.\nجهزت سيستم كامل لمهام الـ Program Quality (21 KR و76 مهمة)، وفيه البيانات الحقيقية من Round 8.\nعشان الأرقام تبقى رسمية، محتاجة نعتمد 12 تعريف/قرار. جهزت لكل واحد option مقترح، والأهم: طريقة حساب الـ Quality Score، وتعريف التغطية، والـ learning gain target، والحد بين تطوير المحتوى وإنشائه.\nممكن 30 دقيقة [يوم/معاد]؟ وهبعت ملخص القرارات مكتوب بعدها."
},
{
"id": "escalation",
"title": "تصعيد action متأخرة",
"text": "أستاذ [الاسم]، الـ action [ID] الخاصة بـ [المشكلة] متأخرة [X] أيام عن الموعد ([التاريخ]) مع [Owner].\nالأثر: [مثلًا: الجلسة الجاية هتتنفذ بنفس المشكلة].\nالمطلوب: [توجيه / موعد جديد / بديل]."
},
{
"id": "approval",
"title": "طلب اعتماد أداة أو محتوى",
"text": "مرفق [الأداة/المحتوى] v0.2. اتجرب على [جلسة/حالة] واتعدل [2 حاجات].\nمحتاجة موافقتك لحد [التاريخ] عشان نستخدمه من [أول جلسة]. لو في تعديل، هخلصه في يوم."
},
{
"id": "schedule",
"title": "طلب بيانات الراوند من الـ Delivery",
"text": "صباح الخير [الاسم]،\nعشان أجهز خطة الـ observation والقياس للراوند الجاي، محتاجة: تاريخ بداية ونهاية الراوند، الـ schedule بالجلسات والمواضيع والـ trainers، عدد الـ mentors والمشاريع.\nلو ينفع لحد [التاريخ]. شكرًا!"
}
],
"toolsDefault": [
{
"id": "N01",
"name": "PQ System (الموقع ده)",
"type": "Web app",
"purpose": "التشغيل اليومي: المهام، الـ logs، الـ KRs، المكتبة",
"krs": "All",
"status": "Designed",
"decision": "New",
"next": "استوردي البيانات الخاصة وابدئي خطة التأسيس"
},
{
"id": "N03",
"name": "Mentoring Observation Form",
"type": "Google Form",
"purpose": "نسخة من الـ Observation Form بمعايير الـ mentoring",
"krs": "3.1, 3.2",
"status": "Not started",
"decision": "New",
"next": "Duplicate + معايير قسم 2"
},
{
"id": "N04",
"name": "Pre/Post Assessment Forms",
"type": "Google Form",
"purpose": "قياس التعلم لكل intervention",
"krs": "2.1, 2.2",
"status": "Not started",
"decision": "New",
"next": "قسم 6"
},
{
"id": "N05",
"name": "Training & Mentoring Feedback Forms",
"type": "Google Form",
"purpose": "رضا وآراء (5–6 أسئلة)",
"krs": "3.3, 4.1",
"status": "Check",
"decision": "New/Adapt",
"next": "قسم 7 — شوفي Company Feedback الأول"
},
{
"id": "N06",
"name": "Application Follow-up Form",
"type": "Google Form",
"purpose": "دليل التطبيق بعد 4–6 أسابيع",
"krs": "2.4",
"status": "Not started",
"decision": "New",
"next": "قسم 7ج"
}
],
"lists": {
"ActivityType": [
"Training",
"Mentoring",
"Learning Session",
"Meeting",
"Event"
],
"SessionStatus": [
"Planned",
"Delivered",
"Cancelled",
"Postponed"
],
"YesNo": [
"Yes",
"No"
],
"YesNoNA": [
"Yes",
"No",
"N/A"
],
"YesPartialNo": [
"Yes",
"Partial",
"No"
],
"ObsMode": [
"Offline (حضوري)",
"Online (أونلاين)",
"Hybrid (مختلط)",
"أخرى"
],
"EscalateTo": [
"حليم",
"بحيري",
"الـ Delivery team",
"الـ Mentors"
],
"Score15": [
1,
2,
3,
4,
5
],
"FeedbackStatus": [
"Not yet",
"Unable to discuss yet",
"Shared",
"Agreed actions"
],
"IssueSource": [
"Training observation",
"Mentoring",
"Participant feedback",
"Compliance check",
"Content review",
"Learning results",
"Other"
],
"IssueCategory": [
"Objectives",
"Content",
"Facilitation",
"Engagement",
"Practical application",
"Time management",
"Logistics",
"Assessment",
"Mentor practice",
"Matching",
"Participant readiness",
"Documentation",
"Other"
],
"RootCause": [
"Trainer/Mentor skill",
"Content/session design",
"Methodology",
"Matching",
"Participant readiness",
"Logistics/operations",
"Planning/communication",
"Data/tools",
"Other"
],
"Validated": [
"Yes",
"No",
"Pending"
],
"IssueStatus": [
"Open",
"In progress",
"Closed",
"Cancelled"
],
"RecType": [
"Operational",
"Content"
],
"Impact": [
"High",
"Medium",
"Low"
],
"RecDecision": [
"Not submitted",
"Pending",
"Approved",
"Rejected",
"Deferred"
],
"KRStatus": [
"Definition pending",
"Tool designed",
"Tool tested",
"Tool approved",
"In use",
"Result evidenced",
"Not in scope this round"
],
"Priority": [
"P1",
"P2",
"P3"
],
"DecisionStatus": [
"Pending",
"Approved",
"Modified",
"Rejected"
],
"CRResult": [
"Meets",
"Partially meets",
"Does not meet",
"N/A"
],
"CRStatus": [
"Pending review",
"Reviewed",
"Returned for revision",
"Decision made",
"Final"
],
"ToolStatus": [
"Not started",
"Check",
"Designed",
"Tested",
"Approved",
"In use",
"Retired"
],
"TaskStatus": [
"Not started",
"In progress",
"Done",
"Blocked",
"Recurring – active",
"N/A"
],
"Workstream": [
"0 تأسيس النظام",
"1 تجهيز المعايير والأدوات",
"2 جاهزية المحتوى",
"3 خطة الراوند",
"4 الملاحظة والـ feedback",
"5 قياس التعلم والآراء",
"6 المشاكل والـ actions",
"7 التحليل والتوصيات",
"8 تطوير المحتوى والتحقق",
"9 مراجعة الراوند"
],
"Phase": [
"0 — تأسيس (مرة واحدة)",
"أ — قبل الراوند بـ 4 أسابيع",
"ب — قبل الراوند بـ 1–2 أسبوع",
"ج — بعد كل جلسة",
"د — كل أسبوع / شهر",
"هـ — آخر الراوند / الراوند الجاي",
"دايمًا (قاعدة)"
],
"CheckStage": [
"Before",
"During",
"After"
],
"Touchpoint": [
"Training day",
"Mentoring",
"Event",
"Milestone",
"Application follow-up"
],
"MinStandardItem": [
"B1 Session plan v1.0 معتمدة ومتشيرة قبل الجلسة بيومين",
"B2 الأهداف والمخرجات على slide ثابتة في أول البرزنتيشن",
"B3 التولز والورق والأقلام مطبوعة وعلى الترابيزات",
"B4 Pre/Post والـ feedback forms جاهزة (QR + ورق)",
"B5 كشف الحضور جاهز",
"B6 تجهيز القاعة (ترابيزات للكتابة، فصل أماكن الـ mentoring)",
"D1 الأهداف اتعرضت في أول الجلسة",
"D2 تايمر ظاهر على الشاشة لكل نشاط",
"D3 الـ Pre-assessment اتطبق",
"D4 كل tool اتشرحت على الشاشة بمثال",
"D5 وقت أسئلة/نقاش بعد كل tool",
"A1 الـ Post-assessment اتطبق",
"A2 الـ feedback form اتجمعت",
"A3 الحضور اتسجل",
"A4 المواد اتشيرت مع المشاركين",
"A5 تقارير/ملاحظات الـ mentors اتسلمت"
]
}
};
