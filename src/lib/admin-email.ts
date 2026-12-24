import type { infer as Infer } from "zod";
import type { enquirySchema } from "./platform";

type Enquiry = Infer<typeof enquirySchema>;
type EmailField = { label: string; value: string };

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function safeSubject(value: string) {
  return value
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 160);
}

function formatLines(value: string) {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, "<br>");
}

export function buildAdminEnquiryEmail(data: Enquiry) {
  const isContact = data.kind === "contact";
  const categoryLabels: Record<string, string> = {
    vehicles: "Véhicules",
    motorcycles: "Motos",
    commercial: "Marchandises commerciales",
    furniture: "Meubles et effets personnels",
    parcels: "Colis et paquets",
    industrial: "Équipements industriels",
    containers: "Conteneurs",
    oversized: "Cargaisons volumineuses",
  };
  const methodLabels: Record<string, string> = {
    road: "Transport terrestre",
    sea: "Transport maritime",
    air: "Transport aérien",
  };
  const fields: EmailField[] = isContact
    ? [
        { label: "Nom", value: data.full_name },
        { label: "E-mail", value: data.email },
        { label: "Téléphone", value: data.phone },
        { label: "Objet", value: data.subject },
      ]
    : [
        { label: "Nom", value: data.full_name },
        { label: "E-mail", value: data.email },
        { label: "Téléphone", value: data.phone },
        {
          label: "Départ",
          value: [data.origin_city, data.origin_country].filter(Boolean).join(", "),
        },
        {
          label: "Destination",
          value: [data.destination_city, data.destination_country].filter(Boolean).join(", "),
        },
        { label: "Marchandise", value: categoryLabels[data.category] ?? data.category },
        { label: "Transport", value: methodLabels[data.method] ?? data.method },
        { label: "Poids estimé", value: data.weight ? `${data.weight} kg` : "" },
        { label: "Dimensions", value: data.dimensions },
        { label: "Date souhaitée", value: data.desired_date },
      ];
  const visibleFields = fields.filter((field) => field.value.trim());
  const heading = isContact ? "Nouveau message de contact" : "Nouvelle demande de devis";
  const subject = isContact
    ? `REDCORE EXPRESS — ${safeSubject(data.subject)}`
    : `REDCORE EXPRESS — Demande de devis de ${safeSubject(data.full_name)}`;
  const messageSections = isContact
    ? [{ label: "Message", value: data.message }]
    : [
        { label: "Description de la marchandise", value: data.description },
        { label: "Informations complémentaires", value: data.additional_information },
      ].filter((section) => section.value.trim());
  const rowsHtml = visibleFields
    .map(
      ({ label, value }) => `
        <tr>
          <td style="padding:12px 14px;border-bottom:1px solid #e8edf3;color:#697586;font-size:13px;width:32%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:12px 14px;border-bottom:1px solid #e8edf3;color:#172033;font-size:14px;font-weight:600;overflow-wrap:anywhere;">${formatLines(value)}</td>
        </tr>`,
    )
    .join("");
  const sectionsHtml = messageSections
    .map(
      ({ label, value }) => `
        <div style="margin-top:20px;padding:18px 20px;background:#f5f7fa;border-radius:10px;">
          <h2 style="margin:0 0 10px;color:#172033;font-size:14px;">${escapeHtml(label)}</h2>
          <p style="margin:0;color:#455065;font-size:14px;line-height:1.7;overflow-wrap:anywhere;">${formatLines(value)}</p>
        </div>`,
    )
    .join("");
  const text = [
    "REDCORE EXPRESS",
    heading,
    "",
    ...visibleFields.map(({ label, value }) => `${label} : ${value}`),
    "",
    ...messageSections.flatMap(({ label, value }) => [`${label} :`, value, ""]),
    "Cette demande est également disponible dans le tableau de bord.",
  ].join("\n");

  return {
    subject,
    text,
    html: `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(heading)}</title>
  </head>
  <body style="margin:0;padding:28px 12px;background:#f2f5f9;font-family:Arial,Helvetica,sans-serif;color:#172033;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e3e8ef;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="padding:22px 30px;background:#111b2b;border-bottom:4px solid #e76d38;">
          <div style="color:#ffffff;font-size:17px;font-weight:800;letter-spacing:1.5px;">REDCORE <span style="color:#f18a5c;">EXPRESS</span></div>
          <div style="margin-top:6px;color:#c5cfdb;font-size:11px;letter-spacing:1.8px;">TRANSPORT &amp; LOGISTIQUE</div>
        </td>
      </tr>
      <tr>
        <td style="padding:32px 30px;">
          <div style="display:inline-block;padding:7px 10px;background:#fff1e9;border-radius:999px;color:#a6481e;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Nouvelle demande</div>
          <h1 style="margin:18px 0 8px;color:#111b2b;font-size:25px;line-height:1.25;">${escapeHtml(heading)}</h1>
          <p style="margin:0 0 22px;color:#657184;font-size:14px;line-height:1.6;">Une nouvelle demande a été envoyée depuis le formulaire du site.</p>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e8edf3;border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden;">
            ${rowsHtml}
          </table>
          ${sectionsHtml}
          <p style="margin:24px 0 0;color:#657184;font-size:12px;line-height:1.6;">Tu peux répondre directement à l’expéditeur en utilisant la fonction « Répondre » de cet e-mail. La demande est aussi enregistrée dans le tableau de bord.</p>
        </td>
      </tr>
      <tr>
        <td style="padding:17px 30px;border-top:1px solid #e8edf3;color:#8590a0;font-size:11px;">Notification automatique de REDCORE EXPRESS</td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
