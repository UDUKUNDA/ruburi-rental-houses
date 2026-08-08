import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Ibyo utanze ntibibashije kuboneka. Andika ibyo bikwiye." },
        { status: 400 }
      );
    }

    const { name, email, phone, propertyId, leaseType } = body || {};

    if (!name || !name.toString().trim()) {
      return NextResponse.json(
        { error: "Andika amazina yawe yose." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toString())) {
      return NextResponse.json(
        { error: "Andika imeri yawe." },
        { status: 400 }
      );
    }
    if (!propertyId || !propertyId.toString().trim()) {
      return NextResponse.json(
        { error: "Andika nomero y'inzu (Property ID)." },
        { status: 400 }
      );
    }

    const doc = generateLeaseDocument({
      name: name.toString().trim(),
      email: email.toString().trim(),
      phone: phone ? phone.toString().trim() : "",
      propertyId: propertyId.toString().trim(),
      leaseType: leaseType || "12-month",
    });

    const headers = new Headers();
    headers.append(
      "Content-Disposition",
      `attachment; filename="contract-ruburi-${encodeURIComponent(propertyId.toString().trim())}.txt"`
    );
    headers.append("Content-Type", "text/plain; charset=utf-8");

    return new NextResponse(doc, { status: 200, headers });
  } catch (error) {
    console.error("[download-lease] error:", error);
    return NextResponse.json(
      { error: "Ntidashobora kugena contract. Ongera ugerageze mukanya." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      message:
        "API yo gukora Contract Ruburi Rental Houses. Koresha POST uhererezaho name, email, propertyId kandi ushobora kwiyandikisha phone n'leaseType ('12-month', '6-month', 'month-to-month').",
      required: ["name", "email", "propertyId"],
      optional: ["phone", "leaseType"],
    },
    { status: 200 }
  );
}

function fmtDate(d) {
  const m = [
    "Mutarama", "Gashyantare", "Werurwe", "Mata", "Gicurasi", "Kamena",
    "Nyakanga", "Kanama", "Nzeri", "Ukwakira", "Urugashira", "Kigarama",
  ];
  return `${d.getDate()} ${m[d.getMonth()]} ${d.getFullYear()}`;
}

function generateLeaseDocument({ name, email, phone, propertyId, leaseType }) {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() + 7);
  const endDate = new Date(startDate);
  const map = {
    "6-month": 6,
    "month-to-month": 1,
    "12-month": 12,
  };
  const months = map[leaseType] ?? 12;
  endDate.setMonth(endDate.getMonth() + months);

  const ltLabel =
    leaseType === "6-month"
      ? "Amasezerano 6"
      : leaseType === "month-to-month"
      ? "Umwezi kumwezi"
      : "Amasezerano 12";

  const conditions = [
    "Kubahiriza igihe cyo kwishyuriraho inzu.",
    "Kwishyurira amazi n'umuriro kugihe.",
    "Kwirinda kwangiza ibikoresho wasanze.",
    "Kubaha bagenzi bawe — kutabangamirana muburyo ubwaribwo bwose.",
    "Kwirinda gukorera cyangwa guhohoterana.",
    "Mugihe uzanye umushyitsi akamara ibyumweru bibiri (2) by'uko kwezi mubana, uzajya umwishyurira amafaranga y'umuriro, amazi n'inzu.",
    "Ugomba kubahiriza gahunda yo gukora amasuku mu bwiherero, ubwogero, imbuga ndetse n'inzu. Gahunda yokora aya masuku muzajya muyihabwa.",
    "Mugihe ufite umushyitsi ugomba kumutoza isuku yo mu bwiherero n'ubwogero — urimo gusuka amazi mubwiherero mugihe amaze kubukoresha ndetse n'ibindi bigenga amasuku yo mubwiherero.",
  ];

  return `================================================================================
          RUBURI RENTAL HOUSES — CONTRACT Y'INZU Y'OKWIHAHA (AMASEZERANO)
================================================================================

Icyo cyo Gusinya: ${fmtDate(today)}
Nomero y'Inzu (Property ID): ${propertyId}
Ubwoko bw'Amasezerano: ${ltLabel} (${months} amasezerano)
Igihe cyo Gangira (Kuva):  ${fmtDate(startDate)}
Igihe cyo Gufunga (Kugera): ${fmtDate(endDate)}

================================================================================
1. ABARIMO MURI GUKORA AMASEZERANO AYA
--------------------------------------------------------------------------------
UMWUGA (Landlord / Ruburi Rental Houses):
    Ruburi Rental Houses
    Kigali, Rwanda
    Imeri: info@ruburirental.rw  |  Telefon: +250 780 000 000

UMUNYAMAKURU (Tenant):
    Amazina:  ${name}
    Imeri:    ${email}${phone ? `\n    Telefon: ${phone}` : ""}

================================================================================
2. IBIKORESHO BYA MUNYAMAKURU
--------------------------------------------------------------------------------
Umwuga akomeje kuba umunyamabara y'inzu itandukanye na "Property ID" yaransiwe:
${propertyId}.

Umunyamakuru yakiriye inzu mu bikorwa byayo aboneka, kandi afite ubutumwa
bwo kuyigena akenshi kandi asibize ibintu byose mu buryo bwiza.

================================================================================
3. IGIHE CY'AMASEZERANO
--------------------------------------------------------------------------------
Amasezerano aya azakomera ku myaka ${months >= 12 ? (months / 12).toFixed(months % 12 === 0 ? 0 : 1) : months / 12} (${months} amasezerano),
kuva ku ${fmtDate(startDate)} kugera ku ${fmtDate(endDate)}.

Mu gihe cyo gupima amasezerano:
- Niba hari ikibazo, umunyamukuru agomba kwihuta kubwira umwuga.
- Nta gushika munsi 30 atanze ubutumwa bw'amagambo atandukanye.

================================================================================
4. AMAFARANGA Y'INZU N'IGIHE CY'OKWISHYURIRA
--------------------------------------------------------------------------------
Amafaranga y'inzu n'ibindi bigomba gukurikiranwa na Ruburi Rental Houses,
kandi bizajya binyuze mu buryo bwirukanye n'umunyamwuga.

IBINTU BIKENEWE:
  (i)  Umunyamakuru AGOMBA KUBAHIRIZA igihe cyo kwishyuriraho inzu.
       Kwishyura kugomba kuba mu bihe byo gukurikira Ruburi.
 (ii)  Amafaranga y'umutekano (security deposit) agomba kwishyurira mu gihe
       cyo gusinya, kandi azasubizwa niba umunyamukuru afite ibintu bya Gato.

================================================================================
5. IGIHE CY'OKWISHYURIRA AMAZI N'UMURIRO
--------------------------------------------------------------------------------
IBINTU BIKENEWE:
 (iii) Umunyamakuru AGOMBA KWISHYURIRA AMAZI N'UMURIRO KUGIHE.
       Amazi n'umuriro n'abandi bigomba kwishyurira n'umunyamukuru ubwa we.

================================================================================
6. IBINTO N'IKIGAZI KANDI IBIKORESHO
--------------------------------------------------------------------------------
IBINTU BIKENEWE:
  (iv) Umunyamakuru AGOMBA KWIRINDA KWANGIZA ibikoresho wasanze (ibintu bya Ruburi
       n'ibinto muri inzu). Ibi birimo inyuguti, amadepo, ibikoresho bya
       ubwiherero, inyubako, ibishyitsi, ndetse n'ibindi bose byabonetse mu inzu
       mu gihe cyo guhika.
       Niba hari ibintu byarangiye, umunyamukuru azajya umwishyurira.

================================================================================
7. ABAGENZI, UBUMWE N'IMICO
--------------------------------------------------------------------------------
IBINTU BIKENEWE:
   (v) Umunyamakuru AGOMBA KUBAHA BAGENZI BAWE, kandi akomeje kumenya ko
       ntabangamirana muburyo ubwaribwo bwose (nta gucumbura, nta kugabanya,
       nta kwibangamira ibintu byabagenzi ba Ruburi n'abandi bose mu muriro).

  (vi) Umunyamakuru AGOMBA KWIRINDA GUKORERA ubwo busa, CYANGWA GUHOHOTERANA
       abandi bose muri muriro kandi mu gihe cyose. Hari ikibazo cy'ubulaya
       bigomba gukurikira amategeko y'u Rwanda.

 (vii) MUGIHE UZANYE UMUSHYITSI AKAMARA IBYUMWERU BIBIRI (2) BY'UKO KWEZI MUBANA,
       UZAJYA UMWISHYURIRA AMAFARANGA Y'UMURIRO, AMAZI N'INZU.
       Ubuso bw'umushyitsi bwo kuba muri inzu butandukanye n'umwezi umwe ni
       ukuvugurura isesengura ry'urwego rubanza.

================================================================================
8. UKWIBARIRA ISUKU, AMASUKU N'UMWUGA WA INZU
--------------------------------------------------------------------------------
IBINTU BIKENEWE:
(viii) UGOMBA KUBAHIRIZA GAHUNDA YO GUKORA AMASUKU:
       - Mu bwiherero (toilet / shower)
       - Ubwogero (kitchen)
       - Imbuga (yard / ibugeni)
       - Ndetse n'inzu yose (salon, chambre, corridor, amadirishyo)
       Gahunda yokora aya masuku (umuganda / umuriro) muzajya MUYIHABWA
       n'umwuga Ruburi.

  (ix) MUGIHE UFITE UMUSHYITSI UGOMBA KUMUTOZA ISUKU YO MU BWIHERERO N'UBWOGERO:
       - Gusuka amazi mubwiherero mugihe amaze kubukoresha (gusuka amazi
         menshi yo mu bwiherero, gukemura ibintu bigenga).
       - Ndetse n'ibindi bose bigenga amasuku yo mubwiherero n'ubwogero.

================================================================================
9. UBUSAZO N'AMATEGEKO Y'URWANDA
--------------------------------------------------------------------------------
Amasezerano aya kurikiranwa amategeko y'u Rwanda harimo:
  - Amategeko y'inzu zokwihaha (residential tenancy laws).
  - Amategeko y'ubulaya n'ibikorwa bitandukanye.
  - Amabwiriza y'umuriro w'ubuzima n'ibikorwa byiza.

Niba hari ikibazo:
  - Tangira gusubiza Ruburi ku bihe vuba.
  - Niba itegeko rikomeje, kurikira amabwiriza y'urwego rw'ubukerarugendo.

================================================================================
10. IKIGAZI CA MBERE (IMPREVU)
--------------------------------------------------------------------------------
Umunyamukuru n'umwuga bafite ubumwe bwose:
  - Nta guhindura ibintu bya "structural" atanze ubutumwa.
  - Nta kugena abandi (sublet) atanze ubutumwa n'ubwenge bw'umwuga.
  - Inama yo gusubiza amasezerano igomba kuba mu magambo menshi.

================================================================================
11. AMASANO / IBYISHIMO
--------------------------------------------------------------------------------
Niba umunyamukuru:
  - Atashyura mu gihe: amahitamo yo gushyurira penalty asanzwe.
  - Avanze mu gihe cyose: nta mpamvu yo kugena ibintu byo gusubiza ahatangiye.
  - Yarangije ibintu bya Ruburi: agomba kwiyishyurira ibyo ari ukuri.

================================================================================
12. GUSINYA AMASEZERANO
--------------------------------------------------------------------------------
Dore ibyo umunyamukuru n'umwuga bafite:

NYIRIMAZU:
  Ruburi Rental Houses
  _______________________________    Itariki: ${fmtDate(today)}
  Umunyamwuga / Ukurikira:

UKODESHA (Tenant):
  Amazina: ${name}
  Imeri:  ${email}${phone ? `\n  Telefon: ${phone}` : ""}
  _______________________________    Itariki: ${fmtDate(today)}
  Gusinya:


IKITONDERWA MBERE Y'UKUSINYA:
  1. Soma ibintu byose biri hejuru.
  2. Ushobora kubaza neza Ruburi ibintu ushaka kumenya.
  3. Soma inyandiko y'amabwiriza neza.
  4. Sinya inyandiko.
  5. Ohereza ibintu byose kuri Ruburi ku gihe.

================================================================================
                    AMASEZERANO AKOZWE NA RUBURI RENTAL HOUSES
================================================================================
Ni contract ya rubanda. Mu gihe ushaka gukora tugana, ushobora
kwiyandikisha na Ruburi Rental Houses kuri willyhakiruwera@gmail.com

Tugomba kubaha service nziza kwa Ruburi! 🧡
`;
}
